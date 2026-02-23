import { useState } from "react";
import api from "../../config/api";
import FormInput from "./FormInput";
import Button from "./Button";
import LoadingSpinner from "../LoadingSpinner";
import AlertDanger from "../AlertDanger";

export default function TagForm({ tag, onSuccess, onCancel }) {
  const isEditing = !!tag;
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    name: tag?.name || "",
    slug: tag?.slug || "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (isEditing) {
        await api.put(`/tags/${tag.id}`, formData);
      } else {
        await api.post("/tags", formData);
      }
      onSuccess();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save tag");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <AlertDanger message={error} />}

      <FormInput
        label="Name"
        type="text"
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        required
        placeholder="e.g., Technology"
      />

      <FormInput
        label="Slug (optional)"
        type="text"
        value={formData.slug}
        onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
        placeholder="Auto-generated from name if empty"
      />

      <div className="flex items-center gap-3 pt-2">
        <Button type="submit" disabled={loading}>
          {loading && <LoadingSpinner size="sm" />}
          {loading ? "Saving..." : isEditing ? "Update" : "Create"}
        </Button>
        <Button variant="secondary" type="button" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
