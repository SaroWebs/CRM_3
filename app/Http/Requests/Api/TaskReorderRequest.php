<?php

namespace App\Http\Requests\Api;

use App\Models\Task;
use Illuminate\Foundation\Http\FormRequest;

class TaskReorderRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()->can('reorder', Task::find($this->task_id));
    }

    public function rules(): array
    {
        return [
            'task_id' => 'required|exists:tasks,id',
            'status_id' => 'required|exists:task_statuses,id',
            'prev_rank' => 'nullable|string',
            'next_rank' => 'nullable|string',
        ];
    }
}
