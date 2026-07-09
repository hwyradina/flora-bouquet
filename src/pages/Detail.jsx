import { Link, useParams } from "react-router-dom";

export default function Detail() {
  const { id } = useParams();

  const products = {
    1: {
      name: "Rose Bouquet",
      price: "Rp150.000",
      image:
        "https://images.unsplash.com/photo-1520763185298-1b434c919102?w=1000",
      description:
        "Rose Bouquet merupakan rangkaian bunga mawar premium yang dibuat dengan bunga segar pilihan.",
      type: "Mawar Merah Premium",
      quantity: "20 Tangkai",
      wrapping: "Korean Wrapping",
      delivery: "Same Day Delivery",
    },

    2: {
      name: "Tulip Bouquet",
      price: "Rp180.000",
      image:
        "https://images.unsplash.com/photo-1468327768560-75b778cbb551?w=1000",
      description:
        "Tulip Bouquet menghadirkan rangkaian bunga tulip yang elegan dengan warna cerah.",
      type: "Tulip Premium",
      quantity: "18 Tangkai",
      wrapping: "Luxury Korean Wrapping",
      delivery: "Same Day Delivery",
    },

    3: {
      name: "Sunflower Bouquet",
      price: "Rp170.000",
      image:
        "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=1000",
      description:
        "Sunflower Bouquet melambangkan semangat, kebahagiaan, dan harapan.",
      type: "Sunflower Premium",
      quantity: "15 Tangkai",
      wrapping: "Elegant Wrapping",
      delivery: "Same Day Delivery",
    },
  };

  const product = products[id];

  const handleOrder = () => {
    localStorage.setItem("selectedProduct", product.name);
  };

  return (
    <div className="min-h-screen bg-pink-50">

      <nav className="bg-white shadow-md px-10 py-4 flex justify-between items-center">

        <h1 className="text-3xl font-bold text-pink-500">
          🌸 Flora Bouquet
        </h1>

        <Link
          to="/home"
          className="bg-pink-500 text-white px-5 py-2 rounded-lg"
        >
          Kembali
        </Link>

      </nav>

      <div className="max-w-6xl mx-auto px-8 py-12 grid md:grid-cols-2 gap-10">

        <img
          src={product.image}
          alt={product.name}
          className="rounded-3xl shadow-xl w-full"
        />

        <div>

          <h1 className="text-5xl font-bold text-pink-600">
            {product.name}
          </h1>

          <p className="text-3xl text-pink-500 font-bold mt-4">
            {product.price}
          </p>

          <p className="mt-6 text-gray-600 leading-8">
            {product.description}
          </p>

          <div className="bg-white shadow rounded-2xl p-6 mt-8">

            <h2 className="text-xl font-bold mb-4 text-pink-500">
              Detail Produk
            </h2>

            <ul className="space-y-2 text-gray-600">
              <li>🌹 Jenis : {product.type}</li>
              <li>💐 Jumlah : {product.quantity}</li>
              <li>🎀 Pembungkus : {product.wrapping}</li>
              <li>🚚 Pengiriman : {product.delivery}</li>
            </ul>

          </div>

          <div className="flex gap-4 mt-8">

            <Link
              to="/order"
              onClick={handleOrder}
              className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-3 rounded-xl"
            >
              Pesan Sekarang
            </Link>

            <Link
              to="/home"
              className="border-2 border-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white px-8 py-3 rounded-xl"
            >
              Kembali
            </Link>

          </div>

        </div>

      </div>

      <footer className="bg-pink-500 text-white text-center py-5 mt-10">
        © 2026 Flora Bouquet | Made with ❤️
      </footer>

    </div>
  );
}