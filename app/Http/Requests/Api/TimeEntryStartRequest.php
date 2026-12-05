<?php

namespace App\Http\Requests\Api;

use App\Models\TimeEntry;
use Illuminate\Foundation\Http\FormRequest;

class TimeEntryStartRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()->can('start', TimeEntry::class);
    }

    public function rules(): array
    {
        return [
            'task_id' => 'required|exists:tasks,id',
        ];
    }
}
