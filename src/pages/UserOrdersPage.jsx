import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useShop } from "../context/ShopContext";

function UserOrdersPage() {
  const navigate = useNavigate();
  const { isAuthenticated, fetchUserOrders } = useShop();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const run = async () => {
      if (!isAuthenticated) {
        navigate("/login", { replace: true, state: { from: "/orders" } });
        return;
      }

      try {
        setLoading(true);
        const data = await fetchUserOrders();
        setOrders(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    run();
  }, [isAuthenticated, fetchUserOrders, navigate]);

  return (
    <div className="space-y-6 pb-10">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
          Account
        </p>
        <h1 className="mt-2 font-['Plus_Jakarta_Sans'] text-4xl font-extrabold">
          My Purchased Products
        </h1>
      </div>

      {loading && (
        <p className="rounded-2xl bg-white p-6">Loading your orders...</p>
      )}
      {error && (
        <p className="rounded-2xl bg-rose-50 p-6 text-rose-700">{error}</p>
      )}

      {!loading && !error && orders.length === 0 && (
        <div className="rounded-2xl bg-white p-6">
          <p className="text-slate-600">No orders yet.</p>
          <Link
            to="/shop"
            className="mt-3 inline-block font-semibold text-emerald-700"
          >
            Start shopping
          </Link>
        </div>
      )}

      {!loading &&
        !error &&
        orders.map((order) => (
          <section
            key={order._id}
            className="rounded-3xl bg-white p-6 shadow-sm"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <p className="text-sm font-semibold text-slate-700">
                {order.orderId}
              </p>
              <p className="text-sm text-slate-500">
                {new Date(order.createdAt).toLocaleString()}
              </p>
              <p className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold uppercase text-emerald-700">
                {order.status}
              </p>
            </div>

            <div className="space-y-4">
              {order.items.map((item) => (
                <article
                  key={`${order._id}-${item.productId}`}
                  className="flex items-center gap-4 rounded-2xl bg-surface-container-low p-4"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-20 w-20 rounded-xl object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="text-sm text-slate-500">
                      Qty: {item.quantity}
                    </p>
                  </div>
                  <p className="font-bold text-emerald-700">
                    ${item.lineTotal.toFixed(2)}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-4 flex justify-end border-t border-slate-100 pt-4">
              <p className="text-lg font-extrabold">
                Total: ${order.total.toFixed(2)}
              </p>
            </div>
          </section>
        ))}
    </div>
  );
}

export default UserOrdersPage;
