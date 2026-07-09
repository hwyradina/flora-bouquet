import { auth } from "../firebase";
import { Link } from "react-router-dom";

export default function Profile() {
  const user = auth.currentUser;

  return (
    <div className="min-h-screen bg-pink-50">

      {/* Navbar */}
      <nav className="bg-white shadow-md px-10 py-4 flex justify-between items-center">
        <h1 className="text-3xl font-bold text-pink-500">
          🌸 Flora Bouquet
        </h1>

        <Link
          to="/home"
          className="bg-pink-500 hover:bg-pink-600 text-white px-5 py-2 rounded-lg"
        >
          Kembali
        </Link>
      </nav>

      <div className="flex justify-center items-center py-16">

        <div className="bg-white shadow-xl rounded-3xl p-10 w-full max-w-md text-center">

          <div className="text-7xl mb-4">
            👤
          </div>

          <h2 className="text-3xl font-bold text-pink-600">
            Profil Pengguna
          </h2>

          <div className="mt-8 text-left">

            <p className="text-gray-500">
              Email
            </p>

            <div className="bg-pink-100 rounded-lg p-3 mt-2">
              {user?.email}
            </div>

            <p className="text-gray-500 mt-6">
              Status
            </p>

            <div className="bg-green-100 text-green-700 rounded-lg p-3 mt-2">
              Login Berhasil ✅
            </div>

          </div>

        </div>

      </div>

      <footer className="bg-pink-500 text-white text-center py-5">
        © 2026 Flora Bouquet | Made with ❤️
      </footer>

    </div>
  );
}