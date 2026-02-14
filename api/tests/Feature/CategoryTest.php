<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\Post;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\Response;
use PHPUnit\Framework\Attributes\Test;
use Tests\TestCase;

class CategoryTest extends TestCase
{
    use RefreshDatabase;

    private static $resourceStructure = ['id', 'name', 'slug', 'description'];

    #[Test]
    public function user_can_list_all_categories()
    {
        Category::factory()->count(7)->create();

        $response = $this->getJson(route('categories.index'));

        $response->assertStatus(Response::HTTP_OK)
            ->assertJsonCount(7, 'data')
            ->assertJsonStructure([
                'data' => ['*' => self::$resourceStructure],
                'meta' => ['total', 'total_page', 'current_page', 'next_page', 'prev_page', 'per_page', 'from', 'to', 'has_more'],
            ]);
    }

    #[Test]
    public function authenticated_user_can_create_category()
    {
        $user = User::factory()->create();
        $category = [
            'name' => 'Technology',
            'description' => 'Technology Description',
        ];

        $response = $this->actingAs($user, 'sanctum')->postJson(route('categories.store'), $category);

        $response->assertStatus(Response::HTTP_CREATED)
            ->assertJsonStructure(self::$resourceStructure);

        $this->assertDatabaseHas('categories', $category);
    }

    //    #[Test]
    //    public function unauthorized_user_cant_create_category()
    //    {
    //        $user = User::factory()->create();
    //        $category = [
    //            'name' => 'Technology',
    //            'description' => 'Technology Description'
    //        ];
    //
    //        $response = $this->actingAs($user, 'sanctum')->postJson(route('categories.store'), $category);
    //
    //        $response->assertStatus(Response::HTTP_UNAUTHORIZED);
    //
    //        $this->assertDatabaseMissing('categories', $category);
    //    }

    #[Test]
    public function user_can_view_single_category()
    {
        $category = Category::factory()->create([
            'name' => 'Technology Category',
            'description' => 'Technology category description',
        ]);

        $response = $this->getJson(route('categories.show', ['category' => $category->id]));
        $response->assertStatus(Response::HTTP_OK)
            ->assertJsonStructure(self::$resourceStructure);
    }

    #[Test]
    public function user_can_view_a_category_posts()
    {
        $category = Category::factory()->create([
            'name' => 'Technology Category',
            'description' => 'Technology category description',
        ]);
        Post::factory(5)->create([
            'is_published' => true,
            'category_id' => $category->id,
        ]);

        $response = $this->getJson(route('categories.posts', ['category' => $category->id]));
        $response->assertStatus(Response::HTTP_OK)
            ->assertJsonCount(5, 'data')
            ->assertJsonStructure([
                'meta' => ['total', 'total_page', 'current_page', 'next_page', 'prev_page', 'per_page', 'from', 'to', 'has_more'],
            ]);
        ;
    }

    #[Test]
    public function user_with_permission_can_update_category()
    {
        $user = User::factory()->create();
        // Todo: need to give the user permission

        $category = Category::factory()->create([
            'name' => 'Original Test',
            'description' => 'Original Test Description',
        ]);

        $response = $this->actingAs($user, 'sanctum')
            ->putJson(route('categories.update', ['category' => $category->id]), [
                'name' => 'Updated Test',
                'description' => 'Updated Test Description',
            ]);

        $response->assertStatus(Response::HTTP_OK);

        $this->assertDatabaseHas('categories', [
            'id' => $category->id,
            'name' => 'Updated Test',
            'description' => 'Updated Test Description',
        ]);
    }

    //    #[Test]
    //    public function user_without_permission_cant_update_category()
    //    {
    //        $user = User::factory()->create();
    //
    //        $category = Category::factory()->create([
    //            'name' => 'Original Test',
    //            'description' => 'Original Test Description'
    //        ]);
    //
    //        $response = $this->actingAs($user, 'sanctum')
    //            ->putJson(route('categories.update', ['category' => $category->id]), [
    //                'name' => 'Updated Test',
    //                'description' => 'Updated Test Description'
    //            ]);
    //
    //        $response->assertStatus(Response::HTTP_UNAUTHORIZED);
    //
    //        $this->assertDatabaseHas('categories', [
    //            'id' => $category->id,
    //            'name' => 'Original Test',
    //            'description' => 'Original Test Description'
    //        ]);
    //    }

    #[Test]
    public function user_with_permission_can_delete_category()
    {
        $user = User::factory()->create();
        // Todo: need to give the user permission

        $category = Category::factory()->create();

        $response = $this->actingAs($user, 'sanctum')
            ->deleteJson(route('categories.destroy', ['category' => $category->id]));
        $response->assertStatus(Response::HTTP_NO_CONTENT);

        $this->assertDatabaseMissing('categories', [
            'id' => $category->id,
        ]);
    }

    //    #[Test]
    //    public function user_without_permission_cant_delete_category()
    //    {
    //        $user = User::factory()->create();
    //
    //        $category = Category::factory()->create();
    //
    //        $response = $this->actingAs($user, 'sanctum')
    //            ->deleteJson(route('categories.destroy', ['category' => $category->id]));
    //        $response->assertStatus(Response::HTTP_UNAUTHORIZED);
    //
    //        $this->assertDatabaseHas('categories', [
    //            'id' => $category->id
    //        ]);
    //    }
}
