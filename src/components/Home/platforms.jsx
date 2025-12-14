import { useEffect, useState, useRef } from "react";
import { rawgGet } from "../../services/api";
import { Link } from "react-router-dom";

const Platforms = () => {
  const [platforms, setPlatforms] = useState([]);
  const scrollRef = useRef(null);

  useEffect(() => {
    async function loadPlatforms() {
      const data = await rawgGet("/platforms");
      setPlatforms(data.results || []);
    }
    loadPlatforms();
  }, []);

  const scroll = (direction) => {
    scrollRef.current.scrollBy({
      left: direction === "left" ? -400 : 400,
      behavior: "smooth",
    });
  };

  return (
    <section className="bg-gray-900 py-12">
      <div className="max-w-screen-xl mx-auto px-4 relative">
        <h2 className="text-white text-xl font-semibold mb-4">
          Browse by Platform
        </h2>

        {/* Arrows */}
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10
                     bg-black/60 text-white p-3 rounded-full"
        >
          ‹
        </button>

        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10
                     bg-black/60 text-white p-3 rounded-full"
        >
          ›
        </button>

        {/* Scroll Area */}
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto no-scrollbar scroll-smooth"
        >
          {platforms.map((platform) => (
            <Link
              key={platform.id}
              to={`/explore?platform=${platform.id}&platformName=${encodeURIComponent(platform.name)}`}
              className="min-w-[260px] h-[140px]
                         bg-gray-800 rounded-lg flex items-center justify-center
                         text-white text-lg font-semibold
                         hover:bg-gray-700 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/50
                         transition-all duration-300 cursor-pointer"
            >
              {platform.name}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Platforms;
