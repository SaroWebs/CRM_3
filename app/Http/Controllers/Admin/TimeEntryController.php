<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\TimeEntryStartRequest;
use App\Http\Requests\Api\TimeEntryStopRequest;
use App\Models\TimeEntry;
use Illuminate\Http\JsonResponse;

class TimeEntryController extends Controller
{
    public function start(TimeEntryStartRequest $request): JsonResponse
    {
        $request->validate(['task_id' => 'required|exists:tasks,id']);

        TimeEntry::where('user_id', $request->user()->id)
            ->where('is_running', true)
            ->each(function (TimeEntry $e) {
                $e->update([
                    'ended_at' => now(),
                    'duration_seconds' => now()->diffInSeconds($e->started_at),
                    'is_running' => false,
                ]);
            });

        $entry = TimeEntry::create([
            'task_id' => $request->task_id,
            'user_id' => $request->user()->id,
            'started_at' => now(),
            'is_running' => true,
        ]);

        return response()->json(['entry' => $entry], 201);
    }

    public function stop(TimeEntryStopRequest $request, TimeEntry $entry): JsonResponse
    {
        if ($entry->user_id !== $request->user()->id) {
            abort(403);
        }

        $entry->update([
            'ended_at' => now(),
            'duration_seconds' => now()->diffInSeconds($entry->started_at),
            'is_running' => false,
            'description' => $request->description,
        ]);

        return response()->json(['entry' => $entry]);
    }
}
