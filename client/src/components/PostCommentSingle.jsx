import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../config/api";
import Button from "./Button";

export default function PostCommentSingle({ comment }) {
  const { user, isAuthenticated } = useAuth();
  const [editingId, setEditingId] = useState(null);
  const [editContent, setEditContent] = useState("");
  const [currentContent, setCurrentContent] = useState(comment.content);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (!editContent.trim()) {
      setError("Comment cannot be empty");
      return;
    }
    setLoading(true);
    try {
      await api.put(`/comments/${editingId}`, { content: editContent });
      setCurrentContent(editContent);
      setEditingId(null);
      setEditContent("");
      setError(null);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save comment.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="border rounded-xl my-3 p-2">
      <p className="text-sm">
        <b>{comment.user.name}</b> - {comment.created_at}
      </p>

      {error && <p className="text-red-500 text-xs">{error}</p>}

      {comment.id === editingId ? (
        <div className="mt-2">
          <textarea
            value={editContent}
            onChange={(e) => setEditContent(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 text-black"
            rows={3}
          />
          <div className="flex gap-2 mt-2">
            <button
              onClick={handleSave}
              disabled={loading}
              className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs px-3 py-1 rounded-lg"
            >
              {loading ? "Saving..." : "Save"}
            </button>
            <button
              onClick={() => {
                setEditingId(null);
                setError(null);
              }}
              className="bg-gray-200 hover:bg-gray-300 text-gray-700 text-xs px-3 py-1 rounded-lg"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div>
          <p className="text-gray-700 dark:text-gray-300 mt-1">
            {currentContent} {/* ← Use local copy! */}
          </p>
          {isAuthenticated && user?.id === comment.user.id && (
            <button
              onClick={() => {
                setEditingId(comment.id);
                setEditContent(currentContent);
              }}
              className="text-indigo-600 hover:text-indigo-800 text-xs mt-1"
            >
              Edit
            </button>
          )}
        </div>
      )}
    </div>
  );
}
