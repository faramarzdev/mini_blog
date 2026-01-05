<?php

use App\Http\Controllers\PostController;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function () {

    Route::apiResource('posts', PostController::class)->only([
        'index',
        'show',
    ]);

    Route::middleware('auth:sanctum')->group(function () {
        Route::apiResource('posts', PostController::class)
            ->except(['index', 'show']);
    });
});
