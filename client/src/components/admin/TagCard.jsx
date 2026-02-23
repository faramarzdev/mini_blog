import Button from "./Button";

export default function TagCard({ tag, onEdit, onDelete }) {
  const handleDelete = () => {
    if (confirm(`Delete "${tag.name}"? This cannot be undone.`)) {
      onDelete();
    }
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            {tag.name}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-500 mt-2">
            Slug:{" "}
            <code className="bg-slate-100 dark:bg-slate-700 px-1 py-0.5 rounded">
              {tag.slug}
            </code>
          </p>
        </div>

        <div className="flex items-center gap-2 ml-4">
          <button
            onClick={onEdit}
            className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
          >
            Edit
          </button>
          <button
            onClick={handleDelete}
            className="text-sm font-medium text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 transition-colors"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
