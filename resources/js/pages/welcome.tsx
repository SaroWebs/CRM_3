import { Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    Briefcase,
    Clock,
    FolderKanban,
    ShieldCheck,
    Wallet,
    Zap,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { login, register } from '@/routes';

const features = [
    {
        title: 'Projects & Sprints',
        description:
            'Jira & Asana-style Kanban boards, list views, epics, sprints, dependencies, and LexoRank ordering.',
        icon: FolderKanban,
    },
    {
        title: 'HR & Attendance',
        description:
            'Employee directory, shifts, leave workflows, biometric punch sync, and daily work reports.',
        icon: Clock,
    },
    {
        title: 'Payroll & Expenses',
        description:
            'Attendance-synced pay runs, salary structures, payslips, expense claims, and project budgets.',
        icon: Wallet,
    },
    {
        title: 'CRM & Support',
        description:
            'Client directory, sales pipeline, SLA-tracked support tickets, and client portal access.',
        icon: Briefcase,
    },
    {
        title: 'Built for Speed',
        description:
            'Cursor pagination, virtualized lists, and zero-lag interactions even on large datasets.',
        icon: Zap,
    },
    {
        title: 'Role-Based Security',
        description:
            'Two-factor auth, passkeys, granular module permissions, and immutable activity audit logs.',
        icon: ShieldCheck,
    },
];

export default function Welcome() {
    const { auth } = usePage().props;

    return (
        <>
            <Head title="Welcome" />
            <div className="flex min-h-screen flex-col bg-background text-foreground">
                {/* Header */}
                <header className="border-b border-border/60 bg-background/80 backdrop-blur">
                    <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
                        <div className="flex items-center gap-2.5">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-foreground">
                                NC
                            </div>
                            <span className="text-base font-semibold tracking-tight">
                                Company Workspace
                            </span>
                        </div>

                        <nav className="flex items-center gap-3">
                            {auth.user ? (
                                <Button asChild size="sm">
                                    <Link href="/admin/dashboard">
                                        Go to Dashboard
                                        <ArrowRight className="ml-1.5 h-4 w-4" />
                                    </Link>
                                </Button>
                            ) : (
                                <>
                                    <Button asChild variant="ghost" size="sm">
                                        <Link href={login()}>Log in</Link>
                                    </Button>
                                    <Button asChild size="sm">
                                        <Link href={register()}>Register</Link>
                                    </Button>
                                </>
                            )}
                        </nav>
                    </div>
                </header>

                {/* Hero */}
                <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-4 py-14 sm:px-6">
                    <div className="mx-auto max-w-2xl text-center">
                        <span className="inline-flex items-center rounded-full border border-border bg-muted/60 px-3 py-1 text-xs font-medium text-muted-foreground">
                            In-House Operations & Project Management
                        </span>
                        <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
                            Run projects, people, and operations in one place.
                        </h1>
                        <p className="mt-4 text-base text-muted-foreground sm:text-lg">
                            A unified workspace combining agile project tracking,
                            HR & attendance, payroll, and client support — built
                            for speed and clarity.
                        </p>
                        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                            {auth.user ? (
                                <Button asChild size="lg">
                                    <Link href="/admin/dashboard">
                                        Open Workspace
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Link>
                                </Button>
                            ) : (
                                <>
                                    <Button asChild size="lg">
                                        <Link href={login()}>
                                            Sign in to Workspace
                                            <ArrowRight className="ml-2 h-4 w-4" />
                                        </Link>
                                    </Button>
                                    <Button
                                        asChild
                                        variant="outline"
                                        size="lg"
                                    >
                                        <Link href={register()}>
                                            Create Account
                                        </Link>
                                    </Button>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Feature Grid */}
                    <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {features.map((feature) => {
                            const Icon = feature.icon;
                            return (
                                <Card
                                    key={feature.title}
                                    className="border-border/70 bg-card/60"
                                >
                                    <CardHeader className="pb-2">
                                        <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                            <Icon className="h-4.5 w-4.5" />
                                        </div>
                                        <CardTitle className="text-base">
                                            {feature.title}
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-sm text-muted-foreground">
                                            {feature.description}
                                        </p>
                                    </CardContent>
                                </Card>
                            );
                        })}
                    </div>
                </main>

                {/* Footer */}
                <footer className="border-t border-border/60 py-6 text-center text-xs text-muted-foreground">
                    © {new Date().getFullYear()} Company Workspace. Internal
                    management platform.
                </footer>
            </div>
        </>
    );
}
