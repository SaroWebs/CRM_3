# Design Specification: CRM Dashboard v1

## Color Design System

### OKLCH Color Palette

All colors use the OKLCH (OK Lab Lightness Chroma Hue) color space for perceptually uniform, consistent theming across light and dark modes.

### Primary Palette (20% usage - Teal)

- **Teal-50**: `oklch(0.985 0.125 184.5)` - Used for subtle highlights, hover states
- **Teal-100**: `oklch(0.962 0.138 185.9)` - Used for light backgrounds, active states
- **Teal-500**: `oklch(0.547 0.241 184.5)` - **Primary main color** - Used for nav links, accents, active states (20% of UI)
- **Teal-900**: `oklch(0.274 0.172 187.4)` - Used for dark mode headers, deep emphasis

### Secondary Palette (10% usage - Red)

- **Red-50**: `oklch(0.985 0.15 25.55)` - Used for subtle error states, light highlights
- **Red-100**: `oklch(0.972 0.162 27.26)` - Used for light error backgrounds
- **Red-500**: `oklch(0.577 0.245 27.325)` - **Secondary main color** - Used for accent buttons, error states (10% of UI)
- **Red-900**: `oklch(0.445 0.223 30.5)` - Used for dark mode error headers

### Neutral Palette (70% usage - Background/Background elements)

- **White**: `oklch(1 0 0)` - Background, cards (light mode)
- **Light Gray**: `oklch(0.97 0 0)` - Surfaces, card backgrounds (light mode)
- **Medium Gray**: `oklch(0.922 0 0)` - Borders, dividers, disabled states
- **Dark Gray**: `oklch(0.556 0 0)` - Primary text color (light mode)
- **Darkest Gray**: `oklch(0.205 0 0)` - Sidebar borders, subtle dividers (light mode)

### Dark Mode Adjustments

- **Background**: `oklch(0.145 0 0)`
- **Card**: `oklch(0.145 0 0)`
- **Text**: `oklch(0.985 0 0)`
- **Muted**: `oklch(0.708 0 0)`
- **Borders**: `oklch(0.269 0 0)`

## Typography

- **Font Family**: `Instrument Sans`, ui-sans-serif, system-ui, sans-serif
- **Base Size**: 1rem (16px)
- **Heading Scale**:
    - h1: 2rem (32px), font-bold
    - h2: 1.5rem (24px), font-semibold
    - h3: 1.25rem (20px), font-medium
    - h4: 1.125rem (18px), font-medium
- **Line Height**: 1.5 (base), 1.3 (headings)
- **Letter Tracking**: tighter for headers, normal for body

## Spacing System

- **Base Unit**: 4px (1 unit)
- **Scale**: 0, 1 (4px), 2 (8px), 3 (12px), 4 (16px), 5 (20px), 6 (24px), 8 (32px), 10 (40px)
- **Used for**: Padding, margins, gap between elements

## Component Design Guidelines

### 1. Top Navbar (Megamenu)

- **Height**: 64px fixed
- **Background**: Neutral-50 (light) / Neutral-900 (dark)
- **Text**: Dark Gray (light) / White (dark)
- **Border Bottom**: 1px solid Medium Gray
- **Z-index**: 50
- **Megamenu Columns**: 6 columns with titles
    - Organization, Work Management, HR & Attendance, Finance, CRM, System
- **Links per column**: 3-5 per column
- **Hover state**: Teal-50 (light) / Teal-900 (dark) background with teal-100 text
- **Active state**: Teal-100 background with teal-500 text
- **Search bar**: 24px height, teal-50 background, dark gray placeholder
- **User menu**: Right-aligned, avatar 40px diameter

### 2. Dashboard Grid

- **Layout**: 2-column on lg+, 1-column on sm
- **Gap**: 4px vertical, 8px horizontal (base unit scale 1 and 2)
- **Card radius**: radius-sm (0.4375rem)
- **Card border**: 1px solid Medium Gray / 1px solid Darkest Gray (dark)
- **Card background**: White (light) / Neutral-900 (dark)
- **Grid template**: `repeat(auto-fit, minmax(300px, 1fr))` for auto-flow
- **Aspect videos**: aspect-video with rounded-xl borders

