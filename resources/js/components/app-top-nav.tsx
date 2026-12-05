import { Link, usePage } from '@inertiajs/react';
import * as LucideIcons from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuIndicator,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
    navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu';
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '@/components/ui/sheet';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { UserMenuContent } from '@/components/user-menu-content';
import { useCurrentUrl } from '@/hooks/use-current-url';
import { useInitials } from '@/hooks/use-initials';
import { cn } from '@/lib/utils';
import type { BreadcrumbItem, NavItem } from '@/types';
import { useState } from 'react';
import { dashboard } from '@/routes/admin';


function renderIcon(icon?: LucideIcons.LucideIcon | null, className?: string) {
    if (!icon) return null;
    const IconComponent = icon as React.ComponentType<React.SVGProps<SVGSVGElement>>;
    return <IconComponent className={className} />;
}

const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: dashboard(),
        icon: LucideIcons.LayoutDashboard,
        description: 'Overview of your business metrics',
        children: [
            { title: 'Overview', href: dashboard(), description: 'Business metrics overview' },
            { title: 'Analytics', href: '/admin/dashboard/analytics', description: 'Detailed analytics' },
            { title: 'Reports', href: '/admin/dashboard/reports', description: 'Custom reports' },
            { title: 'Activity', href: '/admin/dashboard/activity', description: 'Recent activity feed' },
        ],
    },
    {
        title: 'Projects',
        href: '/admin/projects',
        icon: LucideIcons.Folder,
        description: 'Manage projects and tasks',
        children: [
            { title: 'All Projects', href: '/admin/projects', description: 'View all projects' },
            { title: 'Create Project', href: '/admin/projects/create', description: 'Start a new project' },
            { title: 'Project Templates', href: '/admin/projects/templates', description: 'Use predefined templates' },
            { title: 'Archive', href: '/admin/projects/archive', description: 'Archived projects' },
        ],
    },
    {
        title: 'Tasks',
        href: '/admin/tasks',
        icon: LucideIcons.ClipboardList,
        description: 'Track and manage tasks',
        children: [
            { title: 'My Tasks', href: '/admin/tasks?filter=mine', description: 'Tasks assigned to you' },
            { title: 'All Tasks', href: '/admin/tasks', description: 'View all tasks' },
            { title: 'Kanban Board', href: '/admin/tasks/kanban', description: 'Visual task board' },
            { title: 'Calendar View', href: '/admin/tasks/calendar', description: 'Tasks on calendar' },
        ],
    },
    {
        title: 'Team',
        href: '/admin/employees',
        icon: LucideIcons.Users,
        description: 'Manage your team',
        children: [
            { title: 'Employees', href: '/admin/employees', description: 'Employee directory' },
            { title: 'Departments', href: '/admin/departments', description: 'Organizational structure' },
            { title: 'Attendance', href: '/admin/attendance', description: 'Track attendance' },
            { title: 'Leave Requests', href: '/admin/leaves', description: 'Manage leave requests' },
            { title: 'Shifts', href: '/admin/shifts', description: 'Work shift schedules' },
        ],
    },
    {
        title: 'Finance',
        href: '/admin/finance',
        icon: LucideIcons.CreditCard,
        description: 'Financial overview',
        children: [
            { title: 'Invoices', href: '/admin/invoices', description: 'Manage invoices' },
            { title: 'Expenses', href: '/admin/expenses', description: 'Track expenses' },
            { title: 'Budgets', href: '/admin/budgets', description: 'Budget planning' },
            { title: 'Reports', href: '/admin/finance/reports', description: 'Financial reports' },
        ],
    },
    {
        title: 'Settings',
        href: '/admin/settings',
        icon: LucideIcons.Settings,
        description: 'System configuration',
        children: [
            { title: 'General', href: '/admin/settings', description: 'General settings' },
            { title: 'Users & Roles', href: '/admin/settings/users', description: 'User management' },
            { title: 'Integrations', href: '/admin/settings/integrations', description: 'Third-party integrations' },
            { title: 'Security', href: '/admin/settings/security', description: 'Security settings' },
        ],
    },
];

const quickActions: NavItem[] = [
    { title: 'New Project', href: '/admin/projects/create', icon: LucideIcons.Plus },
    { title: 'New Task', href: '/admin/tasks/create', icon: LucideIcons.ClipboardList },
    { title: 'New Employee', href: '/admin/employees/create', icon: LucideIcons.Users },
    { title: 'New Invoice', href: '/admin/invoices/create', icon: LucideIcons.CreditCard },
];

