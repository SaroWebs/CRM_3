<?php

namespace App\Services;

use App\Models\User;
use Illuminate\Support\Facades\Hash;

class IdentityService extends BaseService
{
    public function updateProfile(User $user, array $data): User
    {
        $user->update($data);

        return $user->fresh();
    }

    public function changePassword(User $user, string $password): User
    {
        $user->update(['password' => Hash::make($password)]);

        return $user->fresh();
    }

    public function createUser(array $data): User
    {
        $data['password'] = Hash::make($data['password']);

        return User::create($data);
    }

    public function deleteUser(User $user): void
    {
        $user->delete();
    }
}
