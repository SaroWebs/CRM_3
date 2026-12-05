import { Head, router, useForm } from '@inertiajs/react';
import { CalendarClock, Clock, Plus } from 'lucide-react';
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
import type { Shift } from '@/types/hr';

interface PageProps {
    shifts: Shift[] | { data: Shift[]; total?: number };
}

export default function ShiftsIndex({ shifts }: PageProps) {
    const [openModal, setOpenModal] = useState(false);

    const shiftList = Array.isArray(shifts) ? shifts : (shifts.data ?? []);

    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        start_time: '09:00',
        end_time: '18:00',
        grace_minutes: 15,
        work_days: [1, 2, 3, 4, 5],
        is_active: true,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/admin/shifts', {
            preserveScroll: true,
            onSuccess: () => {
                setOpenModal(false);
                reset();
            },
        });
    };

    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    const formatDays = (days: unknown) => {
        if (!days) return 'Mon – Fri';
        if (Array.isArray(days)) {
            return days
                .map((d) => (typeof d === 'number' ? dayNames[d] : d))
                .join(', ');
        }
        return String(days);
    };

    return (
        <>
            <Head title="Work Shifts" />
            <div className="flex h-full flex-1 flex-col gap-6 p-4 md:p-6">
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            Work Shifts
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Configure company shifts, timings, grace periods,
                            and work schedules.
                        </p>
                    </div>

                    <Button onClick={() => setOpenModal(true)}>
                        <Plus className="mr-2 h-4 w-4" /> New Shift
                    </Button>
                </div>

                {/* Shifts Table */}
                <Card>
                    <CardHeader className="p-4 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Configured Shifts ({shiftList.length})
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="border-b bg-muted/30 text-xs font-semibold text-muted-foreground">
                                    <tr>
                                        <th className="px-4 py-3">
                                            Shift Name
                                        </th>
                                        <th className="px-4 py-3">
                                            Start Time
                                        </th>
                                        <th className="px-4 py-3">End Time</th>
                                        <th className="px-4 py-3">
                                            Grace Minutes
                                        </th>
                                        <th className="px-4 py-3">Work Days</th>
                                        <th className="px-4 py-3">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-border">
                                    {shiftList.length > 0 ? (
                                        shiftList.map((shift) => (
                                            <tr
                                                key={shift.id}
                                                className="hover:bg-muted/30"
                                            >
                                                <td className="px-4 py-3 font-semibold text-foreground">
                                                    {shift.name}
                                                </td>
                                                <td className="px-4 py-3 font-mono text-xs text-foreground">
                                                    {shift.start_time}
                                                </td>
                                                <td className="px-4 py-3 font-mono text-xs text-foreground">
                                                    {shift.end_time}
                                                </td>
                                                <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                                                    {shift.grace_minutes} mins
                                                </td>
                                                <td className="px-4 py-3 text-xs text-muted-foreground">
                                                    {formatDays(
                                                        shift.work_days,
                                                    )}
                                                </td>
                                                <td className="px-4 py-3">
                                                    {shift.is_active ? (
                                                        <span className="inline-flex items-center rounded bg-green-100 px-2 py-0.5 text-xs font-medium text-green-700 dark:bg-green-900/30 dark:text-green-400">
                                                            Active
                                                        </span>
                                                    ) : (
                                                        <span className="inline-flex items-center rounded bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-600 dark:bg-gray-800 dark:text-gray-400">
                                                            Inactive
                                                        </span>
                                                    )}
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td
                                                colSpan={6}
                                                className="py-12 text-center text-muted-foreground"
                                            >
                                                No shifts defined yet.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* New Shift Modal */}
            <Dialog open={openModal} onOpenChange={setOpenModal}>
                <DialogContent className="sm:max-w-[480px]">
                    <DialogHeader>
                        <DialogTitle>Create New Shift</DialogTitle>
                        <DialogDescription>
                            Define shift hours and late arrival grace allowance.
                        </DialogDescription>
                    </DialogHeader>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-1.5">
                            <Label htmlFor="shift-name">Shift Name</Label>
                            <Input
                                id="shift-name"
                                value={data.name}
                                onChange={(e) =>
                                    setData('name', e.target.value)
                                }
                                placeholder="e.g. Regular Day Shift"
                                required
                            />
                            {errors.name && (
                                <p className="text-xs text-destructive">
                                    {errors.name}
                                </p>
                            )}
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                                <Label htmlFor="start_time">Start Time</Label>
                                <Input
                                    type="time"
                                    id="start_time"
                                    value={data.start_time}
                                    onChange={(e) =>
                                        setData('start_time', e.target.value)
                                    }
                                    required
                                />
                                {errors.start_time && (
                                    <p className="text-xs text-destructive">
                                        {errors.start_time}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="end_time">End Time</Label>
                                <Input
                                    type="time"
                                    id="end_time"
                                    value={data.end_time}
                                    onChange={(e) =>
                                        setData('end_time', e.target.value)
                                    }
                                    required
                                />
                                {errors.end_time && (
                                    <p className="text-xs text-destructive">
                                        {errors.end_time}
                                    </p>
                                )}
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <Label htmlFor="grace_minutes">
                                Grace Period (Minutes)
                            </Label>
                            <Input
                                type="number"
                                id="grace_minutes"
                                value={data.grace_minutes}
                                onChange={(e) =>
                                    setData(
                                        'grace_minutes',
                                        Number(e.target.value),
                                    )
                                }
                                min={0}
                                max={120}
                                required
                            />
                            <p className="text-[11px] text-muted-foreground">
                                Employees arriving within this time won't be
                                marked late.
                            </p>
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
                                {processing ? 'Creating...' : 'Create Shift'}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </>
    );
}

ShiftsIndex.layout = {
    breadcrumbs: [
        {
            title: 'Admin',
            href: '/admin/dashboard',
        },
        {
            title: 'Shifts',
            href: '/admin/shifts',
        },
    ],
};