### 3. Charts (Recharts)

- **Width**: 100% responsive
- **Height**: 250px (or responsive aspect ratio)
- **Chart types**: Bar, Line, Area, Pie, Radar
- **Tooltip**:
    - Background: Neutral-900 (dark) / Neutral-50 (dark)
    - Text: Neutral-100 (dark) / Dark Gray (light)
    - Border radius: 4px
    - Padding: 8px
- **Legend**: Bottom position, scrollable if needed
- **Colors**: Use teal-500 for primary datasets, red-500 for secondary, neutral grays for others
- **Respect prefers-reduced-motion**: Disable animations/transitions

### 4. Sliders/Filter Controls

- **Height**: 32px
- **Track height**: 4px
- **Track background**: Neutral-200 (light) / Neutral-800 (dark)
- **Track selected**: Teal-500 (primary)
- **Thumb**: 20px diameter, border-radius-full (circle)
- **Thumb background**: Teal-500 (primary)
- **Thumb border**: 2px solid White
- **Focus ring**: 2px teal-500
- **Disabled thumb**: Neutral-400 opacity
- **Minimum movement**: 5px before parallax responds

### 5. Kanban Board

- **Column width**: 250px minimum
- **Column colors** (background):
    - To Do: Teal-100
    - In Progress: Amber-100
    - Review: Yellow-100 (or Light Orange)
    - Done: Green-100
- **Card height**: Auto, max 180px
- **Card padding**: 8px horizontal, 12px vertical
- **Card background**: White (light) / Neutral-900 (dark)
- **Card border**: 1px solid Neutral-300 / 1px solid Neutral-700 (dark)
- **Drag handle**: 8px wide vertical bar on left edge
- **Swimlanes**: To Do, In Progress, Review, Done
- **Add column button**: Plus icon, teal-500 background

### 6. Data Tables (TanStack React Table)

- **Column definitions**: Dynamic via TanStack
- **Pagination options**: 10, 25, 50, 100 rows per page
- **Sort icon**: Up/down arrow, Medium Gray
- **Filter**: Global search in header row
- **Responsive**: Stack columns below on sm (768px)
- **Row selection**: Checkbox in first column
- **Row height**: 40px minimum
- **Header height**: 48px
- **Striped rows**: Neutral-50 (light) / Neutral-800/900 (25% opacity, dark)
- **Hover row**: Neutral-100 (light) / Neutral-800 (dark, 20% opacity)

### 7. Parallax Effect

- **Container**: Min-height 400px, max-height 600px
- **Layer speed ratios**: 0.2, 0.4, 0.6, 0.8 (slowest to fastest)
- **Mouse threshold**: 5px minimum movement before parallax starts
- **Reduced motion**: Disable entirely when prefers-reduced-motion is enabled
- **Layers**:
    - Layer 1 (speed 0.2): Furthest background, subtle movement
    - Layer 2 (speed 0.4): Mid-ground, moderate movement
    - Layer 3 (speed 0.6): Foreground elements, pronounced movement
    - Layer 4 (speed 0.8): Closest elements, most movement
- **Transition**: CSS transform `translateX()` and `translateY()` based on mouse position

### 8. Top Navbar (Classic)

- **Height**: 64px
- **Max-width**: 100%
- **Z-index**: 50
- **Background**: Neutral-50 (light) / Neutral-900 (dark)
- **Text**: Dark Gray (light) / White (dark)
- **Search**: 24px height input, teal-50 background
- **Logo**: 40px width, aspect-square
- **Megamenu trigger**: Center, 48px hit area
- **User menu**: Right-aligned, avatar 40px diameter
- **Mobile**: Hamburger menu, full-width dropdown

### 9. Megamenu Structure

- **Columns**: 6 organized by domain
    - Organization (Departments, Employees)
    - Work Management (Projects, Tasks, My Tasks)
    - HR & Attendance (Attendance, Leave Management, Shifts)
    - Finance (Payroll, Expenses)
    - CRM (Clients, Sales Pipeline, Tickets)
    - System (Roles & Permissions, Settings, Activity Log)
