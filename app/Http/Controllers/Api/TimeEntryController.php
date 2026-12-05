<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\TimeEntryStartRequest;
use App\Http\Requests\Api\TimeEntryStopRequest;
use App\Models\TimeEntry;
use App\Resources\TimeEntryResource;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class TimeEntryController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $entries = TimeEntry::with(['task', 'user:id,name,avatar'])
            ->where('user_id', $request->user()->id)
            ->latest()
            ->paginate(20);

        return response()->json(TimeEntryResource::collection($entries));
    }

    public function start(TimeEntryStartRequest $request): JsonResponse
    {
        $entry = TimeEntry::create([
            'task_id' => $request->task_id,
            'user_id' => $request->user()->id,
            'started_at' => now(),
            'is_running' => true,
        ]);

        return response()->json(new TimeEntryResource($entry->load('task', 'user')), 201);
    }

    public function stop(TimeEntryStopRequest $request, TimeEntry $entry): JsonResponse
    {
        $entry->update([
            'ended_at' => now(),
            'duration_seconds' => now()->diffInSeconds($entry->started_at),
            'is_running' => false,
            'description' => $request->validated('description') ?? null,
        ]);

        return response()->json(new TimeEntryResource($entry->fresh()->load('task', 'user')));
    }
}
