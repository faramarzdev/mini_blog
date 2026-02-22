<?php

namespace App\Models;

use Carbon\Carbon;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class Post extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'category_id',
        'title',
        'slug',
        'content',
        'featured_image',
        'is_published',
        'published_at',
    ];

    protected $casts = [
        'is_published' => 'boolean',
        'published_at' => 'datetime',
    ];

    protected $appends = [];

    // Relationship
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function comments(): HasMany
    {
        return $this->hasMany(Comment::class);
    }

    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }

    public function tags(): BelongsToMany
    {
        return $this->belongsToMany(Tag::class);
    }

    public function scopePublished($query)
    {
        return $query->where('is_published', true);
    }

    public function scopeSearchFor($query, $keyword)
    {
        if ($keyword) {
            $query->where(function ($query) use ($keyword) {
                $query->where('title', 'LIKE', '%'.$keyword.'%')
                    ->orWhere('content', 'LIKE', '%'.$keyword.'%');
            });
        }

        return $query;
    }

    public function scopeFilterByCategory($query, $categoryId)
    {
        if ($categoryId && is_numeric($categoryId)) {
            $query->where('category_id', $categoryId);
        }

        return $query;
    }

    public function scopeFilterByTag($query, $tagId)
    {
        if ($tagId && is_numeric($tagId)) {
            $query->whereHas('tags', fn($q) => $q->where('tags.id', $tagId));
        }

        return $query;
    }

    protected static function boot()
    {
        parent::boot();

        static::creating(function ($post) {
            if (empty($post->slug)) {
                $post->slug = Str::slug($post->title);
            }
            if (empty($post->published_at)) {
                $post->published_at = Carbon::now();
            }
        });
    }

    /**
     * Get the full URL to the post's featured image.
     * Returns null if no image is set. Used in PostResource
     */
    public function featuredImageUrl(): string|null
    {
        return $this->featured_image
            ? Storage::disk('public')->url($this->featured_image)
            : null;
    }
}
