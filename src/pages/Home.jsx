import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { Link, useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  const logout = async () => {
    await signOut(auth);
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-pink-50">

      {/* Navbar */}
      <nav className="bg-white shadow-md px-10 py-4 flex justify-between items-center sticky top-0">
        <h1 className="text-3xl font-bold text-pink-500">
          🌸 Flora Bouquet
        </h1>

        <div className="flex gap-8 items-center">
          <a href="#home" className="hover:text-pink-500 font-medium">Home</a>
          <a href="#produk" className="hover:text-pink-500 font-medium">Produk</a>
          <a href="#about" className="hover:text-pink-500 font-medium">About</a>
            <Link to="/profile" className="hover:text-pink-500 font-medium"> Profile
         </Link>

          <button
            onClick={logout}
            className="bg-pink-500 hover:bg-pink-600 text-white px-5 py-2 rounded-lg"
          >
            Logout
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section
        id="home"
        className="text-center py-24 bg-gradient-to-r from-pink-100 to-rose-50"
      >
        <h2 className="text-5xl font-bold text-pink-600">
          Beautiful Flowers
        </h2>

        <p className="mt-4 text-gray-600 text-lg">
          Kirimkan kebahagiaan melalui rangkaian bunga terbaik 🌷
        </p>

        <button className="mt-8 bg-pink-500 hover:bg-pink-600 text-white px-8 py-3 rounded-full shadow-lg">
          Belanja Sekarang
        </button>
      </section>

      {/* Produk */}
      <section id="produk" className="py-16 px-10">

        <h2 className="text-4xl font-bold text-center text-pink-500 mb-12">
          Koleksi Terfavorit
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {/* Produk 1 */}
          <div className="bg-white rounded-3xl shadow-lg overflow-hidden hover:scale-105 transition">

            <img
              src="https://images.unsplash.com/photo-1520763185298-1b434c919102?w=800"
              className="h-64 w-full object-cover"
            />

            <div className="p-5">

              <h3 className="text-2xl font-bold">
                Rose Bouquet
              </h3>

              <p className="text-gray-500 mt-2">
                Buket mawar elegan untuk anniversary.
              </p>

              <p className="text-pink-500 text-xl font-bold mt-3">
                Rp150.000
              </p>

              <Link
                to="/detail/1"
                className="block text-center mt-5 bg-pink-500 hover:bg-pink-600 text-white py-2 rounded-lg"
              >
                Lihat Detail
              </Link>

            </div>

          </div>

          {/* Produk 2 */}
          <div className="bg-white rounded-3xl shadow-lg overflow-hidden hover:scale-105 transition">

            <img
              src="https://images.unsplash.com/photo-1468327768560-75b778cbb551?w=800"
              className="h-64 w-full object-cover"
            />

            <div className="p-5">

              <h3 className="text-2xl font-bold">
                Tulip Bouquet
              </h3>

              <p className="text-gray-500 mt-2">
                Buket tulip cantik untuk hadiah spesial.
              </p>

              <p className="text-pink-500 text-xl font-bold mt-3">
                Rp180.000
              </p>

              <Link
                to="/detail/2"
                className="block text-center mt-5 bg-pink-500 hover:bg-pink-600 text-white py-2 rounded-lg"
              >
                Lihat Detail
              </Link>

            </div>

          </div>

          {/* Produk 3 */}
          <div className="bg-white rounded-3xl shadow-lg overflow-hidden hover:scale-105 transition">

            <img
              src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800"
              className="h-64 w-full object-cover"
            />

            <div className="p-5">

              <h3 className="text-2xl font-bold">
                Sunflower Bouquet
              </h3>

              <p className="text-gray-500 mt-2">
                Buket bunga matahari penuh semangat.
              </p>

              <p className="text-pink-500 text-xl font-bold mt-3">
                Rp170.000
              </p>

              <Link
                to="/detail/3"
                className="block text-center mt-5 bg-pink-500 hover:bg-pink-600 text-white py-2 rounded-lg"
              >
                Lihat Detail
              </Link>

            </div>

          </div>

        </div>

      </section>

      {/* About */}
      <section
        id="about"
        className="bg-white py-16 px-10"
      >

        <h2 className="text-4xl font-bold text-center text-pink-500 mb-6">
          Tentang Kami
        </h2>

        <p className="text-center max-w-3xl mx-auto text-gray-600 text-lg">
          Flora Bouquet adalah toko bunga online yang menyediakan berbagai
          rangkaian bunga segar untuk wisuda, ulang tahun, anniversary,
          pernikahan, dan berbagai momen spesial lainnya.
        </p>

      </section>

      {/* Footer */}
      <footer className="bg-pink-500 text-white text-center py-5 mt-10">
        © 2026 Flora Bouquet | Made with ❤️
      </footer>

    </div>
  );
}