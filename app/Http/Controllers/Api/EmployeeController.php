<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\EmployeeStoreRequest;
use App\Http\Requests\Api\EmployeeUpdateRequest;
use App\Models\Employee;
use App\Resources\EmployeeResource;
use Illuminate\Http\JsonResponse;

class EmployeeController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $employees = Employee::with('user:id,name,email,avatar')
            ->latest()
            ->paginate(20);

        return response()->json(EmployeeResource::collection($employees));
    }

    public function store(EmployeeStoreRequest $request): JsonResponse
    {
        $employee = Employee::create($request->validated());

        return response()->json(new EmployeeResource($employee->load('user')), 201);
    }

    public function show(Employee $employee): JsonResponse
    {
        $employee->load('user:id,name,email,avatar');

        return response()->json(new EmployeeResource($employee));
    }

    public function update(EmployeeUpdateRequest $request, Employee $employee): JsonResponse
    {
        $employee->update($request->validated());

        return response()->json(new EmployeeResource($employee->fresh()->load('user')));
    }

    public function destroy(Employee $employee): JsonResponse
    {
        $employee->delete();

        return response()->json(null, 204);
    }
}
