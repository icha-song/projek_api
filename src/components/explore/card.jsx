import { Link } from "react-router-dom";

export default function GameCard({ game }) {
  return (
    <Link to={`/games/${game.id}`}>
      <div className="group bg-gray-800 rounded-lg overflow-hidden hover:scale-[1.03] transition duration-300">
        <img
          src={game.background_image}
          alt={game.name}
          className="h-48 w-full object-cover"
        />
        <div className="p-4">
          <h3 className="font-semibold text-white group-hover:text-yellow-400 transition">
            {game.name}
          </h3>
          <p className="text-sm text-gray-400">
            ⭐ {game.rating}
          </p>
          {game.genres?.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1">
            {game.genres.slice(0, 3).map((g) => (
              <span
                key={g.id}
                className="text-xs bg-gray-600 text-white px-2 py-1 rounded"
              >
                {g.name}
              </span>
            ))}
          </div>
        )}
        </div>
      </div>
    </Link>
  );
}
