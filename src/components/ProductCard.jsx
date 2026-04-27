import { Link } from "react-router-dom";
import { useState } from "react";
import { useShop } from "../context/ShopContext";

function ProductCard({ product }) {
  const { addToCart } = useShop();
  const [adding, setAdding] = useState(false);

  const handleAdd = async () => {
    try {
      setAdding(true);
      await addToCart(product.id, 1);
    } finally {
      setAdding(false);
    }
  };

  return (
    <article className="group overflow-hidden rounded-4xl bg-surface-container-low p-5 transition duration-300 hover:scale-[1.02] hover:bg-surface-container-high">
      <Link
        to={`/products/${product.id}`}
        className="block overflow-hidden rounded-2xl bg-white/50"
      >
        <img
          src={product.image}
          alt={product.name}
          className="h-56 w-full object-cover transition duration-500 group-hover:scale-110"
        />
      </Link>

      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold">{product.name}</h3>
          <p className="text-sm text-slate-500">{product.category}</p>
        </div>
        <span className="text-lg font-bold text-emerald-700">
          ${product.price.toFixed(2)}
        </span>
      </div>

      <button
        type="button"
        onClick={handleAdd}
        disabled={adding}
        className="mt-4 w-full rounded-full bg-linear-to-r from-emerald-700 to-emerald-500 px-4 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-70"
      >
        {adding ? "Adding..." : "Add to Cart"}
      </button>
    </article>
  );
}

export default ProductCard;
