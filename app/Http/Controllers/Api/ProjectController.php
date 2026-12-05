<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\ProjectStoreRequest;
use App\Http\Requests\Api\ProjectUpdateRequest;
use App\Models\Project;
use App\Resources\ProjectResource;
use App\Services\ProjectService;
use Illuminate\Http\JsonResponse;

class ProjectController extends Controller
{
    public function __construct(private ProjectService $projects) {}

    public function index(Request $request): JsonResponse
    {
        $query = Project::with(['owner:id,name,avatar', 'members.user:id,name,avatar'])->withCount('tasks');

        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        $projects = $query->latest()->paginate(20);

        return response()->json(ProjectResource::collection($projects));
    }

    public function store(ProjectStoreRequest $request): JsonResponse
    {
        $project = $this->projects->createProject($request->user(), $request->validated());

        return response()->json(new ProjectResource($project), 201);
    }

    public function show(Project $project): JsonResponse
    {
        $project->load(['owner:id,name,avatar', 'members.user:id,name,avatar', 'statuses', 'tasks']);

        return response()->json(new ProjectResource($project));
    }

    public function update(ProjectUpdateRequest $request, Project $project): JsonResponse
    {
        $project = $this->projects->updateProject($project, $request->validated());

        return response()->json(new ProjectResource($project));
    }

    public function destroy(Project $project): JsonResponse
    {
        $this->projects->destroy($project);

        return response()->json(null, 204);
    }
}
