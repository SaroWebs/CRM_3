<?php

namespace App\Policies;

use App\Models\User;

class UserPolicy
{
    public function view(User $user): bool
    {
        return true;
    }

    public function create(User $user): bool
    {
        return $user->hasRole('super-admin');
    }

    public function update(User $user, User $target): bool
    {
        return $user->id === $target->id || $user->hasRole('super-admin');
    }

    public function delete(User $user, User $target): bool
    {
        return $user->hasRole('super-admin');
    }
}
