<?php

namespace Tests\Feature;

use App\Models\Comment;
use App\Models\Tag;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use PHPUnit\Framework\Attributes\Test;
use Tests\TestCase;

class DashboardTest extends TestCase
{
    use RefreshDatabase, WithFaker;

    #[Test]
    public function user_with_permission_can_get_stats()
    {
        Tag::factory()->count(10)->create();
        Comment::factory()->count(10)->create();
        // creates Users and Posts (post creates categories too)

        $editor = User::factory()->create();
        $editor->assignRole('editor');

        $response = $this->actingAs($editor, 'sanctum')
            ->getJson('/api/v1/stats');
        $response->assertStatus(200);
        $response->assertJson([
            'posts_count' => 10,
            'categories_count' => 10,
            'tags_count' => 10,
            'comments_count' => 10,
        ]);

        $admin = User::factory()->create();
        $admin->assignRole('admin');

        $response = $this->actingAs($admin, 'sanctum')
            ->getJson('/api/v1/stats');
        $response->assertStatus(200);
        $response->assertJson([
            'posts_count' => 10,
            'categories_count' => 10,
            'tags_count' => 10,
            'comments_count' => 10,
            'users_count' => 22, // 10 by comment , 10 by post, 2 we just created.
        ]);

    }
}
