# Product Requirements Document: CRM Dashboard v1

## Product Vision

Redesign the CRM dashboard to provide a modern, intuitive, and visually appealing interface that helps users efficiently manage customer relationships, sales pipelines, and business operations with enhanced visualizations and streamlined navigation.

## Target Audience

- CRM managers and supervisors
- Sales teams
- Operations teams
- HR and finance personnel
- System administrators

## User Stories

### 1. Dashboard Overview

- **US-001**: As a CRM manager, I want to see a comprehensive dashboard overview with key metrics so I can quickly assess business health.
- **US-002**: As a user, I want the dashboard to adapt to light and dark mode so I can work comfortably in any environment.

### 2. Navigation & Megamenu

- **US-003**: As a user, I want a classic top navigation bar with an organized megamenu so I can find sections quickly.
- **US-004**: As a user, I want the megamenu to be responsive so it works on mobile and desktop.
- **US-005**: As a user, I want search functionality in the megamenu so I can find specific pages.

### 3. Charts & Visualizations

- **US-006**: As a sales analyst, I want to see revenue trends over time so I can identify patterns.
- **US-007**: As a operations manager, I want to see task distribution by status so I can allocate resources.
- **US-008**: As a manager, I want interactive charts with tooltips so I can explore data details.

### 4. Interactive Controls

- **US-009**: As a user, I want filter sliders so I can customize what data is displayed.
- **US-010**: As a project manager, I want a Kanban board so I can visualize workflow progress.
- **US-011**: As a data entry operator, I want to sort and filter data tables so I can find specific records.

### 5. User Experience

- **US-012**: As a user, I want the interface to feel responsive with smooth animations so interactions feel natural.
- **US-013**: As an accessibility-conscious user, I want sufficient color contrast so I can read content easily.
- **US-014**: As a power user, I want keyboard shortcuts and efficient navigation so I can work faster.

## Functional Requirements

| ID     | Requirement                                    | Priority |
| ------ | ---------------------------------------------- | -------- |
| FR-001 | Top navbar with fixed positioning              | High     |
| FR-002 | Megamenu with 6 organized columns              | High     |
| FR-003 | Dashboard grid with 2-column layout on desktop | High     |
| FR-004 | 5 chart types using Recharts                   | High     |
| FR-005 | Horizontal range sliders for filtering         | Medium   |
| FR-006 | Kanban board with drag-and-drop                | Medium   |
| FR-007 | Data table with sorting and pagination         | Medium   |
| FR-008 | Parallax effect on hero/dashboard section      | Low      |
| FR-009 | Responsive design (mobile-first)               | High     |
| FR-010 | Light and dark mode support                    | High     |

## Non-Functional Requirements

| ID      | Requirement     | Target                                            |
| ------- | --------------- | ------------------------------------------------- |
| NFR-001 | Performance     | < 2s Time to First Paint                          |
| NFR-002 | Accessibility   | WCAG AA color contrast                            |
| NFR-003 | Responsiveness  | Mobile-first, works on 320px-1440px               |
| NFR-004 | Browser Support | Chrome, Firefox, Safari, Edge (latest 2 versions) |
| NFR-005 | SEO             | Server-rendered via Inertia.js/Laravel            |
| NFR-006 | Maintainability | Tailwind config, typed TypeScript                 |

## Color Specifications

### Primary Palette (20% usage)

- **Teal Primary**: `oklch(0.547 0.241 184.5)`
- Teal-50: `oklch(0.985 0.125 184.5)` (lightest)
- Teal-100: `oklch(0.962 0.138 185.9)`
- Teal-500: `oklch(0.547 0.241 184.5)` (main)
- Teal-900: `oklch(0.274 0.172 187.4)` (darkest)

### Secondary Palette (10% usage)

- **Red Accent**: `oklch(0.577 0.245 27.325)`
- Red-50: `oklch(0.985 0.15 25.55)`
- Red-100: `oklch(0.972 0.162 27.26)`
- Red-500: `oklch(0.577 0.245 27.325)` (main)
- Red-900: `oklch(0.445 0.223 30.5)` (darkest)

### Neutral Palette (70% usage - background)

- **White**: `oklch(1 0 0)`
- **Light Gray**: `oklch(0.97 0 0)`
- **Medium Gray**: `oklch(0.922 0 0)`
- **Dark Gray**: `oklch(0.556 0 0)` (text)
- **Darkest Gray**: `oklch(0.205 0 0)` (borders, sidebar)

### Dark Mode Adjustments

- Background: `oklch(0.145 0 0)`
- Card: `oklch(0.145 0 0)`
- Text: `oklch(0.985 0 0)`
- Muted: `oklch(0.708 0 0)`
- Borders: `oklch(0.269 0 0)`

## Component Specifications

### 1. Top Navbar

- Height: 64px (fixed)
- Max-width: 100%
- Z-index: 50
- Search: 24px height input
- Logo: 40px width, aspect-square

### 2. Megamenu Columns

- Number of columns: 6
- Column titles: Organization, Work Management, HR & Attendance, Finance, CRM, System
- Links per column: 3-5 per column
- Hover background: Teal-50 (light) / Teal-900 (dark)
- Active state: Teal-100 with teal-500 text

### 3. Dashboard Grid

