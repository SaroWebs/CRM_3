<?php

namespace App\Services;

use App\Models\Project;
use App\Models\User;
use Illuminate\Support\Str;

class ProjectService extends BaseService
{
    public function createProject(User $actor, array $data): Project
    {
        $data['owner_id'] = $actor->id;
        $data['slug'] = $data['slug'] ?? Str::slug($data['name']);

        $project = Project::create($data);

        $project->members()->create([
            'user_id' => $actor->id,
            'role' => 'owner',
            'permissions' => [],
        ]);

        (new ProjectStatusSeederService)->seedDefaults($project);

        return $project->load('owner', 'members.user');
    }

    public function updateProject(Project $project, array $data): Project
    {
        if (isset($data['name']) && empty($data['slug'])) {
            $data['slug'] = Str::slug($data['name']);
        }

        $project->update($data);

        return $project->fresh('owner', 'members');
    }

    public function destroy(Project $project): void
    {
        $project->delete();
    }

    public function addMember(Project $project, int $userId, string $role = 'member', array $permissions = []): void
    {
        $project->members()->updateOrCreate(
            ['user_id' => $userId],
            ['role' => $role, 'permissions' => $permissions]
        );
    }

    public function removeMember(Project $project, int $userId): void
    {
        $project->members()->where('user_id', $userId)->delete();
    }

    public function seedStatuses(Project $project): void
    {
        (new ProjectStatusSeederService)->seedDefaults($project);
    }
}
