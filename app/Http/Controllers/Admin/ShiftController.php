<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Employee;
use App\Models\EmployeeShiftAssignment;
use App\Models\Shift;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ShiftController extends Controller
{
    public function index(): Response
    {
        $shifts = Shift::withCount('assignments')
            ->latest()
            ->paginate(25);

        $employees = Employee::with('user:id,name')->get();

        return Inertia::render('admin/shifts/index', [
            'shifts' => $shifts,
            'employees' => $employees,
        ]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string|max:255|unique:shifts,name',
            'start_time' => 'required',
            'end_time' => 'required',
            'grace_minutes' => 'nullable|integer|min:0',
            'work_days' => 'required|array',
            'is_active' => 'boolean',
        ]);

        Shift::create($data);

        return redirect()->back()->with('success', 'Shift created successfully.');
    }

    public function update(Request $request, Shift $shift)
    {
        $data = $request->validate([
            'name' => 'sometimes|string|max:255|unique:shifts,name,'.$shift->id,
            'start_time' => 'sometimes',
            'end_time' => 'sometimes',
            'grace_minutes' => 'nullable|integer|min:0',
            'work_days' => 'sometimes|array',
            'is_active' => 'boolean',
        ]);

        $shift->update($data);

        return redirect()->back()->with('success', 'Shift updated successfully.');
    }

    public function destroy(Shift $shift)
    {
        $shift->delete();

        return redirect()->back()->with('success', 'Shift deleted successfully.');
    }

    public function assign(Request $request)
    {
        $data = $request->validate([
            'employee_id' => 'required|exists:employees,id',
            'shift_id' => 'required|exists:shifts,id',
            'effective_from' => 'required|date',
            'effective_to' => 'nullable|date|after_or_equal:effective_from',
        ]);

        // Deactivate previous active assignments for this employee
        EmployeeShiftAssignment::where('employee_id', $data['employee_id'])
            ->where('is_active', true)
            ->update(['is_active' => false]);

        EmployeeShiftAssignment::create([
            'employee_id' => $data['employee_id'],
            'shift_id' => $data['shift_id'],
            'effective_from' => $data['effective_from'],
            'effective_to' => $data['effective_to'] ?? null,
            'is_active' => true,
        ]);

        return redirect()->back()->with('success', 'Shift assigned to employee.');
    }
}
