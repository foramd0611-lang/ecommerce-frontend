import { Link, useParams } from "react-router-dom";
import { useState } from "react";
import { useShop } from "../context/ShopContext";

function ProductDetailsPage() {
  const { productId } = useParams();
  const { products, addToCart } = useShop();
  const [adding, setAdding] = useState(false);

  const product = products.find((item) => item.id === productId);

  if (!product) {
    return (
      <div className="rounded-3xl bg-white p-8">
        <h1 className="text-2xl font-bold">Product not found</h1>
        <Link
          to="/shop"
          className="mt-4 inline-block text-emerald-700 hover:text-emerald-800"
        >
          Back to shop
        </Link>
      </div>
    );
  }

  const handleAdd = async () => {
    try {
      setAdding(true);
      await addToCart(product.id);
    } finally {
      setAdding(false);
    }
  };

  return (
    <div className="space-y-10 pb-28">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <div className="overflow-hidden rounded-3xl bg-surface-container-low">
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="grid grid-cols-3 gap-4">
            {[1, 2, 3].map((entry) => (
              <div
                key={entry}
                className="overflow-hidden rounded-2xl bg-surface-container-low"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="aspect-square h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-white p-7 lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
            New Generation 2024
          </p>
          <h1 className="mt-2 font-['Plus_Jakarta_Sans'] text-4xl font-extrabold leading-tight">
            {product.name}
          </h1>
          <p className="mt-4 text-slate-600">{product.description}</p>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-emerald-50 p-4 text-sm text-emerald-900">
              <p className="text-xs uppercase tracking-wide text-emerald-700">
                Processor
              </p>
              <p className="mt-1 font-semibold">{product.specs.processor}</p>
            </div>
            <div className="rounded-2xl bg-emerald-50 p-4 text-sm text-emerald-900">
              <p className="text-xs uppercase tracking-wide text-emerald-700">
                Battery
              </p>
              <p className="mt-1 font-semibold">{product.specs.battery}</p>
            </div>
            <div className="rounded-2xl bg-emerald-50 p-4 text-sm text-emerald-900">
              <p className="text-xs uppercase tracking-wide text-emerald-700">
                Display
              </p>
              <p className="mt-1 font-semibold">{product.specs.display}</p>
            </div>
            <div className="rounded-2xl bg-emerald-50 p-4 text-sm text-emerald-900">
              <p className="text-xs uppercase tracking-wide text-emerald-700">
                Storage
              </p>
              <p className="mt-1 font-semibold">{product.specs.storage}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 z-40 w-full border-t border-zinc-100 bg-white/90 px-6 py-5 backdrop-blur-lg">
        <div className="app-shell flex items-center justify-between gap-4 p-0">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-500">
              {product.name}
            </p>
            <p className="text-2xl font-extrabold text-emerald-700">
              ${product.price.toFixed(2)}
            </p>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            disabled={adding}
            className="rounded-full bg-linear-to-r from-emerald-700 to-emerald-500 px-7 py-3 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-70"
          >
            {adding ? "Adding..." : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetailsPage;