- **Links per column**: 3-5 per column
- **Hover background**: Teal-50 (light) / Teal-900 (dark)
- **Active state**: Teal-100 with teal-500 text
- **Divider**: 1px solid Medium Gray

### 10. Sidebar (Inset Collapsible)

- **Width**: 250px (expanded), 48px (collapsed icons only)
- **Background**: Neutral-50 (light) / Neutral-900 (dark)
- **Foreground**: Dark Gray (light) / White (dark)
- **Sidebar-primary**: Teal-500 accent
- **Collapsible to**: Icons only mode
- **Header**: Logo 40px width
- **Navigation groups**: Main, Organization, Work Management, HR & Attendance, Finance, CRM, System
- **Footer**: Nav links and user menu

### 11. User Profile (NavUser)

- **Avatar**: Initials, 32px diameter
- **Dropdown**: Slide-down from avatar
- **Options**: Profile, Notifications, Settings, Logout
- **Separator**: 1px solid Medium Gray

## Dark Mode Design

- Triggered by: `prefers-color-scheme: dark` CSS media query
- Manual toggle: Sun/moon icon in top navbar
- All color variables redefined in `:dark` class
- Smooth transition: 200ms on color scheme change
- All components must respect dark mode colors

## Accessibility (a11y) Design

- **Color contrast**: WCAG AA minimum 4.5:1 for normal text, 3:1 for large text
- **Focus visible**: 2px solid Teal-500 (or 3px for important elements)
- **Focus ring**: 2px width, blended with element color
- **Keyboard navigation**: Tab order logical and complete
- **Escape key**: Closes modals, dropdowns, popovers
- **ARIA labels**: On megamenu, complex widgets (kanban, tables)
- **Alt text**: On all decorative icons (lucide-react icons have accessible titles)
- **Skip link**: Hidden focusable link at top of page, hidden visually until focused
- **Reduced motion**:
    - Disable parallax effect entirely
    - Substitute transitions with instant state changes (200ms max)
    - No automatic carousels or scrolling
- **Text resize**: Content reflows up to 200% zoom without loss of functionality

## Responsive Breakpoints

- **320px**: Mobile, single column layout, hamburger menu
- **375px**: Small mobile (iPhone SE), full dashboard grid 1-column
- **768px**: Tablet, dashboard grid may start 2-column, megamenu transforms
- **1024px**: Small laptop, dashboard grid 2-column full
- **1440px**: Desktop, full 2-column dashboard, megamene 6 columns
- **1536px+**: Large desktop, no layout changes

## Design Tokens (Tailwind CSS v4)

All design tokens defined in `resources/css/app.css` root `:root` and `.dark` classes:

- `--background`, `--foreground`, `--card`, `--card-foreground`
- `--primary`, `--primary-foreground`
- `--secondary`, `--secondary-foreground`
- `--muted`, `--muted-foreground`
- `--accent`, `--accent-foreground`
- `--destructive`, `--destructive-foreground`
- `--border`, `--input`, `--ring`
- `--radius` (0.625rem / 10px)
- Sidebar-specific tokens: `--sidebar`, `--sidebar-foreground`, etc.

## Icon System

- **Library**: lucide-react
- **Size**: 20px default, 24px for navigation, 32px for avatars
- **Color**: CurrentColor (inherits from text color)
- **Accessibility**: All icons have visually hidden but screen reader accessible titles
- **Style**: Fill icons (not stroke) for consistency

## Layout Guidelines

- **Max-width**: 1440px for main content, full width for fluid sections
- **Container**: `max-w-7xl` (lg) with 1rem padding on sides
- **Grid gutters**: 4px vertical, 8px horizontal (base unit scale 1 and 2)
- **Spacing scale**: 0, 1 (4px), 2 (8px), 3 (12px), 4 (16px), 5 (20px), 6 (24px)
- **Shadows**:
    - `shadow-sm`: 1px 1px 2px 0 rgba(0,0,0,0.05)
    - `shadow`: 0 1px 3px 0 rgba(0,0,0,0.1), 0 1px 2px -1px rgba(0,0,0,0.1)
    - `shadow-md`: 0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.05)
    - `shadow-lg`: 0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -2px rgba(0,0,0,0.05)
