<?php

namespace App\Http\Requests\Api;

use App\Models\Task;
use Illuminate\Foundation\Http\FormRequest;

class TaskStoreRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()->can('create', Task::class);
    }

    public function rules(): array
    {
        return [
            'project_id' => 'required|exists:projects,id',
            'title' => 'required|string|max:500',
            'type' => 'required|in:epic,story,task,bug,subtask',
            'priority' => 'in:urgent,high,medium,low,none',
            'status_id' => 'nullable|exists:task_statuses,id',
            'epic_id' => 'nullable|exists:epics,id',
            'sprint_id' => 'nullable|exists:sprints,id',
            'parent_id' => 'nullable|exists:tasks,id',
            'assignee_id' => 'nullable|exists:users,id',
            'story_points' => 'nullable|integer|min:0',
            'estimate_hours' => 'nullable|numeric|min:0',
            'due_date' => 'nullable|date',
        ];
    }

    public function messages(): array
    {
        return [
            'project_id.required' => 'A project is required.',
            'title.required' => 'A task title is required.',
            'type.required' => 'A task type is required.',
        ];
    }
}
