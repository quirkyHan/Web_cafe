import { useState } from "react";

function OrderForm({ cart, total, onSuccess }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    type: "dine-in",
    note: "",
    payment: "cash",
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (cart.length === 0) return;

    onSuccess({ ...form, items: cart, total });

    setForm({
      name: "",
      phone: "",
      type: "dine-in",
      note: "",
      payment: "cash",
    });
  }

  const inputClass =
    "w-full px-3 py-2 rounded-md border border-oatmilk bg-latte-50 text-espresso-900 focus:outline-none focus:border-caramel-500";

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-8 bg-cream border border-oatmilk rounded-lg p-6 flex flex-col gap-4">
      <h2 className="text-xl font-bold text-espresso-900">Form Pemesanan</h2>

      <input
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="Nama"
        required
        className={inputClass}
      />

      <input
        name="phone"
        value={form.phone}
        onChange={handleChange}
        placeholder="Nomor HP / WhatsApp"
        required
        className={inputClass}
      />

      <select
        name="type"
        value={form.type}
        onChange={handleChange}
        className={inputClass}>
        <option value="dine-in">Dine in</option>
        <option value="take-away">Take away</option>
        <option value="delivery">Delivery</option>
      </select>

      <select
        name="payment"
        value={form.payment}
        onChange={handleChange}
        className={inputClass}>
        <option value="cash">Tunai</option>
        <option value="transfer">Transfer</option>
        <option value="qris">QRIS</option>
      </select>

      <textarea
        name="note"
        value={form.note}
        onChange={handleChange}
        placeholder="Catatan (opsional)"
        rows={3}
        className={inputClass}
      />

      <button
        type="submit"
        disabled={cart.length === 0}
        className="py-2 rounded-md font-medium bg-espresso-800 text-latte-100 hover:bg-espresso-700 transition-colors disabled:bg-oatmilk disabled:text-mochaccino disabled:cursor-not-allowed">
        {cart.length === 0 ? "Keranjang masih kosong" : "Pesan sekarang"}
      </button>
    </form>
  );
}

export default OrderForm;
