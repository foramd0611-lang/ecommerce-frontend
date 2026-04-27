import { Link, useNavigate } from "react-router-dom";
import { useShop } from "../context/ShopContext";

function CartPage() {
  const navigate = useNavigate();
  const { cart, updateCartItem, removeCartItem } = useShop();

  const handleQuantity = (item, nextValue) => {
    if (nextValue <= 0) {
      removeCartItem(item.productId);
      return;
    }
    updateCartItem(item.productId, nextValue);
  };

  return (
    <div className="grid grid-cols-1 gap-8 pb-10 lg:grid-cols-12">
      <section className="space-y-4 lg:col-span-8">
        <h1 className="font-['Plus_Jakarta_Sans'] text-4xl font-extrabold">
          Your Shopping Cart
        </h1>

        {cart.items.length === 0 && (
          <div className="rounded-3xl bg-white p-7 text-slate-600">
            Cart is empty.{" "}
            <Link to="/shop" className="font-semibold text-emerald-700">
              Go to shop
            </Link>
          </div>
        )}

        {cart.items.map((item) => (
          <article
            key={item.productId}
            className="flex flex-col gap-4 rounded-3xl bg-surface-container-low p-5 sm:flex-row"
          >
            <img
              src={item.image}
              alt={item.name}
              className="h-36 w-full rounded-2xl object-cover sm:w-36"
            />
            <div className="flex flex-1 flex-col justify-between gap-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold">{item.name}</h3>
                  <p className="text-sm text-slate-500">{item.category}</p>
                </div>
                <p className="text-lg font-bold text-emerald-700">
                  ${item.lineTotal.toFixed(2)}
                </p>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center rounded-full bg-slate-100 p-1">
                  <button
                    type="button"
                    onClick={() => handleQuantity(item, item.quantity - 1)}
                    className="rounded-full px-3 py-1.5 text-sm font-semibold text-slate-700"
                  >
                    -
                  </button>
                  <span className="px-3 text-sm font-bold">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleQuantity(item, item.quantity + 1)}
                    className="rounded-full px-3 py-1.5 text-sm font-semibold text-slate-700"
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => removeCartItem(item.productId)}
                  className="text-sm font-semibold text-rose-600 hover:text-rose-700"
                >
                  Remove
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>

      <aside className="lg:col-span-4">
        <div className="sticky top-28 rounded-4xl bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-bold">Order Summary</h2>
          <div className="mt-6 space-y-3 text-sm text-slate-600">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-semibold text-slate-900">
                ${cart.summary.subtotal.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Tax</span>
              <span className="font-semibold text-slate-900">
                ${cart.summary.tax.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between border-t border-slate-200 pt-3 text-base font-bold text-slate-900">
              <span>Total</span>
              <span>${cart.summary.total.toFixed(2)}</span>
            </div>
          </div>

          <button
            type="button"
            disabled={cart.items.length === 0}
            onClick={() => navigate("/checkout")}
            className="mt-6 w-full rounded-full bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-70"
          >
            Proceed to Checkout
          </button>
        </div>
      </aside>
    </div>
  );
}

export default CartPage;