const activeItemStyles = 'text-neutral-900 dark:bg-neutral-800 dark:text-neutral-100';

export function AppTopNav({ breadcrumbs = [] }: { breadcrumbs?: BreadcrumbItem[] }) {
    const page = usePage();
    const { auth } = page.props;
    const getInitials = useInitials();
    const { isCurrentUrl, whenCurrentUrl } = useCurrentUrl();
    const [searchQuery, setSearchQuery] = useState('');

    return (
        <>
            <header className="sticky top-0 z-40 w-full border-b border-neutral-200/80 bg-white/95 dark:border-neutral-800/80 dark:bg-neutral-950/95 backdrop-blur supports-[backdrop-filter]:bg-white/80 supports-[backdrop-filter]:dark:bg-neutral-950/80">
                <div className="mx-auto flex h-16 items-center px-4 md:max-w-full">
                    {/* Mobile Menu Button */}
                    <div className="lg:hidden">
                        <Sheet>
                            <SheetTrigger asChild>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="mr-2 h-8.5 w-8.5"
                                >
                                    {renderIcon(LucideIcons.Menu, 'h-5 w-5')}
                                </Button>
                            </SheetTrigger>
                            <SheetContent
                                side="left"
                                className="flex h-full w-72 flex-col items-stretch justify-between bg-white dark:bg-neutral-900"
                            >
                                <SheetTitle className="sr-only">Navigation menu</SheetTitle>
                                <SheetHeader className="flex justify-start text-left p-4">
                                    <AppLogo />
                                </SheetHeader>
                                <div className="flex h-full flex-1 flex-col space-y-4 p-4 overflow-y-auto">
                                    <div className="flex h-full flex-col justify-between">
                                        <div className="flex flex-col space-y-2">
                                            {mainNavItems.map((item) => (
                                                <Link
                                                    key={item.title}
                                                    href={item.href}
                                                    className="flex items-center space-x-3 px-3 py-2.5 rounded-lg font-medium hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                                                >
                                                    {item.icon && renderIcon(item.icon, 'h-5 w-5')}
                                                    <span>{item.title}</span>
                                                </Link>
                                            ))}
                                        </div>
                                        <div className="flex flex-col space-y-2 border-t border-neutral-200 dark:border-neutral-700 pt-4">
                                            {quickActions.map((action) => (
                                                <Link
                                                    key={action.title}
                                                    href={action.href}
                                                    className="flex items-center space-x-3 px-3 py-2.5 rounded-lg font-medium text-primary hover:bg-primary/10 transition-colors"
                                                >
                                                    {renderIcon(action.icon, 'h-5 w-5')}
                                                    <span>{action.title}</span>
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </SheetContent>
                        </Sheet>
                    </div>

                    {/* Logo */}
                    <Link
                        href={dashboard()}
                        prefetch
                        className="flex items-center space-x-2"
                    >
                        <AppLogo />
                    </Link>

                    {/* Desktop Megamenu Navigation */}
                    <div className="ml-6 hidden flex-1 items-center justify-between lg:flex">
                        <NavigationMenu className="flex h-full items-stretch" viewport={false}>
                            <NavigationMenuList className="flex h-full items-stretch space-x-1">
                                {mainNavItems.map((item, index) => {
                                        const isLastItems = index >= mainNavItems.length - 2; // Last 2 items use right alignment
                                        return (
                                            <NavigationMenuItem
                                                key={index}
                                                className="relative flex h-full items-center"
                                            >
                                                <NavigationMenuTrigger
                                                    className={cn(
                                                        navigationMenuTriggerStyle(),
                                                        whenCurrentUrl(item.href, activeItemStyles),
                                                        'h-9 cursor-pointer px-3'
                                                    )}
                                                    onMouseEnter={() => {}}
                                                >
                                                    {item.icon && renderIcon(item.icon, 'mr-2 h-4 w-4')}
                                                    {item.title}
                                                </NavigationMenuTrigger>

                                                {/* Megamenu Content */}
                                                {item.children && item.children.length > 0 && (
                                                    <NavigationMenuContent
                                                        className={cn(
                                                            "data-[motion=from-start]:animate-in data-[motion=from-start]:slide-in-from-left-52 data-[motion=to-start]:animate-out data-[motion=to-start]:slide-out-to-left-52 top-full w-full md:w-3xl lg:w-4xl p-0",
                                                            isLastItems ? 'right-0' : 'left-0'
                                                        )}
                                                    >
                                                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-0 p-4 md:p-6 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-lg shadow-lg">
                                                            {item.children.map((child, childIndex) => (
                                                                <Link
                                                                    key={childIndex}
                                                                    href={child.href}
                                                                    prefetch
                                                                    className="group flex flex-col space-y-1.5 px-3 py-3 rounded-lg transition-colors hover:bg-neutral-50 dark:hover:bg-neutral-800/50"
                                                                >
                                                                    <div className="flex items-center space-x-2">
                                                                        {child.icon && renderIcon(child.icon, 'h-5 w-5 text-primary')}
                                                                        <span className="font-medium text-sm text-neutral-900 dark:text-neutral-100 group-hover:text-primary transition-colors">
                                                                            {child.title}
                                                                        </span>
                                                                    </div>
                                                                    <p className="ml-7 text-xs text-neutral-500 dark:text-neutral-400">
                                                                        {child.description}
                                                                    </p>
                                                                </Link>
                                                            ))}
                                                        </div>
                                                    </NavigationMenuContent>
                                                )}

                                                {isCurrentUrl(item.href) && (
                                                        <div className="absolute bottom-0 left-0 h-0.5 w-full translate-y-px bg-primary dark:bg-primary" />
                                                    )}
                                                </NavigationMenuItem>
                                            )
                                    })
                                }
                            </NavigationMenuList>
                            <NavigationMenuIndicator />
                        </NavigationMenu>

                        {/* Quick Actions & Search */}
                        <div className="ml-4 flex items-center space-x-3">
                            <div className="relative hidden sm:flex">
                                <LucideIcons.Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                                <input
                                    type="search"
                                    placeholder="Search..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="h-9 w-64 rounded-lg border border-neutral-200 bg-white px-10 py-1.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100 dark:placeholder:text-neutral-500"
                                />
                            </div>

                            <div className="flex items-center space-x-1">
                                {quickActions.map((action) => (
                                    <Tooltip key={action.title}>
                                        <TooltipTrigger>
                                            <Link
                                                href={action.href}
                                                className="group inline-flex h-9 w-9 items-center justify-center rounded-lg bg-transparent p-0 text-sm font-medium text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-primary dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
                                            >
                                                {renderIcon(action.icon, 'size-5')}
                                                <span className="sr-only">{action.title}</span>
                                            </Link>
                                        </TooltipTrigger>
                                        <TooltipContent side="bottom" align="center">
                                            <p>{action.title}</p>
                                        </TooltipContent>
                                    </Tooltip>
                                ))}
                            </div>

                            {/* User Menu */}
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button
                                        variant="ghost"
                                        className="size-10 rounded-full p-1"
                                    >
                                        <Avatar className="size-8 overflow-hidden rounded-full">
                                            <AvatarImage
                                                src={auth.user?.avatar}
                                                alt={auth.user?.name}
                                            />
                                            <AvatarFallback className="rounded-lg bg-neutral-200 text-black dark:bg-neutral-700 dark:text-white">
                                                {getInitials(auth.user?.name ?? '')}
                                            </AvatarFallback>
                                        </Avatar>
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent className="w-56" align="end">
                                    {auth.user && <UserMenuContent user={auth.user} />}
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    </div>
                </div>
            </header>

            {/* Breadcrumbs */}
            {breadcrumbs.length > 1 && (
                <div className="border-b border-neutral-200/70 bg-white/50 dark:border-neutral-800/70 dark:bg-neutral-950/50">
                    <div className="mx-auto flex h-12 w-full items-center justify-start px-4 text-neutral-500 md:max-w-full">
                        <Breadcrumbs breadcrumbs={breadcrumbs} />
                    </div>
                </div>
            )}

            {/* Mobile Search (hidden on desktop) */}
            <div className="lg:hidden border-b border-neutral-200/50 px-4 py-3">
                <div className="relative">
                    <LucideIcons.Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                    <input
                        type="search"
                        placeholder="Search..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="h-10 w-full rounded-lg border border-neutral-200 bg-white px-10 py-2 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100 dark:placeholder:text-neutral-500"
                    />
                </div>
            </div>
        </>
    );
}