<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Department;
use App\Models\Employee;
use App\Models\LeaveBalance;
use App\Models\LeaveType;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class EmployeeController extends Controller
{
    public function index(Request $request): Response
    {
        $search = $request->input('search');
        $departmentId = $request->input('department_id');
        $status = $request->input('status');

        $employees = Employee::with(['user:id,name,email,avatar,phone,status', 'department:id,name', 'manager:id,name'])
            ->when($search, function ($q, $search) {
                $q->where(function ($sub) use ($search) {
                    $sub->where('employee_code', 'like', "%{$search}%")
                        ->orWhere('designation', 'like', "%{$search}%")
                        ->orWhereHas('user', function ($uq) use ($search) {
                            $uq->where('name', 'like', "%{$search}%")
                                ->orWhere('email', 'like', "%{$search}%");
                        });
                });
            })
            ->when($departmentId, fn ($q) => $q->where('department_id', $departmentId))
            ->when($status, fn ($q) => $q->where('status', $status))
            ->latest()
            ->paginate(25)
            ->withQueryString();

        $departments = Department::select('id', 'name')->where('is_active', true)->get();
        $availableUsers = User::doesntHave('employee')
            ->select('id', 'name', 'email')
            ->orderBy('name')
            ->get();

        return Inertia::render('admin/employees/index', [
            'employees' => $employees,
            'departments' => $departments,
            'availableUsers' => $availableUsers,
            'filters' => [
                'search' => $search,
                'department_id' => $departmentId,
                'status' => $status,
            ],
        ]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'user_id' => 'nullable|exists:users,id',
            'name' => 'required_without:user_id|nullable|string|max:255',
            'email' => 'required_without:user_id|nullable|email|max:255|unique:users,email',
            'password' => 'nullable|string|min:8',
            'department_id' => 'nullable|exists:departments,id',
            'manager_id' => 'nullable|exists:users,id',
            'employee_code' => 'required|string|max:50|unique:employees,employee_code',
            'designation' => 'nullable|string|max:255',
            'employment_type' => 'required|in:full_time,part_time,contract,intern',
            'joining_date' => 'nullable|date',
            'probation_end_date' => 'nullable|date',
            'status' => 'required|in:active,on_leave,terminated,resigned',
            'salary_base' => 'nullable|numeric|min:0',
            'bank_details' => 'nullable|array',
        ]);

        DB::transaction(function () use ($data) {
            $userId = $data['user_id'] ?? null;
            if (! $userId) {
                $user = User::create([
                    'name' => $data['name'],
                    'email' => $data['email'],
                    'password' => Hash::make($data['password'] ?? Str::random(12)),
                    'status' => 'active',
                ]);
                $userId = $user->id;
            }

            $employee = Employee::create([
                'user_id' => $userId,
                'department_id' => $data['department_id'] ?? null,
                'manager_id' => $data['manager_id'] ?? null,
                'employee_code' => $data['employee_code'],
                'designation' => $data['designation'] ?? null,
                'employment_type' => $data['employment_type'],
                'joining_date' => $data['joining_date'] ?? null,
                'probation_end_date' => $data['probation_end_date'] ?? null,
                'status' => $data['status'],
                'salary_base' => $data['salary_base'] ?? null,
                'bank_details' => $data['bank_details'] ?? null,
            ]);

            // Initialize current-year LeaveBalances from active LeaveTypes
            $currentYear = (int) now()->year;
            $leaveTypes = LeaveType::where('is_active', true)->get();
            foreach ($leaveTypes as $type) {
                LeaveBalance::firstOrCreate(
                    [
                        'employee_id' => $employee->id,
                        'leave_type_id' => $type->id,
                        'year' => $currentYear,
                    ],
                    [
                        'allocated' => $type->days_per_year,
                        'used' => 0,
                        'pending' => 0,
                    ]
                );
            }
        });

        return redirect()->back()->with('success', 'Employee created successfully.');
    }

    public function update(Request $request, Employee $employee)
    {
        $data = $request->validate([
            'department_id' => 'nullable|exists:departments,id',
            'manager_id' => 'nullable|exists:users,id',
            'employee_code' => 'sometimes|string|max:50|unique:employees,employee_code,'.$employee->id,
            'designation' => 'nullable|string|max:255',
            'employment_type' => 'sometimes|in:full_time,part_time,contract,intern',
            'joining_date' => 'nullable|date',
            'probation_end_date' => 'nullable|date',
            'status' => 'sometimes|in:active,on_leave,terminated,resigned',
            'salary_base' => 'nullable|numeric|min:0',
            'bank_details' => 'nullable|array',
        ]);

        $employee->update($data);

        return redirect()->back()->with('success', 'Employee updated successfully.');
    }

    public function destroy(Employee $employee)
    {
        $employee->delete();

        return redirect()->back()->with('success', 'Employee deleted successfully.');
    }
}
