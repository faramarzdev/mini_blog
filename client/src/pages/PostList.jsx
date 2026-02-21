import { useState, useEffect } from "react";
import api from "../config/api";
import PostCard from "../components/PostCard.jsx";
import Pagination from "../components/Pagination.jsx";
import PostsLoading from "../components/PostsLoading.jsx";
import AlertDanger from "../components/AlertDanger.jsx";
import { useSearchParams } from "react-router-dom";
import SearchBar from "../components/SearchBar.jsx";

function PostList() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [posts, setPosts] = useState([]);
  const [meta, setMeta] = useState(null);
  const [page, setPage] = useState(
    parseInt(searchParams.get("page") || "1", 10),
  );
  const [filters, setFilters] = useState({
    search: searchParams.get("search") || "",
    category_id: searchParams.get("category_id") || "",
    tag_id: searchParams.get("tag_id") || "",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        // Build query params
        const params = new URLSearchParams();
        params.set("page", page);
        if (filters.search) params.set("search", filters.search);
        if (filters.category_id) params.set("category_id", filters.category_id);
        if (filters.tag_id) params.set("tag_id", filters.tag_id);

        const response = await api.get(`/posts?${params.toString()}`);
        setPosts(response.data.data);
        setMeta(response.data.meta);
        setSearchParams(Object.fromEntries(params)); // Update URL with current page
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };
    fetchPosts();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page, filters]);

  // Reset to page 1 when filters change
  const handleSearch = (newFilters) => {
    setFilters(newFilters);
    setPage(1);
  };

  if (error) return <AlertDanger message={error} />;

  return (
    <div className="container">
      <h2 className="text-2xl font-extrabold">Blog Posts</h2>

      <SearchBar onSearch={handleSearch} />

      {loading ? (
        <PostsLoading />
      ) : !posts || posts.length < 1 ? (
        <AlertDanger message="No post found!" />
      ) : (
        posts.map((post) => <PostCard post={post} key={post.id} />)
      )}

      <Pagination meta={meta} onPageChange={setPage} loading={loading} />
    </div>
  );
}

export default PostList;
