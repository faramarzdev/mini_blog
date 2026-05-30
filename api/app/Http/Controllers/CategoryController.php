<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreCategoryRequest;
use App\Http\Requests\UpdateCategoryRequest;
use App\Http\Resources\CategoryCollection;
use App\Http\Resources\CategoryResource;
use App\Http\Resources\PostCollection;
use App\Models\Category;
use App\Models\Post;
use Illuminate\Http\Request;
use Illuminate\Http\Response;

class CategoryController extends Controller
{
    public function index(Request $request)
    {
        $perPage = 20;
        if ($request->has('per_page')) {
            $requestedPerPage = $request->input('per_page');
            if ($requestedPerPage < 200 && $requestedPerPage >= 3) {
                $perPage = $requestedPerPage;
            }
        }
        $categories = Category::latest()->paginate($perPage);

        return response()->json(new CategoryCollection($categories), Response::HTTP_OK);
    }

    public function store(StoreCategoryRequest $request)
    {
        $this->authorize('create', Category::class);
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
        $this->authorize('update', $category);
        $validated = $request->validated();
        $category->update($validated);

        return response()->json(new CategoryResource($category), Response::HTTP_OK);
    }

    public function destroy(Category $category)
    {
        $this->authorize('delete', $category);
        $category->delete();

        return response()->json(null, Response::HTTP_NO_CONTENT);
    }
}
