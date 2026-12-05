<?php

namespace App\Policies;

use App\Models\TimeEntry;
use App\Models\User;

class TimeEntryPolicy
{
    public function view(User $user, TimeEntry $entry): bool
    {
        return $entry->user_id === $user->id || $user->hasRole('super-admin');
    }

    public function create(User $user): bool
    {
        return $user->hasPermissionTo('time-entries.create');
    }

    public function update(User $user, TimeEntry $entry): bool
    {
        return $entry->user_id === $user->id || $user->hasRole('super-admin');
    }

    public function delete(User $user, TimeEntry $entry): bool
    {
        return $entry->user_id === $user->id || $user->hasRole('super-admin');
    }

    public function start(User $user): bool
    {
        return $user->hasPermissionTo('time-entries.start');
    }

    public function stop(User $user, TimeEntry $entry): bool
    {
        return $entry->user_id === $user->id || $user->hasRole('super-admin');
    }
}
