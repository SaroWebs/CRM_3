# Redesign Plan: CRM Dashboard v1

## Overview

Redesign the CRM dashboard with a modern layout featuring a top navigation bar with megamenu, enhanced color scheme using teal (20%), red (10%), and neutral gray/white (70%), and integrated components including charts, sliders, parallax effects, Kanban boards, and data tables.

## Core Directives

- **Color Scheme**: Primary = teal (20%), Secondary = red (10%), Background/Neutral = 70% white/gray/black combination
- **Layout**: Classic top navbar with megamenu design
- **No implementation** - This is a planning/design phase only

## Color Palette Specification

| Usage            | Color            | OKLCH Specification                              |
| ---------------- | ---------------- | ------------------------------------------------ |
| Primary (20%)    | Teal             | oklch(0.547 0.241 184.5) - Teal primary accent   |
| Secondary (10%)  | Red              | oklch(0.577 0.245 27.325) - Red accent           |
| Background (70%) | White/Gray blend | oklch(1 0 0) for light, oklch(0.97 0 0) for gray |
| Text             | Dark Gray        | oklch(0.145 0 0)                                 |
| Muted Text       | Medium Gray      | oklch(0.556 0 0)                                 |

## Component Specifications

### 1. Top Navbar (Megamenu)

- Fixed position at top of viewport
- Logo on left side
- Megamenu dropdown with organized columns
- Search bar integration
- User profile menu on right
- Responsive: collapses to hamburger menu on mobile

### 2. Dashboard Grid Layout

- Two-column grid on desktop (lg+)
- Single column on mobile (sm)
- Card-based sections with rounded corners
- Consistent spacing (4px base grid)

### 3. Integrated Components

#### Charts

- Recharts integration
- 4-6 chart types: line, bar, area, pie, radar
- Hover effects and tooltips
- Responsive sizing

#### Sliders

- Horizontal range sliders
- Filter controls for charts
- Touch-friendly on mobile

#### Parallax Effect

- Background parallax on hero/dashboard section
- Subtle motion (0.2-0.3x speed)
- Respects reduced-motion preference

#### Kanban Board

- Column-based task organization
- Drag-and-drop (using @dnd-kit/core)
- Card with title, description, due date
- Multiple columns (To Do, In Progress, Review, Done)

#### Data Tables

- TanStack React Table integration
- Sorting, filtering, pagination
- Responsive column stacking
- Row selection capability

## Navigation Architecture

### Megamenu Structure

```
Main Navigation (Top Navbar)
+-- Logo
+-- Megamenu Columns:
|   +-- Organization (Departments, Employees)
|   +-- Work Management (Projects, Tasks, My Tasks)
|   +-- HR & Attendance (Attendance, Leave Management, Shifts)
|   +-- Finance (Payroll, Expenses)
|   +-- CRM (Clients, Sales Pipeline, Tickets)
|   +-- System (Roles & Permissions, Settings, Activity Log)
+-- User Profile (avatar, notifications, logout)
```

## Technical Architecture

### Stack

- **Laravel** (PHP backend) with Inertia.js
- **React 19** + TypeScript
- **Tailwind CSS** v4 (utility-first)
- **Vite** build tool
- **Recharts** for charts
- **@dnd-kit** for drag-and-drop (Kanban)
- **TanStack React Table** for data tables

### State Management

- Inertia.js server-side data passing
- React hooks for local state
- URL route definitions via type-safe routes

### Styling Approach

- Tailwind CSS v3 + v4 compatibility
- Custom color variables in tailwind.config.js
- Component-based UI with shadcn/ui primitives
- Dark mode support via prefers-color-scheme

### Key Files to Modify/Create

1. resources/css/app.css - Color variable updates
2. resources/js/types/dashboard.ts - Dashboard stats typings
3. resources/js/pages/dashboard.tsx - Main dashboard component
4. resources/js/routes/admin/index.ts - Route definitions
5. resources/js/components/nav-main.tsx - Navigation update
6. resources/js/components/app-sidebar.tsx - Sidebar with megamenu
7. tailwind.config.ts - Custom color palette configuration

## Success Metrics

- Visual consistency across light/dark modes
- Mobile-responsive design (all components)
- Accessibility compliance (WCAG AA color contrast)
- Performance: < 2s initial load, < 100ms interaction latency
- All 5 component types functional (charts, sliders, parallax, kanban, tables)
