import { Link } from '@inertiajs/react';
import {
    BookOpen,
    Briefcase,
    Building2,
    CalendarClock,
    CalendarOff,
    CheckSquare,
    Clock,
    FolderGit2,
    FolderKanban,
    LayoutDashboard,
    ListTodo,
    Receipt,
    ScrollText,
    Settings2,
    Shield,
    Ticket,
    TrendingUp,
    Users,
    Wallet,
} from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import type { NavItem } from '@/types';

const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: '/admin/dashboard',
        icon: LayoutDashboard,
    },
];

const organizationNavItems: NavItem[] = [
    {
        title: 'Departments',
        href: '/admin/departments',
        icon: Building2,
    },
    {
        title: 'Employees',
        href: '/admin/employees',
        icon: Users,
    },
];

const workNavItems: NavItem[] = [
    {
        title: 'Projects',
        href: '/admin/projects',
        icon: FolderKanban,
    },
    {
        title: 'Tasks',
        href: '/admin/tasks',
        icon: CheckSquare,
    },
    {
        title: 'My Tasks',
        href: '/my/tasks',
        icon: ListTodo,
    },
];

const hrNavItems: NavItem[] = [
    {
        title: 'Attendance',
        href: '/admin/attendance',
        icon: Clock,
    },
    {
        title: 'Leave Management',
        href: '/admin/leaves',
        icon: CalendarOff,
    },
    {
        title: 'Shifts',
        href: '/admin/shifts',
        icon: CalendarClock,
    },
];

const financeNavItems: NavItem[] = [
    {
        title: 'Payroll',
        href: '/admin/payroll',
        icon: Wallet,
    },
    {
        title: 'Expenses',
        href: '/admin/expenses',
        icon: Receipt,
    },
];

const crmNavItems: NavItem[] = [
    {
        title: 'Clients',
        href: '/admin/clients',
        icon: Briefcase,
    },
    {
        title: 'Sales Pipeline',
        href: '/admin/sales',
        icon: TrendingUp,
    },
    {
        title: 'Tickets',
        href: '/admin/tickets',
        icon: Ticket,
    },
];

const systemNavItems: NavItem[] = [
    {
        title: 'Roles & Permissions',
        href: '/admin/roles',
        icon: Shield,
    },
    {
        title: 'Settings',
        href: '/admin/settings',
        icon: Settings2,
    },
    {
        title: 'Activity Log',
        href: '/admin/activity-log',
        icon: ScrollText,
    },
];

const footerNavItems: NavItem[] = [
    {
        title: 'Repository',
        href: 'https://github.com/laravel/react-starter-kit',
        icon: FolderGit2,
    },
    {
        title: 'Documentation',
        href: 'https://laravel.com/docs/starter-kits#react',
        icon: BookOpen,
    },
];

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href="/admin/dashboard" prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} label="Main" />
                <NavMain items={organizationNavItems} label="Organization" />
                <NavMain items={workNavItems} label="Work Management" />
                <NavMain items={hrNavItems} label="HR & Attendance" />
                <NavMain items={financeNavItems} label="Finance" />
                <NavMain items={crmNavItems} label="CRM" />
                <NavMain items={systemNavItems} label="System" />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
