import { useState, useEffect } from "react";
import api from "../../config/api";
import TitleBar from "../../components/admin/TitleBar";
import Button from "../../components/admin/Button";
import LoadingSpinner from "../../components/LoadingSpinner";
import AlertDanger from "../../components/AlertDanger";
import CategoryForm from "../../components/admin/CategoryForm";
import CategoryCard from "../../components/admin/CategoryCard";
import { useSearchParams } from "react-router-dom";
import Pagination from "../../components/Pagination";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [searchParams, setSearchParams] = useSearchParams();
  const [page, setPage] = useState(
    parseInt(searchParams.get("page") || "1", 10),
  );
  const [meta, setMeta] = useState(null);

  const loadCategories = async () => {
    setLoading(true);
    try {
      const response = await api.get(`/categories?page=${page}`);
      setCategories(response.data.data);
      setMeta(response.data.meta);
      setSearchParams(`?page=${page}`);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load categories");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, [page]);

  const handleCreateSuccess = () => {
    setShowCreateForm(false);
    loadCategories();
  };

  const handleUpdateSuccess = () => {
    setEditingId(null);
    loadCategories();
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/categories/${id}`);
      loadCategories();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete category");
    }
  };

  if (loading) return <LoadingSpinner size="xl" />;

  return (
    <>
      <TitleBar
        title="Categories"
        description="Manage blog categories"
        action={
          !showCreateForm && (
            <Button onClick={() => setShowCreateForm(true)}>
              + New Category
            </Button>
          )
        }
      />

      <div className="space-y-4 mt-6">
        {error && <AlertDanger message={error} />}

        {/* Create Form */}
        {showCreateForm && (
          <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
            <CategoryForm
              onSuccess={handleCreateSuccess}
              onCancel={() => setShowCreateForm(false)}
            />
          </div>
        )}

        {/* Categories List */}
        {categories.map((category) =>
          editingId === category.id ? (
            <div
              key={category.id}
              className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6"
            >
              <CategoryForm
                category={category}
                onSuccess={handleUpdateSuccess}
                onCancel={() => setEditingId(null)}
              />
            </div>
          ) : (
            <CategoryCard
              key={category.id}
              category={category}
              onEdit={() => setEditingId(category.id)}
              onDelete={() => handleDelete(category.id)}
            />
          ),
        )}

        {categories.length === 0 && !showCreateForm && (
          <div className="text-center py-12 text-slate-500 dark:text-slate-400">
            No categories yet. Create your first one!
          </div>
        )}
      </div>
      <Pagination meta={meta} onPageChange={setPage} loading={loading} />
    </>
  );
}
