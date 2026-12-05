import { cn } from '@/lib/utils';
import type { TaskPriority } from '@/types/project';

const config: Record<TaskPriority, { label: string; className: string }> = {
    urgent: {
        label: 'Urgent',
        className:
            'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
    },
    high: {
        label: 'High',
        className:
            'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
    },
    medium: {
        label: 'Medium',
        className:
            'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    },
    low: {
        label: 'Low',
        className:
            'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    },
    none: {
        label: 'None',
        className:
            'bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400',
    },
};

export function PriorityBadge({ priority }: { priority: TaskPriority }) {
    const { label, className } = config[priority];
    return (
        <span
            className={cn(
                'inline-flex items-center rounded px-1.5 py-0.5 text-xs font-medium',
                className,
            )}
        >
            {label}
        </span>
    );
}
