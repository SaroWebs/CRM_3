# Architecture Document: CRM Dashboard v1

## System Architecture

### Layered Architecture

```
+-------------------------------------+
|         Presentation Layer           |
|  (React + Tailwind + Inertia.js)     |
+--------------------------------------+
                |
+---------------+----------------------+
|         Application Layer            |
|  (Laravel PHP + Inertia.js Server)   |
+--------------------------------------+
                |
+---------------+----------------------+
|          Data Layer                  |
|  (Eloquent ORM + Database)           |
+-------------------------------------+
```

### Component Hierarchy

#### 1. Root Layout (app-shell.tsx)

- Provides page container with sidebar and header
- Handles theme (light/dark) toggling
- Manages responsive sidebar state

#### 2. Top Navbar (top-navbar.tsx)

- Fixed positioning, z-index 50
- Logo container (left)
- Megamenu trigger (center)
- User menu (right)
- Mobile hamburger button

#### 3. Megamenu (megamenu.tsx)

- Dropdown triggered from navbar
- 6 columns organized by domain
- Each column has:
    - Section header
    - Nav links with icons
    - Dividers between sections

#### 4. Dashboard Grid (dashboard-grid.tsx)

- CSS Grid layout with auto-rows-min
- Gap: 4px base, 8px gutters
- Two columns on lg+, one on sm
- Responsive reflow at breakpoints

#### 5. Component Cards (chart-card.tsx, stats-card.tsx, etc.)

- Consistent card styling
- Rounded corners (radius-sm)
- Border with sidebar-border color
- Hover lift effect (shadow-md)

#### 6. Charts Component (charts-section.tsx)

- Recharts wrapper component
- Grid of 2-3 charts per row
- Hover tooltips enabled
- Legend display

#### 7. Sliders/Filters (filter-slider.tsx)

- Range slider inputs
- Debounced filter changes
- Accessible labels

#### 8. Parallax Layer (parallax-section.tsx)

- Container with transform-style preserve-3d
- Multiple layer divs with different speeds
- Mouse move event handler for parallax effect
- prefers-reduced-motion check

#### 9. Kanban Board (kanban-board.tsx)

- @dnd-kit/core integration
- 4 columns: To Do, In Progress, Review, Done
- Each column has header and task list
- Drag handle on each task card
- Smooth drag animation

#### 10. Data Table (data-table.tsx)

- TanStack React Table v9
- Client-side or server-side data
- Sorting, filtering, global search
- Pagination component
- Row selection checkboxes

#### 11. Sidebar (app-sidebar.tsx)

- Inset variant, collapsible to icons
- SidebarHeader with logo
- SidebarContent with NavMain groups
- NavMain items organized by domain
- SidebarFooter with nav links and user menu

#### 12. NavMain (nav-main.tsx)

- SidebarGroup with label
- SidebarMenu containing items
- SidebarMenuItem with isActive detection
- Link to route with prefetch

#### 13. User Profile (nav-user.tsx)

- Avatar with initials
- Dropdown with notifications
- Profile link and logout

## Data Flow

### Server-Side (Laravel + Inertia.js)

- Routes defined in resources/js/routes/
- Controllers return data via Inertia.js
- Server-side validation
- API resources for consistent serialization

### Client-Side (React + Inertia.js)

- useInertia() hook for data fetching
- useLoaderData() for route data
- useAction() for mutations
- Loading and error state handling

### State Management

- Local React state (useState, useReducer)
- URL state (useSearchParams, useLocation)
- Inertia-preserved state across navigation

## API Endpoints (Planned)

| Endpoint         | Method | Description                               |
| ---------------- | ------ | ----------------------------------------- |
| /admin/dashboard | GET    | Dashboard data with stats and charts data |
| /admin/kanban    | GET    | Kanban board data (tasks per column)      |
| /admin/charts    | GET    | Chart data for all chart types            |
| /admin/filters   | GET    | Active filter state                       |

## State Management Details

### useDashboardStore (if using Zustand/Jotai)

- Chart data state
- Filter values
- Active tab
- Modal open/close state

### Inertia Preserved

- User preferences (sidebar state, theme)
- Last viewed page
- Form state on navigation

## Error Handling

### Client-Side

- Boundary error components
- Loading skeletons
- Error boundaries around critical components
- Toast notifications for failures

### Server-Side

- Laravel validation errors
- Inertia.js error passing
- Graceful degradation

## Performance Considerations

### Initial Load

- Code splitting per page
- Lazy loading images and components
- Critical CSS inlined
- Font display strategy (swap)

### Runtime

- Debounced resize handlers
- Throttled scroll events
- Memoized computations (useMemo)
- Virtualization for long lists

### Network

- Inertia.js reduces full page reloads
- Axios interceptors for error handling
- Request/response caching where appropriate

## Accessibility (a11y)

#### Color Contrast

- All text vs. background meets WCAG AA (4.5:1 minimum)
- Large text meets WCAG AAA (3:1)
- UI components have 3:1 minimum

#### Keyboard Navigation

- Tab order logical and complete
- Focus visible indicators
- Escape key closes modals/dropdowns
- Arrow navigation in Kanban columns

#### Screen Reader

- Semantic HTML structure
- ARIA labels on interactive elements
- Descriptive alt text on icons
- Landmark regions (nav, main, aside, section)

#### Reduced Motion

- prefers-reduced-motion media query
- Disable parallax effect when enabled
- Subtle transitions only (200ms max)
- Instant state changes for core interactions
