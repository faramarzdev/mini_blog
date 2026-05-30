import { useEffect, useState } from "react";
import TitleBar from "../../components/admin/TitleBar";
import AlertDanger from "../../components/AlertDanger";
import api from "../../config/api";
import LoadingSpinner from "../../components/LoadingSpinner";
import Pagination from "../../components/Pagination";
import { useSearchParams } from "react-router-dom";
import UserRole from "../../components/admin/UserRole";
import UserSearch from "../../components/admin/UserSearch";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [meta, setMeta] = useState(null);

  const [searchParams, setSearchParams] = useSearchParams();

  // Use lazy initializers to read from URL only once
  const [page, setPage] = useState(() =>
    parseInt(searchParams.get("page") || "1", 10),
  );
  const [search, setSearch] = useState(() => searchParams.get("search") || "");
  const [role, setRole] = useState(() => searchParams.get("role") || "");

  const loadUsers = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      params.set("page", page);
      if (search) params.set("search", search);
      if (role) params.set("role", role);

      const response = await api.get(`/admin/users?${params.toString()}`);
      setUsers(response.data.data);
      setMeta(response.data.meta);

      // Update URL to match current state (optional)
      setSearchParams(Object.fromEntries(params), { replace: true }); // ← Add replace: true
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, [page, search, role]);

  const handleSearch = ({ search: newSearch, role: newRole }) => {
    setSearch(newSearch);
    setRole(newRole);
    setPage(1);
  };

  if (loading) return <LoadingSpinner size="xl" />;

  return (
    <>
      <TitleBar
        title="Users"
        description="Manage users"
        action={
          <UserSearch
            onSearch={handleSearch}
            initialSearch={search}
            initialRole={role}
          />
        }
      />
      <div className="space-y-4 mt-6">
        {error && <AlertDanger message={error} />}

        {users.map((user) => (
          <div
            key={user.id}
            className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4 hover:shadow-md transition-shadow flex items-center justify-between"
          >
            <div>
              <div className="font-bold text-slate-900 dark:text-slate-100">
                {user.name}
              </div>
              <div className="text-sm text-slate-500 dark:text-slate-400">
                {user.email}
              </div>
            </div>
            <UserRole user={user} onRoleChange={loadUsers} />
          </div>
        ))}

        {users.length === 0 && !loading && (
          <div className="text-center py-12 text-slate-500 dark:text-slate-400">
            No users found.
          </div>
        )}
      </div>
      <Pagination meta={meta} onPageChange={setPage} />
    </>
  );
}
