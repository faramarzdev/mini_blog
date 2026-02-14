<?php

namespace App\Providers;

use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        //
    }

    public function boot(): void
    {

        // Default API rate limiter (required for throttleApi())
        RateLimiter::for('api', function (Request $request) {
            return Limit::perMinute(60)
                ->by($request->user()?->id ?? $request->ip());
        });

        // Rate limit for login/register attempts
        RateLimiter::for('auth', function (Request $request) {
            return Limit::perMinute(5)  // Only 5 attempts per minute
                ->by($request->ip())     // Per IP address
                ->response(function () {
                    return response()->json([
                        'message' => 'Too many login attempts. Please try again later.',
                    ], 429);
                });
        });

        // Rate limit for comment creation
        RateLimiter::for('comments', function (Request $request) {
            return Limit::perHour(10)  // 10 comments per hour
                ->by($request->user()?->id ?? $request->ip());  // Per user or IP
        });

        // JsonResource::withoutWrapping();
    }
}
