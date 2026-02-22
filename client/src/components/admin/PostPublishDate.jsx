export default function PostPublishDate({ formData, setFormData }) {
  return (
    <div className="space-y-3">
      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
          Publish Date & Time
        </label>
        <input
          type="datetime-local"
          value={formData.published_at}
          onChange={(e) =>
            setFormData({ ...formData, published_at: e.target.value })
          }
          className="w-full border border-slate-300 dark:border-slate-600 dark:bg-slate-700 dark:text-white rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Leave empty to publish now
        </p>
      </div>
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          id="is_published"
          checked={formData.is_published}
          onChange={(e) =>
            setFormData({ ...formData, is_published: e.target.checked })
          }
          className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
        />
        <label
          htmlFor="is_published"
          className="text-sm font-medium text-slate-700 dark:text-slate-300"
        >
          <b className="font-extrabold">Published</b>{" "}
          <span className="text-xs">(uncheck to save as draft)</span>
        </label>
      </div>
    </div>
  );
}
