import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useShop } from "../context/ShopContext";

const INITIAL_FORM = {
  fullName: "",
  street: "",
  city: "",
  postalCode: "",
  cardNumber: "",
  expiryDate: "",
  cvc: "",
};

function CheckoutPage() {
  const navigate = useNavigate();
  const { cart, placeOrder, hydrateStore, isAuthenticated } = useShop();
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const onChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) {
      return;
    }

    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    let checkoutItems = cart.items;
    if (!Array.isArray(checkoutItems) || checkoutItems.length === 0) {
      try {
        const stored = JSON.parse(localStorage.getItem("gocart_cart") || "[]");
        if (Array.isArray(stored)) {
          checkoutItems = stored;
        }
      } catch {
        checkoutItems = [];
      }
    }

    if (checkoutItems.length === 0) {
      setError("Your cart is empty. Add items before checkout.");
      return;
    }

    try {
      setSubmitting(true);
      setError("");

      const payload = {
        items: checkoutItems,
        shippingAddress: {
          fullName: form.fullName,
          street: form.street,
          city: form.city,
          postalCode: form.postalCode,
        },
        paymentMethod: {
          cardLast4: form.cardNumber.slice(-4),
          expiryDate: form.expiryDate,
        },
      };

      const data = await placeOrder(payload);
      await hydrateStore();
      navigate(`/payment-confirmation/${data.order.orderId}`, {
        state: { order: data.order },
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-8 pb-10 lg:grid-cols-12">
      <form onSubmit={handleSubmit} className="space-y-8 lg:col-span-8">
        <section className="rounded-4xl bg-white p-7">
          <h1 className="text-3xl font-extrabold">Shipping Address</h1>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            <input
              name="fullName"
              value={form.fullName}
              onChange={onChange}
              placeholder="Full name"
              required
              className="rounded-2xl border border-slate-200 px-4 py-3"
            />
            <input
              name="city"
              value={form.city}
              onChange={onChange}
              placeholder="City"
              required
              className="rounded-2xl border border-slate-200 px-4 py-3"
            />
            <input
              name="street"
              value={form.street}
              onChange={onChange}
              placeholder="Street address"
              required
              className="rounded-2xl border border-slate-200 px-4 py-3 md:col-span-2"
            />
            <input
              name="postalCode"
              value={form.postalCode}
              onChange={onChange}
              placeholder="Postal code"
              required
              className="rounded-2xl border border-slate-200 px-4 py-3"
            />
          </div>
        </section>

        <section className="rounded-4xl bg-white p-7">
          <h2 className="text-3xl font-extrabold">Payment Method</h2>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            <input
              name="cardNumber"
              value={form.cardNumber}
              onChange={onChange}
              placeholder="Card number"
              required
              className="rounded-2xl border border-slate-200 px-4 py-3 md:col-span-2"
            />
            <input
              name="expiryDate"
              value={form.expiryDate}
              onChange={onChange}
              placeholder="MM/YY"
              required
              className="rounded-2xl border border-slate-200 px-4 py-3"
            />
            <input
              name="cvc"
              value={form.cvc}
              onChange={onChange}
              placeholder="CVC"
              required
              className="rounded-2xl border border-slate-200 px-4 py-3"
            />
          </div>
        </section>

        {error && (
          <p className="rounded-xl bg-rose-50 p-4 text-sm text-rose-700">
            {error}
          </p>
        )}
      </form>

      <aside className="lg:col-span-4">
        <div className="sticky top-28 rounded-4xl bg-white p-6 shadow-sm">
          <h3 className="text-2xl font-bold">Order Summary</h3>
          <div className="mt-6 space-y-3 text-sm text-slate-600">
            {cart.items.map((item) => (
              <div
                key={item.productId}
                className="flex items-center justify-between gap-3"
              >
                <p className="line-clamp-1">
                  {item.name} x {item.quantity}
                </p>
                <p className="font-semibold text-slate-900">
                  ${item.lineTotal.toFixed(2)}
                </p>
              </div>
            ))}
            <div className="flex justify-between border-t border-slate-200 pt-3 text-base font-bold text-slate-900">
              <span>Total</span>
              <span>${cart.summary.total.toFixed(2)}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSubmit}
            disabled={submitting}
            className="mt-6 w-full rounded-full bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {submitting ? "Processing..." : "Place Order"}
          </button>
          <p className="mt-3 text-xs text-slate-500">
            Dummy payment flow for testing UI integration.
          </p>
        </div>
      </aside>
    </div>
  );
}

export default CheckoutPage;
