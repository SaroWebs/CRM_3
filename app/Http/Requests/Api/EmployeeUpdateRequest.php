<?php

namespace App\Http\Requests\Api;

use Illuminate\Foundation\Http\FormRequest;

class EmployeeUpdateRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()->can('update', $this->route('employee'));
    }

    public function rules(): array
    {
        return [
            'department_id' => 'sometimes|nullable|exists:departments,id',
            'position' => 'sometimes|required|string|max:255',
            'hire_date' => 'sometimes|required|date',
            'salary' => 'sometimes|nullable|numeric|min:0',
            'status' => 'sometimes|required|in:active,inactive,on_leave,terminated',
            'phone' => 'sometimes|nullable|string|max:50',
        ];
    }
}
