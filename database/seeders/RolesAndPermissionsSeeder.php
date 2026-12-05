<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use Spatie\Permission\PermissionRegistrar;

class RolesAndPermissionsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Reset cached roles and permissions
        app()[PermissionRegistrar::class]->forgetCachedPermissions();

        // Define permission groups
        $permissions = [
            'users' => ['users.view', 'users.create', 'users.edit', 'users.delete'],
            'departments' => ['departments.view', 'departments.create', 'departments.edit', 'departments.delete'],
            'projects' => ['projects.view', 'projects.create', 'projects.edit', 'projects.delete', 'projects.manage-team'],
            'tasks' => ['tasks.view', 'tasks.create', 'tasks.edit', 'tasks.delete', 'tasks.assign', 'tasks.change-status'],
            'attendance' => ['attendance.view', 'attendance.view-all', 'attendance.edit', 'attendance.approve'],
            'leaves' => ['leaves.view', 'leaves.create', 'leaves.approve', 'leaves.manage-types'],
            'payroll' => ['payroll.view', 'payroll.run', 'payroll.approve'],
            'reports' => ['reports.view', 'reports.view-all', 'reports.export'],
            'settings' => ['settings.view', 'settings.edit'],
        ];

        // Create all permissions
        $allPermissions = [];
        foreach ($permissions as $group => $perms) {
            foreach ($perms as $permission) {
                $allPermissions[] = Permission::firstOrCreate(['name' => $permission]);
            }
        }

        // Create roles and assign permissions
        $superAdmin = Role::firstOrCreate(['name' => 'super-admin']);
        // super-admin gets all permissions
        $superAdmin->givePermissionTo(Permission::all());

        $admin = Role::firstOrCreate(['name' => 'admin']);
        $admin->givePermissionTo([
            'users.view', 'users.create', 'users.edit', 'users.delete',
            'departments.view', 'departments.create', 'departments.edit', 'departments.delete',
            'projects.view', 'projects.create', 'projects.edit', 'projects.delete', 'projects.manage-team',
            'tasks.view', 'tasks.create', 'tasks.edit', 'tasks.delete', 'tasks.assign', 'tasks.change-status',
            'attendance.view', 'attendance.view-all', 'attendance.edit', 'attendance.approve',
            'leaves.view', 'leaves.create', 'leaves.approve', 'leaves.manage-types',
            'payroll.view', 'payroll.run', 'payroll.approve',
            'reports.view', 'reports.view-all', 'reports.export',
            'settings.view', 'settings.edit',
        ]);

        $hrManager = Role::firstOrCreate(['name' => 'hr-manager']);
        $hrManager->givePermissionTo([
            'users.view', 'users.create', 'users.edit',
            'departments.view', 'departments.create', 'departments.edit',
            'attendance.view', 'attendance.view-all', 'attendance.edit', 'attendance.approve',
            'leaves.view', 'leaves.create', 'leaves.approve', 'leaves.manage-types',
            'payroll.view', 'payroll.run', 'payroll.approve',
            'reports.view', 'reports.view-all', 'reports.export',
        ]);

        $projectManager = Role::firstOrCreate(['name' => 'project-manager']);
        $projectManager->givePermissionTo([
            'users.view',
            'departments.view',
            'projects.view', 'projects.create', 'projects.edit', 'projects.delete', 'projects.manage-team',
            'tasks.view', 'tasks.create', 'tasks.edit', 'tasks.delete', 'tasks.assign', 'tasks.change-status',
            'attendance.view', 'attendance.view-all',
            'leaves.view', 'leaves.approve',
            'reports.view', 'reports.view-all',
        ]);

        $teamLead = Role::firstOrCreate(['name' => 'team-lead']);
        $teamLead->givePermissionTo([
            'users.view',
            'departments.view',
            'projects.view',
            'tasks.view', 'tasks.create', 'tasks.edit', 'tasks.assign', 'tasks.change-status',
            'attendance.view', 'attendance.view-all',
            'leaves.view', 'leaves.approve',
            'reports.view',
        ]);

        $employee = Role::firstOrCreate(['name' => 'employee']);
        $employee->givePermissionTo([
            'users.view',
            'departments.view',
            'projects.view',
            'tasks.view', 'tasks.create', 'tasks.edit', 'tasks.change-status',
            'attendance.view',
            'leaves.view', 'leaves.create',
            'reports.view',
        ]);
    }
}
