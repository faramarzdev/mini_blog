<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreCommentRequest;
use App\Http\Requests\UpdateCommentRequest;
use App\Http\Resources\CommentCollection;
use App\Http\Resources\CommentResource;
use App\Mail\CommentPostedMail;
use App\Models\Comment;
use App\Models\Post;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\Mail;

class CommentController extends Controller
{
    public function index(Post $post)
    {
        $comments = $post->comments()->with('user')->latest()->paginate(20);

        return response()->json(
            new CommentCollection($comments),
            Response::HTTP_OK
        );
    }

    public function store(StoreCommentRequest $request, Post $post)
    {
        $comment = request()->user()->comments()->create([
            'content' => $request->validated('content'),
            'post_id' => $post->id,
        ]);

        if (request()->user()->id !== $post->user->id) {
            $comment->load(['user', 'post.user']); // eager loading to not N+1 queries
            Mail::to($post->user->email)->send(new CommentPostedMail($comment));
        }

        return response()->json(new CommentResource($comment), Response::HTTP_CREATED);
    }


    public function update(UpdateCommentRequest $request, Comment $comment)
    {
        $this->authorize('update', $comment);
        $comment->update($request->validated());
        return response()->json(new CommentResource($comment), Response::HTTP_OK);
    }

    public function destroy(Comment $comment)
    {
        $this->authorize('delete', $comment);
        $comment->delete();

        return response()->json(null, Response::HTTP_NO_CONTENT);
    }
}
