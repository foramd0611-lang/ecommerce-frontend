import { Link } from "react-router-dom";
import { useState } from "react";
import { useShop } from "../context/ShopContext";

const mobileCategories = [
  "All Gadgets",
  "Watch",
  "Earbuds",
  "Mouse",
  "Decoration",
  "Smart Home",
];

const valueProps = [
  {
    icon: "local_shipping",
    title: "Expedited Delivery",
    description:
      "Global carbon-neutral shipping on all orders over $150. Tracked from our door to yours.",
    iconClassName: "bg-emerald-50 text-emerald-700",
  },
  {
    icon: "verified_user",
    title: "Premium Protection",
    description:
      "Extended 2-year warranty included on every curated tech piece we sell. Peace of mind guaranteed.",
    iconClassName: "bg-violet-50 text-violet-700",
  },
  {
    icon: "support_agent",
    title: "Expert Support",
    description:
      "Speak to a human technology specialist 24/7. No bots, just curated advice for your setup.",
    iconClassName: "bg-amber-50 text-amber-700",
  },
];

const desktopFeatureCards = [
  {
    key: "watch",
    badge: "NEW",
    title: "Vector Smart Watch",
    description: "Precision crafted for daily performance.",
    price: 349,
    productIndex: 0,
  },
  {
    key: "speaker",
    badge: "",
    title: "Ambient Speaker",
    description: "Lossless audio meets timeless design.",
    price: 189,
    productIndex: 1,
  },
  {
    key: "tablet",
    badge: "SALE",
    title: "Canvas Pro Tablet",
    description: "The ultimate tool for modern creators.",
    price: 749,
    originalPrice: 899,
    productIndex: 2,
  },
  {
    key: "laptop",
    badge: "",
    title: "TechCurator Laptop",
    description: "Power and portability without compromise.",
    price: 1299,
    productIndex: 3,
  },
];

const desktopMetrics = [
  "Premium editorial store",
  "Hand-picked arrivals",
  "Fast shipping",
];

