import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center">
      <Link to="/" className="text-xl font-semibold">
        TaskApp
      </Link>

      
      <div className="space-x-4">
        {user ? (
          <>
            <span className="text-gray-300 hidden sm:inline">
              Hi, {user.name}
            </span>

            <Link
              to="/dashboard"
              className="hover:text-gray-300 transition"
            >
              Dashboard
            </Link>

            <button
              onClick={handleLogout}
              className="bg-red-600 px-4 py-1 rounded hover:bg-red-700 transition"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className="hover:text-gray-300 transition"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="bg-blue-600 px-4 py-1 rounded hover:bg-blue-700 transition"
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
