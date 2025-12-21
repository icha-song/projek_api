import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function MainNavbar() {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/explore?search=${encodeURIComponent(searchQuery)}`);
    } else {
      navigate('/explore');
    }
  };

  return (
    <nav className="bg-gray-900 fixed w-full z-20 top-0 border-b border-gray-700 shadow-lg">
      <div className="max-w-screen-xl mx-auto flex items-center justify-between p-4">
        {/* LEFT: Logo */}
        <Link to="/" className="flex items-center space-x-3">
          <img src="/logo.png" className="h-8" alt="HallofGames Logo" />
          <span className="text-2xl font-bold text-white">Hall of Games</span>
        </Link>

        {/* CENTER: Search */}
        <div className="flex-1 mx-8 max-w-xl">
          <form onSubmit={handleSearchSubmit} className="w-full">
            <div className="relative">
              <div className="absolute inset-y-0 start-0 flex items-center ps-4 pointer-events-none">
                <svg
                  className="w-5 h-5 text-gray-400"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="2"
                    d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
                  />
                </svg>
              </div>
              <input
                type="text"
                id="search"
                className="block w-full p-3 ps-12 text-gray-300 border border-gray-500 rounded-lg bg-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                placeholder="Cari nama game..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </form>
        </div>

        {/* RIGHT: Menu */}
        <ul className="hidden md:flex font-medium space-x-8">
          <li>
            <Link
              to="/"
              className="text-gray-200 hover:text-yellow-400 transition duration-200"
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/explore"
              className="text-gray-200 hover:text-yellow-400 transition duration-200"
            >
              Games
            </Link>
          </li>
          {/* <li>
            <Link
              to="/api-docs"
              className="text-gray-200 hover:text-yellow-400 transition duration-200"
            >
              API Docs
            </Link>
          </li> */}
        </ul>
      </div>
    </nav>
  );
}
