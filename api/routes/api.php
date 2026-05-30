<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\CommentController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\PostController;
use App\Http\Controllers\TagController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function () {

    Route::middleware('throttle:auth')->group(function () {
        Route::post('register', [AuthController::class, 'register'])->name('register');
        Route::post('login', [AuthController::class, 'login'])->name('login');
    });

    Route::apiResource('posts', PostController::class)->only(['index', 'show']);
    Route::get('posts/{post}/comments', [CommentController::class, 'index'])->name('posts.comments');

    Route::apiResource('categories', CategoryController::class)->only(['index', 'show']);
    Route::get('categories/{category}/posts', [CategoryController::class, 'posts'])->name('categories.posts');

    Route::apiResource('tags', TagController::class)->only(['index', 'show']);
    Route::get('tags/{tag}/posts', [TagController::class, 'posts'])->name('tags.posts');

    Route::middleware('auth:sanctum')->group(function () {
        Route::post('logout', [AuthController::class, 'logout'])->name('logout');
        Route::get('me', [AuthController::class, 'me'])->name('me');

        Route::middleware('throttle:comments')->group(function () {
            Route::post('posts/{post}/comments', [CommentController::class, 'store'])->name('comments.store');
            Route::put('comments/{comment}', [CommentController::class, 'update'])->name('comments.update');
            Route::delete('comments/{comment}', [CommentController::class, 'destroy'])->name('comments.destroy');
        });

        Route::middleware('role:admin,editor')->group(function () {
            Route::apiResource('posts', PostController::class)->except(['index', 'show']);
            Route::get('admin/posts', [PostController::class, 'adminIndex'])->name('admin.posts.index');

            Route::apiResource('categories', CategoryController::class)->except(['index', 'show']);
            Route::apiResource('tags', TagController::class)->except(['index', 'show']);

            Route::get('stats', [DashboardController::class, 'stats'])->name('stats');
        });

        Route::middleware('role:admin')->group(function () {
            Route::patch('admin/users/{user}/role', [UserController::class, 'updateRole'])->name('users.role');
            Route::get('admin/users', [UserController::class, 'index'])->name('admin.users.index');
        });

    });
});
