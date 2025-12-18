import { useSearchParams } from "react-router-dom";

const tabs = [
  { label: "Trending", value: "-added" },
  { label: "Top Rated", value: "-rating" },
  { label: "Popular", value: "-metacritic" },
  { label: "Upcoming", value: "released" },
];

export default function ExploreTabs() {
  const [params, setParams] = useSearchParams();
  const active = params.get("ordering") || "-added";

  const changeTab = (value) => {
    params.set("ordering", value);
    setParams(params);
  };

  return (
    <div className="flex gap-3 mb-6">
      {tabs.map((tab) => (
        <button
          key={tab.value}
          onClick={() => changeTab(tab.value)}
          className={`px-4 py-2 rounded-full font-semibold transition-all duration-200 ${
            active === tab.value
              ? "bg-blue-800 text-white shadow-lg"
              : "bg-neutral-800 text-gray-300 hover:bg-neutral-700 hover:text-white"
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
