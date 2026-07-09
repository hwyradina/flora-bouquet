import { Link } from "react-router-dom";

export default function History() {
  const order = JSON.parse(localStorage.getItem("order"));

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
          Home
        </Link>
      </nav>

      <div className="max-w-6xl mx-auto py-12 px-6">

        <h2 className="text-4xl font-bold text-pink-500 text-center mb-8">
          Riwayat Pesanan
        </h2>

        {!order ? (
          <div className="bg-white rounded-3xl shadow-lg p-10 text-center">
            <p className="text-gray-500 text-lg">
              Belum ada riwayat pesanan 🌸
            </p>

            <Link
              to="/home"
              className="inline-block mt-6 bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-xl"
            >
              Belanja Sekarang
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-3xl shadow-lg overflow-hidden">

            <table className="w-full">

              <thead className="bg-pink-500 text-white">
                <tr>
                  <th className="p-4">Nama</th>
                  <th className="p-4">Produk</th>
                  <th className="p-4">Jumlah</th>
                  <th className="p-4">Pengambilan</th>
                  <th className="p-4">Pembayaran</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>

              <tbody className="text-center">

                <tr className="border-b hover:bg-pink-50">

                  <td className="p-4">
                    {order.nama}
                  </td>

                  <td>
                    {order.produk}
                  </td>

                  <td>
                    {order.jumlah}
                  </td>

                  <td>
                    {order.delivery}
                  </td>

                  <td>
                    {order.pembayaran}
                  </td>

                  <td>
                    <span className="bg-yellow-100 text-yellow-700 px-4 py-1 rounded-full">
                      {order.status}
                    </span>
                  </td>

                </tr>

              </tbody>

            </table>

          </div>
        )}

      </div>

      <footer className="bg-pink-500 text-white text-center py-5 mt-10">
        © 2026 Flora Bouquet | Made with ❤️
      </footer>

    </div>
  );
}