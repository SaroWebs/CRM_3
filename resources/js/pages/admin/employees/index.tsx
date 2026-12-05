import { Head, router, useForm } from '@inertiajs/react';
import { Building2, Plus, Search, UserPlus, Users } from 'lucide-react';
import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import type { Department, Employee, EmploymentType } from '@/types/hr';

interface UserOption {
    id: number;
    name: string;
    email: string;
}

interface PageProps {
    employees: {
        data: Employee[];
        total: number;
        current_page?: number;
        last_page?: number;
    };
    departments: Department[];
    users?: UserOption[];
    filters?: {
        search?: string;
        department_id?: string;
    };
}

const statusBadgeColor: Record<string, string> = {
    active: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    on_leave:
        'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    terminated: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
    resigned: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300',
};

export default function EmployeesIndex({
    employees,
    departments = [],
    users = [],
    filters = {},
}: PageProps) {
    const [openModal, setOpenModal] = useState(false);
    const [searchTerm, setSearchTerm] = useState(filters.search ?? '');

    const { data, setData, post, processing, errors, reset } = useForm({
        user_id: '',
        name: '',
        email: '',
        employee_code: '',
        department_id: '',
        designation: '',
        employment_type: 'full_time' as EmploymentType,
        joining_date: new Date().toISOString().split('T')[0],
        salary_base: '',
    });

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        router.get(
            '/admin/employees',
            { search: searchTerm },
            { preserveState: true, preserveScroll: true },
        );
    };

    const handleDepartmentFilter = (departmentId: string) => {
        router.get(
            '/admin/employees',
            {
                search: searchTerm,
                department_id:
                    departmentId === 'all' ? undefined : departmentId,
            },
            { preserveState: true, preserveScroll: true },
        );
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/admin/employees', {
            preserveScroll: true,
            onSuccess: () => {
                setOpenModal(false);
                reset();
            },
        });
    };

    return (
        <>
            <Head title="Employees" />
            <div className="flex h-full flex-1 flex-col gap-6 p-4 md:p-6">
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            Employees
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Manage your team members and their employment
                            profiles.
                        </p>
                    </div>
                    <Button onClick={() => setOpenModal(true)}>
                        <Plus className="mr-2 h-4 w-4" /> Add Employee
                    </Button>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <form
                        onSubmit={handleSearch}
                        className="flex w-full max-w-sm items-center gap-2"
                    >
                        <Input
                            placeholder="Search by name, email, or code..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="h-9"
                        />
                        <Button type="submit" size="sm" variant="secondary">
                            <Search className="h-4 w-4" />
                        </Button>
                    </form>

                    <div className="flex items-center gap-2">
                        <Select
                            defaultValue={filters.department_id ?? 'all'}
                            onValueChange={handleDepartmentFilter}
                        >
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Department" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">
                                    All Departments
                                </SelectItem>
                                {departments.map((dept) => (
                                    <SelectItem
                                        key={dept.id}
                                        value={String(dept.id)}
                                    >
                                        {dept.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                {/* Employees Table Card */}
                <Card>
                    <CardHeader className="p-4 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            {employees.total} Total Employee
                            {employees.total !== 1 ? 's' : ''}
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="border-b bg-muted/30 text-xs font-semibold text-muted-foreground">
                                    <tr>
                                        <th className="px-4 py-3">Code</th>
                                        <th className="px-4 py-3">Employee</th>
                                        <th className="px-4 py-3">
                                            Department
                                        </th>
                                        <th className="px-4 py-3">
                                            Designation
                                        </th>
                                        <th className="px-4 py-3">Type</th>
                                        <th className="px-4 py-3">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-border">
                                    {employees.data.length > 0 ? (
                                        employees.data.map((emp) => (
                                            <tr
                                                key={emp.id}
                                                className="hover:bg-muted/30"
                                            >
                                                <td className="px-4 py-3 font-mono text-xs font-medium text-muted-foreground">
                                                    {emp.employee_code}
                                                </td>
                                                <td className="px-4 py-3">
                                                    <div className="flex items-center gap-2.5">
                                                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                                                            {emp.user?.name
                                                                ?.charAt(0)
                                                                .toUpperCase() ??
                                                                'U'}
                                                        </div>
                                                        <div>
                                                            <div className="font-medium text-foreground">
                                                                {emp.user?.name}
                                                            </div>
                                                            <div className="text-xs text-muted-foreground">
                                                                {
                                                                    emp.user
                                                                        ?.email
                                                                }
                                                            </div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-4 py-3 text-sm">
                                                    {emp.department?.name ??
                                                        '—'}
                                                </td>
                                                <td className="px-4 py-3 text-sm">
                                                    {emp.designation ?? '—'}
                                                </td>
                                                <td className="px-4 py-3 text-xs text-muted-foreground capitalize">
                                                    {emp.employment_type?.replace(
                                                        '_',
                                                        ' ',
                                                    )}
                                                </td>
                                                <td className="px-4 py-3">
                                                    <span
                                                        className={`inline-flex items-center rounded px-2 py-0.5 text-xs font-medium capitalize ${
                                                            statusBadgeColor[
                                                                emp.status
                                                            ] ?? ''
                                                        }`}
                                                    >
                                                        {emp.status?.replace(
                                                            '_',
                                                            ' ',
                                                        )}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td
                                                colSpan={6}
                                                className="py-12 text-center text-muted-foreground"
                                            >
                                                No employees found.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Add Employee Dialog */}
            <Dialog open={openModal} onOpenChange={setOpenModal}>
                <DialogContent className="sm:max-w-[540px]">
                    <DialogHeader>
                        <DialogTitle>Add Employee</DialogTitle>
                        <DialogDescription>
                            Create an employee record or link an existing user.
                        </DialogDescription>
                    </DialogHeader>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {users.length > 0 && (
                            <div className="space-y-1.5">
                                <Label htmlFor="user_id">
                                    Link Existing User (Optional)
                                </Label>
                                <Select
                                    value={data.user_id}
                                    onValueChange={(val) => {
                                        setData(
                                            'user_id',
                                            val === 'new' ? '' : val,
                                        );
                                        const selected = users.find(
                                            (u) => String(u.id) === val,
                                        );
                                        if (selected) {
                                            setData('name', selected.name);
                                            setData('email', selected.email);
                                        }
                                    }}
                                >
                                    <SelectTrigger
                                        id="user_id"
                                        className="w-full"
                                    >
                                        <SelectValue placeholder="Select existing user or create new" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="new">
                                            -- Create New User --
                                        </SelectItem>
                                        {users.map((u) => (
                                            <SelectItem
                                                key={u.id}
                                                value={String(u.id)}
                                            >
                                                {u.name} ({u.email})
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        )}

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                                <Label htmlFor="name">Full Name</Label>
                                <Input
                                    id="name"
                                    value={data.name}
                                    onChange={(e) =>
                                        setData('name', e.target.value)
                                    }
                                    placeholder="John Doe"
                                    required
                                />
                                {errors.name && (
                                    <p className="text-xs text-destructive">
                                        {errors.name}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="email">Email Address</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    value={data.email}
                                    onChange={(e) =>
                                        setData('email', e.target.value)
                                    }
                                    placeholder="john@company.com"
                                    required
                                />
                                {errors.email && (
                                    <p className="text-xs text-destructive">
                                        {errors.email}
                                    </p>
                                )}
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                                <Label htmlFor="employee_code">
                                    Employee Code
                                </Label>
                                <Input
                                    id="employee_code"
                                    value={data.employee_code}
                                    onChange={(e) =>
                                        setData('employee_code', e.target.value)
                                    }
                                    placeholder="EMP-001"
                                    required
                                />
                                {errors.employee_code && (
                                    <p className="text-xs text-destructive">
                                        {errors.employee_code}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="department_id">
                                    Department
                                </Label>
                                <Select
                                    value={data.department_id}
                                    onValueChange={(val) =>
                                        setData('department_id', val)
                                    }
                                >
                                    <SelectTrigger
                                        id="department_id"
                                        className="w-full"
                                    >
                                        <SelectValue placeholder="Select Department" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {departments.map((dept) => (
                                            <SelectItem
                                                key={dept.id}
                                                value={String(dept.id)}
                                            >
                                                {dept.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                                <Label htmlFor="designation">Designation</Label>
                                <Input
                                    id="designation"
                                    value={data.designation}
                                    onChange={(e) =>
                                        setData('designation', e.target.value)
                                    }
                                    placeholder="Software Engineer"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="employment_type">
                                    Employment Type
                                </Label>
                                <Select
                                    value={data.employment_type}
                                    onValueChange={(val) =>
                                        setData(
                                            'employment_type',
                                            val as EmploymentType,
                                        )
                                    }
                                >
                                    <SelectTrigger
                                        id="employment_type"
                                        className="w-full"
                                    >
                                        <SelectValue placeholder="Type" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="full_time">
                                            Full Time
                                        </SelectItem>
                                        <SelectItem value="part_time">
                                            Part Time
                                        </SelectItem>
                                        <SelectItem value="contract">
                                            Contract
                                        </SelectItem>
                                        <SelectItem value="intern">
                                            Intern
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                                <Label htmlFor="joining_date">
                                    Joining Date
                                </Label>
                                <Input
                                    type="date"
                                    id="joining_date"
                                    value={data.joining_date}
                                    onChange={(e) =>
                                        setData('joining_date', e.target.value)
                                    }
                                />
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="salary_base">Base Salary</Label>
                                <Input
                                    type="number"
                                    id="salary_base"
                                    value={data.salary_base}
                                    onChange={(e) =>
                                        setData('salary_base', e.target.value)
                                    }
                                    placeholder="50000"
                                />
                            </div>
                        </div>

                        <DialogFooter className="pt-2">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setOpenModal(false)}
                            >
                                Cancel
                            </Button>
                            <Button type="submit" disabled={processing}>
                                {processing ? 'Saving...' : 'Add Employee'}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </>
    );
}

EmployeesIndex.layout = {
    breadcrumbs: [
        {
            title: 'Admin',
            href: '/admin/dashboard',
        },
        {
            title: 'Employees',
            href: '/admin/employees',
        },
    ],
};
