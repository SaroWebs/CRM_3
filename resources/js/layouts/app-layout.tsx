import AppSidebarLayout from '@/layouts/app/app-sidebar-layout';
import AppTopNavLayout from '@/layouts/app/app-top-nav-layout';
import { usePage } from '@inertiajs/react';
import type { BreadcrumbItem } from '@/types';

export default function AppLayout({
    breadcrumbs = [],
    children,
}: {
    breadcrumbs?: BreadcrumbItem[];
    children: React.ReactNode;
}) {
    const page = usePage();
    const isAdminRoute = page.url.startsWith('/admin');

    return (
        <AppTopNavLayout breadcrumbs={breadcrumbs}>
            {children}
        </AppTopNavLayout>
    );
}
