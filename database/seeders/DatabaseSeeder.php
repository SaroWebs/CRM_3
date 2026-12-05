<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $this->call([
            RolesAndPermissionsSeeder::class,
            CompanySettingsSeeder::class,
            SuperAdminSeeder::class,
        ]);

        // User::factory(10)->create();

        $testUser = User::firstOrCreate(
            ['email' => 'test@example.com'],
            [
                'name' => 'Test User',
                'password' => bcrypt('password'),
                'status' => 'active',
                'email_verified_at' => now(),
            ],
        );

        if (! $testUser->hasAnyRole(['super-admin', 'admin', 'hr-manager', 'project-manager', 'team-lead', 'employee'])) {
            $testUser->assignRole('employee');
        }
    }
}
