import { useState, useEffect } from "react";
import api from "../../config/api";
import TitleBar from "../../components/admin/TitleBar";
import Button from "../../components/admin/Button";
import LoadingSpinner from "../../components/LoadingSpinner";
import AlertDanger from "../../components/AlertDanger";
import TagForm from "../../components/admin/TagForm";
import TagCard from "../../components/admin/TagCard";
import { useSearchParams } from "react-router-dom";
import Pagination from "../../components/Pagination";

export default function Tags() {
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [searchParams, setSearchParams] = useSearchParams();
  const [page, setPage] = useState(
    parseInt(searchParams.get("page") || "1", 10),
  );
  const [meta, setMeta] = useState(null);

  const loadtags = async () => {
    setLoading(true);
    try {
      const response = await api.get(`/tags?page=${page}`);
      setTags(response.data.data);
      setMeta(response.data.meta);
      setSearchParams(`?page=${page}`);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load tags");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadtags();
  }, [page]);

  const handleCreateSuccess = () => {
    setShowCreateForm(false);
    loadtags();
  };

  const handleUpdateSuccess = () => {
    setEditingId(null);
    loadtags();
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/tags/${id}`);
      loadtags();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete tag");
    }
  };

  if (loading) return <LoadingSpinner size="xl" />;

  return (
    <>
      <TitleBar
        title="tags"
        description="Manage blog tags"
        action={
          !showCreateForm && (
            <Button onClick={() => setShowCreateForm(true)}>+ New Tag</Button>
          )
        }
      />

      <div className="space-y-4 mt-6">
        {error && <AlertDanger message={error} />}

        {/* Create Form */}
        {showCreateForm && (
          <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
            <TagForm
              onSuccess={handleCreateSuccess}
              onCancel={() => setShowCreateForm(false)}
            />
          </div>
        )}

        {/* tags List */}
        {tags.map((tag) =>
          editingId === tag.id ? (
            <div
              key={tag.id}
              className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6"
            >
              <TagForm
                tag={tag}
                onSuccess={handleUpdateSuccess}
                onCancel={() => setEditingId(null)}
              />
            </div>
          ) : (
            <TagCard
              key={tag.id}
              tag={tag}
              onEdit={() => setEditingId(tag.id)}
              onDelete={() => handleDelete(tag.id)}
            />
          ),
        )}

        {tags.length === 0 && !showCreateForm && (
          <div className="text-center py-12 text-slate-500 dark:text-slate-400">
            No tags yet. Create your first one!
          </div>
        )}
      </div>
      <Pagination meta={meta} onPageChange={setPage} loading={loading} />
    </>
  );
}
