<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('tasks', function (Blueprint $table) {
            $table->id();
            $table->string('identifier')->unique(); // e.g. PRJ-42
            $table->foreignId('project_id')->constrained()->cascadeOnDelete();
            $table->foreignId('status_id')->nullable()->constrained('task_statuses')->nullOnDelete();
            $table->foreignId('epic_id')->nullable()->constrained()->nullOnDelete();
            $table->foreignId('sprint_id')->nullable()->constrained()->nullOnDelete();
            $table->foreignId('parent_id')->nullable()->constrained('tasks')->nullOnDelete();
            $table->foreignId('assignee_id')->nullable()->constrained('users')->nullOnDelete();
            $table->foreignId('reporter_id')->constrained('users');
            $table->string('title');
            $table->longText('description')->nullable(); // Tiptap JSON
            $table->enum('type', ['epic', 'story', 'task', 'bug', 'subtask'])->default('task');
            $table->enum('priority', ['urgent', 'high', 'medium', 'low', 'none'])->default('medium');
            $table->integer('story_points')->nullable();
            $table->decimal('estimate_hours', 8, 2)->nullable();
            $table->date('due_date')->nullable();
            $table->string('rank')->nullable(); // LexoRank for ordering
            $table->timestamps();
            $table->softDeletes();

            $table->index(['project_id', 'status_id']);
            $table->index(['project_id', 'sprint_id']);
            $table->index(['project_id', 'assignee_id']);
            $table->index('rank');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('tasks');
    }
};
