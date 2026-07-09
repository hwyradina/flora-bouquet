import { useState } from "react";
import { Link } from "react-router-dom";

export default function Order() {
  const [nama, setNama] = useState("");
  const [jumlah, setJumlah] = useState(1);
  const [delivery, setDelivery] = useState("Delivery");
  const [showPopup, setShowPopup] = useState(false);

  const produk = localStorage.getItem("selectedProduct") || "Rose Bouquet";

  const handleOrder = (e) => {
    e.preventDefault();

    const order = {
      nama,
      produk,
      jumlah,
      delivery,
      pembayaran: "Cash Only",
      status: "Diproses",
    };

    localStorage.setItem("order", JSON.stringify(order));

    setShowPopup(true);
  };

  return (
    <div className="min-h-screen bg-pink-50">

      {/* Navbar */}
      <nav className="bg-white shadow-md px-10 py-4 flex justify-between items-center">
        <h1 className="text-3xl font-bold text-pink-500">
          🌸 Flora Bouquet
        </h1>

        <Link
          to="/home"
          className="bg-pink-500 text-white px-5 py-2 rounded-lg"
        >
          Home
        </Link>
      </nav>

      {/* Form */}
      <div className="flex justify-center py-12">

        <form
          onSubmit={handleOrder}
          className="bg-white p-8 rounded-3xl shadow-xl w-full max-w-lg"
        >

          <h2 className="text-3xl font-bold text-pink-500 text-center mb-8">
            Form Pemesanan
          </h2>

          <label className="font-semibold">
            Nama Pemesan
          </label>

          <input
            type="text"
            required
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            className="w-full border rounded-xl p-3 mt-2 mb-5"
          />

          <label className="font-semibold">
            Produk
          </label>

          <input
            type="text"
            value={produk}
            readOnly
            className="w-full bg-gray-100 rounded-xl p-3 mt-2 mb-5"
          />

          <label className="font-semibold">
            Jumlah Pesanan
          </label>

          <input
            type="number"
            min="1"
            value={jumlah}
            onChange={(e) => setJumlah(e.target.value)}
            className="w-full border rounded-xl p-3 mt-2 mb-5"
          />

          <label className="font-semibold">
            Metode Pengambilan
          </label>

          <select
            value={delivery}
            onChange={(e) => setDelivery(e.target.value)}
            className="w-full border rounded-xl p-3 mt-2 mb-5"
          >
            <option>Delivery</option>
            <option>Ambil di Toko</option>
          </select>

          <label className="font-semibold">
            Metode Pembayaran
          </label>

          <input
            type="text"
            value="Cash Only"
            readOnly
            className="w-full bg-gray-100 rounded-xl p-3 mt-2 mb-8"
          />

          <button
            type="submit"
            className="w-full bg-pink-500 hover:bg-pink-600 text-white py-3 rounded-xl"
          >
            Pesan
          </button>

        </form>

      </div>

      {/* Popup */}
      {showPopup && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

          <div className="bg-white w-[420px] rounded-3xl shadow-2xl p-8 text-center">

            <div className="text-6xl mb-3">
              🌸
            </div>

            <h2 className="text-3xl font-bold text-pink-500">
              Pesanan Berhasil!
            </h2>

            <p className="mt-5 text-gray-600">
              Halo <b>{nama}</b>,
            </p>

            <p className="text-gray-600 mt-2">
              Pesanan <b>{produk}</b>
            </p>

            <p className="text-gray-600">
              Sebanyak <b>{jumlah}</b> bouquet
            </p>

            <p className="text-gray-600">
              Metode: <b>{delivery}</b>
            </p>

            <p className="mt-5 text-green-600 font-semibold">
              Pesanan Anda segera diproses 🌷
            </p>

            <div className="flex justify-center gap-4 mt-8">

              <Link
                to="/history"
                className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-xl"
              >
                Lihat Riwayat
              </Link>

              <Link
                to="/home"
                className="border-2 border-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white px-6 py-3 rounded-xl"
              >
                Home
              </Link>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}