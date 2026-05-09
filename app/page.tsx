export default function Home() {
  return (
    <main className="min-h-screen bg-green-50">

      <nav className="flex justify-between items-center p-5 bg-green-700 text-white">
        <h1 className="text-2xl font-bold">
          Yayasan Pendidikan Islam Adnani
        </h1>

        <div className="flex gap-5">
          <a href="#">Beranda</a>
          <a href="#">Profil</a>
          <a href="#">Galeri</a>
          <a href="#">Kontak</a>
        </div>
      </nav>

      <section className="flex flex-col items-center justify-center text-center h-[80vh] px-5">
        <h2 className="text-5xl font-bold text-green-800">
          Website Resmi Sekolah
        </h2>

        <p className="mt-5 text-lg text-gray-700 max-w-xl">
          Selamat datang di website resmi Yayasan Pendidikan Islam Adnani.
        </p>

        <button className="mt-8 bg-green-700 text-white px-6 py-3 rounded-xl">
          Lihat Profil
        </button>
      </section>

    </main>
  );
}