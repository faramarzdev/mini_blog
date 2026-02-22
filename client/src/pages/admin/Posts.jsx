import React, { useEffect, useState } from "react";
import PostsTable from "../../components/admin/PostsTable";
import TitleBar from "../../components/admin/TitleBar";
import { Link } from "react-router-dom";
import api from "../../config/api";
import Pagination from "../../components/Pagination";
import LoadingSpinner from "../../components/LoadingSpinner";
import AlertDanger from "../../components/AlertDanger";
import { useSearchParams } from "react-router-dom";
import Button from "../../components/admin/Button";

export default function Posts() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState([]);
  const [page, setPage] = useState(
    parseInt(searchParams.get("page") || "1", 10),
  );
  const [meta, setMeta] = useState(null);
  const [error, setError] = useState(null);

  const loadPosts = async () => {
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
    } finally {
      setLoading(false);
    }
  };

  const reloadPosts = () => {
    loadPosts();
  };

  useEffect(() => {
    loadPosts();
  }, [page]);

  if (loading) return <LoadingSpinner size="xl" />;
  if (error) return <AlertDanger message={error} />;

  return (
    <>
      <TitleBar
        title="Posts"
        description="All Posts"
        action={<Button to="/admin/posts/create">New Post</Button>}
      />
      <PostsTable posts={posts} reloadPosts={reloadPosts}/>
      <Pagination meta={meta} onPageChange={setPage} loading={loading} />
    </>
  );
}
