<?php

use App\Models\Post;
use App\Models\Tag;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\Response;
use PHPUnit\Framework\Attributes\Test;
use Tests\TestCase;

class TagTest extends TestCase
{
    use RefreshDatabase;

    private static $resource_structure = ['id', 'name', 'slug'];

    #[Test]
    public function user_can_list_all_tags()
    {
        Tag::factory()->count(7)->create();

        $response = $this->getJson(route('tags.index'));

        $response->assertStatus(Response::HTTP_OK)
            ->assertJsonCount(7, 'data')
            ->assertJsonStructure([
                'data' => ['*' => self::$resource_structure],
                'meta' => ['total', 'total_page', 'current_page', 'next_page', 'prev_page', 'per_page', 'from', 'to', 'has_more'],
            ]);
    }

    #[Test]
    public function authenticated_user_can_create_tag()
    {
        $user = User::factory()->create();
        $tag = [
            'name' => 'Technology',
        ];

        $response = $this->actingAs($user, 'sanctum')->postJson(route('tags.store'), $tag);

        $response->assertStatus(Response::HTTP_CREATED)
            ->assertJsonStructure(self::$resource_structure);

        $this->assertDatabaseHas('tags', $tag);
    }

    #[Test]
    public function user_can_view_single_tag()
    {
        $tag = Tag::factory()->create([
            'name' => 'Specific Test',
        ]);

        $response = $this->getJson(route('tags.show', ['tag' => $tag->id]));
        $response->assertStatus(Response::HTTP_OK)
            ->assertJsonStructure(self::$resource_structure)
            ->assertJson([
                'name' => 'Specific Test',
            ]);
    }

    #[Test]
    public function user_can_view_a_tag_posts()
    {
        $tag = Tag::factory()->create();
        $posts = Post::factory(5)->create([
            'is_published' => true,
        ]);
        foreach ($posts as $post) {
            $post->tags()->attach($tag->id);
        }

        $response = $this->getJson(route('tags.posts', ['tag' => $tag->id]));
        $response->assertStatus(Response::HTTP_OK)
            ->assertJsonCount(5, 'data');
    }

    #[Test]
    public function user_with_permission_can_update_tag()
    {
        $user = User::factory()->create();
        // Todo: need to give the user permission

        $tag = Tag::factory()->create([
            'name' => 'Original Test',
        ]);

        $response = $this->actingAs($user, 'sanctum')
            ->putJson(route('tags.update', ['tag' => $tag->id]), [
                'name' => 'Updated Test',
            ]);

        $response->assertStatus(Response::HTTP_OK);

        $this->assertDatabaseHas('tags', [
            'id' => $tag->id,
            'name' => 'Updated Test',
        ]);
    }

    #[Test]
    public function user_with_permission_can_delete_tag()
    {
        $user = User::factory()->create();
        // Todo: need to give the user permission

        $tag = Tag::factory()->create();

        $response = $this->actingAs($user, 'sanctum')
            ->deleteJson(route('tags.destroy', ['tag' => $tag->id]));
        $response->assertStatus(Response::HTTP_NO_CONTENT);

        $this->assertDatabaseMissing('tags', [
            'id' => $tag->id,
        ]);
    }
}
