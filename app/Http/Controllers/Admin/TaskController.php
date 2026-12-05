<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\TaskReorderRequest;
use App\Http\Requests\Api\TaskStoreRequest;
use App\Http\Requests\Api\TaskUpdateRequest;
use App\Models\Task;
use App\Resources\TaskResource;
use App\Services\TaskService;
use Illuminate\Http\JsonResponse;
use Inertia\Inertia;
use Inertia\Response;

class TaskController extends Controller
{
    public function __construct(private TaskService $tasks) {}

    public function store(TaskStoreRequest $request): JsonResponse
    {
        $task = $this->tasks->createTask($request->user(), $request->validated());

        return response()->json(new TaskResource($task->load('status', 'assignee', 'labels')), 201);
    }

    public function show(Task $task): Response
    {
        $task->load([
            'project:id,name,slug,color',
            'status',
            'epic',
            'sprint',
            'assignee:id,name,avatar',
            'reporter:id,name,avatar',
            'labels',
            'subtasks.assignee:id,name,avatar',
            'comments.user:id,name,avatar',
            'timeEntries.user:id,name,avatar',
            'blockedBy:id,identifier,title',
            'blocks:id,identifier,title',
        ]);

        return Inertia::render('admin/tasks/show', [
            'task' => new TaskResource($task),
            'statuses' => $task->project ? $task->project->statuses->pluck('name')->toArray() : [], // @phpstan-ignore-line property.notFound
            'members' => $task->project ? $task->project->members()->with('user:id,name,avatar')->get() : [], // @phpstan-ignore-line method.notFound
        ]);
    }

    public function update(TaskUpdateRequest $request, Task $task): JsonResponse
    {
        $task = $this->tasks->updateTask($task, $request->validated());

        return response()->json(new TaskResource($task));
    }

    public function reorder(TaskReorderRequest $request): JsonResponse
    {
        /** @var Task $task */
        $task = Task::findOrFail($request->task_id);

        $rank = $this->tasks->reorderTask(
            $task,
            $request->status_id,
            $request->prev_rank,
            $request->next_rank
        );

        return response()->json(['rank' => $rank]);
    }

    public function destroy(Task $task): JsonResponse
    {
        $this->tasks->destroy($task);

        return response()->json(null, 204);
    }
}
