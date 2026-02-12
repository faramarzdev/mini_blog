<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\CommentController;
use App\Http\Controllers\PostController;
use App\Http\Controllers\TagController;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function () {

    Route::apiResource('posts', PostController::class)
        ->only(['index', 'show']);
    Route::apiResource('categories', CategoryController::class)
        ->only(['index', 'show']);
    Route::apiResource('tags', TagController::class)
        ->only(['index', 'show']);

    Route::get('posts/{post}/comments', [CommentController::class, 'index'])->name('posts.comments.index');

    // Auth routes with strict rate limiting
    Route::middleware('throttle:auth')->group(function () {
        Route::post('register', [AuthController::class, 'register'])->name('register');
        Route::post('login', [AuthController::class, 'login'])->name('login');
    });

    Route::middleware('auth:sanctum')->group(function () {

        Route::apiResource('posts', PostController::class)
            ->except(['index', 'show']);
        Route::apiResource('categories', CategoryController::class)
            ->except(['index', 'show']);
        Route::apiResource('tags', TagController::class)
            ->except(['index', 'show']);

        Route::middleware('throttle:comments')->group(function () {
            Route::post('posts/{post}/comments', [CommentController::class, 'store'])->name('comments.store');
            Route::delete('comments/{comment}', [CommentController::class, 'destroy'])->name('comments.destroy');
        });

        Route::post('logout', [AuthController::class, 'logout'])->name('logout');
        Route::get('me', [AuthController::class, 'me'])->name('me');

        // Route::get('users/{user}/comments', [CommentController::class, 'destroy'])->name('users.comments');

    });
});
