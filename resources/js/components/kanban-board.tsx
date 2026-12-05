import { cn } from '@/lib/utils';
import { DndContext, useDroppable, closestCenter } from '@dnd-kit/core';
import {
    useSortable,
    SortableContext,
    verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useState } from 'react';

interface Task {
    id: string;
    title: string;
    columnId: string;
}

interface Column {
    id: string;
    title: string;
    tasks: Task[];
}

const initialColumns: Column[] = [
    {
        id: 'to-do',
        title: 'To Do',
        tasks: [
            { id: '1', title: 'Design mockups', columnId: 'to-do' },
            { id: '2', title: 'Write requirements', columnId: 'to-do' },
            { id: '3', title: 'Setup CI/CD', columnId: 'to-do' },
        ],
    },
    {
        id: 'in-progress',
        title: 'In Progress',
        tasks: [
            { id: '4', title: 'Fix auth bug', columnId: 'in-progress' },
            { id: '5', title: 'Implement dashboard', columnId: 'in-progress' },
        ],
    },
    {
        id: 'review',
        title: 'Review',
        tasks: [{ id: '6', title: 'Code review PR #42', columnId: 'review' }],
    },
    {
        id: 'done',
        title: 'Done',
        tasks: [
            { id: '7', title: 'Setup analytics', columnId: 'done' },
            { id: '8', title: 'Write docs', columnId: 'done' },
        ],
    },
];

function SortableTask({ task }: { task: Task }) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id: task.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
            className={cn(
                'task mb-2 cursor-move rounded-md p-3',
                'bg-white dark:bg-neutral-900',
                'hover:bg-teal-50 dark:hover:bg-teal-900',
                'shadow-sm',
            )}
            {...attributes}
            {...listeners}
        >
            <div className="flex items-center justify-between">
                <span className="font-medium text-foreground">
                    {task.title}
                </span>
                <svg
                    className="h-4 w-4 text-teal-400"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                >
                    <path d="M8 5l7 7-3 3" />
                </svg>
            </div>
        </div>
    );
}

function ColumnComponent({
    column,
    onDragOver,
    onDragLeave,
}: {
    column: Column;
    onDragOver: (id: string) => void;
    onDragLeave: () => void;
}) {
    const { setNodeRef, isOver } = useDroppable({ id: column.id });

    return (
        <div
            ref={setNodeRef}
            className={cn(
                'column min-w-[250px] p-4',
                isOver
                    ? 'bg-teal-100 dark:bg-teal-900/30'
                    : 'bg-teal-50 dark:bg-neutral-900',
                'border-medium-gray/30 border-b',
            )}
            onMouseOver={() => onDragOver(column.id)}
            onMouseLeave={onDragLeave}
        >
            <h4 className="mb-3 text-sm font-medium text-foreground">
                {column.title}
            </h4>
            <SortableContext
                items={column.tasks.map((t) => t.id)}
                strategy={verticalListSortingStrategy}
            >
                {column.tasks.map((task) => (
                    <SortableTask key={task.id} task={task} />
                ))}
            </SortableContext>
            <div className="mt-3 cursor-pointer p-2 text-xs text-teal-400 hover:underline">
                + Add task
            </div>
        </div>
    );
}

export function KanbanBoard() {
    const [columns, setColumns] = useState<Column[]>(initialColumns);
    const [activeId, setActiveId] = useState<string | null>(null);

    const handleDragOver = (id: string) => setActiveId(id);
    const handleDragLeave = () => setActiveId(null);

    const handleDragEnd = (event: any) => {
        const { active, over } = event;
        if (!over) return;

        const draggedId = active.id as string;
        const overId = over.id as string;

        // Find source and destination columns
        let sourceColumn: Column | undefined;
        let destColumn: Column | undefined;
        let taskIndex = -1;

        for (const col of columns) {
            const idx = col.tasks.findIndex((t) => t.id === draggedId);
            if (idx !== -1) {
                sourceColumn = col;
                taskIndex = idx;
            }
            if (col.id === overId) {
                destColumn = col;
            }
        }

        if (!sourceColumn || !destColumn || sourceColumn.id === destColumn.id)
            return;

        // Move task
        setColumns((prev) =>
            prev.map((col) => {
                if (col.id === sourceColumn!.id) {
                    return {
                        ...col,
                        tasks: col.tasks.filter((t) => t.id !== activeId),
                    };
                }
                if (col.id === destColumn!.id) {
                    const task = sourceColumn!.tasks[taskIndex];
                    return {
                        ...col,
                        tasks: [
                            ...col.tasks,
                            { ...task, columnId: destColumn!.id },
                        ],
                    };
                }
                return col;
            }),
        );
    };

    return (
        <DndContext
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
        >
            <div className="flex gap-4 overflow-x-auto pb-4">
                {columns.map((column) => (
                    <ColumnComponent
                        key={column.id}
                        column={column}
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                    />
                ))}
            </div>
        </DndContext>
    );
}
