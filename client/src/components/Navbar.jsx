import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <nav className="dark:bg-[#333333] bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center shadow-sm">
      <div className="flex items-center gap-6">
        <Link to="/" className="text-xl font-bold text-indigo-600">
          MiniBlog
        </Link>
        <Link
          to="/posts/"
          className="text-gray-600 dark:text-[#ffffff] hover:text-indigo-600 transition-colors"
        >
          Posts
        </Link>
        <Link
          to="/categories/"
          className="text-gray-600 dark:text-[#ffffff] hover:text-indigo-600 transition-colors"
        >
          Categories
        </Link>
        <Link
          to="/tags/"
          className="text-gray-600 dark:text-[#ffffff] hover:text-indigo-600 transition-colors"
        >
          Tags
        </Link>
      </div>

      <div className="flex items-center gap-4">
        {isAuthenticated ? (
          <>
            <span className="text-gray-600 dark:text-[#ffffff] text-sm">
              Hello,{" "}
              <span className="font-semibold text-indigo-600">
                {user?.name}
              </span>
              !
            </span>
            <button
              onClick={logout}
              className="bg-red-500 hover:bg-red-600 text-white text-sm px-4 py-2 rounded-lg transition-colors"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              to="/register"
              className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm px-4 py-2 rounded-lg transition-colors"
            >
              Register
            </Link>
            <Link
              to="/login"
              className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm px-4 py-2 rounded-lg transition-colors"
            >
              Login
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
