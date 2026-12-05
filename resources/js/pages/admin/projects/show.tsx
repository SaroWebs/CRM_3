import { Head, router } from '@inertiajs/react';
import { LayoutGrid, List, Plus } from 'lucide-react';
import { useCallback, useState } from 'react';
import { KanbanBoard } from '@/components/tasks/kanban-board';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { Project, Task } from '@/types/project';

interface PageProps {
    project: Project;
    tasks: Task[];
}

type ViewMode = 'board' | 'list';

export default function ProjectShow({
    project,
    tasks: initialTasks,
}: PageProps) {
    const [view, setView] = useState<ViewMode>('board');
    const [tasks, setTasks] = useState<Task[]>(initialTasks);

    const handleReorder = useCallback(
        (
            taskId: number,
            statusId: number,
            prevRank: string | null,
            nextRank: string | null,
        ) => {
            // Optimistic update
            setTasks((prev) =>
                prev.map((t) =>
                    t.id === taskId ? { ...t, status_id: statusId } : t,
                ),
            );
            router.post(
                '/admin/tasks/reorder',
                {
                    task_id: taskId,
                    status_id: statusId,
                    prev_rank: prevRank,
                    next_rank: nextRank,
                },
                {
                    preserveState: true,
                    preserveScroll: true,
                },
            );
        },
        [],
    );

    const handleAddTask = useCallback(
        (statusId: number) => {
            const title = prompt('Task title:');
            if (!title?.trim()) return;
            router.post(
                '/admin/tasks',
                {
                    project_id: project.id,
                    title: title.trim(),
                    type: 'task',
                    status_id: statusId,
                },
                {
                    preserveState: true,
                    preserveScroll: true,
                    onSuccess: () => router.reload({ only: ['tasks'] }),
                },
            );
        },
        [project.id],
    );

    const handleTaskClick = useCallback((task: Task) => {
        router.visit(`/admin/tasks/${task.id}`);
    }, []);

    return (
        <>
            <Head title={project.name} />
            <div className="flex h-full flex-col">
                {/* Project Header */}
                <div className="flex items-center justify-between border-b bg-background px-4 py-3">
                    <div className="flex items-center gap-3">
                        <div
                            className="h-4 w-4 rounded-full"
                            style={{ backgroundColor: project.color }}
                        />
                        <h1 className="text-lg font-semibold">
                            {project.name}
                        </h1>
                        <span className="rounded bg-muted px-2 py-0.5 text-xs text-muted-foreground capitalize">
                            {project.status.replace('_', ' ')}
                        </span>
                    </div>
                    <div className="flex items-center gap-2">
                        {/* View switcher */}
                        <div className="flex rounded-lg border p-0.5">
                            {(['board', 'list'] as ViewMode[]).map((v) => (
                                <button
                                    key={v}
                                    onClick={() => setView(v)}
                                    className={cn(
                                        'rounded px-3 py-1 text-xs font-medium transition-colors',
                                        view === v
                                            ? 'bg-background text-foreground shadow'
                                            : 'text-muted-foreground hover:text-foreground',
                                    )}
                                >
                                    {v === 'board' ? (
                                        <>
                                            <LayoutGrid className="mr-1 inline h-3.5 w-3.5" />
                                            Board
                                        </>
                                    ) : (
                                        <>
                                            <List className="mr-1 inline h-3.5 w-3.5" />
                                            List
                                        </>
                                    )}
                                </button>
                            ))}
                        </div>
                        <Button
                            size="sm"
                            onClick={() =>
                                project.statuses[0] &&
                                handleAddTask(project.statuses[0].id)
                            }
                        >
                            <Plus className="mr-1 h-3.5 w-3.5" /> Add Task
                        </Button>
                    </div>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-hidden p-4">
                    {view === 'board' ? (
                        <KanbanBoard
                            statuses={project.statuses}
                            tasks={tasks}
                            onTaskClick={handleTaskClick}
                            onReorder={handleReorder}
                            onAddTask={handleAddTask}
                        />
                    ) : (
                        /* List View — simple table for now */
                        <div className="rounded-xl border bg-card">
                            <div className="grid grid-cols-[1fr_140px_120px_100px_80px] gap-0 border-b px-4 py-2 text-xs font-medium text-muted-foreground">
                                <span>Title</span>
                                <span>Assignee</span>
                                <span>Status</span>
                                <span>Priority</span>
                                <span>Due</span>
                            </div>
                            {tasks.map((task) => (
                                <button
                                    key={task.id}
                                    onClick={() => handleTaskClick(task)}
                                    className="grid w-full grid-cols-[1fr_140px_120px_100px_80px] gap-0 border-b px-4 py-2.5 text-left text-sm transition-colors last:border-0 hover:bg-muted/40"
                                >
                                    <span className="truncate font-medium">
                                        {task.title}
                                    </span>
                                    <span className="text-xs text-muted-foreground">
                                        {task.assignee?.name ?? '—'}
                                    </span>
                                    <span>
                                        {task.status && (
                                            <span
                                                className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-xs"
                                                style={{
                                                    backgroundColor:
                                                        task.status.color +
                                                        '22',
                                                    color: task.status.color,
                                                }}
                                            >
                                                <span
                                                    className="h-1.5 w-1.5 rounded-full"
                                                    style={{
                                                        backgroundColor:
                                                            task.status.color,
                                                    }}
                                                />
                                                {task.status.name}
                                            </span>
                                        )}
                                    </span>
                                    <span className="text-xs text-muted-foreground capitalize">
                                        {task.priority}
                                    </span>
                                    <span className="text-xs text-muted-foreground">
                                        {task.due_date
                                            ? new Date(
                                                  task.due_date,
                                              ).toLocaleDateString('en-US', {
                                                  month: 'short',
                                                  day: 'numeric',
                                              })
                                            : '—'}
                                    </span>
                                </button>
                            ))}
                            {tasks.length === 0 && (
                                <div className="py-12 text-center text-sm text-muted-foreground">
                                    No tasks yet.
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}

ProjectShow.layout = {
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
            title: 'Board',
            href: '#',
        },
    ],
};
