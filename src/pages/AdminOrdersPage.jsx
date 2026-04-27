import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useShop } from "../context/ShopContext";

const ORDER_STATUSES = ["confirmed", "processing", "shipped", "delivered"];

function AdminOrdersPage() {
  const navigate = useNavigate();
  const {
    isAuthenticated,
    isAdmin,
    fetchAdminOrders,
    updateAdminOrderStatus,
    createProduct,
    notify,
  } = useShop();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingOrderId, setUpdatingOrderId] = useState("");
  const [submittingProduct, setSubmittingProduct] = useState(false);
  const [productForm, setProductForm] = useState({
    name: "",
    category: "",
    price: "",
    image: "",
    description: "",
    processor: "",
    battery: "",
    display: "",
    storage: "",
  });

  useEffect(() => {
    const run = async () => {
      if (!isAuthenticated) {
        navigate("/login", { replace: true, state: { from: "/admin/orders" } });
        return;
      }

      if (!isAdmin) {
        navigate("/", { replace: true });
        return;
      }

      try {
        setLoading(true);
        setError("");
        const data = await fetchAdminOrders();
        setOrders(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    run();
  }, [fetchAdminOrders, isAdmin, isAuthenticated, navigate]);

  const stats = useMemo(() => {
    const totalOrders = orders.length;
    const totalRevenue = orders.reduce(
      (sum, order) => sum + Number(order.total || 0),
      0,
    );
    const activeOrders = orders.filter(
      (order) => order.status !== "delivered",
    ).length;

    return { totalOrders, totalRevenue, activeOrders };
  }, [orders]);

  const handleStatusChange = async (orderId, status) => {
    try {
      setUpdatingOrderId(orderId);
      const data = await updateAdminOrderStatus(orderId, status);
      setOrders((previous) =>
        previous.map((order) =>
          order.orderId === orderId ? data.order : order,
        ),
      );
      notify({
        type: "success",
        title: "Order updated",
        message: `${orderId} is now marked as ${status}.`,
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setUpdatingOrderId("");
    }
  };

  const handleProductFieldChange = (field, value) => {
    setProductForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleProductSubmit = async (event) => {
    event.preventDefault();

    try {
      setSubmittingProduct(true);
      setError("");

      await createProduct({
        name: productForm.name.trim(),
        category: productForm.category.trim(),
        price: Number(productForm.price),
        image: productForm.image.trim(),
        description: productForm.description.trim(),
        specs: {
          processor: productForm.processor.trim(),
          battery: productForm.battery.trim(),
          display: productForm.display.trim(),
          storage: productForm.storage.trim(),
        },
      });

      setProductForm({
        name: "",
        category: "",
        price: "",
        image: "",
        description: "",
        processor: "",
        battery: "",
        display: "",
        storage: "",
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmittingProduct(false);
    }
  };

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
            Admin Panel
          </p>
          <h1 className="mt-2 font-['Plus_Jakarta_Sans'] text-4xl font-extrabold">
            Order Management
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            Review every purchase, adjust fulfillment status, and keep the store
            dashboard-ready for viva demos.
          </p>
        </div>
      </div>

      <section className="rounded-3xl bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
              Catalog Tools
            </p>
            <h2 className="mt-2 text-2xl font-bold text-slate-950">
              Add a new product
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Create products directly from the admin panel so the shop stays
              easy to update.
            </p>
          </div>
        </div>

        <form
          className="mt-6 grid gap-4 md:grid-cols-2"
          onSubmit={handleProductSubmit}
        >
          <label className="block text-sm font-semibold text-slate-700">
            Product name
            <input
              value={productForm.name}
              onChange={(event) =>
                handleProductFieldChange("name", event.target.value)
              }
              required
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900"
              placeholder="Nova Smart Glasses"
            />
          </label>
          <label className="block text-sm font-semibold text-slate-700">
            Category
            <input
              value={productForm.category}
              onChange={(event) =>
                handleProductFieldChange("category", event.target.value)
              }
              required
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900"
              placeholder="Wearables"
            />
          </label>
          <label className="block text-sm font-semibold text-slate-700">
            Price
            <input
              value={productForm.price}
              onChange={(event) =>
                handleProductFieldChange("price", event.target.value)
              }
              type="number"
              min="1"
              step="0.01"
              required
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900"
              placeholder="499"
            />
          </label>
          <label className="block text-sm font-semibold text-slate-700">
            Image URL
            <input
              value={productForm.image}
              onChange={(event) =>
                handleProductFieldChange("image", event.target.value)
              }
              required
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900"
              placeholder="https://..."
            />
          </label>
          <label className="block text-sm font-semibold text-slate-700 md:col-span-2">
            Description
            <textarea
              value={productForm.description}
              onChange={(event) =>
                handleProductFieldChange("description", event.target.value)
              }
              rows={3}
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900"
              placeholder="Short product pitch for the catalog"
            />
          </label>

          <div className="grid gap-4 md:col-span-2 md:grid-cols-4">
            <label className="block text-sm font-semibold text-slate-700">
              Processor
              <input
                value={productForm.processor}
                onChange={(event) =>
                  handleProductFieldChange("processor", event.target.value)
                }
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900"
                placeholder="X1 Ultra"
              />
            </label>
            <label className="block text-sm font-semibold text-slate-700">
              Battery
              <input
                value={productForm.battery}
                onChange={(event) =>
                  handleProductFieldChange("battery", event.target.value)
                }
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900"
                placeholder="18 hours"
              />
            </label>
            <label className="block text-sm font-semibold text-slate-700">
              Display
              <input
                value={productForm.display}
                onChange={(event) =>
                  handleProductFieldChange("display", event.target.value)
                }
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900"
                placeholder='6.7" OLED'
              />
            </label>
            <label className="block text-sm font-semibold text-slate-700">
              Storage
              <input
                value={productForm.storage}
                onChange={(event) =>
                  handleProductFieldChange("storage", event.target.value)
                }
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900"
                placeholder="256GB"
              />
            </label>
          </div>

          <div className="md:col-span-2">
            <button
              type="submit"
              disabled={submittingProduct}
              className="rounded-full bg-emerald-700 px-6 py-3 text-sm font-bold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {submittingProduct ? "Publishing..." : "Publish product"}
            </button>
          </div>
        </form>
      </section>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-3xl bg-white p-5 shadow-sm">
          <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
            Orders
          </p>
          <p className="mt-2 text-3xl font-extrabold text-slate-950">
            {stats.totalOrders}
          </p>
        </div>
        <div className="rounded-3xl bg-white p-5 shadow-sm">
          <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
            Revenue
          </p>
          <p className="mt-2 text-3xl font-extrabold text-emerald-700">
            ${stats.totalRevenue.toFixed(2)}
          </p>
        </div>
        <div className="rounded-3xl bg-white p-5 shadow-sm">
          <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
            Open Orders
          </p>
          <p className="mt-2 text-3xl font-extrabold text-slate-950">
            {stats.activeOrders}
          </p>
        </div>
      </div>

      {loading && <p className="rounded-2xl bg-white p-6">Loading orders...</p>}
      {error && (
        <p className="rounded-2xl bg-rose-50 p-6 text-rose-700">{error}</p>
      )}

      {!loading && !error && orders.length === 0 && (
        <div className="rounded-3xl bg-white p-8 text-slate-600 shadow-sm">
          No orders yet.
        </div>
      )}

      <div className="space-y-5">
        {orders.map((order) => {
          const customerName =
            order.userId?.name || order.userId?.email || "Guest customer";
          const customerRole = order.userId?.role || "customer";

          return (
            <section
              key={order._id}
              className="rounded-3xl bg-white p-6 shadow-sm"
            >
              <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-700">
                    {order.orderId}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    {customerName} · {customerRole}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
                  <span>{new Date(order.createdAt).toLocaleString()}</span>
                  <span className="rounded-full bg-emerald-50 px-3 py-1 font-bold uppercase text-emerald-700">
                    {order.status}
                  </span>
                </div>
              </div>

              <div className="mt-5 grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
                <div className="space-y-3">
                  {order.items.map((item) => (
                    <article
                      key={`${order._id}-${item.productId}`}
                      className="flex items-center gap-4 rounded-2xl bg-surface-container-low p-4"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-16 w-16 rounded-xl object-cover"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold">{item.name}</h3>
                        <p className="text-sm text-slate-500">
                          Qty: {item.quantity}
                        </p>
                      </div>
                      <p className="font-bold text-emerald-700">
                        ${Number(item.lineTotal || 0).toFixed(2)}
                      </p>
                    </article>
                  ))}
                </div>

                <div className="rounded-3xl bg-slate-50 p-5">
                  <div className="space-y-3 text-sm text-slate-600">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span className="font-semibold text-slate-900">
                        ${Number(order.subtotal || 0).toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Tax</span>
                      <span className="font-semibold text-slate-900">
                        ${Number(order.tax || 0).toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between border-t border-slate-200 pt-3 text-base font-bold text-slate-900">
                      <span>Total</span>
                      <span>${Number(order.total || 0).toFixed(2)}</span>
                    </div>
                  </div>

                  <label className="mt-5 block text-sm font-semibold text-slate-700">
                    Update status
                    <select
                      value={order.status}
                      onChange={(event) =>
                        handleStatusChange(order.orderId, event.target.value)
                      }
                      disabled={updatingOrderId === order.orderId}
                      className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900"
                    >
                      {ORDER_STATUSES.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

export default AdminOrdersPage;
