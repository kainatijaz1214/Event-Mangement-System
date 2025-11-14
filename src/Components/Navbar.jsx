import { Link } from "react-router-dom";
import { useState } from "react";
import { FaBell } from "react-icons/fa";

export default function Navbar({ isLoggedIn, onLogout, user }) {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-black bg-opacity-60 backdrop-blur text-white px-6 py-4 flex justify-between items-center fixed w-full top-0 z-50">
      {/* Logo */}
      <h1 className="text-2xl font-extrabold italic">
        Society <span className="text-yellow-400">Events</span>
        <span className="text-red-500">.</span>
      </h1>

      {/* Nav Links */}
      <ul className="flex gap-6 font-medium items-center">
        <li><Link to="/" className="hover:text-yellow-400">Home</Link></li>

        {/* Dropdown */}
        <li className="relative">
          <button
            onClick={() => setOpen(!open)}
            className="cursor-pointer hover:text-yellow-400 flex items-center"
          >
            Categories <span className="ml-1">▼</span>
          </button>
          {open && (
            <ul className="absolute bg-white text-black rounded shadow-lg mt-2 w-40">
              <li><Link to="/categories/sports" className="block px-4 py-2 hover:bg-gray-200">Sports</Link></li>
              <li><Link to="/categories/cultural" className="block px-4 py-2 hover:bg-gray-200">Cultural</Link></li>
              <li><Link to="/categories/musical" className="block px-4 py-2 hover:bg-gray-200">Musical</Link></li>
              <li><Link to="/categories/islamic" className="block px-4 py-2 hover:bg-gray-200">Islamic</Link></li>
            </ul>
          )}
        </li>

        {/* Login (only if not logged in) */}
        {!isLoggedIn && (
          <li><Link to="/login" className="hover:text-yellow-400">Login</Link></li>
        )}

        {/* Notifications + User Menu (only if logged in) */}
        {isLoggedIn && (
          <>
            <li>
              <Link to="/notifications" className="hover:text-rose-400 text-xl relative">
                <FaBell />
                <span className="absolute -top-1 -right-1 bg-rose-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">3</span>
              </Link>
            </li>
            <li className="flex items-center gap-3">
              <img src={user?.avatar || "https://ui-avatars.com/api/?name=" + (user?.name || "User")} alt="avatar" className="w-8 h-8 rounded-full border border-white/30" />
              <span className="text-sm opacity-90 hidden sm:block">{user?.name || "Student"}</span>
            </li>
            <li>
              <button 
                onClick={onLogout} 
                className="bg-rose-600 hover:bg-rose-700 text-white px-4 py-2 rounded-lg font-semibold transition-all duration-300"
              >
                Logout
              </button>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
}
