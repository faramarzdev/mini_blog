import { useState } from "react";
import api from "../../config/api";
import Button from "./Button";
import AlertDanger from "../AlertDanger";
import { Navigate, useNavigate } from "react-router-dom";

export default function PostDelete({ id, btnClasses, reloadPosts }) {
  const [deleting, setDeleting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await api.delete(`/posts/${id}`);
      setShowDeleteConfirm(false);
      reloadPosts()
      navigate("/admin/posts", { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete post");
      setShowDeleteConfirm(false);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setShowDeleteConfirm(true)}
        className={`${btnClasses || "px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"}`}
      >
        Delete Post
      </button>

      {/* Delete confirmation modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 max-w-md">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
              Delete this post?
            </h3>

            {error && <AlertDanger message={error} />}

            <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
              This action cannot be undone. The post and all its comments will
              be permanently deleted.
            </p>
            <div className="flex items-center gap-3">
              <Button
                onClick={handleDelete}
                disabled={deleting}
                variant="danger"
                className="flex-1"
              >
                {deleting ? "Deleting..." : "Yes, Delete"}
              </Button>
              <Button
                onClick={() => setShowDeleteConfirm(false)}
                variant="secondary"
                className="flex-1"
              >
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
