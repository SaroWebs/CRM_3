<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Attendance;
use App\Resources\AttendanceResource;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AttendanceController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $attendances = Attendance::with('employee.user:id,name,avatar')
            ->where('employee_id', $request->user()->employee?->id)
            ->latest()
            ->paginate(20);

        return response()->json(AttendanceResource::collection($attendances));
    }

    public function checkIn(Request $request): JsonResponse
    {
        $employee = $request->user()->employee;

        $attendance = Attendance::updateOrCreate(
            ['employee_id' => $employee?->id, 'date' => now()->toDateString()],
            ['check_in' => now(), 'status' => 'present']
        );

        return response()->json(new AttendanceResource($attendance), 201);
    }

    public function checkOut(Request $request): JsonResponse
    {
        $attendance = Attendance::where('employee_id', $request->user()->employee?->id)
            ->where('date', now()->toDateString())
            ->update(['check_out' => now()]);

        return response()->json(['updated' => (bool) $attendance]);
    }
}
