import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ExploreTabs from "../components/explore/tabs";
import FilterBar from "../components/explore/filter";
import GameGrid from "../components/explore/grid";
import { fetchGames } from "../services/api";

export default function Explore() {
  const [searchParams, setSearchParams] = useSearchParams();

  const ordering = searchParams.get("ordering") || "-added";
  const genre = searchParams.get("genre");
  const platforms = searchParams.get("platforms");
  const search = searchParams.get("search") || "";

  const [games, setGames] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);

  // reset ketika filter berubah
  useEffect(() => {
    setGames([]);
    setPage(1);
  }, [ordering, genre, platforms, search]);

  // fetch data
  useEffect(() => {
    async function loadGames() {
      try {
        page === 1 ? setLoading(true) : setLoadingMore(true);

        const data = await fetchGames({
          page,
          ordering,
          genre,
          platforms,
          search,
        });

        setGames((prev) =>
          page === 1 ? data.results : [...prev, ...data.results]
        );

        setHasMore(data.results.length === 20);
      } catch (err) {
        console.error(err);
        if (page === 1) setGames([]);
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    }

    loadGames();
  }, [page, ordering, genre, platforms, search]);

  return (
    <div className="bg-gray-900 min-h-screen">
      <div className="text-white pt-24 px-6 max-w-7xl mx-auto flex flex-col min-h-[calc(100vh-6rem)]">
        <h1 className="text-3xl font-bold mb-6">Explore Games</h1>

        <ExploreTabs />

        <FilterBar />

        <GameGrid
          games={games}
          loading={loading}
          hasMore={hasMore}
          loadingMore={loadingMore}
          onLoadMore={() => setPage((p) => p + 1)}
        />
      </div>
    </div>
  );
}
