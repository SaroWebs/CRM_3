import { Head, router, useForm } from '@inertiajs/react';
import { Calendar, CalendarOff, Check, Clock, Plus, X } from 'lucide-react';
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
import type {
    LeaveBalance,
    LeaveRequest,
    LeaveRequestStatus,
    LeaveType,
} from '@/types/hr';

interface PageProps {
    requests: {
        data: LeaveRequest[];
        total: number;
    };
    leave_types: LeaveType[];
    balances: LeaveBalance[];
}

const statusBadge: Record<
    LeaveRequestStatus,
    { label: string; className: string }
> = {
    pending: {
        label: 'Pending',
        className:
            'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    },
    approved: {
        label: 'Approved',
        className:
            'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    },
    rejected: {
        label: 'Rejected',
        className:
            'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
    },
    cancelled: {
        label: 'Cancelled',
        className:
            'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400',
    },
};

export default function LeavesIndex({
    requests,
    leave_types = [],
    balances = [],
}: PageProps) {
    const [openModal, setOpenModal] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        leave_type_id: '',
        start_date: '',
        end_date: '',
        reason: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/admin/leaves', {
            preserveScroll: true,
            onSuccess: () => {
                setOpenModal(false);
                reset();
            },
        });
    };

    const handleApprove = (id: number) => {
        router.post(
            `/admin/leaves/${id}/approve`,
            {},
            { preserveScroll: true, preserveState: true },
        );
    };

    const handleReject = (id: number) => {
        const reason = prompt('Rejection reason (optional):');
        router.post(
            `/admin/leaves/${id}/reject`,
            { rejection_reason: reason },
            { preserveScroll: true, preserveState: true },
        );
    };

    return (
        <>
            <Head title="Leave Management" />
            <div className="flex h-full flex-1 flex-col gap-6 p-4 md:p-6">
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            Leave Management
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            View leave balances and manage employee leave
                            requests.
                        </p>
                    </div>

                    <Button onClick={() => setOpenModal(true)}>
                        <Plus className="mr-2 h-4 w-4" /> Apply Leave
                    </Button>
                </div>

                {/* Balances Summary Cards */}
                {balances.length > 0 && (
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {balances.map((balance) => (
                            <Card key={balance.id}>
                                <CardHeader className="flex flex-row items-center justify-between pb-2">
                                    <CardTitle className="text-sm font-medium">
                                        {balance.leave_type?.name ?? 'Leave'}
                                    </CardTitle>
                                    <div
                                        className="h-3 w-3 rounded-full"
                                        style={{
                                            backgroundColor:
                                                balance.leave_type?.color ??
                                                '#3b82f6',
                                        }}
                                    />
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">
                                        {balance.remaining} days
                                    </div>
                                    <div className="mt-1 flex items-center justify-between text-xs text-muted-foreground">
                                        <span>
                                            Allocated: {balance.allocated}
                                        </span>
                                        <span>Used: {balance.used}</span>
                                        <span>Pending: {balance.pending}</span>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}

                {/* Leave Requests Table */}
                <Card>
                    <CardHeader className="p-4 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Leave Requests ({requests.total} total)
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="border-b bg-muted/30 text-xs font-semibold text-muted-foreground">
                                    <tr>
                                        <th className="px-4 py-3">Employee</th>
                                        <th className="px-4 py-3">
                                            Leave Type
                                        </th>
                                        <th className="px-4 py-3">Duration</th>
                                        <th className="px-4 py-3">Days</th>
                                        <th className="px-4 py-3">Reason</th>
                                        <th className="px-4 py-3">Status</th>
                                        <th className="px-4 py-3 text-right">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-border">
                                    {requests.data.length > 0 ? (
                                        requests.data.map((req) => (
                                            <tr
                                                key={req.id}
                                                className="hover:bg-muted/30"
                                            >
                                                <td className="px-4 py-3">
                                                    <div className="font-medium text-foreground">
                                                        {req.employee?.user
                                                            ?.name ??
                                                            'Employee'}
                                                    </div>
                                                    <div className="text-xs text-muted-foreground">
                                                        {
                                                            req.employee
                                                                ?.employee_code
                                                        }
                                                    </div>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <span className="inline-flex items-center gap-1.5 font-medium">
                                                        <span
                                                            className="h-2 w-2 rounded-full"
                                                            style={{
                                                                backgroundColor:
                                                                    req
                                                                        .leave_type
                                                                        ?.color ??
                                                                    '#3b82f6',
                                                            }}
                                                        />
                                                        {req.leave_type?.name}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-3 text-xs text-muted-foreground">
                                                    {new Date(
                                                        req.start_date,
                                                    ).toLocaleDateString()}{' '}
                                                    –{' '}
                                                    {new Date(
                                                        req.end_date,
                                                    ).toLocaleDateString()}
                                                </td>
                                                <td className="px-4 py-3 font-mono text-sm font-medium">
                                                    {req.days}
                                                </td>
                                                <td className="max-w-xs truncate px-4 py-3 text-xs text-muted-foreground">
                                                    {req.reason}
                                                </td>
                                                <td className="px-4 py-3">
                                                    <span
                                                        className={`inline-flex items-center rounded px-2 py-0.5 text-xs font-medium capitalize ${
                                                            statusBadge[
                                                                req.status
                                                            ]?.className ?? ''
                                                        }`}
                                                    >
                                                        {statusBadge[req.status]
                                                            ?.label ??
                                                            req.status}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-3 text-right">
                                                    {req.status ===
                                                    'pending' ? (
                                                        <div className="flex items-center justify-end gap-1">
                                                            <Button
                                                                size="sm"
                                                                variant="outline"
                                                                className="h-7 px-2 text-green-600 hover:text-green-700"
                                                                onClick={() =>
                                                                    handleApprove(
                                                                        req.id,
                                                                    )
                                                                }
                                                            >
                                                                <Check className="mr-1 h-3.5 w-3.5" />{' '}
                                                                Approve
                                                            </Button>
                                                            <Button
                                                                size="sm"
                                                                variant="outline"
                                                                className="h-7 px-2 text-destructive hover:text-destructive"
                                                                onClick={() =>
                                                                    handleReject(
                                                                        req.id,
                                                                    )
                                                                }
                                                            >
                                                                <X className="mr-1 h-3.5 w-3.5" />{' '}
                                                                Reject
                                                            </Button>
                                                        </div>
                                                    ) : (
                                                        <span className="text-xs text-muted-foreground">
                                                            —
                                                        </span>
                                                    )}
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td
                                                colSpan={7}
                                                className="py-12 text-center text-muted-foreground"
                                            >
                                                No leave requests found.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Apply Leave Modal */}
            <Dialog open={openModal} onOpenChange={setOpenModal}>
                <DialogContent className="sm:max-w-[480px]">
                    <DialogHeader>
                        <DialogTitle>Apply for Leave</DialogTitle>
                        <DialogDescription>
                            Submit a new leave request for approval.
                        </DialogDescription>
                    </DialogHeader>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-1.5">
                            <Label htmlFor="leave_type_id">Leave Type</Label>
                            <Select
                                value={data.leave_type_id}
                                onValueChange={(val) =>
                                    setData('leave_type_id', val)
                                }
                            >
                                <SelectTrigger
                                    id="leave_type_id"
                                    className="w-full"
                                >
                                    <SelectValue placeholder="Select leave type" />
                                </SelectTrigger>
                                <SelectContent>
                                    {leave_types.map((type) => (
                                        <SelectItem
                                            key={type.id}
                                            value={String(type.id)}
                                        >
                                            <div className="flex items-center gap-2">
                                                <span
                                                    className="h-2 w-2 rounded-full"
                                                    style={{
                                                        backgroundColor:
                                                            type.color,
                                                    }}
                                                />
                                                {type.name} (
                                                {type.days_per_year} days/yr)
                                            </div>
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            {errors.leave_type_id && (
                                <p className="text-xs text-destructive">
                                    {errors.leave_type_id}
                                </p>
                            )}
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                                <Label htmlFor="start_date">Start Date</Label>
                                <Input
                                    type="date"
                                    id="start_date"
                                    value={data.start_date}
                                    onChange={(e) =>
                                        setData('start_date', e.target.value)
                                    }
                                    required
                                />
                                {errors.start_date && (
                                    <p className="text-xs text-destructive">
                                        {errors.start_date}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="end_date">End Date</Label>
                                <Input
                                    type="date"
                                    id="end_date"
                                    value={data.end_date}
                                    onChange={(e) =>
                                        setData('end_date', e.target.value)
                                    }
                                    required
                                />
                                {errors.end_date && (
                                    <p className="text-xs text-destructive">
                                        {errors.end_date}
                                    </p>
                                )}
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <Label htmlFor="reason">Reason</Label>
                            <Input
                                id="reason"
                                value={data.reason}
                                onChange={(e) =>
                                    setData('reason', e.target.value)
                                }
                                placeholder="Brief reason for your leave"
                                required
                            />
                            {errors.reason && (
                                <p className="text-xs text-destructive">
                                    {errors.reason}
                                </p>
                            )}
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
                                {processing ? 'Submitting...' : 'Apply Leave'}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </>
    );
}

LeavesIndex.layout = {
    breadcrumbs: [
        {
            title: 'Admin',
            href: '/admin/dashboard',
        },
        {
            title: 'Leave Management',
            href: '/admin/leaves',
        },
    ],
};
