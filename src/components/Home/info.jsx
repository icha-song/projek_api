const Info = () => {
  return (
      
      <section id="about" className="py-16 px-4 bg-gray-900">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-white">
            Tentang Hall of Games
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🎮</span>
              </div>
              <h3 className="text-xl font-bold mb-2 text-white">Ribuan Game</h3>
              <p className="text-gray-400">
                Database Terlengkap dengan Ribuan Game dari Berbagai Platform
              </p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🔍</span>
              </div>
              <h3 className="text-xl font-bold mb-2 text-white">Pencarian Mudah</h3>
              <p className="text-gray-400">
                Cari Game dengan Mudah Menggunakan Nama atau Genre
              </p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">ℹ️</span>
              </div>
              <h3 className="text-xl font-bold mb-2 text-white">Informasi Lengkap</h3>
              <p className="text-gray-400">
                Dapatkan Detail Lengkap Setiap Game Termasuk Rating dan Genre
              </p>
            </div>
          </div>
        </div>
      </section>
  );  
}  
  export default Info;