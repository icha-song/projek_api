// import { useEffect, useState } from "react";
// import { useSearchParams, Link } from "react-router-dom";
// import { fetchGames } from "../services/api";

// export default function ExploreGames() {
//   const [games, setGames] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [searchParams] = useSearchParams();
//   const searchQuery = searchParams.get("search") || "";
//   const genreQuery = searchParams.get("genre") || "";
//   const platformId = searchParams.get("platform") || "";
//   const genreName = searchParams.get("genreName") || "";
//   const platformName = searchParams.get("platformName") || "";

//   useEffect(() => {
//     async function loadGames() {
//       try {
//         setLoading(true);
//         setError(null);

//         const data = await fetchGames({
//           page: 1,
//           page_size: 20,
//           search: searchQuery,
//           genre: genreQuery,
//           platforms: platformId,
//         });

//         setGames(data.results || []);

//         if (!data.results || data.results.length === 0) {
//           setError("Tidak ada game yang ditemukan");
//         }
//       } catch (err) {
//         console.error("Failed to fetch games:", err);
//         setError("Gagal memuat game. Silakan coba lagi.");
//       } finally {
//         setLoading(false);
//       }
//     }

//     loadGames();
//   }, [searchQuery, genreQuery, platformId]);

//   if (loading) {
//     return (
//       <div className="pt-24 px-4">
//         <div className="max-w-6xl mx-auto">
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//             {[...Array(8)].map((_, i) => (
//               <div key={i} className="bg-gray-200 rounded-lg h-80 animate-pulse"></div>
//             ))}
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="pt-24 px-4 pb-12">
//       <div className="max-w-6xl mx-auto">
//         <div className="mb-8">
//           <h1 className="text-3xl font-bold text-gray-900 mb-2">
//             {searchQuery
//               ? `Hasil Pencarian: "${searchQuery}"`
//               : genreName
//               ? `Genre : ${genreName}`
//               : platformName
//               ? `Platform: ${platformName}`
//               : "Explore Games"}
//           </h1>
//           <p className="text-gray-600">
//             {games.length > 0 ? `${games.length} game ditemukan` : ""}
//           </p>
//         </div>

//         {error ? (
//           <div className="bg-red-100 border border-red-400 text-red-700 px-6 py-4 rounded-lg">
//             {error}
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//             {games.map((game) => (
//               <div
//                 key={game.id}
//                 className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300"
//               >
//                 <div className="relative overflow-hidden bg-gray-300 h-48">
//                   <img
//                     src={game.background_image || "/placeholder.png"}
//                     alt={game.name}
//                     className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
//                   />
//                 </div>

//                 <div className="p-5">
//                   <h2 className="text-lg font-bold text-gray-900 mb-3 line-clamp-2">
//                     {game.name}
//                   </h2>

//                   <div className="space-y-2 mb-4 text-sm text-gray-600">
//                     <div className="flex items-center">
//                       <span className="text-yellow-500 mr-2">⭐</span>
//                       <span>
//                         Rating: <strong className="text-gray-900">{game.rating || "N/A"}</strong>
//                       </span>
//                     </div>
//                     <div className="flex items-center">
//                       <span className="mr-2">📅</span>
//                       <span>
//                         Release: <strong className="text-gray-900">{game.released || "N/A"}</strong>
//                       </span>
//                     </div>
//                     <div className="flex items-start">
//                       <span className="mr-2">🎮</span>
//                       <span>
//                         Genre:{" "}
//                         <strong className="text-gray-900 flex flex-wrap gap-2">

//                               {game.genres?.map((g) => (
//                                 <Link
//                                   key={g.id}
//                                   to={`/explore?genre=${g.id}&genreName=${encodeURIComponent(g.name)}`}
//                                   className="text-xs px-2 py-1 rounded-full bg-gray-100 hover:bg-blue-100 text-gray-700 hover:text-blue-600 transition"
//                                 >
//                                   {g.name}
//                                 </Link>
//                               ))}

//                         </strong>
//                       </span>
//                     </div>
//                   </div>

//                   <Link
//                     to={`/game/${game.id}`}
//                     className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg text-center transition duration-200 block"
//                   >
//                     Lihat Detail
//                   </Link>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }
