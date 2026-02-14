import { useState, useEffect } from "react";
import api from "../config/api";
import PostCard from "../components/PostCard.jsx";
import Pagination from "../components/Pagination.jsx";
import PostsLoading from "../components/PostsLoading.jsx";
import ErrorBox from "../components/ErrorBox.jsx";
import { useSearchParams } from "react-router-dom";

function PostList() {
  const [searchParams, setSearchParams] = useSearchParams();
  const pageFromUrl = parseInt(searchParams.get("page") || "1", 10);
  const [posts, setPosts] = useState([]);
  const [meta, setMeta] = useState(null);
  const [page, setPage] = useState(pageFromUrl);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await api.get(`/posts?page=${page}`);
        setPosts(response.data.data);
        setMeta(response.data.meta);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };
    fetchPosts();
    setSearchParams({ page }); // Update URL with current page
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page, searchParams]);

  if (loading) return <PostsLoading />;
  if (error) return <ErrorBox message={error} />;

  return (
    <div className="container">
      <h2 className="text-2xl font-extrabold">Blog Posts</h2>
      {!posts || posts.length < 1 ? (
        <ErrorBox message="No post found!" />
      ) : (
        posts.map((post) => <PostCard post={post} key={post.id} />)
      )}

      <Pagination meta={meta} onPageChange={setPage} loading={loading} />
    </div>
  );
}

export default PostList;
