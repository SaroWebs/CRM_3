<?php

namespace App\Http\Requests\Api;

use App\Models\LeaveRequest;
use Illuminate\Foundation\Http\FormRequest;

class LeaveStoreRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()->can('create', LeaveRequest::class);
    }

    public function rules(): array
    {
        return [
            'leave_type_id' => 'required|exists:leave_types,id',
            'start_date' => 'required|date',
            'end_date' => 'required|date|after_or_equal:start_date',
            'days_count' => 'required|numeric|min:0.5',
            'reason' => 'required|string',
        ];
    }
}
