import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white pt-20">
      <div className="text-center py-32 px-4">
        <h1 className="text-5xl font-bold mb-6 text-gray-900">
          Discover Games Worldwide
        </h1>
        <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
          Explore Ribuan Game dari Database RAWG. Temukan Game Favorit Anda dengan
          Fitur Pencarian yang Lengkap dan Detail Game yang Komprehensif.
        </p>

        <div className="flex justify-center gap-4">
          <Link to="/explore">
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg text-lg transition duration-200">
              Explore Games
            </button>
          </Link>
          <a href="#about">
            <button className="bg-gray-200 hover:bg-gray-300 text-gray-900 font-bold py-3 px-8 rounded-lg text-lg transition duration-200">
              Learn More
            </button>
          </a>
        </div>
      </div>

      <section id="about" className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
            Tentang HalloGames
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🎮</span>
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-900">Ribuan Game</h3>
              <p className="text-gray-600">
                Database Terlengkap dengan Ribuan Game dari Berbagai Platform
              </p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🔍</span>
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-900">Pencarian Mudah</h3>
              <p className="text-gray-600">
                Cari Game dengan Mudah Menggunakan Nama atau Genre
              </p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">ℹ️</span>
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-900">Informasi Lengkap</h3>
              <p className="text-gray-600">
                Dapatkan Detail Lengkap Setiap Game Termasuk Rating dan Genre
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}