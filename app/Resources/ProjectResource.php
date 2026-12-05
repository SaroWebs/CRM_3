<?php

namespace App\Resources;

use App\Models\Project;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ProjectResource extends JsonResource
{
    public static $wrap = 'project';

    public function toArray(Request $request): array
    {
        /** @var Project $this */
        return [
            'id' => $this->id,
            'name' => $this->name,
            'slug' => $this->slug,
            'description' => $this->description,
            'department_id' => $this->department_id,
            'owner_id' => $this->owner_id,
            'status' => $this->status,
            'type' => $this->type,
            'color' => $this->color,
            'icon' => $this->icon,
            'start_date' => $this->start_date?->format('Y-m-d'),
            'due_date' => $this->due_date?->format('Y-m-d'),
            'budget' => $this->budget,
            'progress' => $this->progress,
            'is_private' => $this->is_private,
            'owner' => $this->whenLoaded('owner', fn () => [
                'id' => $this->owner->id,
                'name' => $this->owner->name,
                'avatar' => $this->owner->avatar,
            ]),
            'members' => $this->whenLoaded('members', fn () => $this->members->map(fn ($m) => [
                'id' => $m->id,
                'user_id' => $m->user_id,
                'role' => $m->role,
                'permissions' => $m->permissions,
                'user' => optional($m->user)->only(['id', 'name', 'avatar']),
            ])),
            'tasks_count' => $this->whenLoaded('tasksCount', fn () => $this->tasks_count),
            'statuses' => $this->whenLoaded('statuses', fn () => $this->statuses->map(fn ($s) => [
                'id' => $s->id,
                'name' => $s->name,
                'category' => $s->category,
                'color' => $s->color,
                'is_default' => $s->is_default,
            ])),
            'epics' => $this->whenLoaded('epics', fn () => $this->epics->map(fn ($e) => [
                'id' => $e->id,
                'name' => $e->name,
                'color' => $e->color,
                'status' => $e->status,
            ])),
            'sprints' => $this->whenLoaded('sprints', fn () => $this->sprints->map(fn ($s) => [
                'id' => $s->id,
                'name' => $s->name,
                'status' => $s->status,
            ])),
            'created_at' => $this->created_at?->toISOString(),
            'updated_at' => $this->updated_at?->toISOString(),
        ];
    }
}
