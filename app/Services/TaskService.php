<?php

namespace App\Services;

use App\Enums\TaskStatusCategory;
use App\Exceptions\DomainRecordNotFoundException;
use App\Exceptions\InvalidTaskTransitionException;
use App\Models\Task;
use App\Models\TaskStatus;
use App\Models\TimeEntry;
use App\Models\User;

class TaskService extends BaseService
{
    public function createTask(User $actor, array $data): Task
    {
        $projectId = $data['project_id'];
        $statusId = $data['status_id'] ?? null;

        if (! $statusId) {
            $statusId = TaskStatus::where('project_id', $projectId)
                ->where('is_default', true)
                ->value('id');
        }

        if (! $statusId) {
            throw DomainRecordNotFoundException::for('TaskStatus', $projectId);
        }

        $last = Task::where('project_id', $projectId)
            ->where('status_id', $statusId)
            ->whereNull('parent_id')
            ->orderByDesc('rank')
            ->first();

        $data['rank'] = $last
            ? LexoRankService::after($last->rank ?? LexoRankService::initial())
            : LexoRankService::initial();
        $data['reporter_id'] = $actor->id;

        return Task::create($data);
    }

    public function updateTask(Task $task, array $data): Task
    {
        $task->update($data);

        return $task->fresh(['status', 'assignee', 'labels']);
    }

    public function transitionStatus(Task $task, string $toCategory, User $actor): Task
    {
        $fromCategory = $task->status?->category ?? TaskStatusCategory::Backlog->value;

        if ($fromCategory === TaskStatusCategory::Done->value
            || $fromCategory === TaskStatusCategory::Cancelled->value) {
            throw InvalidTaskTransitionException::from($fromCategory, $toCategory);
        }

        $allowed = match ($fromCategory) {
            TaskStatusCategory::Backlog->value => [TaskStatusCategory::Todo->value, TaskStatusCategory::Cancelled->value],
            TaskStatusCategory::Todo->value => [TaskStatusCategory::InProgress->value, TaskStatusCategory::Blocked->value, TaskStatusCategory::Cancelled->value],
            TaskStatusCategory::InProgress->value => [TaskStatusCategory::Blocked->value, TaskStatusCategory::InReview->value, TaskStatusCategory::Done->value, TaskStatusCategory::Cancelled->value],
            TaskStatusCategory::Blocked->value => [TaskStatusCategory::InProgress->value, TaskStatusCategory::Cancelled->value],
            TaskStatusCategory::InReview->value => [TaskStatusCategory::InProgress->value, TaskStatusCategory::Done->value, TaskStatusCategory::Cancelled->value, TaskStatusCategory::Backlog->value],
            default => [],
        };

        if (! in_array($toCategory, $allowed, true)) {
            throw InvalidTaskTransitionException::from($fromCategory, $toCategory);
        }

        $status = TaskStatus::where('category', $toCategory)
            ->where('project_id', $task->project_id)
            ->first();

        if (! $status) {
            throw DomainRecordNotFoundException::for('TaskStatus', $toCategory);
        }

        $task->update(['status_id' => $status->id]);

        return $task->fresh('status');
    }

    public function reorderTask(Task $task, string $statusId, ?string $prevRank, ?string $nextRank): string
    {
        $rank = match (true) {
            $prevRank && $nextRank => LexoRankService::between($prevRank, $nextRank),
            (bool) $prevRank => LexoRankService::after($prevRank),
            (bool) $nextRank => LexoRankService::before($nextRank),
            default => LexoRankService::initial(),
        };

        $task->update(['status_id' => $statusId, 'rank' => $rank]);

        return $rank;
    }

    public function startTimer(User $user, string $taskId): TimeEntry
    {
        TimeEntry::where('user_id', $user->id)
            ->where('is_running', true)
            ->each(function (TimeEntry $e) {
                $e->update([
                    'ended_at' => now(),
                    'duration_seconds' => now()->diffInSeconds($e->started_at),
                    'is_running' => false,
                ]);
            });

        return TimeEntry::create([
            'task_id' => $taskId,
            'user_id' => $user->id,
            'started_at' => now(),
            'is_running' => true,
        ]);
    }

    public function stopTimer(TimeEntry $entry, User $user, ?string $description = null): TimeEntry
    {
        $entry->update([
            'ended_at' => now(),
            'duration_seconds' => now()->diffInSeconds($entry->started_at),
            'is_running' => false,
            'description' => $description,
        ]);

        return $entry->fresh();
    }

    public function destroy(Task $task): void
    {
        $task->delete();
    }
}
