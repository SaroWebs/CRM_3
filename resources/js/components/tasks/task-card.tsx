import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Calendar, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Task } from '@/types/project';
import { PriorityBadge } from './priority-badge';

interface TaskCardProps {
    task: Task;
    onClick?: (task: Task) => void;
}

export function TaskCard({ task, onClick }: TaskCardProps) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({
        id: task.id,
        data: { type: 'task', task },
    });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
            {...attributes}
            {...listeners}
            onClick={() => onClick?.(task)}
            className={cn(
                'group cursor-pointer rounded-lg border border-border bg-card p-3 shadow-sm transition-shadow hover:shadow-md',
                isDragging && 'opacity-50 ring-2 ring-primary',
            )}
        >
            {/* Priority + Identifier */}
            <div className="mb-2 flex items-center justify-between gap-2">
                <span className="font-mono text-xs text-muted-foreground">
                    {task.identifier}
                </span>
                <PriorityBadge priority={task.priority} />
            </div>

            {/* Title */}
            <p className="mb-2 line-clamp-2 text-sm font-medium text-foreground">
                {task.title}
            </p>

            {/* Labels */}
            {task.labels.length > 0 && (
                <div className="mb-2 flex flex-wrap gap-1">
                    {task.labels.map((l) => (
                        <span
                            key={l.id}
                            className="rounded px-1.5 py-0.5 text-[10px] font-medium text-white"
                            style={{ backgroundColor: l.color }}
                        >
                            {l.name}
                        </span>
                    ))}
                </div>
            )}

            {/* Footer */}
            <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    {task.due_date && (
                        <span className="flex items-center gap-0.5">
                            <Calendar className="h-3 w-3" />
                            {new Date(task.due_date).toLocaleDateString(
                                'en-US',
                                { month: 'short', day: 'numeric' },
                            )}
                        </span>
                    )}
                    {task.subtasks_count > 0 && (
                        <span className="flex items-center gap-0.5">
                            <Clock className="h-3 w-3" />
                            {task.subtasks_count}
                        </span>
                    )}
                </div>
                {task.assignee && (
                    <div
                        className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground"
                        title={task.assignee.name}
                    >
                        {task.assignee.name.charAt(0).toUpperCase()}
                    </div>
                )}
            </div>
        </div>
    );
}
