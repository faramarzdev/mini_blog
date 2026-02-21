<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Comment;
use App\Models\Post;
use App\Models\Tag;
use App\Models\User;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function stats(Request $request)
    {
        $toReturn = [
            'posts_count' => Post::count(),
            'categories_count' => Category::count(),
            'tags_count' => Tag::count(),
            'comments_count' => Comment::count(),

        ];
        if ($request->user() && $request->user()->isAdmin()) {
            $toReturn['users_count'] = User::count();
        }

        return response()->json($toReturn);
    }
}
