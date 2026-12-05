import { Head, Link, router, useForm } from '@inertiajs/react';
import {
    ArrowLeft,
    CheckCircle2,
    Clock,
    MessageSquare,
    Pause,
    Play,
    Plus,
    Send,
    UserCircle,
} from 'lucide-react';
import { useState } from 'react';
import { PriorityBadge } from '@/components/tasks/priority-badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import type {
    ProjectMember,
    Task,
    TaskPriority,
    TaskStatus,
} from '@/types/project';

interface PageProps {
    task: Task;
    statuses: TaskStatus[];
    members: ProjectMember[];
}

export default function TaskShow({
    task,
    statuses = [],
    members = [],
}: PageProps) {
    const [isEditingTitle, setIsEditingTitle] = useState(false);
    const [title, setTitle] = useState(task.title);
    const [newSubtaskTitle, setNewSubtaskTitle] = useState('');

    const commentForm = useForm({
        content: '',
    });

    // Check if there is an active running timer for current user
    const activeTimeEntry = task.time_entries?.find(
        (entry) => !entry.stopped_at,
    );

    const handleUpdateField = (field: string, value: any) => {
        router.patch(
            `/admin/tasks/${task.id}`,
            { [field]: value } as Record<string, any>,
            {
                preserveScroll: true,
                preserveState: true,
            },
        );
    };

    const handleTitleSave = () => {
        setIsEditingTitle(false);
        if (title.trim() && title !== task.title) {
            handleUpdateField('title', title.trim());
        } else {
            setTitle(task.title);
        }
    };

    const handleToggleTimer = () => {
        if (activeTimeEntry) {
            router.patch(
                `/admin/time-entries/${activeTimeEntry.id}/stop`,
                {},
                {
                    preserveScroll: true,
                    preserveState: true,
                },
            );
        } else {
            router.post(
                '/admin/time-entries/start',
                { task_id: task.id },
                {
                    preserveScroll: true,
                    preserveState: true,
                },
            );
        }
    };

    const handleAddSubtask = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newSubtaskTitle.trim()) return;
        router.post(
            '/admin/tasks',
            {
                project_id: task.project_id,
                parent_id: task.id,
                title: newSubtaskTitle.trim(),
                type: 'subtask',
                status_id: statuses[0]?.id,
            },
            {
                preserveScroll: true,
                preserveState: true,
                onSuccess: () => setNewSubtaskTitle(''),
            },
        );
    };

    const handleAddComment = (e: React.FormEvent) => {
        e.preventDefault();
        if (!commentForm.data.content.trim()) return;
        commentForm.post(`/admin/tasks/${task.id}/comments`, {
            preserveScroll: true,
            preserveState: true,
            onSuccess: () => commentForm.reset(),
        });
    };

    const totalSeconds = (task.time_entries ?? []).reduce((acc, entry) => {
        return acc + (entry.duration ?? 0);
    }, 0);
    const totalHours = (totalSeconds / 3600).toFixed(1);

    return (
        <>
            <Head title={`${task.identifier}: ${task.title}`} />
            <div className="flex h-full flex-1 flex-col gap-6 p-4 md:p-6">
                {/* Header bar */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-4">
                    <div className="flex items-center gap-3">
                        <Button variant="ghost" size="sm" asChild>
                            <Link href={`/admin/projects/${task.project_id}`}>
                                <ArrowLeft className="mr-1 h-4 w-4" />
                                {task.project?.name ?? 'Back to Project'}
                            </Link>
                        </Button>
                        <span className="font-mono text-sm font-semibold text-muted-foreground">
                            {task.identifier}
                        </span>
                        <PriorityBadge priority={task.priority} />
                    </div>

                    <div className="flex items-center gap-3">
                        <Button
                            variant={
                                activeTimeEntry ? 'destructive' : 'default'
                            }
                            size="sm"
                            onClick={handleToggleTimer}
                        >
                            {activeTimeEntry ? (
                                <>
                                    <Pause className="mr-1.5 h-4 w-4" /> Stop
                                    Timer
                                </>
                            ) : (
                                <>
                                    <Play className="mr-1.5 h-4 w-4" /> Track
                                    Time
                                </>
                            )}
                        </Button>
                    </div>
                </div>

                {/* Main 2-column Layout */}
                <div className="grid gap-6 lg:grid-cols-3">
                    {/* Left Column (2 Cols) */}
                    <div className="space-y-6 lg:col-span-2">
                        {/* Title & Description */}
                        <div className="space-y-3">
                            {isEditingTitle ? (
                                <div className="flex items-center gap-2">
                                    <Input
                                        value={title}
                                        onChange={(e) =>
                                            setTitle(e.target.value)
                                        }
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter')
                                                handleTitleSave();
                                            if (e.key === 'Escape') {
                                                setIsEditingTitle(false);
                                                setTitle(task.title);
                                            }
                                        }}
                                        autoFocus
                                        className="text-xl font-bold"
                                    />
                                    <Button size="sm" onClick={handleTitleSave}>
                                        Save
                                    </Button>
                                </div>
                            ) : (
                                <h1
                                    onClick={() => setIsEditingTitle(true)}
                                    className="cursor-pointer rounded p-1 text-2xl font-bold tracking-tight hover:bg-muted/50"
                                    title="Click to edit title"
                                >
                                    {task.title}
                                </h1>
                            )}

                            <div className="rounded-lg border bg-card p-4">
                                <Label className="text-xs font-semibold text-muted-foreground uppercase">
                                    Description
                                </Label>
                                <p className="mt-2 text-sm whitespace-pre-wrap text-foreground">
                                    {task.description ||
                                        'No description provided.'}
                                </p>
                            </div>
                        </div>

                        {/* Subtasks Section */}
                        <Card>
                            <CardHeader className="pb-3">
                                <CardTitle className="flex items-center justify-between text-base">
                                    <span>
                                        Subtasks ({task.subtasks?.length ?? 0})
                                    </span>
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                {task.subtasks && task.subtasks.length > 0 ? (
                                    <div className="divide-y rounded-md border">
                                        {task.subtasks.map((subtask) => (
                                            <div
                                                key={subtask.id}
                                                className="flex items-center justify-between p-2.5 text-sm"
                                            >
                                                <div className="flex items-center gap-2">
                                                    <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
                                                    <span className="font-mono text-xs text-muted-foreground">
                                                        {subtask.identifier}
                                                    </span>
                                                    <span>{subtask.title}</span>
                                                </div>
                                                <span className="text-xs text-muted-foreground capitalize">
                                                    {subtask.status?.name ??
                                                        'Todo'}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-xs text-muted-foreground">
                                        No subtasks yet.
                                    </p>
                                )}

                                <form
                                    onSubmit={handleAddSubtask}
                                    className="flex gap-2 pt-2"
                                >
                                    <Input
                                        placeholder="Add a new subtask..."
                                        value={newSubtaskTitle}
                                        onChange={(e) =>
                                            setNewSubtaskTitle(e.target.value)
                                        }
                                        className="h-8 text-xs"
                                    />
                                    <Button
                                        type="submit"
                                        size="sm"
                                        className="h-8 text-xs"
                                    >
                                        <Plus className="mr-1 h-3 w-3" /> Add
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>

                        {/* Comments Section */}
                        <Card>
                            <CardHeader className="pb-3">
                                <CardTitle className="flex items-center gap-2 text-base">
                                    <MessageSquare className="h-4 w-4" />{' '}
                                    Comments ({task.comments?.length ?? 0})
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-3">
                                    {task.comments &&
                                    task.comments.length > 0 ? (
                                        task.comments.map((comment) => (
                                            <div
                                                key={comment.id}
                                                className="rounded-lg border bg-muted/20 p-3 text-sm"
                                            >
                                                <div className="mb-1 flex items-center justify-between text-xs text-muted-foreground">
                                                    <span className="font-semibold text-foreground">
                                                        {comment.user?.name ??
                                                            'User'}
                                                    </span>
                                                    <span>
                                                        {new Date(
                                                            comment.created_at,
                                                        ).toLocaleString()}
                                                    </span>
                                                </div>
                                                <p className="text-sm whitespace-pre-wrap text-foreground">
                                                    {comment.content}
                                                </p>
                                            </div>
                                        ))
                                    ) : (
                                        <p className="text-xs text-muted-foreground">
                                            No comments yet.
                                        </p>
                                    )}
                                </div>

                                <form
                                    onSubmit={handleAddComment}
                                    className="flex gap-2 pt-2"
                                >
                                    <Input
                                        placeholder="Write a comment..."
                                        value={commentForm.data.content}
                                        onChange={(e) =>
                                            commentForm.setData(
                                                'content',
                                                e.target.value,
                                            )
                                        }
                                        className="text-sm"
                                    />
                                    <Button
                                        type="submit"
                                        size="sm"
                                        disabled={commentForm.processing}
                                    >
                                        <Send className="h-4 w-4" />
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Right Column (Details Sidebar) */}
                    <div className="space-y-6">
                        <Card>
                            <CardHeader className="pb-3">
                                <CardTitle className="text-sm font-semibold tracking-wider text-muted-foreground uppercase">
                                    Attributes
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {/* Status */}
                                <div className="space-y-1.5">
                                    <Label className="text-xs">Status</Label>
                                    <Select
                                        value={
                                            task.status_id
                                                ? String(task.status_id)
                                                : ''
                                        }
                                        onValueChange={(val) =>
                                            handleUpdateField(
                                                'status_id',
                                                Number(val),
                                            )
                                        }
                                    >
                                        <SelectTrigger className="w-full">
                                            <SelectValue placeholder="Select status" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {statuses.map((s) => (
                                                <SelectItem
                                                    key={s.id}
                                                    value={String(s.id)}
                                                >
                                                    <div className="flex items-center gap-2">
                                                        <span
                                                            className="h-2 w-2 rounded-full"
                                                            style={{
                                                                backgroundColor:
                                                                    s.color,
                                                            }}
                                                        />
                                                        {s.name}
                                                    </div>
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                {/* Priority */}
                                <div className="space-y-1.5">
                                    <Label className="text-xs">Priority</Label>
                                    <Select
                                        value={task.priority}
                                        onValueChange={(val) =>
                                            handleUpdateField(
                                                'priority',
                                                val as TaskPriority,
                                            )
                                        }
                                    >
                                        <SelectTrigger className="w-full">
                                            <SelectValue placeholder="Select priority" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="urgent">
                                                Urgent
                                            </SelectItem>
                                            <SelectItem value="high">
                                                High
                                            </SelectItem>
                                            <SelectItem value="medium">
                                                Medium
                                            </SelectItem>
                                            <SelectItem value="low">
                                                Low
                                            </SelectItem>
                                            <SelectItem value="none">
                                                None
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                {/* Assignee */}
                                <div className="space-y-1.5">
                                    <Label className="text-xs">Assignee</Label>
                                    <Select
                                        value={
                                            task.assignee_id
                                                ? String(task.assignee_id)
                                                : 'unassigned'
                                        }
                                        onValueChange={(val) =>
                                            handleUpdateField(
                                                'assignee_id',
                                                val === 'unassigned'
                                                    ? null
                                                    : Number(val),
                                            )
                                        }
                                    >
                                        <SelectTrigger className="w-full">
                                            <SelectValue placeholder="Select assignee" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="unassigned">
                                                Unassigned
                                            </SelectItem>
                                            {members.map((m) => (
                                                <SelectItem
                                                    key={m.id}
                                                    value={String(
                                                        m.user?.id ?? m.id,
                                                    )}
                                                >
                                                    {m.user?.name ?? 'Member'}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                {/* Reporter */}
                                <div className="space-y-1.5 pt-2">
                                    <Label className="text-xs text-muted-foreground">
                                        Reporter
                                    </Label>
                                    <div className="flex items-center gap-2 text-sm font-medium">
                                        <UserCircle className="h-4 w-4 text-muted-foreground" />
                                        <span>
                                            {task.reporter?.name ?? 'Admin'}
                                        </span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Time Tracking Card */}
                        <Card>
                            <CardHeader className="pb-3">
                                <CardTitle className="flex items-center gap-2 text-sm font-semibold tracking-wider text-muted-foreground uppercase">
                                    <Clock className="h-4 w-4" /> Time Tracking
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <span className="text-xs text-muted-foreground">
                                        Total Logged:
                                    </span>
                                    <span className="text-sm font-bold">
                                        {totalHours} hrs
                                    </span>
                                </div>

                                {activeTimeEntry && (
                                    <div className="rounded-md border border-green-200 bg-green-50 p-2 text-xs text-green-800 dark:border-green-900/50 dark:bg-green-900/20 dark:text-green-300">
                                        <span className="mr-1.5 inline-block h-2 w-2 animate-pulse rounded-full bg-green-500" />
                                        Timer currently running
                                    </div>
                                )}

                                {task.time_entries &&
                                    task.time_entries.length > 0 && (
                                        <div className="max-h-40 space-y-1.5 overflow-y-auto border-t pt-2 text-xs text-muted-foreground">
                                            {task.time_entries.map((entry) => (
                                                <div
                                                    key={entry.id}
                                                    className="flex justify-between"
                                                >
                                                    <span>
                                                        {new Date(
                                                            entry.started_at,
                                                        ).toLocaleDateString()}
                                                    </span>
                                                    <span className="font-mono">
                                                        {entry.duration
                                                            ? `${Math.round(entry.duration / 60)}m`
                                                            : 'Running...'}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </>
    );
}

TaskShow.layout = {
    breadcrumbs: [
        {
            title: 'Admin',
            href: '/admin/dashboard',
        },
        {
            title: 'Projects',
            href: '/admin/projects',
        },
        {
            title: 'Task Details',
            href: '#',
        },
    ],
};
