<?php

namespace App\Resources;

use App\Models\Employee;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class EmployeeResource extends JsonResource
{
    public static $wrap = 'employee';

    public function toArray(Request $request): array
    {
        /** @var Employee $this */
        return [
            'id' => $this->id,
            'user_id' => $this->user_id,
            'employee_id' => $this->employee_id,
            'department_id' => $this->department_id,
            'position' => $this->position,
            'hire_date' => $this->hire_date?->format('Y-m-d'),
            'salary' => $this->salary,
            'status' => $this->status,
            'phone' => $this->phone,
            'user' => $this->whenLoaded('user', fn () => [
                'id' => $this->user->id,
                'name' => $this->user->name,
                'email' => $this->user->email,
                'avatar' => $this->user->avatar,
            ]),
            'created_at' => $this->created_at?->toISOString(),
            'updated_at' => $this->updated_at?->toISOString(),
        ];
    }
}
