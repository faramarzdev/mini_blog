import React, { useEffect, useState } from "react";
import PostsTable from "../../components/admin/PostsTable";
import TitleBar from "../../components/admin/TitleBar";
import { Link } from "react-router-dom";
import api from "../../config/api";
import Pagination from "../../components/Pagination";
import LoadingSpinner from "../../components/LoadingSpinner";
import AlertDanger from "../../components/AlertDanger";
import { useSearchParams } from "react-router-dom";

export default function Posts() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState([]);
  const [page, setPage] = useState(
    parseInt(searchParams.get("page") || "1", 10),
  );
  const [meta, setMeta] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadStats = async () => {
      setLoading(true);
      try {
        const response = await api.get(`/admin/posts/?page=${page}`);
        setPosts(response.data.data);
        setMeta(response.data.meta);
        setLoading(false);
        setSearchParams(`?page=${page}`);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    loadStats();
  }, [page]);

  if (loading) return <LoadingSpinner size="xl" />;
  if (error) return <AlertDanger message={error} />;

  return (
    <>
      <TitleBar
        title="Posts"
        description="All Posts"
        action={
          <Link
            to="/admin/posts/create"
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 dark:bg-blue-500 rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors"
          >
            New Post
          </Link>
        }
      />
      <PostsTable posts={posts} />
      <Pagination meta={meta} onPageChange={setPage} loading={loading} />
    </>
  );
}
