<?php

namespace App\Policies;

use App\Models\LeaveRequest;
use App\Models\User;

class LeaveRequestPolicy
{
    public function view(User $user, LeaveRequest $leave): bool
    {
        return $leave->user_id === $user->id || $user->hasPermissionTo('leaves.view_all');
    }

    public function create(User $user): bool
    {
        return $user->hasPermissionTo('leaves.create');
    }

    public function update(User $user, LeaveRequest $leave): bool
    {
        return $leave->user_id === $user->id || $user->hasPermissionTo('leaves.view_all');
    }

    public function delete(User $user, LeaveRequest $leave): bool
    {
        return $leave->user_id === $user->id || $user->hasRole('super-admin');
    }

    public function approve(User $user, LeaveRequest $leave): bool
    {
        return $user->hasPermissionTo('leaves.approve');
    }

    public function reject(User $user, LeaveRequest $leave): bool
    {
        return $user->hasPermissionTo('leaves.reject');
    }
}
