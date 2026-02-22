import { useEffect, useState } from "react";
import AlertDanger from "../AlertDanger";
import api from "../../config/api";

export default function PostTags({ formData, setFormData }) {
  const [tags, setTags] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const tagsRes = await api.get("/tags");
        setTags(tagsRes.data.data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load tags");
      }
    };
    loadData();
  }, []);
  
  const handleTagToggle = (tagId) => {
    setFormData((prev) => ({
      ...prev,
      tags: prev.tags.includes(tagId)
        ? prev.tags.filter((id) => id !== tagId)
        : [...prev.tags, tagId],
    }));
  };

  if (error) return <AlertDanger message={error} />;

  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
        Tags
      </label>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <button
            key={tag.id}
            type="button"
            onClick={() => handleTagToggle(tag.id)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
              formData.tags.includes(tag.id)
                ? "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 ring-2 ring-blue-500"
                : "bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600"
            }`}
          >
            {tag.name}
          </button>
        ))}
      </div>
      {tags.length === 0 && (
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
          No tags available. Create tags first.
        </p>
      )}
    </div>
  );
}