function HomePage() {
  const { products, addToCart } = useShop();
  const [addingId, setAddingId] = useState("");

  const featuredProducts = desktopFeatureCards
    .map((card) => {
      const product = products[card.productIndex];
      if (!product) {
        return null;
      }

      return {
        ...card,
        product,
      };
    })
    .filter(Boolean);

  const latestProducts = products.slice(0, 4);
  const bestSellingProducts = products.slice(0, 2);

  const handleAddToCart = async (productId) => {
    try {
      setAddingId(productId);
      await addToCart(productId, 1);
    } finally {
      setAddingId("");
    }
  };

  return (
    <div className="w-full overflow-hidden">
      <section className="hidden md:block">
        <div className="mx-auto max-w-360 px-4 pt-10 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 py-8 lg:grid-cols-[1.03fr_0.97fr] lg:py-14">
            <div className="relative z-10 max-w-2xl">
              <span className="inline-flex rounded-full bg-emerald-100 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-emerald-700">
                Premium editorial store
              </span>

              <h1 className="mt-6 font-['Plus_Jakarta_Sans'] text-[clamp(3.6rem,5vw,5.8rem)] font-extrabold leading-[0.95] tracking-[-0.05em] text-slate-950">
                Gadgets you&apos;ll{" "}
                <span className="italic text-emerald-700">love</span>.
                <br />
                Prices you&apos;ll{" "}
                <span className="text-violet-600">trust</span>.
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
                The Digital Curator brings you a hand-picked selection of the
                world&apos;s most innovative technology, designed for modern
                living.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/shop"
                  className="rounded-full bg-emerald-600 px-8 py-4 font-['Plus_Jakarta_Sans'] text-base font-semibold text-white shadow-[0_12px_40px_rgba(34,197,94,0.28)] transition hover:-translate-y-0.5 hover:bg-emerald-700"
                >
                  Shop Collections
                </Link>
                <Link
                  to="/shop"
                  className="rounded-full border border-slate-200 bg-white px-8 py-4 font-['Plus_Jakarta_Sans'] text-base font-semibold text-slate-900 transition hover:border-slate-300 hover:bg-slate-50"
                >
                  Explore Curation
                </Link>
              </div>

              <div className="mt-10 flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                {desktopMetrics.map((metric) => (
                  <span
                    key={metric}
                    className="rounded-full border border-slate-200 bg-white px-4 py-2 shadow-sm"
                  >
                    {metric}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative flex min-h-155 items-center justify-center">
              <div className="absolute right-4 top-10 h-130 w-107.5 rounded-[3rem] bg-[#111214] shadow-[0_30px_70px_rgba(17,18,20,0.25)]">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCjVrJh3zvYsR4HS9KQ7N2lH23oo5ZXNqVc68TfIdZjUDtdwCNVYLWDCB3X9_9uaeD82af5CIZwq0IJZwmkYrywjrSKQSIllfKg7aQ9FaxwlNvwAr8U2GVomc6zSXBe2btbPNkLAMKpxMmW-ycJoQoMnjWz9PhmlURheiWQc2KNQh17JHQ8hVL7HrNxgw4brv-SeqYr0muehEfcCF0aT8zH52haU7rT750cWXa0u5w7CFuGHFZOVJ7Cjze4IpTIKnoas8SgwHbsihM"
                  alt="Luxury smartphone"
                  className="h-full w-full rounded-[3rem] object-cover p-10"
                />
              </div>

              <div className="absolute left-0 top-1/2 z-10 w-64 -translate-y-1/2 rounded-[1.9rem] bg-white p-6 shadow-[0_20px_40px_rgba(15,23,42,0.15)]">
                <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
                  <span className="material-symbols-outlined text-[22px]">
                    auto_awesome
                  </span>
                </div>
                <h3 className="font-['Plus_Jakarta_Sans'] text-xl font-bold text-slate-950">
                  Expert Curated
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Every device tested by our global editorial team.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="hidden md:block">
        <div className="mx-auto max-w-360 px-4 pb-12 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
            <article className="relative flex min-h-90 overflow-hidden rounded-4xl bg-[#222a3d] p-10 shadow-[0_18px_60px_rgba(15,23,42,0.12)]">
              <div className="relative z-10 flex w-full flex-col justify-between lg:max-w-[44%]">
                <div>
                  <div className="mb-4 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-orange-200">
                    <span className="material-symbols-outlined text-[18px] text-orange-300">
                      bolt
                    </span>
                    Flash sale ends soon
                  </div>
                  <h2 className="max-w-xs font-['Plus_Jakarta_Sans'] text-4xl font-extrabold leading-[1.02] text-white">
                    The Audio Masterclass
                  </h2>
                  <p className="mt-4 max-w-md text-base leading-7 text-slate-300">
                    Save up to 40% on professional-grade wireless audio through
                    the weekend.
                  </p>
                </div>

                <Link
                  to="/shop"
                  className="mt-8 inline-flex w-fit rounded-full bg-emerald-600 px-8 py-4 font-['Plus_Jakarta_Sans'] text-sm font-semibold text-white transition hover:bg-emerald-700"
                >
                  Shop The Sale
                </Link>
              </div>

              <div className="absolute inset-y-0 right-0 w-[58%]">
                <img
                  src={products[1]?.image}
                  alt={products[1]?.name || "Audio product"}
                  className="h-full w-full object-cover object-center opacity-75 mix-blend-screen"
                />
              </div>
            </article>

            <div className="grid gap-6">
              <article className="rounded-[2.25rem] bg-[#fde7de] p-8 shadow-[0_18px_60px_rgba(15,23,42,0.08)]">
                <h3 className="font-['Plus_Jakarta_Sans'] text-2xl font-bold text-[#7e3e25]">
                  Smart Home Bundle
                </h3>
                <p className="mt-3 max-w-xs text-sm leading-6 text-[#a06852]">
                  Starter kits now available with free setup assistance.
                </p>
                <div className="mt-8 flex items-end justify-between">
                  <span className="text-3xl font-semibold text-slate-900">
                    $299
                  </span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#c56f52] shadow-sm">
                    <span className="material-symbols-outlined text-[20px]">
                      arrow_forward
                    </span>
                  </span>
                </div>
              </article>

              <article className="rounded-[2.25rem] bg-[#e4d6ff] p-8 shadow-[0_18px_60px_rgba(15,23,42,0.08)]">
                <h3 className="font-['Plus_Jakarta_Sans'] text-2xl font-bold text-[#2a1d55]">
                  New Arrivals
                </h3>
                <p className="mt-3 max-w-xs text-sm leading-6 text-[#6b5aa0]">
                  Wearables that define your personal style.
                </p>
                <div className="mt-8 flex items-end justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-slate-700">
                    Explore Latest
                  </span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-violet-600 shadow-sm">
                    <span className="material-symbols-outlined text-[20px]">
                      trending_up
                    </span>
                  </span>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="hidden bg-[#eef2ff] py-20 md:block">
        <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <h2 className="font-['Plus_Jakarta_Sans'] text-4xl font-extrabold tracking-tight text-slate-950">
                Featured Gadgets
              </h2>
              <p className="mt-2 text-slate-500">
                The absolute essentials for your digital lifestyle.
              </p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-200/80 text-slate-700 transition hover:bg-slate-300"
                aria-label="Previous featured products"
              >
                <span className="material-symbols-outlined">chevron_left</span>
              </button>
              <button
                type="button"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-200/80 text-slate-700 transition hover:bg-slate-300"
                aria-label="Next featured products"
              >
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {featuredProducts.map((card) => (
              <article
                key={card.key}
                className="group rounded-4xl bg-white p-4 shadow-[0_18px_50px_rgba(15,23,42,0.06)] transition hover:-translate-y-1 hover:shadow-[0_24px_70px_rgba(15,23,42,0.1)]"
              >
                <Link
                  to={`/products/${card.product.id}`}
                  className="relative block overflow-hidden rounded-3xl bg-slate-100"
                >
                  <img
                    src={card.product.image}
                    alt={card.title}
                    className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  {card.badge ? (
                    <span className="absolute left-4 top-4 rounded-full bg-[#0b7d3b] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white">
                      {card.badge}
                    </span>
                  ) : null}
                </Link>

                <div className="px-1 pb-1 pt-4">
                  <h3 className="font-['Plus_Jakarta_Sans'] text-lg font-bold text-slate-950">
                    {card.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    {card.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between gap-4">
                    <div>
                      {card.originalPrice ? (
                        <span className="block text-xs text-slate-400 line-through">
                          ${card.originalPrice}
                        </span>
                      ) : null}
                      <span className="text-2xl font-semibold text-emerald-700">
                        ${card.price.toLocaleString()}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAddToCart(card.product.id)}
                      disabled={addingId === card.product.id}
                      className="flex h-11 w-11 items-center justify-center rounded-full bg-[#dbe5ff] text-slate-700 transition hover:bg-emerald-600 hover:text-white disabled:cursor-not-allowed disabled:opacity-70"
                      aria-label={`Add ${card.title} to cart`}
                    >
                      <span className="material-symbols-outlined text-[20px]">
                        shopping_cart
                      </span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="hidden md:block bg-white py-20">
        <div className="mx-auto grid max-w-360 gap-10 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
          {valueProps.map((item) => (
            <article key={item.title} className="text-center">
              <div
                className={`mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full ${item.iconClassName}`}
              >
                <span className="material-symbols-outlined text-[26px]">
                  {item.icon}
                </span>
              </div>
              <h3 className="font-['Plus_Jakarta_Sans'] text-xl font-bold text-slate-950">
                {item.title}
              </h3>
              <p className="mx-auto mt-3 max-w-sm text-sm leading-7 text-slate-500">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <footer className="hidden border-t border-slate-200 bg-white md:block">
        <div className="mx-auto grid max-w-360 gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.4fr_repeat(4,minmax(0,1fr))] lg:px-8">
          <div>
            <h2 className="font-['Plus_Jakarta_Sans'] text-2xl font-bold text-slate-950">
              TechCurator
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-7 text-slate-500">
              Elevating the way you interact with technology through intentional
              design and uncompromising quality.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-emerald-600 hover:text-white"
                aria-label="Social link"
              >
                <span className="material-symbols-outlined text-[18px]">
                  public
                </span>
              </a>
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-emerald-600 hover:text-white"
                aria-label="Email link"
              >
                <span className="material-symbols-outlined text-[18px]">
                  alternate_email
                </span>
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-['Plus_Jakarta_Sans'] text-sm font-bold text-slate-950">
              Shop
            </h3>
            <ul className="mt-6 space-y-4 text-sm text-slate-500">
              <li>
                <Link to="/shop" className="transition hover:text-emerald-700">
                  Laptops
                </Link>
              </li>
              <li>
                <Link to="/shop" className="transition hover:text-emerald-700">
                  Smart Home
                </Link>
              </li>
              <li>
                <Link to="/shop" className="transition hover:text-emerald-700">
                  Audio
                </Link>
              </li>
              <li>
                <Link to="/shop" className="transition hover:text-emerald-700">
                  Store Locator
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-['Plus_Jakarta_Sans'] text-sm font-bold text-slate-950">
              Policies
            </h3>
            <ul className="mt-6 space-y-4 text-sm text-slate-500">
              <li>Shipping Policy</li>
              <li>Returns</li>
              <li>Privacy</li>
              <li>Terms of Service</li>
            </ul>
          </div>

          <div>
            <h3 className="font-['Plus_Jakarta_Sans'] text-sm font-bold text-slate-950">
              Company
            </h3>
            <ul className="mt-6 space-y-4 text-sm text-slate-500">
              <li>About Us</li>
              <li>Sustainability</li>
              <li>Contact Support</li>
            </ul>
          </div>

          <div>
            <h3 className="font-['Plus_Jakarta_Sans'] text-sm font-bold text-slate-950">
              Updates
            </h3>
            <p className="mt-6 text-sm leading-7 text-slate-500">
              Subscribe for curated tech drops and exclusive editorial content.
            </p>
            <div className="mt-4 flex items-center gap-2 rounded-2xl bg-slate-100 px-4 py-3">
              <input
                type="email"
                placeholder="Email address"
                className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
              />
              <button
                type="button"
                className="text-emerald-600 transition hover:text-emerald-700"
                aria-label="Submit newsletter email"
              >
                <span className="material-symbols-outlined text-[20px]">
                  send
                </span>
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-200">
          <div className="mx-auto flex max-w-360 flex-col gap-4 px-4 py-8 text-xs text-slate-400 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
            <span>
              © 2024 TechCurator Editorial Store. All rights reserved.
            </span>
            <div className="flex flex-wrap gap-3">
              <span>Made for digital excellence</span>
              <span className="text-slate-300">|</span>
              <span>Sustainability commitment 100%</span>
            </div>
          </div>
        </div>
      </footer>

      <section className="px-4 pb-24 pt-4 md:hidden">
        <div className="space-y-6">
          <article className="relative overflow-hidden rounded-4xl bg-[#11151c] p-5 text-white shadow-[0_20px_60px_rgba(15,23,42,0.15)]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(34,197,94,0.25),transparent_40%),radial-gradient(circle_at_20%_0%,rgba(139,92,246,0.18),transparent_32%)]" />
            <div className="relative z-10 flex min-h-68.75 flex-col justify-end">
              <span className="mb-3 inline-flex w-fit rounded-full bg-emerald-500 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-white">
                New arrival
              </span>
              <h2 className="max-w-[12ch] font-['Plus_Jakarta_Sans'] text-[2.4rem] font-extrabold leading-[0.95] tracking-[-0.05em]">
                Gadgets you&apos;ll love. Prices you&apos;ll trust.
              </h2>
              <p className="mt-4 max-w-xs text-sm leading-6 text-slate-300">
                The Digital Curator brings you a hand-picked selection of the
                world&apos;s most innovative technology.
              </p>
              <Link
                to="/shop"
                className="mt-6 inline-flex w-fit rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-white"
              >
                Explore Collection
              </Link>
            </div>
            <div className="absolute -right-6 -top-2 h-44 w-32 rotate-[8deg] rounded-4xl border border-white/10 bg-linear-to-b from-[#232a39] to-[#0b0d12] p-2 shadow-[0_12px_30px_rgba(0,0,0,0.35)]">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCjVrJh3zvYsR4HS9KQ7N2lH23oo5ZXNqVc68TfIdZjUDtdwCNVYLWDCB3X9_9uaeD82af5CIZwq0IJZwmkYrywjrSKQSIllfKg7aQ9FaxwlNvwAr8U2GVomc6zSXBe2btbPNkLAMKpxMmW-ycJoQoMnjWz9PhmlURheiWQc2KNQh17JHQ8hVL7HrNxgw4brv-SeqYr0muehEfcCF0aT8zH52haU7rT750cWXa0u5w7CFuGHFZOVJ7Cjze4IpTIKnoas8SgwHbsihM"
                alt="Hero phone"
                className="h-full w-full rounded-[1.7rem] object-cover"
              />
            </div>
          </article>

          <div className="flex gap-3 overflow-x-auto pb-1 hide-scrollbar">
            {mobileCategories.map((category, index) => (
              <button
                key={category}
                type="button"
                className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition ${
                  index === 0
                    ? "bg-emerald-600 text-white"
                    : "bg-slate-100 text-slate-500"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid gap-4">
            <article className="relative overflow-hidden rounded-[1.75rem] bg-[#f6f8ff] p-5 shadow-[0_16px_40px_rgba(15,23,42,0.08)]">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-slate-400">
                Curated selection
              </p>
              <h3 className="mt-2 max-w-[10ch] font-['Plus_Jakarta_Sans'] text-2xl font-bold leading-[1.05] text-slate-950">
                Best products AirPods
              </h3>
              <button
                type="button"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-slate-900"
              >
                Shop Now
                <span className="material-symbols-outlined text-[18px]">
                  arrow_forward
                </span>
              </button>
              <img
                src={products[1]?.image}
                alt={products[1]?.name || "Audio product"}
                className="absolute -right-3 top-1/2 h-28 w-28 -translate-y-1/2 object-contain"
              />
            </article>

            <article className="relative overflow-hidden rounded-[1.75rem] bg-[#f4ecff] p-5 shadow-[0_16px_40px_rgba(15,23,42,0.08)]">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-violet-500">
                Flash sale
              </p>
              <h3 className="mt-2 max-w-[11ch] font-['Plus_Jakarta_Sans'] text-2xl font-bold leading-[1.05] text-slate-950">
                20% discounts Apple Watch
              </h3>
              <button
                type="button"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-slate-900"
              >
                Claim Offer
                <span className="material-symbols-outlined text-[18px]">
                  arrow_forward
                </span>
              </button>
              <img
                src={products[0]?.image}
                alt={products[0]?.name || "Watch"}
                className="absolute -right-3 top-1/2 h-28 w-28 -translate-y-1/2 object-contain"
              />
            </article>
          </div>

          <section className="pt-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-['Plus_Jakarta_Sans'] text-2xl font-extrabold text-slate-950">
                Latest Arrivals
              </h3>
              <Link
                to="/shop"
                className="text-sm font-semibold text-emerald-700"
              >
                View All
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {latestProducts.map((product, index) => (
                <article key={product.id} className="group">
                  <Link
                    to={`/products/${product.id}`}
                    className="relative block overflow-hidden rounded-3xl bg-[#eef2ff] p-2 shadow-[0_12px_30px_rgba(15,23,42,0.07)]"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-32 w-full rounded-[1.25rem] object-cover transition duration-500 group-hover:scale-[1.03]"
                    />
                    <button
                      type="button"
                      className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-slate-400 shadow-sm"
                      aria-label={`Favorite ${product.name}`}
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        favorite
                      </span>
                    </button>
                  </Link>
                  <h4 className="mt-3 line-clamp-1 text-sm font-medium text-slate-700">
                    {product.name}
                  </h4>
                  <p className="mt-1 text-xs text-slate-400">
                    {product.category}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-emerald-700">
                    ${Number(product.price).toLocaleString()}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="pt-4">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-['Plus_Jakarta_Sans'] text-2xl font-extrabold text-slate-950">
                Best Selling
              </h3>
              <Link
                to="/shop"
                className="text-sm font-semibold text-emerald-700"
              >
                Explore All
              </Link>
            </div>
            <div className="space-y-4">
              {bestSellingProducts.map((product) => (
                <article
                  key={product.id}
                  className="flex gap-4 rounded-[1.75rem] bg-white p-4 shadow-[0_14px_34px_rgba(15,23,42,0.07)]"
                >
                  <Link
                    to={`/products/${product.id}`}
                    className="h-24 w-24 shrink-0 overflow-hidden rounded-[1.25rem] bg-[#eef2ff]"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col justify-center">
                    <div className="mb-1 flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.18em] text-amber-500">
                      <span className="material-symbols-outlined text-[14px]">
                        star
                      </span>
                      Top rated
                    </div>
                    <h4 className="font-['Plus_Jakarta_Sans'] text-base font-bold text-slate-950">
                      {product.name}
                    </h4>
                    <div className="mt-3 flex items-center justify-between gap-3">
                      <p className="font-semibold text-emerald-700">
                        ${Number(product.price).toLocaleString()}
                      </p>
                      <button
                        type="button"
                        onClick={() => handleAddToCart(product.id)}
                        disabled={addingId === product.id}
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-600 text-white disabled:opacity-70"
                        aria-label={`Add ${product.name} to cart`}
                      >
                        <span className="material-symbols-outlined text-[20px]">
                          add_shopping_cart
                        </span>
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="grid gap-4 pt-2">
            {valueProps.map((item) => (
              <article
                key={item.title}
                className="rounded-3xl bg-white p-6 text-center shadow-[0_12px_30px_rgba(15,23,42,0.06)]"
              >
                <div
                  className={`mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full ${item.iconClassName}`}
                >
                  <span className="material-symbols-outlined text-[22px]">
                    {item.icon}
                  </span>
                </div>
                <h3 className="font-['Plus_Jakarta_Sans'] text-base font-bold text-slate-950">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-6 text-slate-500">
                  {item.description}
                </p>
              </article>
            ))}
          </section>

          <section className="rounded-4xl bg-[#101722] p-6 text-white shadow-[0_20px_55px_rgba(15,23,42,0.16)]">
            <h3 className="font-['Plus_Jakarta_Sans'] text-3xl font-extrabold">
              Join Newsletter
            </h3>
            <p className="mt-3 max-w-sm text-sm leading-6 text-slate-400">
              Get early access to exclusive offers and curator picks directly in
              your inbox.
            </p>
            <div className="mt-5 rounded-full bg-slate-800 px-4 py-3 text-sm text-slate-400">
              Your email address
            </div>
            <button
              type="button"
              className="mt-4 w-full rounded-full bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-white"
            >
              Get Updates
            </button>
          </section>

          <footer className="space-y-8 border-t border-slate-200 pt-10">
            <div>
              <h2 className="font-['Plus_Jakarta_Sans'] text-3xl font-bold text-slate-950">
                Gocart
              </h2>
              <p className="mt-3 max-w-xs text-sm leading-7 text-slate-500">
                Redefining the digital shopping experience through curated
                technology and minimalist design.
              </p>
              <div className="mt-5 flex gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600">
                  <span className="material-symbols-outlined text-[18px]">
                    public
                  </span>
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600">
                  <span className="material-symbols-outlined text-[18px]">
                    alternate_email
                  </span>
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600">
                  <span className="material-symbols-outlined text-[18px]">
                    share
                  </span>
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 text-sm">
              <div>
                <h4 className="font-semibold text-slate-950">Products</h4>
                <ul className="mt-4 space-y-3 text-slate-500">
                  <li>New Arrivals</li>
                  <li>Best Sellers</li>
                  <li>Offers</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-slate-950">Website?</h4>
                <ul className="mt-4 space-y-3 text-slate-500">
                  <li>About Us</li>
                  <li>Privacy Policy</li>
                  <li>Terms</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-slate-950">Contact</h4>
                <ul className="mt-4 space-y-3 text-slate-500">
                  <li>Support</li>
                  <li>WhatsApp</li>
                  <li>Email</li>
                </ul>
              </div>
            </div>

            <div className="border-t border-slate-200 pt-6 text-xs text-slate-500">
              © 2024 Gocart Electronics. Crafted for Tech Curators.
            </div>
          </footer>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
