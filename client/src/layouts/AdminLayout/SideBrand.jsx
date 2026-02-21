export default function SideBrand({ collapsed, darkMode }) {
  return (
    <div
      className={`
              flex items-center h-16 shrink-0 overflow-hidden
              ${collapsed ? "justify-center px-0" : "gap-3 px-5"}
              ${darkMode ? "border-b border-slate-800" : "border-b border-slate-700/60"}
            `}
    >
      <div
        className={`flex items-center justify-center w-8 h-8 rounded-lg shrink-0 ${darkMode ? "bg-blue-600" : "bg-blue-500"}`}
      >
        <svg
          className="w-4 h-4 text-white"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path
            fillRule="evenodd"
            d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z"
            clipRule="evenodd"
          />
        </svg>
      </div>
      {!collapsed && (
        <span className="text-sm font-semibold tracking-wide text-white whitespace-nowrap">
          Admin Panel
        </span>
      )}
    </div>
  );
}
