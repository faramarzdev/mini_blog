import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import api from "../config/api";
import PostCard from "../components/PostCard.jsx";
import AlertDanger from "../components/AlertDanger.jsx";
import PostsLoading from "../components/PostsLoading.jsx";
import Pagination from "../components/Pagination.jsx";

function TagPosts() {
  const { id } = useParams();
  const [tag, setTag] = useState([]);
  const [meta, setMeta] = useState(null);
  const [page, setPage] = useState(1);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await api.get(`/tags/${id}/posts?page=${page}`);
        setPosts(response.data.data);
        setMeta(response.data.meta);
        const tagResponse = await api.get(`/tags/${id}`);
        setTag(tagResponse.data);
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
      <h2 className="text-xl">Posts for "{tag.name}"</h2>
      {!posts || posts.length < 1 ? (
        <AlertDanger message="No post for this tag!" />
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

export default TagPosts;
