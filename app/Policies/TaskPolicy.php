<?php

namespace App\Policies;

use App\Enums\TaskStatusCategory;
use App\Exceptions\InvalidTaskTransitionException;
use App\Models\Task;
use App\Models\User;

class TaskPolicy
{
    public function view(User $user, Task $task): bool
    {
        return $user->canViewProject($task->project_id);
    }

    public function create(User $user): bool
    {
        return $user->hasPermissionTo('tasks.create');
    }

    public function update(User $user, Task $task): bool
    {
        return $user->canViewProject($task->project_id);
    }

    public function delete(User $user, Task $task): bool
    {
        return $user->hasPermissionTo('tasks.delete');
    }

    public function reorder(User $user, Task $task): bool
    {
        return $user->canViewProject($task->project_id);
    }

    public function startTimer(User $user, Task $task): bool
    {
        return $user->canViewProject($task->project_id);
    }

    /**
     * Validate a status transition against the state machine.
     */
    public function canTransition(User $user, Task $task, string $toCategory): bool
    {
        $from = $task->status?->category ?? TaskStatusCategory::Backlog->value;
        $to = TaskStatusCategory::from($toCategory);

        // Terminal states cannot leave.
        if ($task->status?->category === TaskStatusCategory::Done->value
            || $task->status?->category === TaskStatusCategory::Cancelled->value) {
            return false;
        }

        $allowed = match ($from) {
            TaskStatusCategory::Backlog->value => [TaskStatusCategory::Todo->value, TaskStatusCategory::Cancelled->value],
            TaskStatusCategory::Todo->value => [TaskStatusCategory::InProgress->value, TaskStatusCategory::Blocked->value, TaskStatusCategory::Cancelled->value],
            TaskStatusCategory::InProgress->value => [TaskStatusCategory::Blocked->value, TaskStatusCategory::InReview->value, TaskStatusCategory::Done->value, TaskStatusCategory::Cancelled->value],
            TaskStatusCategory::Blocked->value => [TaskStatusCategory::InProgress->value, TaskStatusCategory::Cancelled->value],
            TaskStatusCategory::InReview->value => [TaskStatusCategory::InProgress->value, TaskStatusCategory::Done->value, TaskStatusCategory::Cancelled->value, TaskStatusCategory::Backlog->value],
            default => [],
        };

        if (! in_array($to->value, $allowed, true)) {
            throw InvalidTaskTransitionException::from($from, $to->value);
        }

        return true;
    }
}
