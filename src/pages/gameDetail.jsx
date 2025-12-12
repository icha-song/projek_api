import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchGameDetail, fetchGameScreenshots } from "../services/api";

export default function GameDetail() {
  const { id } = useParams();
  const [game, setGame] = useState(null);
  const [screenshots, setScreenshots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadGameDetail() {
      try {
        setLoading(true);
        setError(null);

        const gameData = await fetchGameDetail(id);
        setGame(gameData);

        const screenshotsData = await fetchGameScreenshots(id);
        setScreenshots(screenshotsData.results || []);
      } catch (err) {
        console.error("Failed to fetch game detail:", err);
        setError("Gagal memuat detail game. Silakan coba lagi.");
      } finally {
        setLoading(false);
      }
    }

    loadGameDetail();
  }, [id]);

  if (loading) {
    return (
      <div className="pt-24 px-4 pb-12">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-200 rounded-lg h-96 animate-pulse"></div>
        </div>
      </div>
    );
  }

  if (error || !game) {
    return (
      <div className="pt-24 px-4 pb-12">
        <div className="max-w-4xl mx-auto">
          <div className="bg-red-100 border border-red-400 text-red-700 px-6 py-4 rounded-lg mb-6">
            {error}
          </div>
          <Link
            to="/explore"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg"
          >
            ← Kembali ke Explore
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 px-4 pb-12">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <Link
          to="/explore"
          className="inline-block mb-6 text-blue-600 hover:text-blue-700 font-semibold"
        >
          ← Kembali ke Explore
        </Link>

        {/* Main Image */}
        <div className="mb-8 rounded-lg overflow-hidden">
          <img
            src={game.background_image}
            alt={game.name}
            className="w-full h-96 object-cover"
          />
        </div>

        {/* Game Info */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{game.name}</h1>

          {/* Rating and Release */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 pb-8 border-b">
            <div>
              <p className="text-gray-600 text-sm mb-1">Rating</p>
              <p className="text-3xl font-bold text-yellow-500">⭐ {game.rating}</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm mb-1">Tanggal Rilis</p>
              <p className="text-2xl font-semibold text-gray-900">{game.released || "N/A"}</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm mb-1">Metacritic</p>
              <p className="text-2xl font-semibold text-gray-900">
                {game.metacritic ? `${game.metacritic}/100` : "N/A"}
              </p>
            </div>
          </div>

          {/* Genres */}
          {game.genres && game.genres.length > 0 && (
            <div className="mb-8 pb-8 border-b">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Genre</h3>
              <div className="flex flex-wrap gap-2">
                {game.genres.map((genre) => (
                  <span
                    key={genre.id}
                    className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full font-semibold"
                  >
                    {genre.name}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Platforms */}
          {game.platforms && game.platforms.length > 0 && (
            <div className="mb-8 pb-8 border-b">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Platform</h3>
              <div className="flex flex-wrap gap-2">
                {game.platforms.map((platform) => (
                  <span
                    key={platform.platform.id}
                    className="bg-gray-200 text-gray-800 px-4 py-2 rounded-full"
                  >
                    {platform.platform.name}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Developers */}
          {game.developers && game.developers.length > 0 && (
            <div className="mb-8">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Developer</h3>
              <p className="text-gray-700">
                {game.developers.map((dev) => dev.name).join(", ")}
              </p>
            </div>
          )}

          {/* Description */}
          {game.description && (
            <div className="mt-8 pt-8 border-t">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Deskripsi</h3>
              <div
                className="text-gray-700 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: game.description }}
              />
            </div>
          )}
        </div>

        {/* Screenshots */}
        {screenshots.length > 0 && (
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Screenshot</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {screenshots.map((screenshot) => (
                <div
                  key={screenshot.id}
                  className="rounded-lg overflow-hidden shadow-lg"
                >
                  <img
                    src={screenshot.image}
                    alt="Game screenshot"
                    className="w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}