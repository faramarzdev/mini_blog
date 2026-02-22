import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom"; // Gets :id from URL!
import api from "../config/api";
import PostComment from "../components/PostComment";
import PostDetailSkeleton from "../components/PostDetailSkeleton";
import AlertDanger from "../components/AlertDanger";

function PostDetail() {
  const { id } = useParams(); // Extracts id from /posts/:id

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const postResponse = await api.get(`/posts/${id}`);
        setPost(postResponse.data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchData();
  }, [id]); // Re-fetch if id changes
  const calculateReadTime = (text) => {
    if (!text) return "3 min read";
    const words = text.split(" ").length;
    const minutes = Math.ceil(words / 200);
    return `${minutes} min read`;
  };

  if (loading) return <PostDetailSkeleton />;
  if (!post) return <AlertDanger message="Post not found!" />;
  if (error) return <AlertDanger message={error.message} />;

  return (
    <>
      <article className="max-w-6xl mx-auto">
        {/* Back button */}
        <button
          onClick={() => navigate("/posts")}
          className="inline-flex items-center gap-2 mb-8 text-stone-600 hover:text-amber-600 dark:text-stone-400 dark:hover:text-amber-400 transition-colors group"
        >
          <svg
            className="w-5 h-5 transition-transform group-hover:-translate-x-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          <span className="font-medium">Back to articles</span>
        </button>

        {/* Category badge */}
        {post.category && (
          <Link
            to={`/categories/${post.category.id}`}
            className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-semibold bg-amber-600 dark:bg-amber-500 text-white hover:bg-amber-700 dark:hover:bg-amber-600 transition-colors mb-6"
          >
            {post.category.name}
          </Link>
        )}

        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-bold text-stone-900 dark:text-stone-100 mb-6 leading-tight">
          {post.title}
        </h1>

        {/* Meta info */}
        <div className="flex flex-wrap items-center gap-6 pb-8 mb-8 border-b border-stone-200 dark:border-zinc-700">
          {/* Author */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white text-lg font-bold">
              {post.author?.name?.charAt(0) || "A"}
            </div>
            <div>
              <p className="font-semibold text-stone-900 dark:text-stone-100">
                {post.author?.name || "Anonymous"}
              </p>
              <p className="text-sm text-stone-500 dark:text-stone-500">
                {post.published_at}
              </p>
            </div>
          </div>

          <div className="h-6 w-px bg-stone-200 dark:bg-zinc-700" />

          {/* Read time */}
          <div className="flex items-center gap-2 text-stone-600 dark:text-stone-400">
            <svg
              className="w-5 h-5"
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
            <span className="text-sm font-medium">
              {calculateReadTime(post.content)}
            </span>
          </div>
        </div>

        {/* Featured image placeholder */}
        {post.featured_image_url ? (
          <div className="aspect-[21/9] rounded-2xl overflow-hidden mb-8 shadow-lg">
            <img
              src={post.featured_image_url}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>
        ) : (
          <div className="aspect-[21/9] rounded-2xl bg-gradient-to-br from-amber-100 to-orange-100 dark:from-amber-900/20 dark:to-orange-900/20 mb-8 overflow-hidden relative">
            <div
              className="absolute inset-0 opacity-10 dark:opacity-5"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              }}
            />
          </div>
        )}

        {/* Content */}
        <div className="prose prose-lg prose-stone dark:prose-invert max-w-none mb-12">
          <div
            className="text-stone-700 dark:text-stone-300 leading-relaxed whitespace-pre-wrap"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </div>

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 pb-8 mb-8 border-b border-stone-200 dark:border-zinc-700">
            <span className="text-sm font-medium text-stone-600 dark:text-stone-400 mr-2">
              Tags:
            </span>
            {post.tags.map((tag) => (
              <Link
                key={tag.id}
                to={`/tags/${tag.id}`}
                className="inline-flex items-center px-3 py-1.5 rounded-lg text-sm font-medium bg-stone-100 dark:bg-zinc-700 text-stone-700 dark:text-stone-300 hover:bg-amber-100 dark:hover:bg-amber-900/20 hover:text-amber-700 dark:hover:text-amber-400 transition-colors"
              >
                #{tag.name}
              </Link>
            ))}
          </div>
        )}
      </article>

      <div className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/10 dark:to-orange-900/10 rounded-2xl p-8 border border-amber-200 dark:border-amber-800/30">
        <PostComment postId={post.id} />
      </div>
    </>
  );
}

export default PostDetail;
