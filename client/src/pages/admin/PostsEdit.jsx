import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../config/api";
import TitleBar from "../../components/admin/TitleBar";
import FormInput from "../../components/FormInput";
import RichTextEditor from "../../components/admin/RichTextEditor";
import LoadingSpinner from "../../components/LoadingSpinner";
import AlertDanger from "../../components/AlertDanger";
import Button from "../../components/admin/Button";
import PostTags from "../../components/admin/PostTags";
import PostCategories from "../../components/admin/PostCategories";
import PostPublishDate from "../../components/admin/PostPublishDate";
import PostFeatureImage from "../../components/admin/PostFeatureImage";
import PostDelete from "../../components/admin/PostDelete";

export default function PostsEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [oldImagePreview, setOldImagePreview] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    content: "",
    category_id: "",
    tags: [],
    is_published: false,
    published_at: "",
    image: null,
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        const postRes = await api.get(`/posts/${id}`);
        const post = postRes.data;

        setFormData({
          title: post.title,
          content: post.content,
          category_id: post.category?.id || "",
          tags: post.tags?.map((t) => t.id) || [],
          is_published: post.is_published || false,
          published_at: post.published_at
            ? new Date(post.published_at).toISOString().slice(0, 16)
            : "",
          image: null, // Don't prefill the file input
        });

        if (post.featured_image_url) {
          setOldImagePreview(post.featured_image_url);
        }
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load post");
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    try {
      const data = new FormData();
      data.append("_method", "PUT");
      data.append("title", formData.title);
      data.append("content", formData.content);

      if (formData.category_id) {
        data.append("category_id", formData.category_id);
      }

      if (formData.is_published) {
        data.append("is_published", "1");
      }
      if (formData.published_at) {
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

      await api.post(`/posts/${id}`, data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      navigate("/admin/posts");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update post");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner size="xl" />;
  if (error && !formData.title) return <AlertDanger message={error} />;

  return (
    <>
      <TitleBar title="Edit Post" description={`Editing: ${formData.title}`} />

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

          <PostCategories formData={formData} setFormData={setFormData} />

          <PostTags formData={formData} setFormData={setFormData} />

          {/* Current featured image display */}

          <PostFeatureImage
            formData={formData}
            setFormData={setFormData}
            oldImagePreview={oldImagePreview}
          />

          <PostPublishDate formData={formData} setFormData={setFormData} />

          {/* Action buttons */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-700">
            <div className="flex items-center gap-3">
              <Button type="submit" disabled={saving}>
                {saving && <LoadingSpinner size="sm" />}
                {saving ? "Saving..." : "Save Changes"}
              </Button>
              <Button
                type="button"
                variant="secondary"
                onClick={() => navigate("/admin/posts")}
              >
                Cancel
              </Button>
            </div>

            <PostDelete id={id} />
          </div>
        </form>
      </div>
    </>
  );
}
