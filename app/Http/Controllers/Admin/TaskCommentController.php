<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Task;
use App\Models\TaskComment;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class TaskCommentController extends Controller
{
    public function store(Request $request, Task $task): JsonResponse|RedirectResponse
    {
        $data = $request->validate([
            'body' => 'required|string',
        ]);

        $comment = $task->comments()->create([
            'user_id' => $request->user()->id,
            'body' => $data['body'],
        ]);

        $comment->load('user:id,name,avatar');

        if ($request->wantsJson()) {
            return response()->json(['comment' => $comment], 201);
        }

        return back()->with('success', 'Comment added.');
    }

    public function destroy(Request $request, TaskComment $comment): JsonResponse|RedirectResponse
    {
        if ($comment->user_id !== $request->user()->id && ! $request->user()->hasRole('admin') && ! $request->user()->hasRole('super-admin')) {
            abort(403);
        }

        $comment->delete();

        if ($request->wantsJson()) {
            return response()->json(null, 204);
        }

        return back()->with('success', 'Comment deleted.');
    }
}
