<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Task extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'identifier',
        'project_id',
        'status_id',
        'epic_id',
        'sprint_id',
        'parent_id',
        'assignee_id',
        'reporter_id',
        'title',
        'description',
        'type',
        'priority',
        'story_points',
        'estimate_hours',
        'due_date',
        'rank',
    ];

    protected $casts = [
        'due_date' => 'date',
        'story_points' => 'integer',
        'estimate_hours' => 'decimal:2',
    ];

    public function project(): BelongsTo
    {
        return $this->belongsTo(Project::class);
    }

    public function status(): BelongsTo
    {
        return $this->belongsTo(TaskStatus::class, 'status_id');
    }

    public function epic(): BelongsTo
    {
        return $this->belongsTo(Epic::class);
    }

    public function sprint(): BelongsTo
    {
        return $this->belongsTo(Sprint::class);
    }

    public function parent(): BelongsTo
    {
        return $this->belongsTo(Task::class, 'parent_id');
    }

    public function subtasks(): HasMany
    {
        return $this->hasMany(Task::class, 'parent_id');
    }

    public function assignee(): BelongsTo
    {
        return $this->belongsTo(User::class, 'assignee_id');
    }

    public function reporter(): BelongsTo
    {
        return $this->belongsTo(User::class, 'reporter_id');
    }

    public function comments(): HasMany
    {
        return $this->hasMany(TaskComment::class)->latest();
    }

    public function timeEntries(): HasMany
    {
        return $this->hasMany(TimeEntry::class);
    }

    public function labels(): BelongsToMany
    {
        return $this->belongsToMany(Label::class, 'label_task');
    }

    public function blockedBy(): BelongsToMany
    {
        return $this->belongsToMany(Task::class, 'task_dependencies', 'task_id', 'depends_on_id')
            ->withPivot('type')
            ->wherePivot('type', 'blocks');
    }

    public function blocks(): BelongsToMany
    {
        return $this->belongsToMany(Task::class, 'task_dependencies', 'depends_on_id', 'task_id')
            ->withPivot('type')
            ->wherePivot('type', 'blocks');
    }

    protected static function boot(): void
    {
        parent::boot();
        static::creating(function (Task $task) {
            if (empty($task->identifier)) {
                $project = Project::find($task->project_id);
                $prefix = strtoupper(substr(preg_replace('/[^A-Za-z]/', '', $project->slug ?? 'TASK'), 0, 4));
                $count = Task::withTrashed()->where('project_id', $task->project_id)->count() + 1;
                $task->identifier = $prefix.'-'.$count;
            }
        });
    }
}
