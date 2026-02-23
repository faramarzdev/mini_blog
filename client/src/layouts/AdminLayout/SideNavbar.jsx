import { NavLink } from "react-router-dom";

const navItems = [
  {
    to: "/admin/dashboard",
    label: "Dashboard",
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
        />
      </svg>
    ),
  },
  {
    to: "/admin/posts",
    label: "Posts",
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
        />
      </svg>
    ),
  },
  {
    to: "/admin/categories",
    label: "Categories",
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
        />
      </svg>
    ),
  },
  {
    to: "/admin/tags",
    label: "Tags",
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
        />
      </svg>
    ),
  },
  {
    to: "/admin/users",
    label: "Users",
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
        />
      </svg>
    ),
  },
];

export default function SideNavbar({ collapsed, darkMode }) {
  return (
    <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-1">
      {navItems.map(({ to, label, icon }) => (
        <NavLink
          key={to}
          to={to}
          title={collapsed ? label : undefined}
          className={({ isActive }) =>
            `flex items-center rounded-lg text-sm font-medium transition-all duration-150 group
                ${collapsed ? "justify-center px-0 py-3" : "gap-3 px-3 py-2.5"}
                ${
                  isActive
                    ? darkMode
                      ? "bg-blue-600/30 text-blue-300 ring-1 ring-blue-500/40"
                      : "bg-blue-500/20 text-blue-400 ring-1 ring-blue-500/30"
                    : darkMode
                      ? "text-slate-400 hover:bg-slate-800/60 hover:text-slate-100"
                      : "text-slate-400 hover:bg-slate-800 hover:text-slate-100"
                }`
          }
        >
          {({ isActive }) => (
            <>
              <span
                className={`shrink-0 transition-colors ${
                  isActive
                    ? darkMode
                      ? "text-blue-300"
                      : "text-blue-400"
                    : darkMode
                      ? "text-slate-500 group-hover:text-slate-300"
                      : "text-slate-500 group-hover:text-slate-300"
                }`}
              >
                {icon}
              </span>
              {!collapsed && (
                <>
                  <span className="truncate flex-1">{label}</span>
                  {isActive && (
                    <span
                      className={`w-1.5 h-1.5 rounded-full shrink-0 ${darkMode ? "bg-blue-300" : "bg-blue-400"}`}
                    />
                  )}
                </>
              )}
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}
