<?php

use App\Http\Controllers\Api\AttendanceController as ApiAttendanceController;
use App\Http\Controllers\Api\EmployeeController as ApiEmployeeController;
use App\Http\Controllers\Api\LeaveController as ApiLeaveController;
use App\Http\Controllers\Api\ProjectController as ApiProjectController;
use App\Http\Controllers\Api\TaskController as ApiTaskController;
use App\Http\Controllers\Api\TimeEntryController as ApiTimeEntryController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth:sanctum', 'active', 'throttle:api'])
    ->prefix('api/v1')
    ->name('api.v1.')
    ->group(function () {
        Route::get('me', fn () => auth()->user())->name('me');

        Route::apiResource('projects', ApiProjectController::class)->except(['create', 'edit']);
        Route::apiResource('tasks', ApiTaskController::class)->except(['create', 'edit']);
        Route::post('tasks/reorder', [ApiTaskController::class, 'reorder'])->name('tasks.reorder');

        Route::apiResource('employees', ApiEmployeeController::class)->except(['create', 'edit']);

        Route::prefix('time-entries')->name('time-entries.')->group(function () {
            Route::post('start', [ApiTimeEntryController::class, 'start'])->name('start');
            Route::post('{entry}/stop', [ApiTimeEntryController::class, 'stop'])->name('stop');
            Route::get('', [ApiTimeEntryController::class, 'index'])->name('index');
        });

        Route::apiResource('leaves', ApiLeaveController::class)->except(['create', 'edit']);
        Route::post('leaves/{leave}/approve', [ApiLeaveController::class, 'approve'])->name('leaves.approve');
        Route::post('leaves/{leave}/reject', [ApiLeaveController::class, 'reject'])->name('leaves.reject');

        Route::prefix('attendance')->name('attendance.')->group(function () {
            Route::get('', [ApiAttendanceController::class, 'index'])->name('index');
            Route::post('check-in', [ApiAttendanceController::class, 'checkIn'])->name('check-in');
            Route::post('check-out', [ApiAttendanceController::class, 'checkOut'])->name('check-out');
        });
    });
