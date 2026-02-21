import { useState, useEffect } from "react";
import useDebounce from "../hooks/useDebounce";
import api from "../config/api";
import FormInput from "./FormInput";
import FormSelect from "./FormSelect";

export default function SearchBar({ onSearch }) {
  const [search, setSearch] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [tagId, setTagId] = useState("");
  const [categories, setCategories] = useState([]);
  const [tags, setTags] = useState([]);

  const debouncedSearch = useDebounce(search, 500);

  useEffect(() => {
    const loadFilters = async () => {
      try {
        const [catResponse, tagResponse] = await Promise.all([
          api.get("/categories?per_page=100"),
          api.get("/tags"),
        ]);
        setCategories(catResponse.data.data);
        setTags(tagResponse.data.data);
      } catch (err) {
        console.error("Failed to load filters:", err);
      }
    };
    loadFilters();
  }, []);

  useEffect(() => {
    onSearch({
      search: debouncedSearch,
      category_id: categoryId,
      tag_id: tagId,
    });
  }, [debouncedSearch, categoryId, tagId]);

  return (
    <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-sm border border-gray-100 p-4 mb-6 flex flex-wrap gap-3">
      <div className="flex-1 min-w-48">
        <FormInput
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search posts..."
        />
      </div>

      <FormSelect
        value={categoryId}
        onChange={(e) => setCategoryId(e.target.value)}
      >
        <option value="">All Categories</option>
        {categories.map((cat) => (
          <option key={cat.id} value={cat.id}>
            {cat.name}
          </option>
        ))}
      </FormSelect>

      <FormSelect value={tagId} onChange={(e) => setTagId(e.target.value)}>
        <option value="">All Tags</option>
        {tags.map((tag) => (
          <option key={tag.id} value={tag.id}>
            {tag.name}
          </option>
        ))}
      </FormSelect>

      {(search || categoryId || tagId) && (
        <button
          onClick={() => {
            setSearch("");
            setCategoryId("");
            setTagId("");
          }}
          className="text-gray-500 hover:text-red-500 px-3 py-2 transition-colors"
        >
          ✕ Clear
        </button>
      )}
    </div>
  );
}
