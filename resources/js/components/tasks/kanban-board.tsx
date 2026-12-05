import {
    DndContext,
    DragOverlay,
    PointerSensor,
    useSensor,
    useSensors,
    type DragEndEvent,
    type DragStartEvent,
} from '@dnd-kit/core';
import {
    SortableContext,
    verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import type { Task, TaskStatus } from '@/types/project';
import { TaskCard } from './task-card';

interface KanbanBoardProps {
    statuses: TaskStatus[];
    tasks: Task[];
    onTaskClick: (task: Task) => void;
    onReorder: (
        taskId: number,
        statusId: number,
        prevRank: string | null,
        nextRank: string | null,
    ) => void;
    onAddTask: (statusId: number) => void;
}

export function KanbanBoard({
    statuses,
    tasks,
    onTaskClick,
    onReorder,
    onAddTask,
}: KanbanBoardProps) {
    const [activeTask, setActiveTask] = useState<Task | null>(null);

    const sensors = useSensors(
        useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    );

    const getColumnTasks = (statusId: number) =>
        tasks
            .filter((t) => t.status_id === statusId)
            .sort((a, b) => (a.rank ?? '').localeCompare(b.rank ?? ''));

    const handleDragStart = (e: DragStartEvent) => {
        const task = tasks.find((t) => t.id === e.active.id);
        if (task) setActiveTask(task);
    };

    const handleDragEnd = (e: DragEndEvent) => {
        setActiveTask(null);
        const { active, over } = e;
        if (!over || active.id === over.id) return;

        const movedTask = tasks.find((t) => t.id === active.id);
        if (!movedTask) return;

        // Determine target status from over element data
        const overData = over.data.current;
        const targetStatusId =
            overData?.type === 'column'
                ? (over.id as number)
                : (overData?.task?.status_id ?? movedTask.status_id);

        const colTasks = getColumnTasks(targetStatusId as number).filter(
            (t) => t.id !== movedTask.id,
        );
        const overIdx = colTasks.findIndex((t) => t.id === over.id);

        const prev = overIdx > 0 ? colTasks[overIdx - 1].rank : null;
        const next =
            overIdx >= 0 && overIdx < colTasks.length
                ? colTasks[overIdx].rank
                : null;

        onReorder(movedTask.id, targetStatusId as number, prev, next);
    };

    return (
        <DndContext
            sensors={sensors}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
        >
            <div className="flex h-full gap-3 overflow-x-auto pb-4">
                {statuses.map((status) => {
                    const colTasks = getColumnTasks(status.id);
                    return (
                        <div
                            key={status.id}
                            className="flex w-72 flex-shrink-0 flex-col rounded-xl bg-muted/40 p-2"
                        >
                            {/* Column header */}
                            <div className="mb-2 flex items-center justify-between px-1">
                                <div className="flex items-center gap-2">
                                    <div
                                        className="h-2.5 w-2.5 rounded-full"
                                        style={{
                                            backgroundColor: status.color,
                                        }}
                                    />
                                    <span className="text-sm font-semibold text-foreground">
                                        {status.name}
                                    </span>
                                    <span className="rounded bg-muted px-1.5 py-0.5 text-xs text-muted-foreground">
                                        {colTasks.length}
                                    </span>
                                </div>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-6 w-6"
                                    onClick={() => onAddTask(status.id)}
                                >
                                    <Plus className="h-3.5 w-3.5" />
                                </Button>
                            </div>

                            {/* Cards */}
                            <SortableContext
                                items={colTasks.map((t) => t.id)}
                                strategy={verticalListSortingStrategy}
                            >
                                <div className="flex flex-col gap-2 overflow-y-auto">
                                    {colTasks.map((task) => (
                                        <TaskCard
                                            key={task.id}
                                            task={task}
                                            onClick={onTaskClick}
                                        />
                                    ))}
                                </div>
                            </SortableContext>
                        </div>
                    );
                })}
            </div>

            <DragOverlay>
                {activeTask && <TaskCard task={activeTask} />}
            </DragOverlay>
        </DndContext>
    );
}
