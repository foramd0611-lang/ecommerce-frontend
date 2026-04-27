import { useMemo, useState } from "react";
import ProductCard from "../components/ProductCard";
import { useShop } from "../context/ShopContext";

function ShopPage() {
  const { products, loading, error } = useShop();
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = useMemo(
    () => ["All", ...new Set(products.map((product) => product.category))],
    [products],
  );

  const visibleProducts =
    activeCategory === "All"
      ? products
      : products.filter((product) => product.category === activeCategory);

  return (
    <div className="space-y-7 pb-10">
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
            Curated Excellence
          </p>
          <h1 className="mt-2 font-['Plus_Jakarta_Sans'] text-4xl font-extrabold leading-tight md:text-5xl">
            The Future of NeoMint Gadgetry
          </h1>
        </div>
        <div className="rounded-full bg-surface-container-low px-6 py-3 text-sm font-semibold text-slate-600">
          Newest Arrivals
        </div>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-2">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActiveCategory(category)}
            className={`whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold transition ${
              activeCategory === category
                ? "bg-emerald-700 text-white"
                : "bg-surface-container-high text-slate-600 hover:bg-surface-container-highest hover:text-emerald-700"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {loading && (
        <p className="rounded-2xl bg-white p-6 text-slate-600">
          Loading products...
        </p>
      )}
      {error && (
        <p className="rounded-2xl bg-rose-50 p-6 text-rose-700">{error}</p>
      )}

      {!loading && !error && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default ShopPage;
