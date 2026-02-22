import { Link } from "react-router-dom";

/**
 * PostCard - Reusable blog post card component
 *
 * @param {Object} post - Post object with: id, title, excerpt, author, created_at, category, tags
 */
export default function PostCard({ post }) {
  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  // Calculate read time (rough estimate: 200 words per minute)
  const calculateReadTime = (text) => {
    if (!text) return "3 min read";
    const words = text.split(" ").length;
    const minutes = Math.ceil(words / 200);
    return `${minutes} min read`;
  };

  return (
    <article className="group relative bg-white dark:bg-zinc-800 rounded-xl border border-stone-200 dark:border-zinc-700 overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-amber-500/10 dark:hover:shadow-amber-500/5 hover:-translate-y-1 my-5">
      {/* Featured image placeholder (optional - remove if not using images) */}
      <div className="aspect-[16/9] bg-gradient-to-br from-amber-100 to-orange-100 dark:from-amber-900/20 dark:to-orange-900/20 relative overflow-hidden">
        {post.featured_image_url ? (
          <div className="aspect-[16/9] rounded-2xl overflow-hidden mb-8 shadow-lg">
            <img
              src={post.featured_image_url}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>
        ) : (
          <div className="aspect-[16/9] bg-gradient-to-br from-amber-100 to-orange-100 dark:from-amber-900/20 dark:to-orange-900/20 relative overflow-hidden">
            <div
              className="absolute inset-0 opacity-10 dark:opacity-5"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              }}
            />
          </div>
        )}

        {/* Category badge */}
        {post.category && (
          <div className="absolute top-4 left-4">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-amber-600 dark:bg-amber-500 text-white shadow-lg">
              {post.category.name}
            </span>
          </div>
        )}

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Title */}
        <Link to={`/posts/${post.id}`}>
          <h3 className="text-xl font-bold text-stone-900 dark:text-stone-100 mb-3 line-clamp-2 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
            {post.title}
          </h3>
        </Link>

        {/* Excerpt */}

        <p className="text-stone-600 dark:text-stone-400 text-sm leading-relaxed mb-4 line-clamp-3">
          {post.excerpt ? post.excerpt : post.content.slice(0, 250)}
        </p>

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {post.tags.slice(0, 3).map((tag) => (
              <Link
                key={tag.id}
                to={`/tags/${tag.id}`}
                className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-stone-100 dark:bg-zinc-700 text-stone-600 dark:text-stone-400 hover:bg-amber-100 dark:hover:bg-amber-900/20 hover:text-amber-700 dark:hover:text-amber-400 transition-colors"
              >
                #{tag.name}
              </Link>
            ))}
            {post.tags.length > 3 && (
              <span className="inline-flex items-center px-2 py-1 text-xs text-stone-400 dark:text-stone-500">
                +{post.tags.length - 3} more
              </span>
            )}
          </div>
        )}

        {/* Meta footer */}
        <div className="flex items-center justify-between pt-4 border-t border-stone-100 dark:border-zinc-700">
          <div className="flex items-center gap-3">
            {/* Author avatar */}
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white text-xs font-bold">
              {post.author?.name?.charAt(0) || "A"}
            </div>
            <div className="text-sm">
              <p className="font-medium text-stone-900 dark:text-stone-100">
                {post.author?.name || "Anonymous"}
              </p>
              <p className="text-xs text-stone-500 dark:text-stone-500">
                {formatDate(post.published_at)}
              </p>
            </div>
          </div>

          {/* Read time */}
          <div className="flex items-center gap-1 text-xs text-stone-500 dark:text-stone-500">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span>{calculateReadTime(post.content || post.excerpt)}</span>
          </div>
        </div>
      </div>

      {/* Corner accent */}
      <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-amber-500/5 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </article>
  );
}
