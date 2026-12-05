<?php

namespace App\Policies;

use App\Models\Employee;
use App\Models\User;

class EmployeePolicy
{
    public function view(User $user, Employee $employee): bool
    {
        return $user->id === $employee->user_id || $user->hasRole('super-admin');
    }

    public function create(User $user): bool
    {
        return $user->hasPermissionTo('employees.create');
    }

    public function update(User $user, Employee $employee): bool
    {
        return $user->id === $employee->user_id || $user->hasRole('super-admin');
    }

    public function delete(User $user, Employee $employee): bool
    {
        return $user->hasRole('super-admin');
    }
}
