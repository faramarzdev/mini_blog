import { useEffect, useState } from "react";
import api from "../config/api";
import PostCommentCreate from "./PostCommentCreate";
import PostCommentSingle from "./PostCommentSingle";
import Pagination from "./Pagination";
import LoadingSpinner from "./LoadingSpinner";

export default function PostComment({ postId }) {
  const [comments, setComments] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [meta, setMeta] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await api.get(
          `/posts/${postId}/comments?page=${page}`,
        );

        setComments(response.data.data);
        setMeta(response.data.meta);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchData();
  }, [postId, page]); // Re-fetch if id changes

  const refreshComments = async () => {
    try {
      const response = await api.get(`/posts/${postId}/comments`);
      setComments(response.data.data);
    } catch (err) {
      setError("Failed to refresh comments:" + err);
    }
  };

  return (
    <>
      <h3 className="text-4xl font-extrabold text-amber-900 dark:text-amber-600 mb-4">
        Comments
      </h3>
      {loading && <LoadingSpinner size="xl" />}
      {comments && comments.length > 0 ? (
        comments.map((comment) => (
          <PostCommentSingle key={comment.id} comment={comment} />
        ))
      ) : (
        <h3 className="text-3xl font-extrabold text-amber-800 dark:text-amber-700 mb-4">
          - No comment.
        </h3>
      )}
      <Pagination meta={meta} onPageChange={setPage} loading={loading} />

      <PostCommentCreate onCommentAdded={refreshComments} />
    </>
  );
}
