<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\Post;
use App\Models\Tag;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\Response;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use PHPUnit\Framework\Attributes\Test;
use Tests\TestCase;

class PostTest extends TestCase
{
    use RefreshDatabase;

    private static $resourceStructure = ['id', 'title', 'content', 'published_at', 'author', 'category'];

    #[Test]
    public function anyone_can_list_published_posts()
    {
        Post::factory()->count(5)->create([
            'is_published' => true,
        ]);
        Post::factory()->count(5)->create([
            'is_published' => false,
        ]);
        $response = $this->getJson(route('posts.index'));
        $response->assertStatus(Response::HTTP_OK)
            ->assertJsonCount(5, 'data')
            ->assertJsonStructure([
                'data' => [
                    '*' => self::$resourceStructure,
                ],
            ]);
    }

    #[Test]
    public function admin_can_list_all_posts()
    {
        $admin = User::factory()->create();
        $admin->assignRole('admin');

        Post::factory()->count(5)->create();
        Post::factory()->count(5)->create([
            'is_published' => false,
        ]);

        $response = $this->actingAs($admin, 'sanctum')
            ->getJson(route('admin.posts.index'));

        $response->assertStatus(Response::HTTP_OK)
            ->assertJsonCount(10, 'data')
            ->assertJsonStructure([
                'data' => [
                    '*' => self::$resourceStructure,
                ],
            ]);
    }

