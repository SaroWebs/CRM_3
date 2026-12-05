<?php

namespace App\Http\Requests\Api;

use Illuminate\Foundation\Http\FormRequest;

class LeaveRejectRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()->can('reject', $this->route('leave'));
    }

    public function rules(): array
    {
        return [
            'rejection_reason' => 'required|string',
        ];
    }
}
