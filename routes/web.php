<?php

use App\Http\Controllers\Admin;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});

Route::middleware(['auth', 'verified', 'active'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('dashboard', Admin\DashboardController::class)->name('dashboard');

    // Projects
    Route::prefix('projects')->name('projects.')->group(function () {
        Route::get('/', [Admin\ProjectController::class, 'index'])->name('index');
        Route::post('/', [Admin\ProjectController::class, 'store'])->name('store');
        Route::get('/{project}', [Admin\ProjectController::class, 'show'])->name('show');
        Route::patch('/{project}', [Admin\ProjectController::class, 'update'])->name('update');
        Route::delete('/{project}', [Admin\ProjectController::class, 'destroy'])->name('destroy');
    });

    // Tasks
    Route::prefix('tasks')->name('tasks.')->group(function () {
        Route::post('/', [Admin\TaskController::class, 'store'])->name('store');
        Route::get('/{task}', [Admin\TaskController::class, 'show'])->name('show');
        Route::patch('/{task}', [Admin\TaskController::class, 'update'])->name('update');
        Route::delete('/{task}', [Admin\TaskController::class, 'destroy'])->name('destroy');
        Route::post('/reorder', [Admin\TaskController::class, 'reorder'])->name('reorder');
        Route::post('/{task}/comments', [Admin\TaskCommentController::class, 'store'])->name('comments.store');
        Route::delete('/{task}/comments/{comment}', [Admin\TaskCommentController::class, 'destroy'])->name('comments.destroy');
        Route::delete('/comments/{comment}', [Admin\TaskCommentController::class, 'destroy']);
    });

    // Time Tracking
    Route::prefix('time-entries')->name('time-entries.')->group(function () {
        Route::post('/start', [Admin\TimeEntryController::class, 'start'])->name('start');
        Route::patch('/{entry}/stop', [Admin\TimeEntryController::class, 'stop'])->name('stop');
    });

    // Employees
    Route::prefix('employees')->name('employees.')->group(function () {
        Route::get('/', [Admin\EmployeeController::class, 'index'])->name('index');
        Route::post('/', [Admin\EmployeeController::class, 'store'])->name('store');
        Route::patch('/{employee}', [Admin\EmployeeController::class, 'update'])->name('update');
        Route::delete('/{employee}', [Admin\EmployeeController::class, 'destroy'])->name('destroy');
    });

    // Attendance
    Route::prefix('attendance')->name('attendance.')->group(function () {
        Route::get('/', [Admin\AttendanceController::class, 'index'])->name('index');
        Route::post('/', [Admin\AttendanceController::class, 'store'])->name('store');
        Route::post('/check-in', [Admin\AttendanceController::class, 'checkIn'])->name('check-in');
        Route::post('/check-out', [Admin\AttendanceController::class, 'checkOut'])->name('check-out');
    });

    // Leaves
    Route::prefix('leaves')->name('leaves.')->group(function () {
        Route::get('/', [Admin\LeaveController::class, 'index'])->name('index');
        Route::post('/', [Admin\LeaveController::class, 'store'])->name('store');
        Route::post('/types', [Admin\LeaveController::class, 'storeType'])->name('types.store');
        Route::post('/{leaveRequest}/approve', [Admin\LeaveController::class, 'approve'])->name('approve');
        Route::post('/{leaveRequest}/reject', [Admin\LeaveController::class, 'reject'])->name('reject');
    });

    // Shifts
    Route::prefix('shifts')->name('shifts.')->group(function () {
        Route::get('/', [Admin\ShiftController::class, 'index'])->name('index');
        Route::post('/', [Admin\ShiftController::class, 'store'])->name('store');
        Route::patch('/{shift}', [Admin\ShiftController::class, 'update'])->name('update');
        Route::delete('/{shift}', [Admin\ShiftController::class, 'destroy'])->name('destroy');
        Route::post('/assign', [Admin\ShiftController::class, 'assign'])->name('assign');
    });
});

require __DIR__.'/settings.php';