    #[Test]
    public function user_with_permission_can_create_a_post()
    {
        $user = User::factory()->create();
        $user->role = 'editor';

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
    public function can_create_a_post_with_tags()
    {
        $user = User::factory()->create();
        $user->role = 'editor';
        Tag::factory(5)->create();

        $postData = [
            'title' => 'My First Blog Post',
            'content' => 'This is the content of my first blog post.',
        ];

        $response = $this->actingAs($user, 'sanctum')
            ->postJson(route('posts.store'), [
                ...$postData,
                'tags' => [1, 2, 4],

            ]);

        $response->assertStatus(Response::HTTP_CREATED)
            ->assertJson($postData);

        $postData['user_id'] = $user->id;
        $this->assertDatabaseHas('posts', $postData);
        $this->assertDatabaseCount('post_tag', 3);
    }

    #[Test]
    public function visitor_cant_create_a_post()
    {
        $postData = [
            'title' => 'My First Blog Post',
            'content' => 'This is the content of my first blog post.',
        ];

        $response = $this->postJson(route('posts.store'), $postData);

        $response->assertStatus(Response::HTTP_UNAUTHORIZED);
    }

    #[Test]
    public function user_without_permission_cant_create_a_post()
    {
        $user = User::factory()->create();
        $postData = [
            'title' => 'My First Blog Post',
            'content' => 'This is the content of my first blog post.',
        ];

        $response = $this->actingAs($user, 'sanctum')
            ->postJson(route('posts.store'), $postData);

        $response->assertStatus(Response::HTTP_FORBIDDEN);
    }

    #[Test]
    public function anyone_can_view_a_single_post()
    {
        $post = Post::factory()->create([
            'title' => 'Specific Test Title',  // Known data for assertion
        ]);
        $response = $this->getJson(route('posts.show', $post->id));

        $response->assertStatus(Response::HTTP_OK)
            ->assertJsonStructure(self::$resourceStructure)
            ->assertJson([
                'id' => $post->id,
                'title' => 'Specific Test Title',
            ]);
    }

    #[Test]
    public function user_with_permission_can_update_their_post()
    {
        $user = User::factory()->create();
        $user->role = 'editor';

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
    public function only_admin_can_delete_posts()
    {
        $editor = User::factory()->create();
        $editor->role = 'editor';

        $admin = User::factory()->create();
        $admin->role = 'admin';

        $post = Post::factory()->create();

        $response = $this->actingAs($editor, 'sanctum')
            ->deleteJson(route('posts.destroy', $post->id));
        $response->assertStatus(Response::HTTP_FORBIDDEN);
        $this->assertDatabaseHas('posts', ['id' => $post->id]);

        $response = $this->actingAs($admin, 'sanctum')
            ->deleteJson(route('posts.destroy', $post->id));
        $response->assertStatus(Response::HTTP_NO_CONTENT);
        $this->assertDatabaseMissing('posts', ['id' => $post->id]);
    }

    #[Test]
    public function editor_cannot_update_others_post()
    {
        $post = Post::factory()->create([
            'title' => 'Original Title',
            'content' => 'Original Content',
        ]);

        $editor = User::factory()->create();
        $editor->role = 'editor';

        $response = $this->actingAs($editor, 'sanctum')
            ->putJson(route('posts.update', $post->id), [
                'title' => 'New Title',
                'content' => 'New Content',
            ]);

        $response->assertStatus(Response::HTTP_FORBIDDEN);
        $this->assertDatabaseHas('posts', ['id' => $post->id]);
    }

    #[Test]
    public function creating_post_requires_title()
    {
        $user = User::factory()->create();
        $user->role = 'admin';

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
        $user->role = 'admin';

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
        $user->role = 'admin';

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
        $user->role = 'admin';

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

    #[Test]
    public function user_with_permission_can_update_category()
    {
        $user = User::factory()->create();
        $user->role = 'admin';
        $oldCategory = Category::factory()->create();
        $newCategory = Category::factory()->create();
        $post = Post::factory()->create([
            'user_id' => $user->id,
            'title' => 'Original Title',
            'content' => 'Original Content',
            'category_id' => $oldCategory->id,
        ]);
        $this->assertDatabaseHas('posts', [
            'id' => $post->id,
            'category_id' => $oldCategory->id,
        ]);

        $response = $this->actingAs($user, 'sanctum')
            ->putJson(route('posts.update', $post->id), [
                'title' => 'Original Title',
                'content' => 'Original Content',
                'category_id' => $newCategory->id,
            ]);
        $response->assertStatus(Response::HTTP_OK);

        $this->assertDatabaseHas('posts', [
            'id' => $post->id,
            'category_id' => $newCategory->id,
        ]);
    }

    #[Test]
    public function user_with_permission_can_update_tags()
    {
        $user = User::factory()->create();
        $user->role = 'admin';

        $post = Post::factory()->create([
            'user_id' => $user->id,
            'title' => 'Original Title',
            'content' => 'Original Content',
        ]);
        Tag::factory(10)->create();
        $post->tags()->attach([2, 3]);
        $this->assertDatabaseHas('posts', [
            'id' => $post->id,
        ]);
        $this->assertDatabaseHas('post_tag', [
            'post_id' => $post->id,
            'tag_id' => 2,
        ]);
        $this->assertDatabaseHas('post_tag', [
            'post_id' => $post->id,
            'tag_id' => 3,
        ]);

        $response = $this->actingAs($user, 'sanctum')
            ->putJson(route('posts.update', $post->id), [
                'title' => 'Original Title',
                'content' => 'Original Content',
                'tags' => [5, 7],
            ]);

        $response->assertStatus(Response::HTTP_OK);

        $this->assertDatabaseHas('post_tag', [
            'post_id' => $post->id,
            'tag_id' => 5,
        ]);
        $this->assertDatabaseHas('post_tag', [
            'post_id' => $post->id,
            'tag_id' => 7,
        ]);
    }

    #[Test]
    public function posts_stay_after_category_removed()
    {
        $category = Category::factory()->create();
        Post::factory(5)->create([
            'category_id' => $category->id,
        ]);

        $this->assertDatabaseCount('posts', 5);
        $this->assertDatabaseCount('categories', 1);
        $category->delete();
        $this->assertDatabaseCount('posts', 5);
        $this->assertDatabaseEmpty('categories');
    }

    #[Test]
    public function can_attach_tags_to_a_post()
    {
        $user = User::factory()->create();
        $tags = Tag::factory(3)->create();
        $post = Post::factory()->create(['user_id' => $user->id]);

        $post->tags()->attach($tags->pluck('id')->toArray());
        $response = $this->getjson(route('posts.show', ['post' => $post->id]));
        $response->assertStatus(Response::HTTP_OK);

        $this->assertDatabaseHas('post_tag', ['post_id' => $post->id]);
        $this->assertDatabaseCount('post_tag', count($tags));
    }

    #[Test]
    public function can_detach_tags_to_a_post()
    {
        $admin = User::factory()->create();
        $admin->role = 'admin';
        $tags = Tag::factory(3)->create();

        $post = Post::factory()->create();
        $post->tags()->attach($tags->pluck('id')->toArray());

        $this->assertDatabaseCount('post_tag', 3);

        $response = $this->actingAs($admin, 'sanctum')
            ->putJson(route('posts.update', $post->id), [
                'tags' => [],
            ]);
        $response->assertStatus(Response::HTTP_OK);

        $this->assertDatabaseEmpty('post_tag');
    }

    #[Test]
    public function cant_attach_duplicate_tags_to_a_post()
    {
        $user = User::factory()->create();
        $user->role = 'admin';

        $tags = Tag::factory()->create();
        $post = Post::factory()->create(['user_id' => $user->id]);
        $post->tags()->attach($tags->pluck('id')->toArray());

        $response = $this->actingAs($user, 'sanctum')
            ->putJson(route('posts.update', $post->id), [
                'tags' => $tags->pluck('id')->toArray(),
            ]);
        $response->assertStatus(Response::HTTP_OK);

        $this->assertDatabaseCount('post_tag', 1);
    }

    #[Test]
    public function post_creation_can_have_image()
    {
        $user = User::factory()->create();
        $user->role = 'admin';

        Storage::fake('public');
        $file = UploadedFile::fake()->image('post.jpg', 350, 350);

        $postData = [
            'title' => 'My First Blog Post',
            'content' => 'This is the content of my first blog post.',
        ];

        $response = $this->actingAs($user, 'sanctum')
            ->postJson(route('posts.store'), [
                ...$postData,
                'image' => $file,
            ]);

        $response->assertStatus(Response::HTTP_CREATED)
            ->assertJson($postData);

        $postData['user_id'] = $user->id;
        $this->assertDatabaseHas('posts', $postData);

        $imageUrl = $response->json('featured_image_url');
        $storedPath = str_replace('/storage/', '', $imageUrl); // strips the URL prefix
        Storage::disk('public')->assertExists($storedPath);
    }

    #[Test]
    public function post_update_can_change_image()
    {
        Storage::fake('public');

        $user = User::factory()->create();
        $user->role = 'admin';

        $post = Post::factory()->create([
            'user_id' => $user->id,
            'title' => 'My First Blog Post',
            'content' => 'This is the content of my first blog post.',
        ]);

        $oldFile = UploadedFile::fake()->image('post.jpg', 350, 350);
        $oldPath = $oldFile->store('posts', 'public');
        $post->update(['featured_image' => $oldPath]);

        $oldStoredPath = str_replace('/storage/', '', $oldPath); // strips the URL prefix
        Storage::disk('public')->assertExists($oldStoredPath);

        $newFile = UploadedFile::fake()->image('post.jpg', 350, 350);
        $updated_post = [
            'title' => 'New Title',
            'content' => 'New Content',
            'image' => $newFile,
        ];
        $response = $this->actingAs($user, 'sanctum')
            ->putJson(route('posts.update', $post->id), $updated_post);

        $response->assertStatus(Response::HTTP_OK);

        Storage::disk('public')->assertMissing($oldStoredPath);

        $imageUrl = $response->json('featured_image_url');
        $storedPath = str_replace('/storage/', '', $imageUrl); // strips the URL prefix
        Storage::disk('public')->assertExists($storedPath);

        $this->assertDatabaseHas('posts', [
            'id' => $post->id,
            'title' => 'New Title',
            'featured_image' => $storedPath,
        ]);

        $expectedPathPattern = '/posts\/\d{4}\/\d{2}\/.*\.jpg$/';
        $this->assertMatchesRegularExpression($expectedPathPattern, $imageUrl);
    }

    #[Test]
    public function can_search_posts_by_title()
    {
        $posts = [
            [
                'title' => 'My First Blog Post',
                'content' => 'This is the content of my first blog post.',
            ],
            [
                'title' => 'My Second Blog Post',
                'content' => 'This is the content of my second blog post.',
            ],
            [
                'title' => 'My Third Blog Post',
                'content' => 'This is the content of my third blog post.',
            ],
            [
                'title' => 'Specific Title',
                'content' => 'This is the specific content.',
            ],
        ];
        foreach ($posts as $post) {
            Post::factory()->create([...$post, 'is_published' => true]);
        }
        $this->assertDatabaseCount('posts', count($posts));

        $response = $this->getJson(route('posts.index').'/?search=title');
        $response->assertStatus(Response::HTTP_OK)
            ->assertJsonCount(1, 'data')
            ->assertJson([
                'data' => [
                    [
                        'title' => 'Specific Title',
                        'content' => 'This is the specific content.',
                    ],
                ],
            ]);
        $response = $this->getJson(route('posts.index').'/?search=blog');
        $response->assertStatus(Response::HTTP_OK)
            ->assertJsonCount(3, 'data');
    }

    #[Test]
    public function can_search_posts_by_content()
    {
        $posts = [
            [
                'title' => 'My First',
                'content' => 'This is the body of my first blog post.',
            ],
            [
                'title' => 'My Second',
                'content' => 'This is the body of my second blog post.',
            ],
            [
                'title' => 'My Third',
                'content' => 'This is the body of my third blog post.',
            ],
            [
                'title' => 'Forth Title',
                'content' => 'This is the specific content.',
            ],
        ];
        foreach ($posts as $post) {
            Post::factory()->create([...$post, 'is_published' => true]);
        }
        $this->assertDatabaseCount('posts', count($posts));

        $response = $this->getJson(route('posts.index').'/?search=specific content');
        $response->assertStatus(Response::HTTP_OK)
            ->assertJsonCount(1, 'data')
            ->assertJson([
                'data' => [
                    [
                        'title' => 'Forth Title',
                        'content' => 'This is the specific content.',
                    ],
                ],
            ]);
        $response = $this->getJson(route('posts.index').'/?search=blog');
        $response->assertStatus(Response::HTTP_OK)
            ->assertJsonCount(3, 'data');

    }

    #[Test]
    public function can_filter_posts_by_category()
    {
        $category1 = Category::factory()->create();
        $category2 = Category::factory()->create();

        // Create 3 posts for category1, 2 for category2
        Post::factory()->count(3)->create([
            'is_published' => true,
            'category_id' => $category1->id,
        ]);
        Post::factory()->count(2)->create([
            'is_published' => true,
            'category_id' => $category2->id,
        ]);

        // Filter by category1 - should get 3 posts
        $response = $this->getJson(route('posts.index')."?category_id={$category1->id}");
        $response->assertStatus(Response::HTTP_OK)
            ->assertJsonCount(3, 'data')
            ->assertJson([
                'data' => [
                    ['category' => ['id' => $category1->id]],
                ],
            ]);

        // Filter by category2 - should get 2 posts
        $response = $this->getJson(route('posts.index')."?category_id={$category2->id}");
        $response->assertStatus(Response::HTTP_OK)
            ->assertJsonCount(2, 'data');
    }

    #[Test]
    public function can_filter_posts_by_tag()
    {
        $tag1 = Tag::factory()->create();
        $tag2 = Tag::factory()->create();

        // Create 3 posts for tag1
        $posts1 = Post::factory()->count(3)->create(['is_published' => true]);
        $posts1->each(fn ($post) => $post->tags()->attach($tag1->id));

        // Create 2 posts for tag2
        $posts2 = Post::factory()->count(2)->create(['is_published' => true]);
        $posts2->each(fn ($post) => $post->tags()->attach($tag2->id));

        // Filter by tag1 - should get 3 posts
        $response = $this->getJson(route('posts.index')."?tag_id={$tag1->id}");
        $response->assertStatus(Response::HTTP_OK)
            ->assertJsonCount(3, 'data');

        // Filter by tag2 - should get 2 posts
        $response = $this->getJson(route('posts.index')."?tag_id={$tag2->id}");
        $response->assertStatus(Response::HTTP_OK)
            ->assertJsonCount(2, 'data');
    }

    #[Test]
    public function can_combine_search_and_filters()
    {
        $category = Category::factory()->create();
        $tag = Tag::factory()->create();

        // Post that matches everything
        $matchingPost = Post::factory()->create([
            'is_published' => true,
            'title' => 'Laravel Tutorial',
            'category_id' => $category->id,
        ]);
        $matchingPost->tags()->attach($tag->id);

        // Post with right category but wrong title
        Post::factory()->create([
            'is_published' => true,
            'title' => 'Something Else',
            'category_id' => $category->id,
        ]);

        // Post with right title but wrong category
        Post::factory()->create([
            'is_published' => true,
            'title' => 'Laravel Tips',
        ]);

        // Only $matchingPost should be returned!
        $response = $this->getJson(
            route('posts.index')."?search=laravel&category_id={$category->id}&tag_id={$tag->id}"
        );

        $response->assertStatus(Response::HTTP_OK)
            ->assertJsonCount(1, 'data')
            ->assertJson([
                'data' => [['id' => $matchingPost->id]],
            ]);
    }
}
