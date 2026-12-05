<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\LeaveApproveRequest;
use App\Http\Requests\Api\LeaveRejectRequest;
use App\Http\Requests\Api\LeaveStoreRequest;
use App\Http\Requests\Api\LeaveUpdateRequest;
use App\Models\LeaveRequest;
use App\Resources\LeaveRequestResource;
use Illuminate\Http\JsonResponse;

class LeaveController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = LeaveRequest::with(['employee.user:id,name,avatar', 'leaveType', 'approver:id,name']);

        if (! $request->user()->can('viewAny', LeaveRequest::class)) {
            $query->where('employee_id', $request->user()->employee?->id);
        }

        $leaves = $query->latest()->paginate(20);

        return response()->json(LeaveRequestResource::collection($leaves));
    }

    public function store(LeaveStoreRequest $request): JsonResponse
    {
        $leave = LeaveRequest::create(array_merge($request->validated(), [
            'employee_id' => $request->user()->employee?->id,
            'status' => 'pending',
        ]));

        return response()->json(new LeaveRequestResource($leave->load('employee.user', 'leaveType')), 201);
    }

    public function show(LeaveRequest $leave): JsonResponse
    {
        $leave->load('employee.user', 'leaveType', 'approver');

        return response()->json(new LeaveRequestResource($leave));
    }

    public function update(LeaveUpdateRequest $request, LeaveRequest $leave): JsonResponse
    {
        $leave->update($request->validated());

        return response()->json(new LeaveRequestResource($leave->fresh()->load('employee.user', 'leaveType')));
    }

    public function destroy(LeaveRequest $leave): JsonResponse
    {
        $leave->delete();

        return response()->json(null, 204);
    }

    public function approve(LeaveApproveRequest $request, LeaveRequest $leave): JsonResponse
    {
        $leave->update([
            'status' => 'approved',
            'approved_by' => $request->user()->id,
            'approved_at' => now(),
        ]);

        return response()->json(new LeaveRequestResource($leave->fresh()->load('approver')));
    }

    public function reject(LeaveRejectRequest $request, LeaveRequest $leave): JsonResponse
    {
        $leave->update([
            'status' => 'rejected',
            'rejection_reason' => $request->validated('rejection_reason'),
        ]);

        return response()->json(new LeaveRequestResource($leave->fresh()));
    }
}
