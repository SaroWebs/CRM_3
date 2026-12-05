<?php

namespace App\Resources;

use App\Models\Task;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class TaskResource extends JsonResource
{
    public static $wrap = 'task';

    public function toArray(Request $request): array
    {
        /** @var Task $this */
        return [
            'id' => $this->id,
            'identifier' => $this->identifier,
            'project_id' => $this->project_id,
            'status_id' => $this->status_id,
            'status' => $this->whenLoaded('status', fn () => [
                'id' => $this->status->id,
                'name' => $this->status->name,
                'category' => $this->status->category,
                'color' => $this->status->color,
            ]),
            'epic_id' => $this->epic_id,
            'sprint_id' => $this->sprint_id,
            'parent_id' => $this->parent_id,
            'assignee_id' => $this->assignee_id,
            'reporter_id' => $this->reporter_id,
            'title' => $this->title,
            'description' => $this->description,
            'type' => $this->type,
            'priority' => $this->priority,
            'story_points' => $this->story_points,
            'estimate_hours' => $this->estimate_hours,
            'due_date' => $this->due_date?->format('Y-m-d'),
            'rank' => $this->rank,
            'is_archived' => $this->deleted_at?->exists(),
            'assignee' => $this->whenLoaded('assignee', fn () => [
                'id' => $this->assignee->id,
                'name' => $this->assignee->name,
                'avatar' => $this->assignee->avatar,
            ]),
            'reporter' => $this->whenLoaded('reporter', fn () => [
                'id' => $this->reporter->id,
                'name' => $this->reporter->name,
                'avatar' => $this->reporter->avatar,
            ]),
            'labels' => $this->whenLoaded('labels', fn () => $this->labels->map(fn ($l) => [
                'id' => $l->id,
                'name' => $l->name,
                'color' => $l->color,
            ])),
            'subtasks' => $this->whenLoaded('subtasks', fn () => TaskResource::collection($this->subtasks)),
            'comments_count' => $this->whenLoaded('comments', fn () => $this->comments->count()),
            'time_entries' => $this->whenLoaded('timeEntries', fn () => TimeEntryResource::collection($this->timeEntries)),
            'blocked_by' => $this->whenLoaded('blockedBy', fn () => TaskResource::collection($this->blockedBy)),
            'blocks' => $this->whenLoaded('blocks', fn () => TaskResource::collection($this->blocks)),
            'created_at' => $this->created_at?->toISOString(),
            'updated_at' => $this->updated_at?->toISOString(),
        ];
    }
}
