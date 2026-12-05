import { Head, Link, useForm } from '@inertiajs/react';
import { FolderKanban, Plus } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import type { Project, ProjectType } from '@/types/project';

interface PageProps {
    projects: {
        data: Project[];
        total: number;
    };
}

const statusColor: Record<string, string> = {
    planning:
        'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    active: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    on_hold:
        'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    completed: 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400',
    cancelled: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
};

export default function ProjectsIndex({ projects }: PageProps) {
    const [open, setOpen] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        description: '',
        type: 'kanban' as ProjectType,
        color: '#6366f1',
        start_date: '',
        due_date: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/admin/projects', {
            onSuccess: () => {
                setOpen(false);
                reset();
            },
        });
    };

    return (
        <>
            <Head title="Projects" />
            <div className="flex h-full flex-1 flex-col gap-6 p-4 md:p-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            Projects
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            {projects.total} project
                            {projects.total !== 1 ? 's' : ''}
                        </p>
                    </div>
                    <Button onClick={() => setOpen(true)}>
                        <Plus className="mr-2 h-4 w-4" /> New Project
                    </Button>
                </div>

                {/* Grid */}
                {projects.data.length === 0 ? (
                    <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed py-20 text-center">
                        <FolderKanban className="h-12 w-12 text-muted-foreground/40" />
                        <p className="text-sm text-muted-foreground">
                            No projects yet. Create your first one!
                        </p>
                        <Button variant="outline" onClick={() => setOpen(true)}>
                            <Plus className="mr-1 h-4 w-4" />
                            New Project
                        </Button>
                    </div>
                ) : (
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {projects.data.map((project) => (
                            <Link
                                key={project.id}
                                href={`/admin/projects/${project.id}`}
                            >
                                <Card className="h-full cursor-pointer transition-shadow hover:shadow-md">
                                    <CardHeader className="pb-2">
                                        <div className="flex items-start justify-between gap-2">
                                            <div className="flex items-center gap-2">
                                                <div
                                                    className="h-3 w-3 flex-shrink-0 rounded-full"
                                                    style={{
                                                        backgroundColor:
                                                            project.color,
                                                    }}
                                                />
                                                <CardTitle className="line-clamp-1 text-sm font-semibold">
                                                    {project.name}
                                                </CardTitle>
                                            </div>
                                            <span
                                                className={`rounded px-1.5 py-0.5 text-[10px] font-medium ${statusColor[project.status] ?? ''}`}
                                            >
                                                {project.status.replace(
                                                    '_',
                                                    ' ',
                                                )}
                                            </span>
                                        </div>
                                        {project.description && (
                                            <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                                                {project.description}
                                            </p>
                                        )}
                                    </CardHeader>
                                    <CardContent>
                                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                                            <span>
                                                {project.tasks_count ?? 0} tasks
                                            </span>
                                            <span>{project.progress}%</span>
                                        </div>
                                        {/* Progress bar */}
                                        <div className="mt-1.5 h-1.5 w-full rounded-full bg-muted">
                                            <div
                                                className="h-1.5 rounded-full bg-primary transition-all"
                                                style={{
                                                    width: `${project.progress}%`,
                                                }}
                                            />
                                        </div>
                                        {/* Members */}
                                        {project.members && (
                                            <div className="mt-3 flex -space-x-1">
                                                {project.members
                                                    .slice(0, 5)
                                                    .map((m) => (
                                                        <div
                                                            key={m.id}
                                                            className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-background bg-primary text-[10px] font-bold text-primary-foreground"
                                                            title={m.user.name}
                                                        >
                                                            {m.user.name
                                                                .charAt(0)
                                                                .toUpperCase()}
                                                        </div>
                                                    ))}
                                                {project.members.length > 5 && (
                                                    <div className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-background bg-muted text-[10px] text-muted-foreground">
                                                        +
                                                        {project.members
                                                            .length - 5}
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                    </CardContent>
                                </Card>
                            </Link>
                        ))}
                    </div>
                )}
            </div>

            {/* New Project Modal */}
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent className="sm:max-w-[480px]">
                    <DialogHeader>
                        <DialogTitle>New Project</DialogTitle>
                        <DialogDescription>
                            Create a new project to start managing tasks and
                            tracking progress.
                        </DialogDescription>
                    </DialogHeader>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-1.5">
                            <Label htmlFor="name">Project Name</Label>
                            <Input
                                id="name"
                                value={data.name}
                                onChange={(e) =>
                                    setData('name', e.target.value)
                                }
                                placeholder="e.g. Website Redesign"
                                required
                            />
                            {errors.name && (
                                <p className="text-xs text-destructive">
                                    {errors.name}
                                </p>
                            )}
                        </div>

                        <div className="space-y-1.5">
                            <Label htmlFor="description">Description</Label>
                            <Input
                                id="description"
                                value={data.description}
                                onChange={(e) =>
                                    setData('description', e.target.value)
                                }
                                placeholder="Short description of the project"
                            />
                            {errors.description && (
                                <p className="text-xs text-destructive">
                                    {errors.description}
                                </p>
                            )}
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                                <Label htmlFor="type">Methodology</Label>
                                <Select
                                    value={data.type}
                                    onValueChange={(val) =>
                                        setData('type', val as ProjectType)
                                    }
                                >
                                    <SelectTrigger id="type" className="w-full">
                                        <SelectValue placeholder="Select type" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="kanban">
                                            Kanban
                                        </SelectItem>
                                        <SelectItem value="scrum">
                                            Scrum
                                        </SelectItem>
                                        <SelectItem value="work_management">
                                            Work Management
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="color">Theme Color</Label>
                                <div className="flex items-center gap-2">
                                    <input
                                        type="color"
                                        id="color"
                                        value={data.color}
                                        onChange={(e) =>
                                            setData('color', e.target.value)
                                        }
                                        className="h-9 w-12 cursor-pointer rounded border p-0.5"
                                    />
                                    <Input
                                        value={data.color}
                                        onChange={(e) =>
                                            setData('color', e.target.value)
                                        }
                                        className="h-9 font-mono text-xs uppercase"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                                <Label htmlFor="start_date">Start Date</Label>
                                <Input
                                    type="date"
                                    id="start_date"
                                    value={data.start_date}
                                    onChange={(e) =>
                                        setData('start_date', e.target.value)
                                    }
                                />
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="due_date">Due Date</Label>
                                <Input
                                    type="date"
                                    id="due_date"
                                    value={data.due_date}
                                    onChange={(e) =>
                                        setData('due_date', e.target.value)
                                    }
                                />
                            </div>
                        </div>

                        <DialogFooter className="pt-2">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setOpen(false)}
                            >
                                Cancel
                            </Button>
                            <Button type="submit" disabled={processing}>
                                {processing ? 'Creating...' : 'Create Project'}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </>
    );
}

ProjectsIndex.layout = {
    breadcrumbs: [
        {
            title: 'Admin',
            href: '/admin/dashboard',
        },
        {
            title: 'Projects',
            href: '/admin/projects',
        },
    ],
};
