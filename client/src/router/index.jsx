import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Layouts
import PublicLayout from "../layouts/PublicLayout";
import AdminLayout from "../layouts/AdminLayout";

// Public pages
import PostList from "../pages/PostList";
import PostDetail from "../pages/PostDetail";
import CategoryList from "../pages/CategoryList";
import CategoryPosts from "../pages/CategoryPosts";
import TagList from "../pages/TagList";
import TagPosts from "../pages/TagPosts";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Error404 from "../pages/errors/404";
import AdminDashboard from "../pages/admin/Dashboard";
import AdminPosts from "../pages/admin/Posts";
import AdminPostsCreate from "../pages/admin/PostsCreate";
import AdminPostsEdit from "../pages/admin/PostsEdit";

const AdminCategories = () => (
  <div className="p-6 text-xl font-semibold">Manage Categories</div>
);
const AdminUsers = () => (
  <div className="p-6 text-xl font-semibold">Manage Users</div>
);

// ---------------------------------------------------------------------------
// Guard: RequireAuth
// Redirects unauthenticated users to /login, preserving the intended path
// so they can be sent back after logging in.
// ---------------------------------------------------------------------------
export function RequireAuth({ children }) {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) return null; // AuthContext is still resolving — render nothing

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}

// ---------------------------------------------------------------------------
// Guard: RequireRole
// Accepts a `roles` array prop (e.g. roles={["admin", "editor"]}).
// Redirects to "/" if the authenticated user's role isn't in the list.
// Always nest inside <RequireAuth> so `user` is guaranteed to be non-null.
// ---------------------------------------------------------------------------
export function RequireRole({ roles, children }) {
  const { user } = useAuth();

  if (!user || !roles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return children;
}

// ---------------------------------------------------------------------------
// AppRoutes — single export consumed by App.jsx
// ---------------------------------------------------------------------------
export default function AppRoutes() {
  return (
    <Routes>
      {/* ── Public routes ─────────────────────────────────────────────── */}
      <Route element={<PublicLayout />}>
        <Route path="/posts" element={<PostList />} />
        <Route path="/posts/:id" element={<PostDetail />} />
        <Route path="/categories" element={<CategoryList />} />
        <Route path="/categories/:id" element={<CategoryPosts />} />
        <Route path="/tags" element={<TagList />} />
        <Route path="/tags/:id" element={<TagPosts />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        {/* Redirect bare "/" to posts list */}
        <Route path="/" element={<Navigate to="/posts" replace />} />
      </Route>

      {/* ── Admin routes ──────────────────────────────────────────────── */}
      {/* Both guards wrap the entire /admin subtree */}
      <Route
        path="/admin"
        element={
          <RequireAuth>
            <RequireRole roles={["admin", "editor"]}>
              <AdminLayout />
            </RequireRole>
          </RequireAuth>
        }
      >
        {/* /admin  →  /admin/dashboard */}
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="posts" element={<AdminPosts />} />
        <Route path="posts/create" element={<AdminPostsCreate />} />
        <Route path="posts/:id" element={<AdminPostsEdit />} />
        <Route
          path="categories"
          element={
            <RequireRole roles={["admin"]}>
              <AdminCategories />
            </RequireRole>
          }
        />
        <Route
          path="users"
          element={
            <RequireRole roles={["admin"]}>
              <AdminUsers />
            </RequireRole>
          }
        />
      </Route>

      <Route
        path="*"
        element={
          <PublicLayout>
            <Error404 />
          </PublicLayout>
        }
      />
    </Routes>
  );
}
