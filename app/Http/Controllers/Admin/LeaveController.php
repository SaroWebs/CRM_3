<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Employee;
use App\Models\LeaveBalance;
use App\Models\LeaveRequest;
use App\Models\LeaveType;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class LeaveController extends Controller
{
    public function index(Request $request): Response
    {
        $status = $request->input('status');
        $employeeId = $request->input('employee_id');

        $leaveRequests = LeaveRequest::with(['employee.user:id,name,avatar', 'leaveType:id,name,code', 'approver:id,name'])
            ->when($status, fn ($q) => $q->where('status', $status))
            ->when($employeeId, fn ($q) => $q->where('employee_id', $employeeId))
            ->latest()
            ->paginate(25)
            ->withQueryString();

        $leaveTypes = LeaveType::where('is_active', true)->get();

        $currentEmployee = $request->user()->employee;
        $balances = [];
        if ($currentEmployee) {
            $balances = LeaveBalance::with('leaveType:id,name,code,is_paid')
                ->where('employee_id', $currentEmployee->id)
                ->where('year', (int) now()->year)
                ->get();
        }

        $employees = Employee::with('user:id,name')->get();

        return Inertia::render('admin/leaves/index', [
            'requests' => $leaveRequests,
            'leave_types' => $leaveTypes,
            'balances' => $balances,
            'employees' => $employees,
            'filters' => [
                'status' => $status,
                'employee_id' => $employeeId,
            ],
        ]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'employee_id' => 'nullable|exists:employees,id',
            'leave_type_id' => 'required|exists:leave_types,id',
            'start_date' => 'required|date',
            'end_date' => 'required|date|after_or_equal:start_date',
            'days_count' => 'required|numeric|min:0.5',
            'reason' => 'nullable|string|max:1000',
        ]);

        $employeeId = $data['employee_id'] ?? $request->user()->employee?->id;

        if (! $employeeId) {
            // Auto create employee record if current user doesn't have one
            $employee = Employee::create([
                'user_id' => $request->user()->id,
                'employee_code' => 'EMP-'.str_pad((string) $request->user()->id, 4, '0', STR_PAD_LEFT),
                'designation' => 'Staff',
                'employment_type' => 'full_time',
                'status' => 'active',
            ]);
            $employeeId = $employee->id;
        }

        $year = (int) Carbon::parse($data['start_date'])->year;

        DB::transaction(function () use ($data, $employeeId, $year) {
            LeaveRequest::create([
                'employee_id' => $employeeId,
                'leave_type_id' => $data['leave_type_id'],
                'start_date' => $data['start_date'],
                'end_date' => $data['end_date'],
                'days_count' => $data['days_count'],
                'reason' => $data['reason'] ?? null,
                'status' => 'pending',
            ]);

            // Increment pending on LeaveBalance
            $balance = LeaveBalance::firstOrCreate(
                [
                    'employee_id' => $employeeId,
                    'leave_type_id' => $data['leave_type_id'],
                    'year' => $year,
                ],
                [
                    'allocated' => LeaveType::find($data['leave_type_id'])->days_per_year ?? 12,
                    'used' => 0,
                    'pending' => 0,
                ]
            );

            $balance->increment('pending', $data['days_count']);
        });

        return redirect()->back()->with('success', 'Leave request submitted.');
    }

    public function approve(Request $request, LeaveRequest $leaveRequest)
    {
        if ($leaveRequest->status !== 'pending') {
            return redirect()->back()->with('error', 'Request has already been processed.');
        }

        $year = (int) Carbon::parse($leaveRequest->start_date)->year;

        DB::transaction(function () use ($leaveRequest, $request, $year) {
            $leaveRequest->update([
                'status' => 'approved',
                'approved_by' => $request->user()->id,
                'approved_at' => now(),
            ]);

            $balance = LeaveBalance::where('employee_id', $leaveRequest->employee_id)
                ->where('leave_type_id', $leaveRequest->leave_type_id)
                ->where('year', $year)
                ->first();

            if ($balance) {
                $days = $leaveRequest->days_count;
                $balance->pending = max(0, $balance->pending - $days);
                $balance->used += $days;
                $balance->save();
            }
        });

        return redirect()->back()->with('success', 'Leave request approved.');
    }

    public function reject(Request $request, LeaveRequest $leaveRequest)
    {
        if ($leaveRequest->status !== 'pending') {
            return redirect()->back()->with('error', 'Request has already been processed.');
        }

        $request->validate([
            'rejection_reason' => 'nullable|string|max:500',
        ]);

        $year = (int) Carbon::parse($leaveRequest->start_date)->year;

        DB::transaction(function () use ($leaveRequest, $request, $year) {
            $leaveRequest->update([
                'status' => 'rejected',
                'rejection_reason' => $request->input('rejection_reason'),
                'approved_by' => $request->user()->id,
                'approved_at' => now(),
            ]);

            $balance = LeaveBalance::where('employee_id', $leaveRequest->employee_id)
                ->where('leave_type_id', $leaveRequest->leave_type_id)
                ->where('year', $year)
                ->first();

            if ($balance) {
                $days = $leaveRequest->days_count;
                $balance->pending = max(0, $balance->pending - $days);
                $balance->save();
            }
        });

        return redirect()->back()->with('success', 'Leave request rejected.');
    }

    public function storeType(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string|max:255|unique:leave_types,name',
            'code' => 'required|string|max:20|unique:leave_types,code',
            'days_per_year' => 'required|numeric|min:0',
            'is_paid' => 'boolean',
            'carry_forward' => 'boolean',
            'max_carry_forward' => 'nullable|numeric|min:0',
            'is_active' => 'boolean',
        ]);

        LeaveType::create($data);

        return redirect()->back()->with('success', 'Leave type created.');
    }
}
