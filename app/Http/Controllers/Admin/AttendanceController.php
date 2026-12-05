<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Attendance;
use App\Models\Employee;
use App\Models\Shift;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AttendanceController extends Controller
{
    public function index(Request $request): Response
    {
        $date = $request->input('date', now()->toDateString());
        $employeeId = $request->input('employee_id');

        $attendances = Attendance::with(['employee.user:id,name,avatar', 'employee.department:id,name', 'shift:id,name'])
            ->when($date, fn ($q) => $q->whereDate('attendance_date', $date))
            ->when($employeeId, fn ($q) => $q->where('employee_id', $employeeId))
            ->latest('attendance_date')
            ->paginate(50)
            ->withQueryString();

        $userEmployee = $request->user()->employee;
        $todayAttendance = null;
        if ($userEmployee) {
            $todayAttendance = Attendance::where('employee_id', $userEmployee->id)
                ->whereDate('attendance_date', now()->toDateString())
                ->first();
        }

        $employees = Employee::with('user:id,name')->get();
        $shifts = Shift::where('is_active', true)->get();

        return Inertia::render('admin/attendance/index', [
            'attendances' => $attendances,
            'todayAttendance' => $todayAttendance,
            'employees' => $employees,
            'shifts' => $shifts,
            'filters' => [
                'date' => $date,
                'employee_id' => $employeeId,
            ],
        ]);
    }

    public function checkIn(Request $request)
    {
        $request->validate([
            'mode' => 'nullable|in:office,remote,field',
            'notes' => 'nullable|string|max:255',
        ]);

        $user = $request->user();
        $employee = $user->employee;

        if (! $employee) {
            // Auto-create an employee record for user if missing
            $employee = Employee::create([
                'user_id' => $user->id,
                'employee_code' => 'EMP-'.str_pad((string) $user->id, 4, '0', STR_PAD_LEFT),
                'designation' => 'Staff',
                'employment_type' => 'full_time',
                'status' => 'active',
            ]);
        }

        $today = now()->toDateString();
        $attendance = Attendance::where('employee_id', $employee->id)
            ->whereDate('attendance_date', $today)
            ->first();

        if ($attendance && $attendance->check_in) {
            return redirect()->back()->with('error', 'Already checked in today.');
        }

        $shiftAssignment = $employee->currentShift;
        $shift = $shiftAssignment?->shift ?? Shift::where('is_active', true)->first();

        $now = now();
        $lateMinutes = 0;
        $status = 'present';

        if ($shift && $shift->start_time) {
            $shiftStart = Carbon::parse($today.' '.$shift->start_time);
            $graceEnd = $shiftStart->copy()->addMinutes($shift->grace_minutes ?? 15);
            if ($now->greaterThan($graceEnd)) {
                $lateMinutes = (int) $shiftStart->diffInMinutes($now);
                $status = 'late';
            }
        }

        Attendance::updateOrCreate(
            [
                'employee_id' => $employee->id,
                'attendance_date' => $today,
            ],
            [
                'shift_id' => $shift?->id,
                'check_in' => $now,
                'late_minutes' => $lateMinutes,
                'mode' => $request->input('mode', 'office'),
                'status' => $status,
                'notes' => $request->input('notes'),
            ]
        );

        return redirect()->back()->with('success', 'Checked in successfully.');
    }

    public function checkOut(Request $request)
    {
        $user = $request->user();
        $employee = $user->employee;

        if (! $employee) {
            return redirect()->back()->with('error', 'No employee record found.');
        }

        $today = now()->toDateString();
        $attendance = Attendance::where('employee_id', $employee->id)
            ->whereDate('attendance_date', $today)
            ->first();

        if (! $attendance || ! $attendance->check_in) {
            return redirect()->back()->with('error', 'Must check in before checking out.');
        }

        if ($attendance->check_out) {
            return redirect()->back()->with('error', 'Already checked out today.');
        }

        $now = now();
        $checkIn = Carbon::parse($attendance->check_in);
        $workedMinutes = (int) $checkIn->diffInMinutes($now);

        $overtimeMinutes = 0;
        if ($attendance->shift && $attendance->shift->start_time && $attendance->shift->end_time) {
            $shiftStart = Carbon::parse($today.' '.$attendance->shift->start_time);
            $shiftEnd = Carbon::parse($today.' '.$attendance->shift->end_time);
            $standardShiftMinutes = (int) $shiftStart->diffInMinutes($shiftEnd);

            if ($workedMinutes > $standardShiftMinutes) {
                $overtimeMinutes = $workedMinutes - $standardShiftMinutes;
            }
        }

        $attendance->update([
            'check_out' => $now,
            'worked_minutes' => $workedMinutes,
            'overtime_minutes' => $overtimeMinutes,
        ]);

        return redirect()->back()->with('success', 'Checked out successfully.');
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'employee_id' => 'required|exists:employees,id',
            'attendance_date' => 'required|date',
            'shift_id' => 'nullable|exists:shifts,id',
            'check_in' => 'nullable|date',
            'check_out' => 'nullable|date|after_or_equal:check_in',
            'mode' => 'required|in:office,remote,field',
            'status' => 'required|in:present,absent,half_day,late,on_leave,holiday,weekend',
            'notes' => 'nullable|string|max:255',
        ]);

        $workedMinutes = 0;
        $lateMinutes = 0;
        $overtimeMinutes = 0;

        if (! empty($data['check_in']) && ! empty($data['check_out'])) {
            $in = Carbon::parse($data['check_in']);
            $out = Carbon::parse($data['check_out']);
            $workedMinutes = (int) $in->diffInMinutes($out);

            if (! empty($data['shift_id'])) {
                $shift = Shift::find($data['shift_id']);
                if ($shift) {
                    $shiftStart = Carbon::parse($data['attendance_date'].' '.$shift->start_time);
                    $shiftEnd = Carbon::parse($data['attendance_date'].' '.$shift->end_time);
                    if ($in->greaterThan($shiftStart->copy()->addMinutes($shift->grace_minutes))) {
                        $lateMinutes = (int) $shiftStart->diffInMinutes($in);
                    }
                    $standardMinutes = (int) $shiftStart->diffInMinutes($shiftEnd);
                    if ($workedMinutes > $standardMinutes) {
                        $overtimeMinutes = $workedMinutes - $standardMinutes;
                    }
                }
            }
        }

        Attendance::updateOrCreate(
            [
                'employee_id' => $data['employee_id'],
                'attendance_date' => $data['attendance_date'],
            ],
            array_merge($data, [
                'worked_minutes' => $workedMinutes,
                'late_minutes' => $lateMinutes,
                'overtime_minutes' => $overtimeMinutes,
            ])
        );

        return redirect()->back()->with('success', 'Attendance record saved.');
    }
}
