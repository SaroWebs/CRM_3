# new_crm_v1 Architecture Redesign Plan

**Status:** Draft — ready for implementation  
**Scope:** `new_crm_v1` only. `VASP_CRM_V2` is strictly off-limits and is not referenced for implementation decisions (only for contrast).  
**Author's judgment:** This plan reflects my own component decisions, not v2's patterns.

---

## 1. Design Goals & Principles

| Goal                                     | Rationale                                                                                                                                                                                   |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Single-tenant CRM**                    | Drop v2's multi-tenancy/client scoping. This is one company, one database. Simpler models, no `client_id` scatter.                                                                          |
| **Thin controllers, rich service layer** | Move business logic out of controllers into dedicated domain services. Controllers only handle request/response.                                                                            |
| **Policy-based authorization**           | Replace ad-hoc `spatie` checks in controllers with Laravel Policies per domain model. `spatie/laravel-permission` still supplies roles/permissions, but policies are the enforcement point. |
| **API resources as the single truth**    | Eloquent API Resources transform models for both Inertia pages and any future Sanctum API consumers. No ad-hoc arrays in controllers.                                                       |
| **Form Request validation**              | All validation lives in dedicated request classes, never inline in controllers.                                                                                                             |
| **Explicit task state machine**          | A small, documented set of task states with validated transitions (simpler than v2's 8-state machine, but structured — not free-form status_id).                                            |
| **Jobs/Events/Listeners for async work** | v2 had none. Add them for notifications, activity logging, and heavy calculations so HTTP requests stay fast.                                                                               |
| **Feature-based frontend**               | Organize `resources/js` by domain module (projects, tasks, hr, settings) rather than a flat component bucket.                                                                               |
| **Type-safe route clients**              | Keep Wayfinder-generated `@/actions` and `@/routes` as the only way the frontend hits Laravel. No hardcoded URL strings in components.                                                      |
| **Optimistic UI where cheap**            | Task reorder, status toggles, and title edits update locally first, roll back on error.                                                                                                     |

---

## 2. Technology Stack (keep existing)

| Layer     | Choice (already in composer.json / package.json) |
| --------- | ------------------------------------------------ |
| Backend   | Laravel 13, PHP 8.3+                             |
| SPA       | Inertia.js v3 + React 19 + TypeScript            |
| Bundler   | Vite (`voidzero-dev/vite-plus-core`)             |
| Auth      | Fortify (web + 2FA), Sanctum (API tokens)        |
| RBAC      | spatie/laravel-permission                        |
| Styling   | Tailwind CSS v4, shadcn/ui (Radix primitives)    |
| Charts    | Recharts                                         |
| Tables    | TanStack Table v9                                |
| Drag-drop | @dnd-kit                                         |
| Rich text | Tiptap v3                                        |
| Date      | dayjs                                            |
| Toasts    | sonner                                           |

No dependency changes without explicit user approval.

---

## 3. Domain Modules & Boundaries

Each module owns its models, migrations, policies, services, resources, form requests, controllers, routes, and frontend feature folder. Modules communicate only through public service interfaces or Eloquent relationships — never by reaching into another module's service internals.

### 3.1 Identity (Auth & RBAC)

- Models: `User`, `Department`, `DepartmentUser` (pivot)
- Provided by spatie: `Role`, `Permission`, `RolePermission`, `UserRole`
- Responsibilities: authentication, 2FA, passkeys, profile, roles/permissions assignment, department membership
- Frontend: `resources/js/features/identity/` (profile, security, appearance, user management)

### 3.2 Projects

- Models: `Project`, `ProjectMember`, `Epic`, `Sprint`
- Responsibilities: project CRUD, membership, epics/sprints as containers for tasks
- Frontend: `resources/js/features/projects/`

### 3.3 Tasks (core)

- Models: `Task`, `TaskStatus`, `TaskLabel`/`Label`, `TaskDependency`, `TaskComment`, `TimeEntry`
- Responsibilities: task CRUD, state machine, ordering (LexoRank), subtasks (self-referential `parent_id`), comments, time tracking, dependencies
- Frontend: `resources/js/features/tasks/` (kanban board, list, show, task card, timer)

### 3.4 HR / Attendance

- Models: `Employee`, `Shift`, `EmployeeShiftAssignment`, `Attendance`, `LeaveType`, `LeaveRequest`, `LeaveBalance`
- Responsibilities: employee directory, shift scheduling, clock-in/out, leave requests & approval, balances
- Frontend: `resources/js/features/hr/`

### 3.5 Platform

- Models: `CompanySetting`, `ActivityLog`
- Responsibilities: site-wide configuration, immutable audit trail
- Frontend: `resources/js/features/platform/` (settings, activity log)

---

## 4. Backend Architecture (Layered)

### 4.1 Directory structure (new)

```
app/
├── Actions/                 # Fortify actions (keep, untouched)
├── Concerns/                # PasswordValidationRules, ProfileValidationRules (keep)
├── Enums/                   # NEW: TaskStatusCategory, TaskPriority, LeaveStatus, AttendanceStatus
├── Events/                  # NEW: TaskStatusChanged, TimeEntryStarted, LeaveRequested, ...
├── Exceptions/              # NEW: custom domain exceptions
├── Http/
│   ├── Controllers/
│   │   ├── Admin/           # thin, one per domain resource
│   │   ├── Settings/
│   │   └── Api/             # NEW: Sanctum-tokened API controllers (mirrors Admin)
│   ├── Middleware/          # EnsureUserIsActive, HandleAppearance, HandleInertiaRequests
│   └── Requests/            # Form Requests
│       ├── Admin/           # per-action validation (TaskStoreRequest, TaskUpdateRequest, ...)
│       ├── Api/             # API request validation
│       └── Settings/
├── Jobs/                    # NEW: SendNotification, RecalculateWorkload, ...
├── Listeners/               # NEW: log activity on domain events
├── Mail/                    # NEW: notification mailables
├── Models/                  # existing 20 models + new Enums usage
├── Notifications/           # NEW: database + mail channels
├── Policies/                # NEW: UserPolicy, ProjectPolicy, TaskPolicy, ...
├── Providers/               # AuthServiceProvider (register policies), EventServiceProvider
├── Resources/               # NEW: API resources (TaskResource, ProjectResource, ...)
├── Services/                # NEW: one service per domain (ProjectService, TaskService, ...)
│   ├── TaskService.php
│   ├── ProjectService.php
│   ├── TimeTrackingService.php
│   ├── LeaveService.php
│   └── IdentityService.php
└── Traits/                  # NEW: HasActivityLog, HasRoles (convenience)
```

### 4.2 Layer responsibilities

**Models (Eloquent)** — DB schema, relationships, scopes, accessors, casts. No business logic beyond model validity. No HTTP concerns.

**Enums** — PHP backed enums for closed vocabularies (task priority, leave status, attendance status). Replaces raw string literals.

**Policies** — `UserPolicy`, `ProjectPolicy`, `TaskPolicy`, `TimeEntryPolicy`, `LeavePolicy`, etc. Each defines `view`, `create`, `update`, `delete`, and domain-specific abilities (`startTimer`, `approveLeave`, `reorder`). Controller calls `$this->authorize('update', $task)`; Gate handles the rest. Super-admin bypass handled in policy or a global `before` callback.

**Form Requests** — Validation + authorization hook (`authorize()` returns true since policies handle it). One request per controller action that accepts input.

**Services** — Business logic. `TaskService::createTask(array $data, User $user)` handles default status, LexoRank, seeding related rows, dispatching events. Controllers call services, never query builders for domain logic.

**Resources** — `TaskResource`, `ProjectResource`, `TimeEntryResource`, etc. Transform models to JSON. Used by both API controllers and Inertia page controllers (via `Inertia::render('page', ['task' => new TaskResource($task)])`).

**Events/Listeners/Jobs/Notifications** — Async and side-effect wiring. `TaskStatusChanged` → listener writes `ActivityLog`, job sends notification. Keeps controllers fast.

**Controllers** — Thin. Validate via Form Request, call Service, return Resource/Inertia response. Max ~30 lines per method.

### 4.3 Task state machine (new, cleaner than v2)

States (`TaskStatus.category`): `backlog`, `todo`, `in_progress`, `blocked`, `in_review`, `done`, `cancelled`.

Valid transitions (per task type, configured via `task_statuses` table + `allowed_transitions` JSON column):

- backlog → todo, cancelled
- todo → in_progress, blocked, cancelled
- in_progress → blocked, in_review, done, cancelled
- blocked → in_progress, cancelled
- in_review → in_progress, done, cancelled, rejected→backlog (reopen)
- done → (terminal)
- cancelled → (terminal)

Enforced in `TaskPolicy`/service via `isValidTransition($from, $to)`. Terminal states stop running timers.

---

## 5. Routes

### 5.1 Web (`routes/web.php`) — Inertia pages

Keep `auth`, `verified`, `active` middleware. Add `can:` policy checks inside controllers (not middleware, so page-level 403s render nicely).

```
GET    /                              welcome
GET    /dashboard                     dashboard (auth, verified)

admin.* (auth, verified, active):
  dashboard
  projects.*          index, show, create(store), edit(update), destroy
  tasks.*             index, show, create(store), edit(update), destroy, reorder
  tasks/{task}/comments.*  store, destroy
  time-entries.*      start, stop, index
  employees.*         index, show, store, update, destroy
  attendance.*        index, check-in, check-out
  leaves.*            index, store, approve, reject, types
  shifts.*            index, show, store, update, destroy, assign

settings.* (auth):
  profile, security, password, appearance
```

### 5.2 API (`routes/api.php`) — NEW, Sanctum-protected

Full resource mirror for frontend + future mobile/third-party clients:

```
api.v1.projects     index, show, store, update, destroy
api.v1.tasks        index, show, store, update, destroy, reorder
api.v1.time-entries start, stop, index
api.v1.leaves       index, store, approve, reject
api.v1.employees    index, show, store, update, destroy
api.v1.attendance   index, check-in, check-out
api.v1.me           profile (auth:sanctum)
```

Middleware: `auth:sanctum`, `active`, `throttle:api`. Versioned as `v1` from day one.

---

## 6. Frontend Architecture

```
resources/js/
├── app.tsx
├── actions/           # Wayfinder-generated (controllers) — DO NOT EDIT
├── routes/            # Wayfinder-generated (named routes) — DO NOT EDIT
├── features/          # NEW: one folder per domain module
│   ├── identity/
│   │   ├── pages/
│   │   ├── components/
│   │   └── api.ts       # thin wrappers over @/actions if needed
│   ├── projects/
│   ├── tasks/
│   ├── hr/
│   └── platform/
├── components/
│   ├── ui/            # shadcn/ui base (keep)
│   ├── layout/        # AppHeader, AppSidebar, GuestLayout, AppLayout
│   └── shared/        # cross-feature atoms (StatusBadge, PriorityBadge, UserAvatar)
├── hooks/             # NEW: useInertiaForm, useTimer, useOptimisticUpdate, ...
├── lib/               # utils, cn(), validators
├── types/             # existing TS types, keep aligned with PHP Resources
├── wayfinder/         # generated (gitignored)
└── lib/
```

### 6.1 Conventions

- Pages live under `features/<module>/pages/` and are registered in `routes/index.ts` (Inertia `resolve` + `name`).
- Components under `features/<module>/components/` unless truly shared → `components/shared/`.
- All data fetching via Wayfinder actions (`@/actions/admin/...`) or API (`@/actions/api/...`). No `fetch('...')` strings.
- Form state via `@inertiajs/react` `useForm` with zod-ish client validation (keep simple: inline validation rules mirroring PHP Form Requests).
- Optimistic updates for: task drag-reorder, status toggle, title inline-edit. Roll back via `router.get()` on error.

### 6.2 Type safety

Keep `types/` in sync with API Resources. When a PHP Resource changes, update the matching TS interface manually (no codegen yet — revisit if drift becomes painful).

---

## 7. Data Model (adjustments to existing migrations)

No table deletions. Add/refine:

| Table           | Change                                                                                                                                                                           |
| --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `task_statuses` | Add `category` enum (backlog/todo/in_progress/blocked/in_review/done/cancelled), `is_default`, `allowed_transitions` JSON, `color`                                               |
| `tasks`         | Add `type` (task/bug/subtask — already), `identifier` (project-scoped sequential code like `PRJ-101`), `rank` (LexoRank — already), `due_date`, `story_points`, `estimate_hours` |
| `task_labels`   | rename to `labels` (global labels) + `task_label` pivot, OR keep `task_labels` with `project_id` scope                                                                           |
| `time_entries`  | add `user_id` (already?), `duration` seconds, `started_at`, `stopped_at`                                                                                                         |
| `users`         | keep profile fields, add `avatar` nullable                                                                                                                                       |

Keep `LexoRankService` — it's good and already wired. Keep `ProjectStatusSeederService`.

---

## 8. Implementation Phases

### Phase 0 — Foundation (no feature changes)

1. Create `app/Enums/`, `app/Policies/`, `app/Resources/`, `app/Services/`, `app/Events/`, `app/Listeners/`, `app/Jobs/`, `app/Notifications/`, `app/Exceptions/`, `app/Http/Requests/Api/`, `app/Http/Controllers/Api/`.
2. Register `AuthServiceProvider` policies + `EventServiceProvider` mappings.
3. Add `routes/api.php` with Sanctum middleware group.
4. Write `TaskStatus` migration additions (`category`, `allowed_transitions`, `color`).
5. Seed default statuses per project via `ProjectStatusSeederService` (already exists — extend).

### Phase 1 — Tasks module (core)

1. `TaskPolicy`, `TaskService`, `TaskResource`, `TaskStoreRequest`, `TaskUpdateRequest`.
2. `TaskController` (Admin) refactored thin; `Api\TaskController` mirror.
3. Task state machine + transition validation.
4. LexoRank reorder endpoint (keep existing logic, move into service).
5. Frontend: tasks feature folder, kanban board, task show, list page, timer UI.
6. Tests: feature tests for task create/update/reorder/state transition + policy unit tests.

### Phase 2 — Projects, Time Tracking

1. `ProjectService`, `ProjectResource`, `ProjectPolicy`; project CRUD + members.
2. `TimeTrackingService` (start/stop, ownership check, duration).
3. Frontend: project index/show, time-entry controls on task show.
4. Tests.

### Phase 3 — HR / Attendance / Leaves

1. `EmployeeService`, `LeaveService`, `AttendanceService` + policies/resources/requests.
2. Frontend: employee directory, clock-in/out, leave request + approve/reject, balances.
3. Tests.

### Phase 4 — Platform + Polish

1. `CompanySetting` CRUD, `ActivityLog` listener wiring on all domain events.
2. Notifications (database channel + mail) via jobs.
3. Optimistic UI + toast notifications (sonner).
4. Full test suite run, Pint, PHPStan.

### Phase 5 — API hardening (optional)

1. Sanctum token issuance via Fortify/Laravel Sanctum personal access tokens.
2. API versioning middleware, rate limiting.
3. API documentation endpoints (openapi optional).

---

## 9. What I Will NOT Do (boundaries)

- **Do not touch `VASP_CRM_V2`** — no reads for implementation patterns, no writes, no imports.
- **Do not add multi-tenancy** — single-tenant only.
- **Do not change installed dependencies** (composer/npm) without user approval.
- **Do not rewrite working UI just for aesthetics** — only restructure where it serves the feature-based architecture.
- **Do not delete existing migrations** — only add new ones.

---

## 10. Definition of Done

- [ ] All domain modules have: Policy, Service, Resource, Form Request(s), Controller (web + API), routes.
- [ ] Controllers ≤ 30 lines per method; no raw Eloquent domain logic in controllers.
- [ ] Task state transitions enforced and tested.
- [ ] LexoRank reorder works end-to-end (drag-drop → API → DB).
- [ ] Frontend feature folders match backend modules; no hardcoded URLs.
- [ ] `php artisan test` passes; `vendor/bin/pint` clean; `phpstan` passes.
- [ ] `docs/REDESIGN_PLAN.md` kept in sync with implemented state.

---

Next step: Phase 0 scaffolding. If you approve this plan, I'll start creating the directory structure, enums, policies, services, and API routes.
