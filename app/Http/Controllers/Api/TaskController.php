<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\TaskReorderRequest;
use App\Http\Requests\Api\TaskStoreRequest;
use App\Http\Requests\Api\TaskUpdateRequest;
use App\Models\Task;
use App\Resources\TaskResource;
use App\Services\TaskService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class TaskController extends Controller
{
    public function __construct(private TaskService $tasks) {}

    public function index(Request $request): JsonResponse
    {
        $query = Task::query();

        if ($request->filled('project_id')) {
            $query->where('project_id', $request->project_id);
        }

        if ($request->filled('status_id')) {
            $query->where('status_id', $request->status_id);
        }

        if ($request->filled('assignee_id')) {
            $query->where('assignee_id', $request->assignee_id);
        }

        $tasks = $query->with(['status', 'assignee:id,name,avatar', 'labels:id,name,color'])
            ->latest()
            ->paginate(20);

        return response()->json(TaskResource::collection($tasks));
    }

    public function store(TaskStoreRequest $request): JsonResponse
    {
        $task = $this->tasks->createTask($request->user(), $request->validated());

        return response()->json(new TaskResource($task), 201);
    }

    public function show(Task $task): JsonResponse
    {
        $task->load(['status', 'assignee:id,name,avatar', 'reporter:id,name,avatar', 'labels', 'project']);

        return response()->json(new TaskResource($task));
    }

    public function update(TaskUpdateRequest $request, Task $task): JsonResponse
    {
        $task = $this->tasks->updateTask($task, $request->validated());

        return response()->json(new TaskResource($task));
    }

    public function destroy(Task $task): JsonResponse
    {
        $this->tasks->destroy($task);

        return response()->json(null, 204);
    }

    public function reorder(TaskReorderRequest $request): JsonResponse
    {
        $task = Task::findOrFail($request->task_id);

        $rank = $this->tasks->reorderTask(
            $task,
            $request->status_id,
            $request->prev_rank,
            $request->next_rank
        );

        return response()->json(['rank' => $rank]);
    }
}
