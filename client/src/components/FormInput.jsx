export default function FormInput({ label, error, ...props }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-800 mb-1 dark:text-gray-200">
        {label}
      </label>
      <input
        className={`w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:text-gray-900
                    ${error ? "border-red-500 bg-red-50" : "border-gray-300"}`}
        {...props}
      />
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
}
