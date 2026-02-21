import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import api from "../config/api";
import PostCard from "../components/PostCard.jsx";
import PostsLoading from "../components/PostsLoading.jsx";
import Pagination from "../components/Pagination.jsx";

function CategoryPosts() {
  const { id } = useParams();

  const [posts, setPosts] = useState([]);
  const [category, setCategory] = useState([]);
  const [meta, setMeta] = useState(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await api.get(`/categories/${id}/posts?page=${page}`);
        setPosts(response.data.data);
        setMeta(response.data.meta);
        const catResponse = await api.get(`/categories/${id}`);
        setCategory(catResponse.data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchPosts();
  }, [id]);

  if (loading) return <PostsLoading />;
  if (error) return <AlertDanger message={error.message} />;

  return (
    <>
      <h1 className="font-extrabold text-2xl">Posts for "{category.name}"</h1>
      {!posts || posts.length < 1 ? (
        <AlertDanger message="No post for this category!" />
      ) : (
        <>
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
          <Pagination meta={meta} onPageChange={setPage} loading={loading} />
        </>
      )}
    </>
  );
}

export default CategoryPosts;
