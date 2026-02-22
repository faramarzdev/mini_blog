<?php

namespace App\Http\Controllers;

use App\Http\Requests\StorePostRequest;
use App\Http\Requests\UpdatePostRequest;
use App\Http\Resources\PostCollection;
use App\Http\Resources\PostResource;
use App\Models\Post;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\Storage;

class PostController extends Controller
{
    public function index(Request $request)
    {
        $perPage = $request->query('per_page', 20);

        $posts = Post::with(['user', 'category', 'tags'])
            ->published()
            ->latest('published_at')
            ->searchFor($request->search)
            ->filterByCategory($request->category_id)
            ->filterByTag($request->tag_id)
            ->paginate($perPage);

        return response()->json(
            new PostCollection($posts),
            Response::HTTP_OK
        );
    }

    public function adminIndex(Request $request)
    {
        $perPage = $request->query('per_page', 20);

        $posts = Post::with(['user', 'category'])
            ->latest('published_at')
            ->searchFor($request->search)
            ->paginate($perPage);

        return response()->json(
            new PostCollection($posts),
            Response::HTTP_OK
        );
    }

    public function store(StorePostRequest $request)
    {
        $this->authorize('create', Post::class);
        $validated = $request->validated();
        $post = $request->user()->posts()->create($validated);

        if (isset($validated['tags'])) {
            $post->tags()->attach($validated['tags']);
        }

        if ($request->hasFile('image')) {
            $date = date('/Y/m');
            $path = $request->file('image')->store('posts'.$date, 'public');
            $post->update([
                'featured_image' => $path,
            ]);
        }

        return response()->json(new PostResource($post), Response::HTTP_CREATED);
    }

    public function show(Post $post)
    {
        return response()->json(new PostResource($post->load(['user', 'category', 'tags'])), Response::HTTP_OK);
    }

    public function update(UpdatePostRequest $request, Post $post)
    {
        $this->authorize('update', $post);

        $validated = $request->validated();
        $post->update($validated);
        if (isset($validated['tags'])) {
            $post->tags()->sync($validated['tags']);
        }

        if ($request->hasFile('image')) {
            if ($post->featured_image) {
                Storage::disk('public')->delete($post->featured_image);
            }
            $date = $post->created_at->format('\Y\m');
            $path = $request->file('image')->store('posts'.$date, 'public');
            $post->update([
                'featured_image' => $path,
            ]);
        }

        return response()->json(new PostResource($post), Response::HTTP_OK);
    }

    public function destroy(Post $post)
    {
        $this->authorize('delete', $post);
        if ($post->delete()) {
            return response()->json(null, Response::HTTP_NO_CONTENT);
        }

        return response()->json(null, Response::HTTP_INTERNAL_SERVER_ERROR);
    }
}
