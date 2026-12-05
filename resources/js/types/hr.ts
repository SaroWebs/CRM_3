import type { User as AuthUser } from './auth';

export type EmploymentType = 'full_time' | 'part_time' | 'contract' | 'intern';
export type EmployeeStatus = 'active' | 'on_leave' | 'terminated' | 'resigned';
export type AttendanceStatus =
    | 'present'
    | 'absent'
    | 'half_day'
    | 'late'
    | 'on_leave';
export type AttendanceMode = 'office' | 'remote' | 'field';
export type LeaveRequestStatus =
    | 'pending'
    | 'approved'
    | 'rejected'
    | 'cancelled';

export interface Department {
    id: number;
    name: string;
    slug?: string;
    description?: string | null;
}

export interface Employee {
    id: number;
    user_id: number;
    department_id: number | null;
    manager_id: number | null;
    employee_code: string;
    designation: string | null;
    employment_type: EmploymentType;
    joining_date: string | null;
    probation_end_date: string | null;
    status: EmployeeStatus;
    salary_base: number | null;
    bank_details: Record<string, unknown> | null;
    user: AuthUser;
    department?: Department | null;
    manager?: AuthUser | null;
    created_at?: string;
    updated_at?: string;
}

export interface Shift {
    id: number;
    name: string;
    start_time: string;
    end_time: string;
    grace_minutes: number;
    work_days: number[] | string[];
    is_active: boolean;
    created_at?: string;
    updated_at?: string;
}

export interface Attendance {
    id: number;
    employee_id: number;
    date: string;
    check_in: string | null;
    check_out: string | null;
    status: AttendanceStatus;
    mode: AttendanceMode;
    worked_minutes: number;
    late_minutes: number;
    notes: string | null;
    employee?: Employee;
    created_at?: string;
    updated_at?: string;
}

export interface LeaveType {
    id: number;
    name: string;
    code: string;
    days_per_year: number;
    is_paid: boolean;
    color: string;
    requires_approval: boolean;
    is_active: boolean;
    created_at?: string;
    updated_at?: string;
}

export interface LeaveBalance {
    id: number;
    employee_id: number;
    leave_type_id: number;
    year: number;
    allocated: number;
    used: number;
    pending: number;
    remaining: number;
    leave_type?: LeaveType;
}

export interface LeaveRequest {
    id: number;
    employee_id: number;
    leave_type_id: number;
    start_date: string;
    end_date: string;
    days: number;
    reason: string;
    status: LeaveRequestStatus;
    approved_by: number | null;
    approved_at: string | null;
    rejection_reason: string | null;
    employee?: Employee;
    leave_type?: LeaveType;
    approver?: AuthUser | null;
    created_at?: string;
    updated_at?: string;
}
