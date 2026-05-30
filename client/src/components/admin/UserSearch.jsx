import { useEffect, useState } from "react";
import FormInput from "./FormInput";
import useDebounce from "../../hooks/useDebounce";

export default function UserSearch({
  onSearch,
  initialSearch = "",
  initialRole = "",
}) {
  const [search, setSearch] = useState(initialSearch);
  const [role, setRole] = useState(initialRole);

  const debouncedSearch = useDebounce(search, 500);

  useEffect(() => {
    onSearch({
      search: debouncedSearch,
      role: role,
    });
  }, [debouncedSearch, role, onSearch]);

  return (
    <div className="flex gap-2">
      <FormInput
        placeholder="Search users..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        paddingSize="xs"
      />

      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        className="border border-slate-300 dark:border-slate-600 dark:bg-slate-700 dark:text-white rounded-lg px-2 py-0.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">All Roles</option>
        <option value="user">User</option>
        <option value="editor">Editor</option>
        <option value="admin">Admin</option>
      </select>
    </div>
  );
}
