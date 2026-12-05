import { Head, router } from '@inertiajs/react';
import {
    CheckCircle,
    Clock,
    LogIn,
    LogOut,
} from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import type { Attendance, AttendanceMode, AttendanceStatus } from '@/types/hr';

interface PageProps {
    attendances: {
        data: Attendance[];
        total: number;
    };
    today_attendance?: Attendance | null;
    current_date?: string;
}

const statusBadge: Record<
    AttendanceStatus,
    { label: string; className: string }
> = {
    present: {
        label: 'Present',
        className:
            'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    },
    absent: {
        label: 'Absent',
        className:
            'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
    },
    half_day: {
        label: 'Half Day',
        className:
            'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    },
    late: {
        label: 'Late',
        className:
            'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
    },
    on_leave: {
        label: 'On Leave',
        className:
            'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    },
};

export default function AttendanceIndex({
    attendances,
    today_attendance,
    current_date = new Date().toISOString().split('T')[0],
}: PageProps) {
    const [mode, setMode] = useState<AttendanceMode>(
        today_attendance?.mode ?? 'office',
    );
    const [selectedDate, setSelectedDate] = useState(current_date);

    const handleCheckIn = () => {
        router.post(
            '/admin/attendance/check-in',
            { mode },
            { preserveScroll: true, preserveState: true },
        );
    };

    const handleCheckOut = () => {
        router.post(
            '/admin/attendance/check-out',
            {},
            { preserveScroll: true, preserveState: true },
        );
    };

    const handleDateChange = (date: string) => {
        setSelectedDate(date);
        router.get(
            '/admin/attendance',
            { date },
            { preserveScroll: true, preserveState: true },
        );
    };

    const formatMinutes = (minutes?: number) => {
        if (!minutes) return '0h 0m';
        const h = Math.floor(minutes / 60);
        const m = minutes % 60;
        return `${h}h ${m}m`;
    };

    const formatTime = (timeStr?: string | null) => {
        if (!timeStr) return '—';
        return new Date(timeStr).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    return (
        <>
            <Head title="Attendance" />
            <div className="flex h-full flex-1 flex-col gap-6 p-4 md:p-6">
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            Attendance
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Track daily employee clock-in, clock-out, and work
                            hours.
                        </p>
                    </div>

                    <div className="flex items-center gap-2">
                        <Label
                            htmlFor="date-filter"
                            className="text-xs text-muted-foreground"
                        >
                            Filter Date:
                        </Label>
                        <Input
                            type="date"
                            id="date-filter"
                            value={selectedDate}
                            onChange={(e) => handleDateChange(e.target.value)}
                            className="h-9 w-40"
                        />
                    </div>
                </div>

                {/* Today's Clock Card */}
                <Card className="border-primary/20 bg-primary/5">
                    <CardHeader className="pb-3">
                        <CardTitle className="flex items-center gap-2 text-base font-semibold">
                            <Clock className="h-5 w-5 text-primary" /> Today's
                            Clock
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-4">
                            <div className="flex items-center gap-4">
                                <div className="space-y-1">
                                    <Label className="text-xs text-muted-foreground">
                                        Work Mode
                                    </Label>
                                    <Select
                                        value={mode}
                                        onValueChange={(val) =>
                                            setMode(val as AttendanceMode)
                                        }
                                        disabled={!!today_attendance?.check_in}
                                    >
                                        <SelectTrigger className="w-[140px] bg-background">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="office">
                                                Office
                                            </SelectItem>
                                            <SelectItem value="remote">
                                                Remote
                                            </SelectItem>
                                            <SelectItem value="field">
                                                Field
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                {today_attendance?.check_in && (
                                    <div className="space-y-1 border-l pl-4">
                                        <div className="text-xs text-muted-foreground">
                                            Checked In At
                                        </div>
                                        <div className="font-mono text-sm font-bold text-foreground">
                                            {formatTime(
                                                today_attendance.check_in,
                                            )}
                                        </div>
                                    </div>
                                )}

                                {today_attendance?.check_out && (
                                    <div className="space-y-1 border-l pl-4">
                                        <div className="text-xs text-muted-foreground">
                                            Checked Out At
                                        </div>
                                        <div className="font-mono text-sm font-bold text-foreground">
                                            {formatTime(
                                                today_attendance.check_out,
                                            )}
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="flex items-center gap-3">
                                {!today_attendance?.check_in ? (
                                    <Button
                                        onClick={handleCheckIn}
                                        className="gap-2"
                                    >
                                        <LogIn className="h-4 w-4" /> Check In
                                    </Button>
                                ) : !today_attendance?.check_out ? (
                                    <Button
                                        onClick={handleCheckOut}
                                        variant="destructive"
                                        className="gap-2"
                                    >
                                        <LogOut className="h-4 w-4" /> Check Out
                                    </Button>
                                ) : (
                                    <div className="flex items-center gap-1.5 text-sm font-medium text-green-600 dark:text-green-400">
                                        <CheckCircle className="h-4 w-4" />{' '}
                                        Completed for today
                                    </div>
                                )}
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Attendance Log Table */}
                <Card>
                    <CardHeader className="p-4 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Attendance Records for {selectedDate} (
                            {attendances.total} total)
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="border-b bg-muted/30 text-xs font-semibold text-muted-foreground">
                                    <tr>
                                        <th className="px-4 py-3">Employee</th>
                                        <th className="px-4 py-3">Mode</th>
                                        <th className="px-4 py-3">Check In</th>
                                        <th className="px-4 py-3">Check Out</th>
                                        <th className="px-4 py-3">Worked</th>
                                        <th className="px-4 py-3">
                                            Late (mins)
                                        </th>
                                        <th className="px-4 py-3">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-border">
                                    {attendances.data.length > 0 ? (
                                        attendances.data.map((att) => (
                                            <tr
                                                key={att.id}
                                                className="hover:bg-muted/30"
                                            >
                                                <td className="px-4 py-3">
                                                    <div className="font-medium text-foreground">
                                                        {att.employee?.user
                                                            ?.name ??
                                                            'Employee'}
                                                    </div>
                                                    <div className="text-xs text-muted-foreground">
                                                        {
                                                            att.employee
                                                                ?.employee_code
                                                        }
                                                    </div>
                                                </td>
                                                <td className="px-4 py-3 text-xs text-muted-foreground capitalize">
                                                    {att.mode}
                                                </td>
                                                <td className="px-4 py-3 font-mono text-xs text-foreground">
                                                    {formatTime(att.check_in)}
                                                </td>
                                                <td className="px-4 py-3 font-mono text-xs text-foreground">
                                                    {formatTime(att.check_out)}
                                                </td>
                                                <td className="px-4 py-3 font-mono text-xs text-foreground">
                                                    {formatMinutes(
                                                        att.worked_minutes,
                                                    )}
                                                </td>
                                                <td className="px-4 py-3 font-mono text-xs">
                                                    {att.late_minutes > 0 ? (
                                                        <span className="font-semibold text-destructive">
                                                            +{att.late_minutes}m
                                                        </span>
                                                    ) : (
                                                        <span className="text-muted-foreground">
                                                            0
                                                        </span>
                                                    )}
                                                </td>
                                                <td className="px-4 py-3">
                                                    <span
                                                        className={`inline-flex items-center rounded px-2 py-0.5 text-xs font-medium capitalize ${statusBadge[
                                                                att.status
                                                            ]?.className ?? ''
                                                            }`}
                                                    >
                                                        {statusBadge[att.status]
                                                            ?.label ??
                                                            att.status}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td
                                                colSpan={7}
                                                className="py-12 text-center text-muted-foreground"
                                            >
                                                No attendance records found for
                                                this date.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

AttendanceIndex.layout = {
    breadcrumbs: [
        {
            title: 'Admin',
            href: '/admin/dashboard',
        },
        {
            title: 'Attendance',
            href: '/admin/attendance',
        },
    ],
};
