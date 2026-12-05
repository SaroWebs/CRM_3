<?php

namespace App\Http\Requests\Api;

use App\Models\TimeEntry;
use Illuminate\Foundation\Http\FormRequest;

class TimeEntryStopRequest extends FormRequest
{
    public function authorize(): bool
    {
        $entry = TimeEntry::find($this->route('entry'));

        return $entry ? $this->user()->can('stop', $entry) : false;
    }

    public function rules(): array
    {
        return [
            'description' => 'sometimes|nullable|string|max:1000',
        ];
    }
}
