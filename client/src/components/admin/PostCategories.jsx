import { useEffect, useState } from "react";
import api from "../../config/api";

export default function PostCategories({ formData, setFormData }) {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const categoriesRes = await api.get("/categories/?per_page=100");
        setCategories(categoriesRes.data.data);
      } catch (err) {
        console.error("Failed to load categories/tags:", err);
      }
    };
    loadData();
  }, []);

  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
        Category
      </label>
      <select
        value={formData.category_id}
        onChange={(e) =>
          setFormData({ ...formData, category_id: e.target.value })
        }
        className="w-full border border-slate-300 dark:border-slate-600 dark:bg-slate-700 dark:text-white rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">Select a category</option>
        {categories.map((cat) => (
          <option key={cat.id} value={cat.id}>
            {cat.name}
          </option>
        ))}
      </select>
    </div>
  );
}
