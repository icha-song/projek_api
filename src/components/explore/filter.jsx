import { useSearchParams } from "react-router-dom";

export default function FilterBar() {
  const [params, setParams] = useSearchParams();

  const setGenre = (id) => {
    id ? params.set("genre", id) : params.delete("genre");
    setParams(params);
  };

  const setPlatform = (id) => {
    id ? params.set("platform", id) : params.delete("platform");
    setParams(params);
  };

  return (
    <div className="flex gap-4 mb-6">
      {/* contoh */}
      <button onClick={() => setGenre("4")}>Action</button>
      <button onClick={() => setPlatform("1")}>PC</button>
    </div>
  );
}
