<?php

namespace App\Services;

use App\Models\Project;
use App\Models\TaskStatus;

class ProjectStatusSeederService
{
    public static function seedDefaults(Project $project): void
    {
        $defaults = [
            ['name' => 'Backlog',     'color' => '#6b7280', 'category' => 'todo',        'sort_order' => 0, 'is_default' => true],
            ['name' => 'To Do',       'color' => '#3b82f6', 'category' => 'todo',        'sort_order' => 1, 'is_default' => false],
            ['name' => 'In Progress', 'color' => '#f59e0b', 'category' => 'in_progress', 'sort_order' => 2, 'is_default' => false],
            ['name' => 'In Review',   'color' => '#8b5cf6', 'category' => 'in_progress', 'sort_order' => 3, 'is_default' => false],
            ['name' => 'Done',        'color' => '#10b981', 'category' => 'done',        'sort_order' => 4, 'is_default' => false],
        ];

        foreach ($defaults as $d) {
            TaskStatus::create(array_merge($d, ['project_id' => $project->id]));
        }
    }
}
