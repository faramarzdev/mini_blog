import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../config/api";
import Button from "./Button";
import FormTextarea from "./FormTextarea";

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
    <div
      className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/10 dark:to-orange-900/10 rounded-2xl p-4 my-3
     border border-amber-200 dark:border-amber-800/30 flex flex-wrap items-start gap-4"
    >
      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white text-2xl font-bold shrink-0">
        {comment.user.name.charAt(0) || "U"}
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="text-lg font-semibold text-stone-900 dark:text-stone-100 mb-1">
          {comment.user.name || "Unknown"}
          <span className="text-sm font-light ms-5">{comment.created_at}</span>
        </h4>
        <div className="text-stone-600 dark:text-stone-400 leading-relaxed">
          {error && <p className="text-red-500 text-xs">{error}</p>}

          {comment.id === editingId ? (
            <div className="mt-2">
              <FormTextarea
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
              />
              <div className="flex gap-2 mt-2">
                <Button
                  onClick={handleSave}
                  disabled={loading}
                  className="text-xs mt-1 px-2 py-0.5 shadow-sm hover:shadow-sm"
                >
                  {loading ? "Saving..." : "Save"}
                </Button>
                <Button
                  onClick={() => {
                    setEditingId(null);
                    setError(null);
                  }}
                  className="text-xs mt-1 px-2 py-0.5 shadow-sm hover:shadow-sm"
                >
                  Cancel
                </Button>
              </div>
            </div>
          ) : (
            <div>
              <p className="text-gray-700 dark:text-gray-300 mt-1">
                {currentContent} {/* ← Use local copy! */}
              </p>
              {isAuthenticated && user?.id === comment.user.id && (
                <Button
                  onClick={() => {
                    setEditingId(comment.id);
                    setEditContent(currentContent);
                  }}
                  className="text-xs mt-1 px-2 py-0.5 shadow-sm hover:shadow-sm"
                >
                  Edit
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
