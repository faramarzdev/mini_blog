import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useParams } from "react-router-dom";
import api from "../config/api";
import Button from "./Button";
import AlertSuccess from "./AlertSuccess";
import FormTextarea from "./FormTextarea";

export default function PostCommentCreate({ onCommentAdded }) {
  const { isAuthenticated, user } = useAuth();
  if (!isAuthenticated) {
    return (
      <Button onClick={() => (window.location.href = "/login")}>
        <p>Login to comment</p>
      </Button>
    );
  }

  const { id: postId } = useParams();
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [commentSent, setCommentSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (content.trim() === "") {
      setError("Comment cannot be empty");
      return;
    }
    setLoading(true);
    try {
      await api.post(`/posts/${postId}/comments`, { content });
      setContent("");
      onCommentAdded();
      setCommentSent(true);
    } catch (error) {
      setError(error.response?.data?.message || "Failed to save comment.");
    } finally {
      setLoading(false);
    }
  };
  if (commentSent) return <AlertSuccess message="Comment Sent" />;

  return (
    <form onSubmit={handleSubmit}>
      <h4 className="text-2xl font-extrabold text-amber-900 dark:text-amber-600 mb-4">
        Add a Comment
      </h4>
      You are leaving comment as{" "}
      <b className="font-extrabold text-amber-500">{user.name}</b>
      {error && <div style={{ color: "red" }}>{error}</div>}
      <FormTextarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Write your comment..."
        required
      />
      <Button type="submit" disabled={loading} className="mt-4 px-10">
        {loading ? "Posting..." : "Post Comment"}
      </Button>
    </form>
  );
}
