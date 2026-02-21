<?php

namespace App\Policies;

use App\Models\Post;
use App\Models\User;

class PostPolicy
{
    public function create(User $user): bool
    {
        return $user->hasAnyRole(['admin', 'editor']);
    }

    public function update(User $user, Post $post): bool
    {
        if ($user->isAdmin()) {
            return true;
        }

        return $user->hasAnyRole(['editor']) && $post->user_id === $user->id;
    }

    public function delete(User $user, Post $post): bool
    {
        return $user->isAdmin();
    }
}
