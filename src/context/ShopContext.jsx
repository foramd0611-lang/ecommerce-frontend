import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { api } from "../lib/api";

const CART_KEY = "gocart_cart";
const TOKEN_KEY = "gocart_token";
const USER_KEY = "gocart_user";

const TAX_RATE = 0.08;

const PRODUCT_CATALOG = [
  {
    id: "prod-001",
    name: "Vision Tab Pro Max",
    category: "Tablets",
    price: 1299,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBtnYmEjOsZt8Top-e5SrjtBpF7dqQpQZdmczTbWDyVb61xjmwZUu9fmNZdcr5wBCNO2ECM4eJ_xmPaiP_oH-BJMaVt1z3Td_cCFVljYYzkNfrENzjxg8udQM2ja8_l0K44s8mhwaLFRNsWqRafXXCmi1_RMNQr_ZTn55YXg7LFTtEU5z4pU6I7xslBdWPqq0H5F4HSKWLMGCM4nVAxynI1k0qQaowrD3pVTW7Mous61QeNHntmBBP1KxJFG40NSbiqb8SLPjt8xx0",
    description:
      "Liquid Retina XDR tablet with premium build, pro-grade performance, and all-day battery.",
    specs: {
      processor: "M3 Ultra Chip",
      battery: "22 Hours",
      display: '14" XDR OLED',
      storage: "256GB",
    },
    rating: 4.9,
    reviews: 128,
  },
  {
    id: "prod-002",
    name: "SonicFlow Wireless",
    category: "Audio",
    price: 299,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCSnBw8Nl4OumM5OlkbXSF3rU7kVXaksYEtps4DcU9Sdl_hsXcdSwwYtACGhlANhVNHdYh3DLO0MhhDCnLFmBA9og604joLiFrSni7c07xuwX36Ypu16edqOAj3B-B0Z7OHeM2AfOkL8Gw6oN3gfU6PqqObfa0IgDXrRb25pUUHV18EqCLy5VNv7DP2KBejZz-gm69epJbBqHf92RtMpyga-ynPSBoJuqp-JB_4aTFVQRfyuJ17ZuW3tpILVBAdUiogtHDh-EFMhdw",
    description:
      "Adaptive noise-canceling headphones with cinematic spatial sound and low-latency mode.",
    specs: {
      processor: "Neural Audio Engine",
      battery: "40 Hours",
      display: "LED touch controls",
      storage: "Bluetooth 5.3",
    },
    rating: 4.8,
    reviews: 189,
  },
  {
    id: "prod-003",
    name: "Cura Watch v2",
    category: "Wearables",
    price: 399,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA9oKpsIBVUzAV6ZUyBfjG1zWLZ5g7DcKLwLeI1LZobgPQuWxnqOIjvil06SwFu7exqX5ZptBMg-utqYejftgVKQ31xo8eFzJDJxX7907LqhhkQwPOnPSZNNhcA7iae_2_SSsbnunX4ELOSzzAo6fxKibBLJizx-Rd8k4n4OaZxGVnWRPLYxhyRmokQkyG1fRnJQeOd5n05fqSa2PkeQchMYMA3d4Sb2LTY0TEbGlBksgxY1VdIzOMWgE1arjrLPUpwr_TURp7V6VQ",
    description:
      "A precision wearable focused on health metrics, deep sleep insights, and premium materials.",
    specs: {
      processor: "Cura S2",
      battery: "7 Days",
      display: "Always-On AMOLED",
      storage: "32GB",
    },
    rating: 4.7,
    reviews: 156,
  },
  {
    id: "prod-004",
    name: "Echo Sphere Gen 5",
    category: "Smart Home",
    price: 149,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDeqOvpVWszZlRoKH7CbrEv8MYh-OJoCkxiwDhXMOR8v03MMr7BswYvtYx8sX9Bu4MhYhR1FMlZjaLjQENmH1xWJRp8lvvKg6p92IvThgiROiI9rdcpOpDRLTiyfO2bzR0wVfdQdwzIv4PaBpK-_endblTP1-Iac8ZH8wDjweaCLbiWdAKkM0L3bar-rKoj1lKwyJqSCvtTEPQAlSj_F4M0-_zg177-ZZQybBlNgC-5TfAsFdvlDo06itVlKcjpub3b5njQUJn3AW0",
    description:
      "Voice-powered home assistant with immersive 360 audio and smart home control.",
    specs: {
      processor: "Echo Neural Core",
      battery: "Plug-powered",
      display: "Voice + app",
      storage: "Cloud linked",
    },
    rating: 4.6,
    reviews: 203,
  },
  {
    id: "prod-005",
    name: "Pro Glide Mouse",
    category: "Accessories",
    price: 59,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB0Yo0K1v2P0Ic_CvwkVZbMqMDKR-dfPUrAB59yza4UyRHUAhvtBgjykfs4RMLpN8Xg-H-PN-u7j3_Gm7MOPhRjHhWSMnxtgf6PoetWYPleX-oehn_jvhMz1xn6fr8rsRMCIIIJHyYXeIf7kHinFgdLa87UAI0YIjP1vucbYYsDHRp3u_8rOI_MOdymezct8UO7kCsXJ6pbHMMUkOtDDptHoAI8BEMxDEbMqFa4NBdLYT1UU2kwdZD_Kt2_NI2cI6aaqvcZKl0Vgr0",
    description:
      "Ergonomic wireless mouse with precision tracking and all-day comfort for creators.",
    specs: {
      processor: "Precision 8K sensor",
      battery: "120 Days",
      display: "Customizable buttons",
      storage: "Profiles onboard",
    },
    rating: 4.5,
    reviews: 96,
  },
  {
    id: "prod-006",
    name: "Aurora Mechanical Keyboard",
    category: "Accessories",
    price: 179,
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=80",
    description:
      "Hot-swappable keys, ultra-low latency, and a soft ambient glow.",
    specs: {
      processor: "Aurora Switchboard",
      battery: "Wired / Wireless",
      display: "RGB backlight",
      storage: "Profiles onboard",
    },
    rating: 4.6,
    reviews: 87,
  },
  {
    id: "prod-007",
    name: "Luma Cam 4K",
    category: "Cameras",
    price: 699,
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=80",
    description:
      "Creator-focused mirrorless camera with superb autofocus and color depth.",
    specs: {
      processor: "Luma Vision Pro",
      battery: "580 shots",
      display: "3 inch flip LCD",
      storage: "Dual SD",
    },
    rating: 4.8,
    reviews: 64,
  },
  {
    id: "prod-008",
    name: "Nebula VR One",
    category: "Gaming",
    price: 899,
    image:
      "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&w=1200&q=80",
    description:
      "Standalone mixed-reality headset with a wide field of view and precise hand tracking.",
    specs: {
      processor: "XR Neural One",
      battery: "3 hours",
      display: "Dual 4K panels",
      storage: "128GB",
    },
    rating: 4.7,
    reviews: 41,
  },
  {
    id: "prod-009",
    name: "Pulse Dock Pro",
    category: "Workstation",
    price: 249,
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
    description:
      "A full-featured desktop hub with power delivery, dual displays, and high-speed I/O.",
    specs: {
      processor: "Pulse Hub X",
      battery: "Plug-powered",
      display: "Dual monitor support",
      storage: "10 ports",
    },
    rating: 4.4,
    reviews: 52,
  },
  {
    id: "prod-010",
    name: "Halo Speaker Mini",
    category: "Audio",
    price: 99,
    image:
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=1200&q=80",
    description:
      "Compact room speaker with punchy bass and a 360-degree sound profile.",
    specs: {
      processor: "Halo Audio Core",
      battery: "12 hours",
      display: "Touch controls",
      storage: "Bluetooth 5.3",
    },
    rating: 4.6,
    reviews: 73,
  },
];

