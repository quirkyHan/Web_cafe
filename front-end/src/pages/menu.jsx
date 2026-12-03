import { useEffect, useState } from "react";
import { useMenu } from "../hooks/MenuEasy.jsx";
import Category from "../components/Category.jsx";
import Toast from "../components/Toast.jsx";
import useToast from "../hooks/useToas.jsx";
import OrderForm from "../components/Form.jsx";

function Menu() {
  const [category, setCategory] = useState("all");
  const [cart, setCart] = useState([]);
  const { menu, loading } = useMenu();
  const total = cart.reduce((sum, c) => sum + c.price * c.qty, 0);
  const { toast, showToast } = useToast();
  const [order, setOrder] = useState(null);

  if (loading) return <p>loading</p>;

  if (order) {
    return (
      <main className="flex-1 bg-latte-50 min-h-screen">
        <section className="pt-24 pb-16 max-w-2xl mx-auto bg-transparent">
          <div className="bg-cream border border-oatmilk rounded-lg p-6">
            <h1 className="text-2xl font-bold text-espresso-900 mb-1">
              Pesanan Berhasil
            </h1>
            <p className="text-mochaccino mb-6">Terima kasih, {order.name}!</p>

            <h2 className="font-semibold text-espresso-900 mb-2">
              Data Pemesan
            </h2>
            <div className="text-sm text-espresso-800 mb-6 flex flex-col gap-1">
              <p>Nama: {order.name}</p>
              <p>HP: {order.phone}</p>
              <p>Tipe: {order.type}</p>
              <p>Pembayaran: {order.payment}</p>
              {order.note && <p>Catatan: {order.note}</p>}
            </div>

            <h2 className="font-semibold text-espresso-900 mb-2">Item</h2>
            {order.items.map((c) => (
              <div
                key={c.id}
                className="flex justify-between py-2 border-b border-oatmilk text-sm">
                <span className="truncate pr-4">
                  {c.name} x{c.qty}
                </span>
                <span className="font-bold text-caramel-600">
                  Rp {(c.price * c.qty).toLocaleString("id-ID")}
                </span>
              </div>
            ))}

            <p className="mt-4 text-right text-lg font-bold text-espresso-900">
              Total: Rp {order.total.toLocaleString("id-ID")}
            </p>

            <button
              onClick={() => setOrder(null)}
              className="mt-6 w-full py-2 rounded-md font-medium bg-espresso-800 text-latte-100 hover:bg-espresso-700">
              Pesan lagi
            </button>
          </div>
        </section>
      </main>
    );
  }

  const filteredMenu = menu.filter((item) => {
    if (category === "all") return true;
    return item.category === category;
  });

  function handleAddToCart(data) {
    const exist = cart.find((c) => c.id === data.id);

    if (exist) {
      setCart(
        cart.map((c) => (c.id === data.id ? { ...c, qty: c.qty + 1 } : c)),
      );
    } else {
      setCart([...cart, { ...data, qty: 1 }]);
    }

    showToast(`${data.name} ditambahkan ke keranjang`);
  }

  function increaseToCart(id) {
    setCart(cart.map((c) => (c.id === id ? { ...c, qty: c.qty + 1 } : c)));
  }

  function reduceFromCart(id) {
    setCart(
      cart
        .map((c) => (c.id === id ? { ...c, qty: c.qty - 1 } : c))
        .filter((c) => c.qty > 0),
    );
  }

  function removeItem(id) {
    setCart(cart.filter((c) => c.id !== id));
  }

  return (
    <main className="flex-1 bg-latte-50 min-h-screen mx-auto">
      <section className="pt-24 pb-16 max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-espresso-900 mt-2">Menu</h1>
        <p className="text-lg font-medium text-caramel-600 mb-4">
          Semua makanan dan minuman disini, dibuat penuh dengan cinta😍💖
        </p>
        <Category category={category} setCategory={setCategory} />

        <div className="grid grid-cols-4 gap-6 hover:cursor-pointer">
          {filteredMenu.map((data) => (
            <article
              key={data.id}
              className="bg-cream rounded-lg overflow-hidden border border-oatmilk shadow-sm">
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={data.image}
                  alt={data.name}
                  className={`w-full h-full object-cover object-center ${
                    !data.available ? "opacity-50 grayscale" : ""
                  }`}
                />
                {!data.available && (
                  <span className="absolute top-3 right-3 bg-espresso-800 text-latte-100 text-xs font-medium px-2 py-1 rounded">
                    Habis
                  </span>
                )}
              </div>

              <div className="p-4 flex flex-col gap-1">
                <h2 className="text-lg font-semibold text-espresso-900">
                  {data.name}
                </h2>
                <p className="text-base font-bold text-caramel-600">
                  Rp {data.price.toLocaleString("id-ID")}
                </p>
                <p className="text-sm text-mochaccino line-clamp-2">
                  {data.description}
                </p>
                <button
                  onClick={() => handleAddToCart(data)}
                  disabled={!data.available}
                  className="mt-3 w-full py-2 rounded-md text-sm font-medium bg-espresso-800 text-latte-100 hover:bg-espresso-700 transition-colors disabled:bg-oatmilk disabled:text-mochaccino disabled:cursor-not-allowed">
                  {data.available ? "Tambah ke keranjang" : "Habis"}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-12 bg-cream border border-oatmilk rounded-lg p-6 max-7xl mx-auto mb-6">
        <h2 className="text-xl font-bold text-espresso-900 mb-4">Keranjang</h2>

        {cart.length === 0 && (
          <p className="text-mochaccino">Keranjang kosong</p>
        )}

        {cart.map((c) => (
          <div
            key={c.id}
            className="grid grid-cols-[1fr_96px_110px_64px] items-center gap-4 py-3 border-b border-oatmilk">
            {/* Nama + harga satuan */}
            <div className="min-w-0">
              <p className="font-semibold text-espresso-900 truncate">
                {c.name}
              </p>
              <p className="text-sm text-mochaccino truncate">
                Rp {c.price.toLocaleString("id-ID")}
              </p>
            </div>

            {/* Qty */}
            <div className="flex items-center justify-between">
              <button
                onClick={() => reduceFromCart(c.id)}
                className="w-7 h-7 rounded bg-latte-200 text-espresso-800 hover:cursor-pointer">
                -
              </button>
              <span className="w-6 text-center">{c.qty}</span>
              <button
                onClick={() => increaseToCart(c.id)}
                className="w-7 h-7 rounded bg-latte-200 text-espresso-800 hover:cursor-pointer">
                +
              </button>
            </div>

            {/* Subtotal */}
            <p className="font-bold text-caramel-600 text-right truncate">
              Rp {(c.price * c.qty).toLocaleString("id-ID")}
            </p>

            {/* Hapus */}
            <button
              onClick={() => removeItem(c.id)}
              className="text-sm text-mochaccino hover:text-espresso-900 hover:cursor-pointer">
              Hapus
            </button>
          </div>
        ))}

        <p className="mt-4 text-right text-lg font-bold text-espresso-900">
          Total: Rp {total.toLocaleString("id-ID")}
        </p>
      </section>

      <OrderForm
        cart={cart}
        total={total}
        onSuccess={(data) => {
          setOrder(data);
          setCart([]);
          showToast("Pesanan berhasil dikirim");
        }}
      />

      <Toast message={toast} />
    </main>
  );
}

export default Menu;
