<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreTagRequest;
use App\Http\Requests\UpdateTagRequest;
use App\Http\Resources\PostCollection;
use App\Http\Resources\TagCollection;
use App\Http\Resources\TagResource;
use App\Models\Tag;
use Illuminate\Http\Response;

class TagController extends Controller
{
    public function index()
    {
        $tags = Tag::latest()->paginate(20);

        return response()->json(new TagCollection($tags), Response::HTTP_OK);
    }

    public function store(StoreTagRequest $request)
    {
        $this->authorize('create', Tag::class);
        $validated = $request->validated();
        $tag = Tag::create(
            $validated
        );

        return response()->json(new TagResource($tag), Response::HTTP_CREATED);
    }

    public function show(Tag $tag)
    {
        return response()->json(new TagResource($tag), Response::HTTP_OK);
    }

    public function posts(Tag $tag)
    {
        $posts = $tag->posts()->with(['user', 'category', 'tags'])->latest()->paginate(20);

        return response()->json(new PostCollection($posts), Response::HTTP_OK);
    }

    public function update(UpdateTagRequest $request, Tag $tag)
    {
        $this->authorize('update', $tag);
        $validated = $request->validated();
        $tag->update($validated);

        return response()->json(new TagResource($tag), Response::HTTP_OK);
    }

    public function destroy(Tag $tag)
    {
        $this->authorize('delete', $tag);
        $tag->delete();

        return response()->json(null, Response::HTTP_NO_CONTENT);
    }
}