const ShopContext = createContext(null);

const calculateSummary = (items) => {
  const subtotal = Number(
    items.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2),
  );
  const tax = Number((subtotal * TAX_RATE).toFixed(2));
  const total = Number((subtotal + tax).toFixed(2));
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  return { subtotal, tax, total, items: count };
};

const normalizeCartItems = (items, products = PRODUCT_CATALOG) => {
  if (!Array.isArray(items)) {
    return [];
  }

  return items
    .map((item) => {
      const productId = item.productId || item.id || item.sku;
      const product = products.find((entry) => entry.id === productId);

      if (!product) {
        return null;
      }

      const quantity = Number(item.quantity ?? item.qty ?? item.count ?? 0);
      if (!Number.isFinite(quantity) || quantity <= 0) {
        return null;
      }

      return {
        productId: product.id,
        name: item.name || item.title || product.name,
        category: item.category || product.category,
        image: item.image || product.image,
        price: Number(item.price ?? item.unitPrice ?? product.price),
        quantity,
      };
    })
    .filter(Boolean);
};

const hydrateCartFromStorage = (products = PRODUCT_CATALOG) => {
  try {
    const raw = localStorage.getItem(CART_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return normalizeCartItems(parsed, products);
  } catch {
    return [];
  }
};

const normalizeOrderItems = (items, products) => {
  if (!Array.isArray(items)) {
    return [];
  }

  return items
    .map((item) => {
      const productRef =
        products.find(
          (product) =>
            product.id === item.productId ||
            product.id === item.id ||
            product.id === item.sku,
        ) || null;

      const productId = item.productId || item.id || item.sku || productRef?.id;
      const name =
        item.name || item.title || item.productName || productRef?.name;
      const category = item.category || productRef?.category || "";
      const image = item.image || productRef?.image || "";
      const price = Number(
        item.price ?? item.unitPrice ?? item.amount ?? productRef?.price ?? 0,
      );
      const quantity = Number(item.quantity ?? item.qty ?? item.count ?? 0);

      if (!productId || !name || !Number.isFinite(price) || quantity <= 0) {
        return null;
      }

      return {
        productId: String(productId),
        name: String(name),
        category: String(category),
        image: String(image),
        price,
        quantity,
      };
    })
    .filter(Boolean);
};

const normalizeProduct = (product) => {
  if (!product || typeof product !== "object") {
    return null;
  }

  const price = Number(product.price);
  if (
    !product.id ||
    !product.name ||
    !product.category ||
    !Number.isFinite(price)
  ) {
    return null;
  }

  return {
    ...product,
    price,
    rating: Number(product.rating || 0),
    reviews: Number(product.reviews || 0),
    specs: {
      processor: product.specs?.processor || "",
      battery: product.specs?.battery || "",
      display: product.specs?.display || "",
      storage: product.specs?.storage || "",
    },
  };
};

export const ShopProvider = ({ children }) => {
  const [products, setProducts] = useState(PRODUCT_CATALOG);
  const [cartItems, setCartItems] = useState(() =>
    hydrateCartFromStorage(PRODUCT_CATALOG),
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [token, setToken] = useState(
    () => localStorage.getItem(TOKEN_KEY) || "",
  );
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const raw = localStorage.getItem(USER_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });
  const currentUserId = currentUser?._id;
  const [notifications, setNotifications] = useState([]);

  const dismissNotification = useCallback((notificationId) => {
    setNotifications((previous) =>
      previous.filter((notification) => notification.id !== notificationId),
    );
  }, []);

  const notify = useCallback((notification) => {
    const id = `${Date.now()}-${Math.random().toString(16).slice(2)}`;
    setNotifications((previous) => [
      {
        id,
        type: notification.type || "info",
        title: notification.title || "Notification",
        message: notification.message || "",
      },
      ...previous,
    ]);
    return id;
  }, []);

  const loadProducts = useCallback(async () => {
    try {
      const data = await api.fetchProducts();
      const remoteProducts =
        Array.isArray(data.products) && data.products.length > 0
          ? data.products.map(normalizeProduct).filter(Boolean)
          : PRODUCT_CATALOG;

      setProducts(remoteProducts);
      setCartItems((previous) => normalizeCartItems(previous, remoteProducts));
      setError("");
    } catch {
      setProducts(PRODUCT_CATALOG);
      setCartItems((previous) => normalizeCartItems(previous, PRODUCT_CATALOG));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const cart = useMemo(
    () => ({
      items: cartItems.map((item) => ({
        ...item,
        lineTotal: Number((item.price * item.quantity).toFixed(2)),
        product: item,
      })),
      summary: calculateSummary(cartItems),
    }),
    [cartItems],
  );

  const hydrateStore = useCallback(async () => {
    setCartItems(hydrateCartFromStorage(products));
  }, [products]);

  const addToCart = useCallback(
    async (productId, quantity = 1) => {
      const product = products.find((entry) => entry.id === productId);
      if (!product) {
        throw new Error("Product not found");
      }

      setCartItems((prev) => {
        const existing = prev.find((item) => item.productId === productId);
        if (existing) {
          return prev.map((item) =>
            item.productId === productId
              ? { ...item, quantity: item.quantity + quantity }
              : item,
          );
        }

        return [
          ...prev,
          {
            productId: product.id,
            name: product.name,
            category: product.category,
            image: product.image,
            price: product.price,
            quantity,
          },
        ];
      });
      notify({
        type: "success",
        title: "Added to cart",
        message: `${product.name} x${quantity} was added to your cart.`,
      });
    },
    [notify, products],
  );

  const updateCartItem = useCallback(async (productId, quantity) => {
    const nextQuantity = Number(quantity);
    if (Number.isNaN(nextQuantity)) {
      throw new Error("Quantity must be a number");
    }

    setCartItems((prev) => {
      if (nextQuantity <= 0) {
        return prev.filter((item) => item.productId !== productId);
      }
      return prev.map((item) =>
        item.productId === productId
          ? { ...item, quantity: nextQuantity }
          : item,
      );
    });
  }, []);

  const removeCartItem = useCallback(async (productId) => {
    setCartItems((prev) => prev.filter((item) => item.productId !== productId));
  }, []);

  const clearCart = useCallback(() => setCartItems([]), []);

  const login = useCallback(async ({ email, password }) => {
    const data = await api.login({ email, password });
    const nextToken = data.token;

    const profileData = await api.fetchProfile(nextToken);
    const user = profileData.user;

    localStorage.setItem(TOKEN_KEY, nextToken);
    localStorage.setItem(USER_KEY, JSON.stringify(user));

    setToken(nextToken);
    setCurrentUser(user);

    return { token: nextToken, user };
  }, []);

  const signup = useCallback(
    async ({ name, email, password }) => {
      await api.signup({ name, email, password });
      return login({ email, password });
    },
    [login],
  );

  const logout = useCallback(async () => {
    try {
      await api.logout();
    } catch {
      // Ignore logout request errors and clear local auth anyway.
    }

    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setToken("");
    setCurrentUser(null);
  }, []);

  const isAdmin = Boolean(currentUser?.role === "admin");

  const createProduct = useCallback(
    async (product) => {
      if (!token || !isAdmin) {
        throw new Error("Admin access required");
      }

      const data = await api.createProduct({ token, product });
      const nextProducts =
        Array.isArray(data.products) && data.products.length > 0
          ? data.products.map(normalizeProduct).filter(Boolean)
          : [normalizeProduct(data.product), ...products].filter(Boolean);

      setProducts(nextProducts);
      setCartItems((previous) => normalizeCartItems(previous, nextProducts));

      notify({
        type: "success",
        title: "Product added",
        message: `${data.product.name} is now available in the catalog.`,
      });

      return data.product;
    },
    [isAdmin, notify, products, token],
  );

  const placeOrder = useCallback(
    async ({ items, shippingAddress, paymentMethod }) => {
      if (!token || !currentUserId) {
        throw new Error("Please login before checkout");
      }

      const itemsToOrder =
        Array.isArray(items) && items.length > 0 ? items : cartItems;

      const normalizedItems = normalizeOrderItems(itemsToOrder, products);

      if (normalizedItems.length === 0) {
        throw new Error("Your cart is empty");
      }

      const data = await api.placeOrder({
        token,
        items: normalizedItems,
        shippingAddress,
        paymentMethod,
      });

      clearCart();
      notify({
        type: "success",
        title: "Purchase complete",
        message: `Order ${data.order.orderId} has been confirmed successfully.`,
      });
      return data;
    },
    [clearCart, currentUserId, notify, products, token],
  );

  const fetchUserOrders = useCallback(async () => {
    if (!token || !currentUserId) {
      return [];
    }

    const data = await api.fetchUserOrders({ token, userId: currentUserId });
    return data.orders || [];
  }, [currentUserId, token]);

  const fetchAdminOrders = useCallback(async () => {
    if (!token || !isAdmin) {
      return [];
    }

    const data = await api.fetchAdminOrders({ token });
    return data.orders || [];
  }, [isAdmin, token]);

  const updateAdminOrderStatus = useCallback(
    async (orderId, status) => {
      if (!token || !isAdmin) {
        throw new Error("Admin access required");
      }

      return api.updateAdminOrderStatus({ token, orderId, status });
    },
    [isAdmin, token],
  );

  const cartCount = useMemo(
    () => cartItems.reduce((acc, item) => acc + item.quantity, 0),
    [cartItems],
  );

  const value = {
    products,
    cart,
    cartCount,
    loading,
    error,
    token,
    currentUser,
    isAdmin,
    isAuthenticated: Boolean(token && currentUser),
    hydrateStore,
    addToCart,
    updateCartItem,
    removeCartItem,
    clearCart,
    placeOrder,
    fetchUserOrders,
    fetchAdminOrders,
    updateAdminOrderStatus,
    createProduct,
    signup,
    login,
    logout,
    notifications,
    notify,
    dismissNotification,
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error("useShop must be used inside ShopProvider");
  }
  return context;
};
