import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../config/api";
import TitleBar from "../../components/admin/TitleBar";
import FormInput from "../../components/admin/FormInput";
import RichTextEditor from "../../components/admin/RichTextEditor";
import LoadingSpinner from "../../components/LoadingSpinner";
import AlertDanger from "../../components/AlertDanger";
import Button from "../../components/admin/Button";
import PostTags from "../../components/admin/PostTags";
import PostCategories from "../../components/admin/PostCategories";
import PostPublishDate from "../../components/admin/PostPublishDate";
import PostFeatureImage from "../../components/admin/PostFeatureImage";

export default function PostsCreate() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    content: "",
    category_id: "",
    tags: [],
    is_published: false,
    published_at: "",
    image: null,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // Use FormData for file upload
      const data = new FormData();
      data.append("title", formData.title);
      data.append("content", formData.content);

      if (formData.category_id) {
        data.append("category_id", formData.category_id);
      }

      if (formData.is_published) {
        data.append("is_published", "1");
        // If publishing, set published_at to now if not specified
        const publishedAt =
          formData.published_at || new Date().toISOString().slice(0, 16);
        data.append("published_at", publishedAt);
      }

      formData.tags.forEach((tagId) => {
        data.append("tags[]", tagId);
      });

      if (formData.image) {
        data.append("image", formData.image);
      }

      await api.post("/posts", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      navigate("/admin/posts");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create post");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <TitleBar title="Create Post" description="Write a new article" />

      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6 mt-6">
        {error && <AlertDanger message={error} />}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title */}
          <FormInput
            label="Title"
            type="text"
            value={formData.title}
            onChange={(e) =>
              setFormData({ ...formData, title: e.target.value })
            }
            required
            placeholder="Enter post title"
          />

          {/* Content */}
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Content *
            </label>
            <RichTextEditor
              value={formData.content}
              onChange={(html) => setFormData({ ...formData, content: html })}
              placeholder="Start writing your post..."
            />
          </div>

          {/* Category Dropdown */}
          <PostCategories formData={formData} setFormData={setFormData} />

          {/* Tags Multi-Select */}
          <PostTags formData={formData} setFormData={setFormData} />

          {/* Featured Image */}
          <PostFeatureImage formData={formData} setFormData={setFormData} />

          {/* Published Checkbox + Date */}
          <PostPublishDate formData={formData} setFormData={setFormData} />

          {/* Submit buttons */}
          <div className="flex items-center gap-3 pt-4 border-t border-slate-200 dark:border-slate-700">
            <Button type="submit" disabled={loading}>
              {loading && <LoadingSpinner size="sm" />}
              {loading ? "Creating..." : "Create Post"}
            </Button>
            <Button
              type="button"
              onClick={() => navigate("/admin/posts")}
              variant="secondary"
            >
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </>
  );
}
