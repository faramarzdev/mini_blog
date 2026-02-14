import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom"; // Gets :id from URL!
import api from "../config/api";
import PostComment from "../components/PostComment";
import PostCreateComment from "../components/PostCreateComment";
import PostDetailSkeleton from "../components/PostDetailSkeleton";

function PostDetail() {
  const { id } = useParams(); // Extracts id from /posts/:id

  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [postResponse, commentsResponse] = await Promise.all([
          api.get(`/posts/${id}`),
          api.get(`/posts/${id}/comments`),
        ]);

        setPost(postResponse.data);
        setComments(commentsResponse.data.data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchData();
  }, [id]); // Re-fetch if id changes

  if (loading) return <PostDetailSkeleton />;
  if (!post) return <div>Post not found</div>;
  if (error) return <div>Error: {error.message}</div>;

  const refreshComments = async () => {
    try {
      const response = await api.get(`/posts/${id}/comments`);
      setComments(response.data.data);
    } catch (err) {
      console.error("Failed to refresh comments:", err);
    }
  };
  return (
    <div className="border rounded-xl p-4">
      <h1 className="text-2xl font-extrabold text-black dark:text-white">
        {post.title}
      </h1>
      <p className="text-sm mt-7">
        {post.author.name} - {post.published_at}
      </p>
      {post.content}

      <hr className="mt-5 mb-1" />
      {post.category && (
        <div className="my-1">
          <b>Category: </b>
          <Link
            to={`/categories/${post.category.id}`}
            className="bg-indigo-100 text-indigo-700 text-xs px-2 py-1 rounded-full ms-1"
          >
            {post.category.name}
          </Link>
        </div>
      )}

      {post.tags && (
        <>
          <b>Tags: </b>
          {post.tags.map((tag) => (
            <span>
              <Link
                key={tag.id}
                to={`/tags/${tag.id}`}
                className="bg-indigo-100 text-indigo-700 text-xs px-2 py-1 rounded-full ms-1"
              >
                {tag.name}
              </Link>
            </span>
          ))}
        </>
      )}
      <hr className="my-1" />
      <Link
        to="/posts"
        className="bg-indigo-100 text-indigo-700 text-sm font-bold px-2 py-1 rounded-full ms-1"
      >
        ← Back to all posts
      </Link>
      <div className="border rounded-2xl p-4 mt-5">
        <PostComment comments={comments} />
        <PostCreateComment onCommentAdded={refreshComments} />
      </div>
    </div>
  );
}

export default PostDetail;
