import { Link, NavLink } from "react-router-dom";
import { useShop } from "../context/ShopContext";

const activeLink = ({ isActive }) =>
  `text-sm font-medium transition-colors ${
    isActive ? "text-primary" : "text-slate-500 hover:text-slate-900"
  }`;

function Navbar() {
  const { cartCount, isAuthenticated, currentUser, logout, isAdmin } =
    useShop();
  const profileLink = isAuthenticated ? "/orders" : "/login";

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/85 backdrop-blur-2xl">
      <div className="mx-auto flex w-full max-w-360 items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="font-['Plus_Jakarta_Sans'] text-xl font-extrabold tracking-tight text-slate-950 sm:text-2xl"
        >
          Gocart
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          <NavLink to="/shop" className={activeLink}>
            Shop
          </NavLink>
          {isAdmin && (
            <NavLink to="/admin/orders" className={activeLink}>
              Admin
            </NavLink>
          )}
          <Link
            to="/shop"
            className="hidden w-44 rounded-full bg-slate-100 px-5 py-2 text-sm text-slate-500 transition focus:outline-none focus:ring-2 focus:ring-primary/30 lg:block"
          >
            Search gadgets...
          </Link>

          <Link
            to="/cart"
            className="relative rounded-full p-2 text-slate-800 transition hover:bg-slate-100"
            aria-label="View cart"
          >
            <span className="material-symbols-outlined text-[20px]">
              shopping_cart
            </span>
            {cartCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </Link>

          <Link
            to={profileLink}
            className="rounded-full p-2 text-slate-800 transition hover:bg-slate-100"
            aria-label={isAuthenticated ? "View orders" : "Login"}
          >
            <span className="material-symbols-outlined text-[20px]">
              person
            </span>
          </Link>

          {isAuthenticated && (
            <button
              type="button"
              onClick={logout}
              className="hidden rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 lg:inline-flex"
            >
              Logout
            </button>
          )}
        </div>
      </div>

      <nav
        className={`grid ${isAdmin ? "grid-cols-4" : "grid-cols-3"} gap-2 border-t border-slate-200 bg-white px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500 md:hidden`}
      >
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `flex flex-col items-center gap-1 rounded-2xl px-3 py-2 transition ${
              isActive ? "bg-emerald-50 text-emerald-700" : "hover:bg-slate-50"
            }`
          }
        >
          <span className="material-symbols-outlined text-[20px]">home</span>
          <span>Home</span>
        </NavLink>
        <NavLink
          to="/shop"
          className={({ isActive }) =>
            `flex flex-col items-center gap-1 rounded-2xl px-3 py-2 transition ${
              isActive ? "bg-emerald-50 text-emerald-700" : "hover:bg-slate-50"
            }`
          }
        >
          <span className="material-symbols-outlined text-[20px]">
            shopping_bag
          </span>
          <span>Shop</span>
        </NavLink>
        {isAdmin && (
          <NavLink
            to="/admin/orders"
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 rounded-2xl px-3 py-2 transition ${
                isActive
                  ? "bg-emerald-50 text-emerald-700"
                  : "hover:bg-slate-50"
              }`
            }
          >
            <span className="material-symbols-outlined text-[20px]">
              admin_panel_settings
            </span>
            <span>Admin</span>
          </NavLink>
        )}
        <NavLink
          to={profileLink}
          className={({ isActive }) =>
            `flex flex-col items-center gap-1 rounded-2xl px-3 py-2 transition ${
              isActive ? "bg-emerald-50 text-emerald-700" : "hover:bg-slate-50"
            }`
          }
        >
          <span className="material-symbols-outlined text-[20px]">person</span>
          <span>
            {isAuthenticated ? currentUser?.name || "Profile" : "Login"}
          </span>
        </NavLink>
      </nav>
    </header>
  );
}

export default Navbar;
