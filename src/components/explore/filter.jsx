import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { fetchGenres, fetchPlatforms } from "../../services/api";

export default function FilterBar() {
  const [params, setParams] = useSearchParams();
  const [showModal, setShowModal] = useState(false);

  const [genres, setGenres] = useState([]);
  const [platforms, setPlatforms] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedGenres, setSelectedGenres] = useState(() => {
    const g = params.get("genre");
    return g ? g.split(",") : [];
  });

  const [selectedPlatforms, setSelectedPlatforms] = useState(() => {
    const p = params.get("platforms");
    return p ? p.split(",") : [];
  });

  useEffect(() => {
    async function loadFilters() {
      try {
        setLoading(true);
        const [genreData, platformData] = await Promise.all([
          fetchGenres(),
          fetchPlatforms(),
        ]);
        setGenres(genreData.results || []);
        setPlatforms(platformData.results || []);
      } catch (err) {
        console.error("Failed to load filters:", err);
      } finally {
        setLoading(false);
      }
    }
    loadFilters();
  }, []);

  const toggleGenre = (id) => {
    const value = String(id);
    setSelectedGenres((prev) =>
      prev.includes(value)
        ? prev.filter((g) => g !== value)
        : [...prev, value]
    );
  };

  const togglePlatform = (id) => {
    const value = String(id);
    setSelectedPlatforms((prev) =>
      prev.includes(value)
        ? prev.filter((p) => p !== value)
        : [...prev, value]
    );
  };

  const applyFilters = () => {
    const genreStr = selectedGenres.join(",");
    const platformStr = selectedPlatforms.join(",");

    if (genreStr) params.set("genre", genreStr);
    else params.delete("genre");

    if (platformStr) params.set("platforms", platformStr);
    else params.delete("platforms");

    setParams(params);
    setShowModal(false);
  };

  const clearFilters = () => {
    setSelectedGenres([]);
    setSelectedPlatforms([]);
    params.delete("genre");
    params.delete("platforms");
    setParams(params);
    setShowModal(false);
  };

  return (
    <div className="mb-6">
      <button
        onClick={() => setShowModal(true)}
        className="px-4 py-2 bg-blue-800 hover:bg-blue-600 rounded-lg text-white font-medium transition-colors duration-200"
      >
        Filter
      </button>

      {showModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-gray-800 rounded-lg p-6 w-full max-w-md max-h-[80vh] overflow-y-auto">
            <h2 className="text-xl font-bold text-white mb-4">Filters</h2>

            {loading ? (
              <p className="text-gray-400">Loading filters...</p>
            ) : (
              <>
                {/* GENRES */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-white mb-3">
                    Genres
                  </h3>
                  <div className="grid grid-cols-2 gap-2">
                    {genres.map((genre) => (
                      <label
                        key={genre.id}
                        className="flex items-center space-x-2 text-white cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={selectedGenres.includes(String(genre.id))}
                          onChange={() => toggleGenre(genre.id)}
                          className="
                            w-4 h-4
                            text-blue-600
                            bg-gray-700
                            border-gray-500
                            rounded
                            focus:ring-blue-500
                            focus:ring-2
                            cursor-pointer
                          "
                        />
                        <span>{genre.name}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* PLATFORMS */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-white mb-3">
                    Platforms
                  </h3>
                  <div className="grid grid-cols-2 gap-2">
                    {platforms.map((platform) => (
                      <label
                        key={platform.id}
                        className="flex items-center space-x-2 text-white cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={selectedPlatforms.includes(
                            String(platform.id)
                          )}
                          onChange={() => togglePlatform(platform.id)}
                          className="
                            w-4 h-4
                            text-blue-600
                            bg-gray-700
                            border-gray-500
                            rounded
                            focus:ring-blue-500
                            focus:ring-2
                            cursor-pointer
                          "
                        />
                        <span>{platform.name}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* ACTIONS */}
                <div className="flex gap-2">
                  <button
                    onClick={applyFilters}
                    className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg text-white font-medium"
                  >
                    Apply
                  </button>
                  <button
                    onClick={clearFilters}
                    className="flex-1 px-4 py-2 bg-gray-600 hover:bg-gray-500 rounded-lg text-white font-medium"
                  >
                    Clear
                  </button>
                  <button
                    onClick={() => setShowModal(false)}
                    className="px-4 py-2 bg-red-600 hover:bg-red-500 rounded-lg text-white font-medium"
                  >
                    Close
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
