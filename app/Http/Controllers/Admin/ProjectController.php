<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\ProjectStoreRequest;
use App\Http\Requests\Api\ProjectUpdateRequest;
use App\Models\Project;
use App\Resources\ProjectResource;
use App\Services\ProjectService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ProjectController extends Controller
{
    public function __construct(private ProjectService $projects) {}

    public function index(Request $request): Response
    {
        $projects = Project::with(['owner:id,name,avatar', 'members'])
            ->where(function ($q) use ($request) {
                $q->where('owner_id', $request->user()->id)
                    ->orWhereHas('members', fn ($m) => $m->where('user_id', $request->user()->id));
            })
            ->withCount('tasks')
            ->latest()
            ->paginate(20);

        return Inertia::render('admin/projects/index', compact('projects'));
    }

    public function store(ProjectStoreRequest $request)
    {
        $project = $this->projects->createProject($request->user(), $request->validated());

        return redirect()->route('admin.projects.show', $project)->with('success', 'Project created.');
    }

    public function show(Project $project): Response
    {
        $project->load([
            'owner:id,name,avatar',
            'members.user:id,name,avatar',
            'statuses',
            'epics:id,project_id,name,color,status',
            'sprints' => fn ($q) => $q->whereIn('status', ['planning', 'active']),
        ]);

        $tasks = $project->tasks()
            ->with(['assignee:id,name,avatar', 'status:id,name,color,category', 'labels:id,name,color', 'epic:id,name,color'])
            ->withCount('subtasks')
            ->whereNull('parent_id')
            ->orderBy('rank')
            ->get();

        return Inertia::render('admin/projects/show', [
            'project' => new ProjectResource($project),
            'tasks' => $tasks,
        ]);
    }

    public function update(ProjectUpdateRequest $request, Project $project)
    {
        $project = $this->projects->updateProject($project, $request->validated());

        return back()->with('success', 'Project updated.');
    }

    public function destroy(Project $project)
    {
        $this->projects->destroy($project);

        return redirect()->route('admin.projects.index')->with('success', 'Project deleted.');
    }
}
