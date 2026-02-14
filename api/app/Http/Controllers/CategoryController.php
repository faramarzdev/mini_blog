<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreCategoryRequest;
use App\Http\Requests\UpdateCategoryRequest;
use App\Http\Resources\CategoryCollection;
use App\Http\Resources\CategoryResource;
use App\Http\Resources\PostCollection;
use App\Models\Category;
use App\Models\Post;
use Illuminate\Http\Response;

class CategoryController extends Controller
{
    public function index()
    {
        $categories = Category::latest()->paginate(20);

        return response()->json(new CategoryCollection($categories), Response::HTTP_OK);
    }

    public function store(StoreCategoryRequest $request)
    {
        //  Todo: check permission
        //      $this->authorize('create', $request);
        $validated = $request->validated();
        $category = Category::create(
            $validated
        );

        return response()->json(new CategoryResource($category), Response::HTTP_CREATED);
    }

    public function show(Category $category)
    {
        return response()->json(
            new CategoryResource($category),
            Response::HTTP_OK
        );
    }

    public function posts(Category $category)
    {
        $posts = Post::with(['user', 'category', 'tags'])->where('category_id', $category->id)->latest()->paginate(20);

        return response()->json(
            new PostCollection($posts), Response::HTTP_OK);
    }

    public function update(UpdateCategoryRequest $request, Category $category)
    {
        //  Todo: check permission
        //      $this->authorize('update', $request);
        $validated = $request->validated();
        $category->update([
            'name' => $validated['name'],
            'slug' => $validated['slug'] ?? '',
            'description' => $validated['description'],
        ]);

        return response()->json(new CategoryResource($category), Response::HTTP_OK);
    }

    public function destroy(Category $category)
    {
        //  Todo: check permission
        //      $this->authorize('destroy', $request);
        $category->delete();

        return response()->json(null, Response::HTTP_NO_CONTENT);
    }
}
