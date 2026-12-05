<?php

namespace Database\Seeders;

use App\Models\CompanySetting;
use Illuminate\Database\Seeder;

class CompanySettingsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $settings = [
            ['group' => 'general', 'key' => 'company_name', 'value' => 'My Company', 'type' => 'string'],
            ['group' => 'general', 'key' => 'timezone', 'value' => 'UTC', 'type' => 'string'],
            ['group' => 'general', 'key' => 'date_format', 'value' => 'Y-m-d', 'type' => 'string'],
            ['group' => 'general', 'key' => 'currency', 'value' => 'USD', 'type' => 'string'],
            ['group' => 'attendance', 'key' => 'work_start_time', 'value' => '09:00', 'type' => 'string'],
            ['group' => 'attendance', 'key' => 'work_end_time', 'value' => '18:00', 'type' => 'string'],
            ['group' => 'attendance', 'key' => 'grace_minutes', 'value' => '15', 'type' => 'integer'],
            ['group' => 'attendance', 'key' => 'work_days', 'value' => json_encode([1, 2, 3, 4, 5]), 'type' => 'json'],
            ['group' => 'payroll', 'key' => 'pay_cycle', 'value' => 'monthly', 'type' => 'string'],
        ];

        foreach ($settings as $setting) {
            CompanySetting::updateOrCreate(
                ['group' => $setting['group'], 'key' => $setting['key']],
                ['value' => $setting['value'], 'type' => $setting['type']]
            );
        }
    }
}
