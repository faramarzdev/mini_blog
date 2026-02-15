<?php

namespace Tests\Feature;

use App\Models\Comment;
use App\Models\Post;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\Response;
use PHPUnit\Framework\Attributes\Test;
use Tests\TestCase;

class CommentTest extends TestCase
{
    use RefreshDatabase;

    #[Test]
    public function user_can_list_comments_for_a_post()
    {
        $post = Post::factory()->create();
        $count = 5;
        Comment::factory()->count($count)->create(['post_id' => $post->id]);

        $response = $this->getJson(route('posts.comments', ['post' => $post->id]));
        $response->assertStatus(Response::HTTP_OK)
            ->assertJsonCount($count, 'data')
            ->assertJsonStructure([
                'data' => [
                    '*' => ['user', 'post_id', 'content', 'created_at'],
                ],
                'meta' => ['total', 'total_page', 'current_page', 'next_page', 'prev_page', 'per_page', 'from', 'to', 'has_more'],
            ]);
    }

    #[Test]
    public function user_can_list_comments_for_a_post_paginated()
    {
        $post = Post::factory()->create();
        $count = 30;
        $perPage = env('PER_PAGE', 20);
        Comment::factory()->count($count)->create(['post_id' => $post->id]);

        $response = $this->getJson(route('posts.comments', ['post' => $post->id, 'page' => 2]));
        $response->assertStatus(Response::HTTP_OK)
            ->assertJsonCount($count - $perPage, 'data')
            ->assertJsonStructure([
                'data' => [
                    '*' => ['user', 'post_id', 'content', 'created_at'],
                ],
                'meta' => ['total', 'total_page', 'current_page', 'next_page', 'prev_page', 'per_page', 'from', 'to', 'has_more'],
            ]);
    }

    #[Test]
    public function authenticated_user_can_comment_on_post()
    {
        $post = Post::factory()->create();
        $user = User::factory()->create();
        $commentData = [
            'content' => 'This is the content of first comment.',
        ];
        $response = $this->actingAs($user, 'sanctum')
            ->postJson(
                route('comments.store', ['post' => $post->id]),
                $commentData
            );

        $response->assertStatus(Response::HTTP_CREATED)
            ->assertJson($commentData);

        $commentData['post_id'] = $post->id;
        $commentData['user_id'] = $user->id;
        $this->assertDatabaseHas('comments', $commentData);
    }

    #[Test]
    public function authenticated_user_can_update_their_comment()
    {
        $post = Post::factory()->create();
        $user = User::factory()->create();
        $comment = Comment::factory()->create([
            'post_id' => $post->id,
            'user_id' => $user->id,
            'content' => 'This is the ORIGINAL comment.',
        ]);

        $response = $this->actingAs($user, 'sanctum')
            ->putJson(
                route('comments.update', ['comment' => $comment->id]),
                [
                    'content' => 'This is the UPDATE comment.',
                ]
            );

        $response->assertStatus(Response::HTTP_OK);

        $this->assertDatabaseHas('comments', [
            'content' => 'This is the UPDATE comment.',
        ]);
    }

    #[Test]
    public function user_cannot_update_another_users_comment()
    {
        $user = User::factory()->create();
        $comment = Comment::factory()->create([
            'content' => 'This is the ORIGINAL comment.',
        ]);

        $response = $this->actingAs($user, 'sanctum')
            ->putJson(
                route('comments.update', ['comment' => $comment->id]),
                [
                    'content' => 'This is the UPDATE comment.',
                ]
            );

        $response->assertStatus(Response::HTTP_FORBIDDEN);

        $this->assertDatabaseHas('comments', [
            'content' => 'This is the ORIGINAL comment.',
        ]);
        $this->assertDatabaseMissing('comments', [
            'content' => 'This is the UPDATE comment.',
        ]);
    }

    #[Test]
    public function authenticated_user_cant_comment_empty_content()
    {
        $post = Post::factory()->create();
        $user = User::factory()->create();
        $commentData = [
            'content' => '',
        ];
        $response = $this->actingAs($user, 'sanctum')
            ->postJson(
                route('comments.store', ['post' => $post->id]),
                $commentData
            );

        $response->assertStatus(Response::HTTP_UNPROCESSABLE_ENTITY);
    }

    #[Test]
    public function unauthenticated_user_cant_comment_on_post()
    {
        $post = Post::factory()->create();
        $commentData = [
            'content' => 'This comment should not be existed!',
        ];
        $response = $this->postJson(
            route('comments.store', ['post' => $post->id]),
            $commentData
        );

        $response->assertStatus(Response::HTTP_UNAUTHORIZED);

        $this->assertDatabaseMissing('comments', $commentData);
    }

    #[Test]
    public function user_can_delete_comment()
    {
        $user = User::factory()->create();
        $comment = Comment::factory()->create(['user_id' => $user->id]);
        $response = $this->actingAs($user, 'sanctum')
            ->deleteJson(
                route('comments.destroy', ['comment' => $comment->id])
            );
        $response->assertStatus(Response::HTTP_NO_CONTENT);
        $this->assertDatabaseMissing('comments', $comment->toArray());
    }

    #[Test]
    public function user_cant_delete_others_comment()
    {
        $user = User::factory()->create();

        $comment = Comment::factory()->create();

        $response = $this->actingAs($user, 'sanctum')
            ->deleteJson(
                route('comments.destroy', ['comment' => $comment->id])
            );
        $response->assertStatus(Response::HTTP_FORBIDDEN);
        $comment = $comment->toArray();
        unset($comment['created_at'], $comment['updated_at']);
        $this->assertDatabaseHas('comments', $comment);
    }
}
