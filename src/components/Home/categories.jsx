import { useEffect, useState } from "react";
import { rawgGet } from "../../services/api";
import { Link } from "react-router-dom";

const Categories = () => {
  const [genres, setGenres] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadGenres() {
      try {
        setLoading(true);
        const data = await rawgGet("/genres");
        setGenres(data.results || []);
      } catch (error) {
        console.error("Failed to fetch genres:", error);
      } finally {
        setLoading(false);
      }
    }

    loadGenres();
  }, []);

  if (loading) {
    return (
      <section className="bg-gray-900 py-4 antialiased md:py-8">
        <div className="mx-auto max-w-screen-xl px-4 2xl:px-0">
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-white sm:text-2xl">
              Game Categories
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="bg-gray-800 rounded-lg h-64 animate-pulse"></div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-gray-900 py-4 antialiased md:py-8">
      <div className="mx-auto max-w-screen-xl px-4 2xl:px-0">
        <div className="mb-6 flex items-center justify-between gap-4 md:mb-8">
          <h2 className="text-xl font-semibold text-white sm:text-2xl">
            Game Categories
          </h2>

          <a
            href="/explore"
            className="flex items-center text-base font-medium text-yellow-500 hover:text-yellow-400 transition-colors"
          >
            See All Games
            <svg
              className="ms-1 h-5 w-5"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M19 12H5m14 0-4 4m4-4-4-4"
              />
            </svg>
          </a>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {genres.slice(0, 12).map((genre, index) => (
            <Link
              key={genre.id}
              to={`/explore?genre=${genre.id}&genreName=${encodeURIComponent(genre.name)}`}
              className="group relative overflow-hidden rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-yellow-500/50"
            >
              {/* Border kuning di sisi kanan */}
              <div className="absolute right-0 top-0 bottom-0 w-1 bg-gradient-to-b from-yellow-400 via-yellow-500 to-yellow-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>
              
              {/* Hot Badge untuk genre populer */}
              {index < 2 && (
                <div className="absolute top-2 right-2 bg-gradient-to-r from-red-600 to-orange-500 text-white text-xs font-bold px-2 py-1 rounded z-10">
                  HOT
                </div>
              )}

              {/* Card Container */}
              <div className="relative h-64 overflow-hidden bg-gray-800 rounded-lg border border-gray-700 group-hover:border-yellow-500 transition-colors duration-300">
                {/* Background Image */}
                <div className="absolute inset-0">
                  <img
                    src={genre.image_background}
                    alt={genre.name}
                    className="w-full h-full object-cover opacity-80"
                  />
                </div>

                {/* Gradient Overlay - variasi warna berdasarkan index */}
                <div className={`absolute inset-0 bg-gradient-to-b ${
                  index % 6 === 0 ? 'from-purple-600 to-yellow-600' :
                  index % 6 === 1 ? 'from-orange-500 to-yellow-500' :
                  index % 6 === 2 ? 'from-gray-700 to-yellow-600' :
                  index % 6 === 3 ? 'from-green-400 to-yellow-500' :
                  index % 6 === 4 ? 'from-blue-500 to-yellow-600' :
                  'from-pink-500 to-yellow-500'
                } opacity-60`}></div>
                
                {/* Dark Bottom Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>

                {/* Genre Name */}
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="text-white text-center">
                    <h3 className="text-lg font-bold uppercase tracking-wider drop-shadow-lg">
                      {genre.name}
                    </h3>
                    <p className="text-xs text-gray-300 mt-1">
                      {genre.games_count} Games
                    </p>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
