import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav
      className="fixed top-0 left-0 w-full z-50 
      flex justify-between items-center px-8 py-4
      bg-white/80 backdrop-blur-md border-b border-white/40 shadow-lg"
    >
      <h1 className="text-2xl font-extrabold text-gray-800 tracking-wide">
        Task<span className="text-blue-500">Manager</span>
      </h1>

      <div className="flex items-center space-x-6 text-gray-700 font-medium">
        <Link
          to="/"
          className="hover:text-blue-600 transition-colors duration-200"
        >
          Home
        </Link>

        {token ? (
          <>
            <Link
              to="/alltasks"
              className="hover:text-blue-600 transition-colors duration-200"
            >
              Tasks
            </Link>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-500 text-white rounded-lg 
                         hover:bg-red-600 transition duration-200 shadow-sm"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className="hover:text-blue-600 transition-colors duration-200"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="px-4 py-2 bg-blue-500 text-white rounded-lg 
                         hover:bg-blue-600 transition duration-200 shadow-sm"
            >
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
