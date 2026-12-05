<?php

namespace App\Services;

use App\Enums\AttendanceStatus;
use App\Models\Attendance;
use App\Models\TimeEntry;
use App\Models\User;
use Illuminate\Database\Eloquent\Collection;

class TimeTrackingService extends BaseService
{
    public function start(TimeEntry $entry, User $user): TimeEntry
    {
        TimeEntry::where('user_id', $user->id)
            ->where('is_running', true)
            ->each(function (TimeEntry $e) {
                $e->update([
                    'ended_at' => now(),
                    'duration_seconds' => now()->diffInSeconds($e->started_at),
                    'is_running' => false,
                ]);
            });

        $entry->update([
            'user_id' => $user->id,
            'started_at' => now(),
            'is_running' => true,
        ]);

        return $entry->fresh();
    }

    public function stop(TimeEntry $entry, User $user, ?string $description = null): TimeEntry
    {
        $entry->update([
            'ended_at' => now(),
            'duration_seconds' => now()->diffInSeconds($entry->started_at),
            'is_running' => false,
            'description' => $description,
        ]);

        return $entry->fresh();
    }

    public function index(User $user): Collection
    {
        return TimeEntry::with(['task', 'user'])
            ->where('user_id', $user->id)
            ->latest()
            ->get();
    }

    public function checkIn(User $user, ?string $date = null): Attendance
    {
        $date = $date ?? now()->toDateString();

        return Attendance::updateOrCreate(
            ['employee_id' => $user->employee?->id, 'date' => $date],
            ['check_in' => now(), 'status' => AttendanceStatus::Present->value]
        );
    }

    public function checkOut(User $user, ?string $date = null): Attendance
    {
        $date = $date ?? now()->toDateString();

        return Attendance::where('employee_id', $user->employee?->id)
            ->where('date', $date)
            ->update(['check_out' => now()]) && $entry = Attendance::where('employee_id', $user->employee?->id)
            ->where('date', $date)
            ->first();

        return $entry;
    }
}
