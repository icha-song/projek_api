import GameCard from "./card";

export default function GameGrid({ games, loading, hasMore, onLoadMore, loadingMore }) {
  if (!loading && games.length === 0) {
    return (
      <p className="text-gray-400 text-center mt-10">
        No games found.
      </p>
    );
  }

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {games.map(game => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>

      {loading && (
        <p className="text-gray-400 text-center mt-6">
          Loading more games...
        </p>
      )}

      {loadingMore && (
        <p className="text-gray-400 text-center mt-6">
          Loading more games...
        </p>
      )}

      {hasMore && !loading && !loadingMore && (
        <div className="text-center mt-10 mb-10">
          <button
            onClick={onLoadMore}
            className="px-6 py-3 bg-neutral-900 hover:bg-neutral-800 hover:scale-[1.03] transition duration-300 rounded-lg text-white font-semibold"
          >
            Load More
          </button>
        </div>
      )}
    </>
  );
}
