<?php

namespace Tests\Feature;

use App\Models\Post;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\Response;
use PHPUnit\Framework\Attributes\Test;
use Tests\TestCase;

class PostTest extends TestCase
{
    use RefreshDatabase;

    #[Test]
    public function user_can_list_all_posts()
    {
        Post::factory()->count(3)->create([
            'published' => true,
        ]);
        $response = $this->getJson(route('posts.index'));
        $response->assertStatus(Response::HTTP_OK)
            ->assertJsonCount(3, 'data')  // Check 3 posts in 'data' key
            ->assertJsonStructure([
                'data' => [
                    '*' => ['id', 'title', 'content', 'published_at', 'author'],
                ],
                'meta' => ['count', 'total_page', 'current_page', 'per_page'],
            ]);
    }

    #[Test]
    public function authenticated_user_can_create_a_post()
    {
        $user = User::factory()->create();

        $postData = [
            'title' => 'My First Blog Post',
            'content' => 'This is the content of my first blog post.',
        ];

        $response = $this->actingAs($user, 'sanctum')
            ->postJson(route('posts.store'), $postData);

        $response->assertStatus(Response::HTTP_CREATED)
            ->assertJson($postData);

        $postData['user_id'] = $user->id;
        $this->assertDatabaseHas('posts', $postData);
    }

    #[Test]
    public function unauthenticated_user_cant_create_a_post()
    {
        $postData = [
            'title' => 'My First Blog Post',
            'content' => 'This is the content of my first blog post.',
        ];

        $response = $this->postJson(route('posts.store'), $postData);

        $response->assertStatus(Response::HTTP_UNAUTHORIZED);
    }

    #[Test]
    public function user_can_view_a_single_post()
    {
        $post = Post::factory()->create([
            'title' => 'Specific Test Title',  // Known data for assertion
        ]);
        $response = $this->getJson(route('posts.show', $post->id));

        $response->assertStatus(Response::HTTP_OK)
            ->assertJsonStructure(['id', 'title', 'content', 'published_at', 'author'])
            ->assertJson([
                'id' => $post->id,
                'title' => 'Specific Test Title',
            ]);
    }

    #[Test]
    public function authenticated_user_can_update_their_post()
    {
        $user = User::factory()->create();

        $post = Post::factory()->create([
            'user_id' => $user->id,
            'title' => 'Original Title',
            'content' => 'Original Content',
        ]);

        $response = $this->actingAs($user, 'sanctum')
            ->putJson(route('posts.update', $post->id), [
                'title' => 'New Title',
                'content' => 'New Content',
            ]);

        $response->assertStatus(Response::HTTP_OK);

        $this->assertDatabaseHas('posts', [
            'id' => $post->id,
            'title' => 'New Title',
            'content' => 'New Content',
        ]);
    }

    #[Test]
    public function authenticated_user_can_delete_their_post()
    {
        $user = User::factory()->create();

        $post = Post::factory()->create([
            'user_id' => $user->id,
        ]);

        $response = $this->actingAs($user, 'sanctum')
            ->deleteJson(route('posts.destroy', $post->id));

        $response->assertStatus(Response::HTTP_NO_CONTENT);
        $this->assertDatabaseMissing('posts', [
            'id' => $post->id,
        ]);
    }

    #[Test]
    public function user_cannot_update_another_users_post()
    {
        $user = User::factory()->create();

        $post = Post::factory()->create([
            'user_id' => $user->id,
            'title' => 'Original Title',
            'content' => 'Original Content',
        ]);

        $newUser = User::factory()->create();

        $response = $this->actingAs($newUser, 'sanctum')
            ->putJson(route('posts.update', $post->id), [
                'title' => 'New Title',
                'content' => 'New Content',
            ]);

        $response->assertStatus(Response::HTTP_FORBIDDEN);
    }

    #[Test]
    public function creating_post_requires_title()
    {
        $user = User::factory()->create();

        $postData = [
            'title' => '',
            'content' => fake()->text(250),
        ];

        $response = $this->actingAs($user, 'sanctum')
            ->postJson(route('posts.store'), $postData);

        $response->assertStatus(Response::HTTP_UNPROCESSABLE_ENTITY);
        $response->assertJsonValidationErrors(['title']);

    }

    #[Test]
    public function creating_post_requires_content()
    {
        $user = User::factory()->create();

        $postData = [
            'title' => fake()->text(200),
            'content' => '',
        ];

        $response = $this->actingAs($user, 'sanctum')
            ->postJson(route('posts.store'), $postData);

        $response->assertStatus(Response::HTTP_UNPROCESSABLE_ENTITY);
        $response->assertJsonValidationErrors(['content']);
    }

    #[Test]
    public function title_cannot_exceed_255_characters()
    {
        $user = User::factory()->create();

        $postData = [
            'title' => str_repeat('a', 256),
            'content' => fake()->paragraph(5),
        ];

        $response = $this->actingAs($user, 'sanctum')
            ->postJson(route('posts.store'), $postData);

        $response->assertStatus(Response::HTTP_UNPROCESSABLE_ENTITY);
        $response->assertJsonValidationErrors(['title']);
    }

    #[Test]
    public function updating_post_validates_data()
    {
        $user = User::factory()->create();

        $post = Post::factory()->create([
            'user_id' => $user->id,
            'title' => 'Original Title',
            'content' => 'Original Content',
        ]);

        $response = $this->actingAs($user, 'sanctum')
            ->putJson(route('posts.update', $post->id), [
                'title' => '',
                'content' => 'New Content',
            ]);

        $response->assertStatus(Response::HTTP_UNPROCESSABLE_ENTITY);
        $response->assertJsonValidationErrors(['title']);

        $response = $this->actingAs($user, 'sanctum')
            ->putJson(route('posts.update', $post->id), [
                'title' => str_repeat('a', 256),
                'content' => 'New Content',
            ]);

        $response->assertStatus(Response::HTTP_UNPROCESSABLE_ENTITY);
        $response->assertJsonValidationErrors(['title']);

    }
}
