<?php

use App\Http\Controllers\CommentController;
use App\Http\Controllers\PostController;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function () {

    Route::apiResource('posts', PostController::class)->only([
        'index',
        'show',
    ]);
    Route::get('posts/{post}/comments', [CommentController::class, 'index'])->name('posts.comments.index');

    Route::middleware('auth:sanctum')->group(function () {

        Route::apiResource('posts', PostController::class)
            ->except(['index', 'show']);

        Route::post('posts/{post}/comments', [CommentController::class, 'store'])->name('comments.store');
        Route::delete('comments/{comment}', [CommentController::class, 'destroy'])->name('comments.destroy');

        // Route::get('users/{user}/comments', [CommentController::class, 'destroy'])->name('users.comments');

    });
});
