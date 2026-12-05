<?php

namespace App\Http\Requests\Api;

use Illuminate\Foundation\Http\FormRequest;

class TaskUpdateRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()->can('update', $this->route('task'));
    }

    public function rules(): array
    {
        return [
            'title' => 'sometimes|string|max:500',
            'description' => 'nullable|string',
            'status_id' => 'sometimes|nullable|exists:task_statuses,id',
            'assignee_id' => 'sometimes|nullable|exists:users,id',
            'priority' => 'sometimes|in:urgent,high,medium,low,none',
            'story_points' => 'sometimes|nullable|integer|min:0',
            'estimate_hours' => 'sometimes|nullable|numeric|min:0',
            'due_date' => 'sometimes|nullable|date',
            'epic_id' => 'sometimes|nullable|exists:epics,id',
            'sprint_id' => 'sometimes|nullable|exists:sprints,id',
        ];
    }
}
