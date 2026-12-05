<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Str;

class Project extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'name',
        'slug',
        'description',
        'department_id',
        'owner_id',
        'client_id',
        'status',
        'type',
        'color',
        'icon',
        'start_date',
        'due_date',
        'budget',
        'progress',
        'is_private',
    ];

    protected $casts = [
        'is_private' => 'boolean',
        'start_date' => 'date',
        'due_date' => 'date',
        'budget' => 'decimal:2',
        'progress' => 'integer',
    ];

    protected static function boot(): void
    {
        parent::boot();
        static::creating(function (Project $p) {
            if (empty($p->slug)) {
                $p->slug = Str::slug($p->name);
            }
        });
    }

    public function owner(): BelongsTo
    {
        return $this->belongsTo(User::class, 'owner_id');
    }

    public function department(): BelongsTo
    {
        return $this->belongsTo(Department::class);
    }

    public function members(): HasMany
    {
        return $this->hasMany(ProjectMember::class);
    }

    public function epics(): HasMany
    {
        return $this->hasMany(Epic::class)->orderBy('sort_order');
    }

    public function sprints(): HasMany
    {
        return $this->hasMany(Sprint::class)->latest();
    }

    public function statuses(): HasMany
    {
        return $this->hasMany(TaskStatus::class)->orderBy('sort_order');
    }

    public function tasks(): HasMany
    {
        return $this->hasMany(Task::class);
    }

    public function labels(): HasMany
    {
        return $this->hasMany(Label::class);
    }

    public function activeSprint(): HasMany
    {
        return $this->hasMany(Sprint::class)->where('status', 'active')->limit(1);
    }
}