- Gap: 4px vertical, 8px horizontal
- Card radius: radius-sm (0.4375rem)
- Card border: 1px solid sidebar-border
- Grid template: `repeat(auto-fit, minmax(300px, 1fr))` for auto-flow

### 4. Charts

- Recharts Width: 100% height: 250px (or responsive)
- Chart types: Bar, Line, Area, Pie, Radar
- Tooltip: background foreground, rounded corners
- Legend: bottom position, scrollable

### 5. Sliders/Filter

- Height: 32px
- Track height: 4px
- Thumb: 20px diameter, border-radius-full
- Thumb bg: primary color (teal)
- Focus ring: 2px primary-foreground

### 6. Kanban Board

- Column width: 250px min
- Card height: auto, max 180px
- Drag handle: 8px width on left
- Column colors: teal-100, red-100, amber-100, green-100
- Swimlanes: To Do, In Progress, Review, Done

### 7. Data Tables

- Column definitions: dynamic via TanStack
- Pagination options: 10, 25, 50, 100 rows
- Sort icon: up/down arrow
- Filter: global search in header
- Responsive: stack columns below on sm

### 8. Parallax Effect

- Layer speed ratios: 0.2, 0.4, 0.6, 0.8
- Mouse threshold: 5px minimum movement
- Reduced motion: disable entirely
- Container: min-height 400px, max-height 600px

## API Requirements

### Server Endpoints

| Route                | Method | Params | Response                                                           |
| -------------------- | ------ | ------ | ------------------------------------------------------------------ |
| `/admin/dashboard`   | GET    | None   | `{ stats: DashboardStats, charts: ChartData, kanban: KanbanData }` |
| `/admin/kanban`      | GET    | None   | `{ columns: KanbanColumn[] }`                                      |
| `/admin/charts-data` | GET    | None   | `{ bar, line, area, pie, radar: ChartDataset[] }`                  |

### DashboardStats Interface

```typescript
export interface DashboardStats {
    users: number;
    departments: number;
    projects: number;
    tasks: number;
}
```

### Chart Dataset Types

- Bar: labels, data, backgroundColor, borderColor
- Line: labels, data, stroke, fill, tension
- Area: labels, data, backgroundColor, tension
- Pie: labels, data, backgroundColor
- Radar: labels, data, options (scaleMin/Max)

## Success Criteria

### Visual Design

- [ ] Color palette applied consistently (teal 20%, red 10%, neutral 70%)
- [ ] Light/dark mode transition smooth
- [ ] All components respect `prefers-reduced-motion`
- [ ] Color contrast meets WCAG AA (4.5:1 minimum)

### Functional

- [ ] Dashboard loads within 2 seconds
- [ ] Charts render with correct data
- [ ] Kanban drag-and-drop works without errors
- [ ] Data table sorting and filtering functional
- [ ] Mobile layout reflows correctly at 375px, 768px, 1024px

### Technical

- [ ] TypeScript types complete with no errors
- [ ] Tailwind CSS builds without warnings
- [ ] No console errors on dashboard page load
- [ ] All routes properly defined in Inertia.js
- [ ] Server-side rendering works for SEO

### Accessibility

- [ ] Focus visible on all interactive elements
- [ ] ARIA labels on megamenu and complex widgets
- [ ] Keyboard navigation: Tab, Arrow keys in Kanban, Enter to select
- [ ] Alt text on all decorative icons
- [ ] Skip navigation link for screen readers

## Timeline & Milestones

| Milestone                     | Target Date | Deliverables                        |
| ----------------------------- | ----------- | ----------------------------------- |
| M-01: Design mockups approved | Week 1      | Figma/Sketch mockups, color palette |
| M-02: Core layout implemented | Week 2      | Navbar, megamenu, dashboard grid    |
| M-03: Charts integration      | Week 3      | All 5 chart types working           |
| M-04: Interactive components  | Week 4      | Sliders, Kanban, data tables        |
| M-05: Accessibility audit     | Week 5      | WCAG compliance report, fixes       |
| M-06: Cross-browser testing   | Week 6      | Bug fixes, performance optimization |
| M-07: Production launch       | Week 8      | Live deployment, monitoring         |

## Open Questions & Decisions

1. **Chart data source**: Should charts pull from Laravel APIs or use static demo data initially?
2. **Kanban data**: What task data model maps to Kanban columns? (tasks with status field?)
3. **Slider range**: What are the min/max values for filter sliders? (0-100%, dates, counts?)
4. **Parallax intensity**: Should parallax be subtle (0.1x) or more pronounced (0.5x)?
5. **Table server-side**: Will data tables use server-side paging/sorting or client-side?
6. **Mobile breakpoint**: Should the dashboard grid become full-width single column below 640px or 768px?
7. **Search implementation**: What searches in the megamenu? Route names only or full-text?

## Glossary

- **Inertia.js**: Laravel + React integration for SPA-like experience without full page reloads
- **Recharts**: React charting library using D3 shape generators
- **TanStack Table**: Headless table UI for React, handles sorting/filtering/pagination logic
- **@dnd-kit**: Drag-and-drop library for React, accessible and performant
- **Tailwind CSS**: Utility-first CSS framework for rapid UI development
- **OKLCH**: OK Lab Lightness Chroma Hue color space (perceptually uniform)
