import { Link } from "react-router-dom";

export default function Breadcrumb({ game }) {
  if (!game) return null;

  const genre = game.genres?.[0];

  return (
    <nav className="mb-4 text-sm text-gray-500">
      <div className="flex flex-wrap items-center gap-1">

        <Link to="/explore" className="hover:text-blue-600 font-medium">
          Games
        </Link>

        {genre && (
          <>
            <span>›</span>
            <Link
              to={`/explore?genre=${genre.id}&genreName=${encodeURIComponent(
                genre.name
              )}`}
              className="hover:text-blue-600 font-medium"
            >
              {genre.name}
            </Link>
          </>
        )}

        <span>›</span>
        <span className="text-gray-200 font-semibold truncate max-w-[220px]">
          {game.name}
        </span>
      </div>
    </nav>
  );
}
