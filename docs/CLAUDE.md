# CLAUDE.md - CRM Dashboard Project

## Project Overview

CRM Dashboard v1 redesign with Laravel 11 + Inertia.js + React 19 + Tailwind CSS v4 integration. Classic top navbar with megamenu layout, charts, sliders, parallax effect, Kanban board, and data tables.

## Color Scheme

- **Primary (20%)**: Teal - `oklch(0.547 0.241 184.5)`
- **Secondary (10%)**: Red - `oklch(0.577 0.245 27.325)`
- **Background (70%)**: Neutral white/gray/black combination
    - Light: `oklch(1 0 0)` / `oklch(0.97 0 0)`
    - Dark: `oklch(0.145 0 0)`

## Development Commands

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm check` - Type check with TypeScript
- `pnpm check:fix` - Fix type issues automatically

## Color Model

- Tailwind CSS v4 using oklch color model (perceptually uniform OKLCH)
- All colors defined in `resources/css/app.css` with light/dark mode classes
- WCAG AA color contrast compliance (4.5:1 minimum)

## Key Components

- **AppShell** (`resources/js/components/app-shell.tsx`) - Page container with sidebar, theme toggling
- **AppSidebar** (`resources/js/components/app-sidebar.tsx`) - Collapsible sidebar with NavMain groups
- **NavMain** (`resources/js/components/nav-main.tsx`) - Navigation group component with isActive detection
- **Dashboard** (`resources/js/pages/dashboard.tsx`) - Dashboard grid with placeholder patterns
- **Top Navbar** - Fixed position, 64px height, megamenu dropdown, user profile menu

## Architecture

- Layered architecture: Presentation (React+Tailwind+Inertia.js) → Application (Laravel PHP + Inertia.js Server) → Data (Eloquent ORM + Database)
- 13 main components from app-shell through nav-user
- Server-side data passing via Inertia.js
- Type-safe routes with type definitions in `resources/js/types/`

## Accessibility

- WCAG AA color contrast (4.5:1 minimum)
- prefers-reduced-motion support - disable parallax and reduce animations
- Keyboard navigation: Tab order, Arrow keys in Kanban, Enter to select
- ARIA labels on interactive elements and complex widgets
- Skip navigation link for screen readers

## Color Palette (OKLCH)

Full palette defined in `prd.md` and `architecture.md`:

- Teal primary: `oklch(0.547 0.241 184.5)` at 20% usage
- Red accent: `oklch(0.577 0.245 27.325)` at 10% usage
- Neutral 70%: `oklch(1 0 0)` (white), `oklch(0.97 0 0)` (light gray), `oklch(0.922 0 0)` (medium gray), `oklch(0.556 0 0)` (dark gray text), `oklch(0.205 0 0)` (darkest gray borders/sidebar)
- Dark mode: background `oklch(0.145 0 0)`, card `oklch(0.145 0 0)`, text `oklch(0.985 0 0)`, muted `oklch(0.708 0 0)`, borders `oklch(0.269 0 0)`

## Guidelines for Claude Code

- Do NOT start implementing without explicit user direction
- Planning documents (plan.md, architecture.md, prd.md) must be reviewed first
- All new components must respect the color palette and oklch color model
- Accessibility (WCAG AA, prefers-reduced-motion) must be built into every component
- Tailwind CSS v4 configuration must not generate warnings
- TypeScript types must have no errors (`pnpm check`)
