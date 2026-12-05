<?php

namespace App\Services;

use App\Exceptions\DomainRecordNotFoundException;
use App\Models\LeaveRequest;
use App\Models\User;

class LeaveService extends BaseService
{
    public function createLeave(User $actor, array $data): LeaveRequest
    {
        $employee = $actor->employee;

        if (! $employee) {
            throw DomainRecordNotFoundException::for('Employee', $actor->id);
        }

        $data['employee_id'] = $employee->id;
        $data['status'] = 'pending';

        return LeaveRequest::create($data);
    }

    public function updateLeave(LeaveRequest $leave, array $data): LeaveRequest
    {
        $leave->update($data);

        return $leave->fresh();
    }

    public function approve(LeaveRequest $leave, User $approver): LeaveRequest
    {
        $leave->update([
            'status' => 'approved',
            'approved_by' => $approver->id,
            'approved_at' => now(),
        ]);

        return $leave->fresh('approver');
    }

    public function reject(LeaveRequest $leave, User $actor, string $rejectionReason): LeaveRequest
    {
        $leave->update([
            'status' => 'rejected',
            'rejection_reason' => $rejectionReason,
        ]);

        return $leave->fresh();
    }

    public function destroy(LeaveRequest $leave): void
    {
        $leave->delete();
    }
}
