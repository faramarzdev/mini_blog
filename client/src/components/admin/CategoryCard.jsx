import Button from "./Button";

export default function CategoryCard({ category, onEdit, onDelete }) {
  const handleDelete = () => {
    if (confirm(`Delete "${category.name}"? This cannot be undone.`)) {
      onDelete();
    }
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            {category.name}
          </h3>
          {category.description && (
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              {category.description}
            </p>
          )}
          <p className="text-xs text-slate-500 dark:text-slate-500 mt-2">
            Slug:{" "}
            <code className="bg-slate-100 dark:bg-slate-700 px-1 py-0.5 rounded">
              {category.slug}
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
