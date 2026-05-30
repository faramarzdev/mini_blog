# MiniBlog — Full-Stack Blog CMS

A modern, production-ready blog platform built with Laravel 12 and React 19 to demonstrates professional full-stack development with role-based access control, rich text editing, real-time search, and a polished admin interface.


---

## Features

### 📝 Content Management
- **Posts** — Create, edit, publish, and schedule blog posts, with **Rich Text Editor** (Tiptap)
- **Categories & Tags** — Organize content with hierarchical categorization
- **Featured Images** — Automatic image optimization and lazy loading
- **Drafts & Publishing** — Save drafts, schedule posts for future publication

### 🔐 Role-Based Access Control
- **Three Roles:** Admin, Editor, User
- **Granular Permissions:** Different features for different roles
- **Admin Dashboard** — Manage users, change roles, view analytics
- **Token Authentication** — Sanctum-based secure API

### 💬 Community Features
- **Nested Comments** — Threaded discussions on posts
- **Email Notifications** — Authors notified of new comments
- **Comment Pagination** — Efficient loading for popular posts

### 🎨 User Experience
- **Dark Mode** — Toggle between light and dark themes (persisted)
- **Responsive Design** — Works on mobile, tablet, and desktop
- **Loading States** — Skeleton screens for better perceived performance
- **Error Handling** — Comprehensive error boundaries and user feedback
- **Search & Filters** — Find posts, users, and content quickly

### ⚡ Performance & Reliability
- **Pagination** — Handles thousands of posts efficiently
- **Rate Limiting** — 60 requests/minute per IP (configurable)
- **Database Caching** — Optimized queries with eager loading
- **Async Processing** — Queue-based email sending

---

## Tech Stack

### Backend
- **Laravel 12** — Modern PHP framework with Sanctum authentication
- **PostgreSQL** — Relational database (SQLite for testing)
- **Laravel Queue** — Async job processing for emails

### Frontend
- **React 19** — Component-based UI with hooks
- **React Router v7** — Client-side routing with nested routes
- **Tailwind CSS** — Utility-first styling framework
- **Tiptap** — Headless rich text editor
- **Axios** — HTTP client with interceptors
- **Vite** — Lightning-fast build tool

---

## Key Features in Action

### Admin Dashboard
- **Statistics Card** — Posts, categories, tags, users at a glance
- **Recent Posts Widget** — 5 most recent posts with status badges
- **Quick Actions** — Create post, manage users, view analytics

### Post Editor
- **Rich Text Editor** — Full formatting with image embedding
- **Category & Tags** — Select or create new ones on the fly
- **Featured Image** — Drag-and-drop upload with preview
- **Publishing Options** — Draft, scheduled, or immediate publish
- **Auto-save** — Prevents accidental data loss

### User Management
- **Search & Filter** — Find users by name, email, or role
- **Role Management** — Change user roles with confirmation
- **User Analytics** — See when users joined and their activity

---

## API Endpoints (Sample)

```
POST   /api/v1/register                    # Public: register new user
POST   /api/v1/login                       # Public: login
POST   /api/v1/logout                      # Authenticated: logout

GET    /api/v1/posts                       # Public: list posts
GET    /api/v1/posts/{id}                  # Public: view post
POST   /api/v1/posts                       # Editor+: create post
PUT    /api/v1/posts/{id}                  # Editor+: update post
DELETE /api/v1/posts/{id}                  # Editor+: delete post

GET    /api/v1/admin/posts                 # Admin only: all posts
GET    /api/v1/admin/users                 # Admin only: list users
PATCH  /api/v1/admin/users/{id}/role       # Admin only: change user role

GET    /api/v1/categories                  # Public: list categories
POST   /api/v1/categories                  # Editor+: create category

GET    /api/v1/stats                       # Editor+: dashboard statistics
```

Full endpoints available in `api/routes/api.php`.

---

## Learning Outcomes

This project demonstrates:

✅ **Backend**
- RESTful API design with proper HTTP semantics
- Laravel patterns (Models, Controllers, Policies, Resources)
- Authentication and authorization
- File handling and storage
- Queue processing for async tasks

✅ **Frontend**
- React hooks and component composition
- Client-side routing with protected routes
- State management with Context API
- API integration with error handling
- Responsive design with Tailwind CSS

✅ **Full-Stack**
- End-to-end feature implementation
- Authentication flow and token management
- File uploads with validation
- Pagination and filtering
- Dark mode and theme persistence


## Future Enhancements

Potential features for future versions:
- [ ] Comment moderation system
- [ ] Post analytics (views, engagement)
- [ ] Email newsletter
- [ ] Advanced search with filters
- [ ] Batch operations (bulk publish, delete)
- [ ] API rate limiting per user
- [ ] Two-factor authentication

---

## Contributing

Found a bug? Have a suggestion? Feel free to open an issue or pull request.

---

## License

MIT License — Feel free to use this code for learning, but give credit where it's due.

