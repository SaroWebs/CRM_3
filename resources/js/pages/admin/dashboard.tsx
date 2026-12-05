import { Head } from '@inertiajs/react';
import { Building2, FolderKanban, ListTodo, Users, Activity, Zap } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { DashboardStats } from '@/types';

type AdminDashboardProps = {
    stats: DashboardStats;
};

export default function AdminDashboard({ stats }: AdminDashboardProps) {
    const now = new Date();
    const formattedDate = now.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
    const formattedTime = now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
    });

    const statCards = [
        {
            title: 'Total Users',
            value: stats.users,
            icon: Users,
        },
        {
            title: 'Departments',
            value: stats.departments,
            icon: Building2,
        },
        {
            title: 'Active Projects',
            value: stats.projects,
            icon: FolderKanban,
        },
        {
            title: 'Pending Tasks',
            value: stats.tasks,
            icon: ListTodo,
        },
    ];

    return (
        <>
            <Head title="Admin Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-6 p-4 md:p-6">
                {/* Welcome Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
                            Welcome back
                        </h1>
                        <p className="text-muted-foreground mt-1">
                            {formattedDate} &middot; {formattedTime}
                        </p>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Activity className="h-4 w-4" />
                        <span>Live data</span>
                    </div>
                </div>

                {/* Stats Cards - 4 columns on xl, 2 on md, 1 on mobile */}
                <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                    {statCards.map((stat) => (
                        <Card key={stat.title} className="transition-shadow hover:shadow-md">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">
                                    {stat.title}
                                </CardTitle>
                                <stat.icon className="h-5 w-5 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-3xl font-bold tracking-tight">
                                    {stat.value}
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Main Content Grid - Recent Activity (2/3) + Quick Actions (1/3) on large screens */}
                <div className="grid gap-4 grid-cols-1 lg:grid-cols-3">
                    {/* Recent Activity - spans 2 columns on lg+ */}
                    <Card className="lg:col-span-2 h-full">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Activity className="h-5 w-5" />
                                Recent Activity
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="flex-1">
                            <div className="space-y-4">
                                <p className="text-sm text-muted-foreground">
                                    No recent activity to display.
                                </p>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Quick Actions - spans 1 column on lg+ */}
                    <Card className="h-full">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Zap className="h-5 w-5" />
                                Quick Actions
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="flex-1">
                            <div className="space-y-3">
                                <button className="w-full text-left p-3 rounded-lg border hover:bg-accent transition-colors text-sm">
                                    Add New User
                                </button>
                                <button className="w-full text-left p-3 rounded-lg border hover:bg-accent transition-colors text-sm">
                                    Create Project
                                </button>
                                <button className="w-full text-left p-3 rounded-lg border hover:bg-accent transition-colors text-sm">
                                    View Reports
                                </button>
                                <button className="w-full text-left p-3 rounded-lg border hover:bg-accent transition-colors text-sm">
                                    Settings
                                </button>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Additional Row - Charts/Analytics placeholder - full width */}
                <div className="grid gap-4 grid-cols-1 lg:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <FolderKanban className="h-5 w-5" />
                                Project Overview
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="h-64 flex items-center justify-center">
                            <p className="text-sm text-muted-foreground">
                                Chart placeholder - Project metrics
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Users className="h-5 w-5" />
                                Team Performance
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="h-64 flex items-center justify-center">
                            <p className="text-sm text-muted-foreground">
                                Chart placeholder - Team metrics
                            </p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
}

AdminDashboard.layout = {
    breadcrumbs: [
        {
            title: 'Admin',
            href: '/admin/dashboard',
        },
        {
            title: 'Dashboard',
            href: '/admin/dashboard',
        },
    ],
};