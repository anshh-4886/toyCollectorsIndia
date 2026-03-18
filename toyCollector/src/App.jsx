import astonMartinValkyrie from "./assets/images/aston-martin-valkyrie.jpg";
import fordMustang from "./assets/images/2018-ford-mustang-gt.jpg";
import huracanSto from "./assets/images/lamborghini-huracan-sto.jpg";
import porsche918 from "./assets/images/porsche-918-spyder.jpg";
import { useState } from "react"; // React Hooks
import { motion } from "framer-motion";
import {
  Search,
  ShoppingCart,
  Heart,
  ChevronRight,
  Star,
  BadgeIndianRupee,
  Package,
  ShieldCheck,
  Truck,
  ArrowLeft,
  Plus,
  Minus,
  X,
} from "lucide-react";

// React Dataflow
const brands = [
  "Hot Wheels",
  "CCA",
  "Bburago",
  "Mini GT",
  "Tomica",
  "Matchbox",
  "Majorette",
  "Inno64",
  "Pop Race",
  "Maisto",
];

// React Dataflow
const featuredProducts = [
  {
    id: 1,
    name: "Aston Martin Valkyrie",
    brand: "CCA",
    scale: "1:23",
    price: 2999,
    badge: "Popular",
    image: astonMartinValkyrie,
  },
  {
    id: 2,
    name: "2018 Ford Mustang GT",
    brand: "CCA",
    scale: "1:64",
    price: 799,
    badge: "Premium",
    image: fordMustang,
  },
  {
    id: 3,
    name: "Lamborghini Huracan STO",
    brand: "CCA",
    scale: "1:64",
    price: 799,
    badge: "Collector Pick",
    image: huracanSto,
  },
  {
    id: 4,
    name: "Porsche 918 Spyder",
    brand: "CCA",
    scale: "1:64",
    price: 799,
    badge: "Gulf Branding",
    image: porsche918,
  },
];

// React Dataflow
const categories = [
  {
    title: "New Arrivals",
    text: "Fresh stock updates for collectors who want the latest castings before they sell out.",
  },
  {
    title: "Premium Models",
    text: "Showcase higher-end die-cast models with detailed finishes and collector-grade packaging.",
  },
  {
    title: "Budget Finds",
    text: "A clean section for affordable pieces so casual buyers can shop quickly.",
  },
  {
    title: "Pre-Orders",
    text: "Keep future drops organized and visually exciting for returning visitors.",
  },
];

// React Dataflow
const perks = [
  {
    icon: Truck,
    title: "Fast Shipping",
    text: "Simple shipping information block for trust and clarity.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Checkout",
    text: "Great for future Razorpay or payment gateway integration.",
  },
  {
    icon: Package,
    title: "Collector Packaging",
    text: "Highlight careful packing for carded and boxed models.",
  },
];

// React Dataflow
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.08,
      duration: 0.55,
      ease: "easeOut",
    },
  }),
};

// React Components
export default function DiecastStoreStarter() {
  // React State
  const [selectedProduct, setSelectedProduct] = useState(null);
  // React State
  const [currentView, setCurrentView] = useState("home");
  // React State
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const increaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  if (currentView === "product" && selectedProduct) {
    return (
      // React JSX
      <div className="min-h-screen overflow-x-hidden bg-[#06070b] text-white">
        <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(249,115,22,0.18),transparent_22%),radial-gradient(circle_at_left,rgba(239,68,68,0.15),transparent_20%),linear-gradient(to_bottom,#09090b,#05060a)]" />

        {/* Styling React */}
        <header className="sticky top-0 z-50 border-b border-white/10 bg-black/30 backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
            <div>
              <h1 className="text-2xl font-black tracking-wide">Toy Collector India</h1>
              <p className="text-xs uppercase tracking-[0.25em] text-zinc-400">Diecast Store</p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setCurrentView("home")}
                className="rounded-full border border-white/10 bg-white/5 p-2 transition hover:bg-white/10"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>

              <button
                onClick={() => setCurrentView("cart")}
                className="relative rounded-full border border-white/10 bg-white/5 p-2 transition hover:bg-white/10"
              >
                <ShoppingCart className="h-4 w-4" />
                {cartCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-orange-500 text-[10px] font-bold text-white">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </header>

        <section className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-2">
          <div className="rounded-[32px] border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
            <div className="overflow-hidden rounded-[24px] bg-[linear-gradient(135deg,rgba(255,255,255,0.08),rgba(255,255,255,0.02))]">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="h-[420px] w-full object-cover"
                onError={(e) => {
                  e.currentTarget.src =
                    "https://placehold.co/800x800/111827/ffffff?text=Add+Your+Image";
                }}
              />
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-sm uppercase tracking-[0.3em] text-zinc-500">
              {selectedProduct.brand}
            </p>
            <h2 className="mt-3 text-4xl font-black md:text-5xl">
              {selectedProduct.name}
            </h2>

            <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-zinc-300">
              <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">
                {selectedProduct.badge}
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">
                {selectedProduct.scale}
              </span>
            </div>

            <h3 className="mt-8 text-3xl font-bold text-orange-400">
              ₹{selectedProduct.price}
            </h3>

            <p className="mt-5 max-w-xl text-base leading-7 text-zinc-300">
              Drive your passion, own the details - premium diecast models for true collectors.
              From Hot Wheels to Mini GT, every piece tells a story worth collecting.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button
                onClick={() => addToCart(selectedProduct)}
                className="rounded-2xl bg-white px-6 py-3 font-semibold text-black shadow-2xl shadow-white/10 transition hover:-translate-y-0.5"
              >
                Add to Cart
              </button>

              <button
                onClick={() => {
                  addToCart(selectedProduct);
                  setCurrentView("cart");
                }}
                className="rounded-2xl border border-white/15 bg-white/5 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                Buy Now
              </button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (currentView === "cart") {
    return (
      // React JSX
      <div className="min-h-screen overflow-x-hidden bg-[#06070b] text-white">
        <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(249,115,22,0.18),transparent_22%),radial-gradient(circle_at_left,rgba(239,68,68,0.15),transparent_20%),linear-gradient(to_bottom,#09090b,#05060a)]" />

        {/* Styling React */}
        <header className="sticky top-0 z-50 border-b border-white/10 bg-black/30 backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
            <div>
              <h1 className="text-2xl font-black tracking-wide">Toy Collector India</h1>
              <p className="text-xs uppercase tracking-[0.25em] text-zinc-400">Diecast Store</p>
            </div>

            <button
              onClick={() => setCurrentView("home")}
              className="rounded-full border border-white/10 bg-white/5 p-2 transition hover:bg-white/10"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
          </div>
        </header>

        <section className="mx-auto max-w-7xl px-6 py-14">
          <h2 className="text-4xl font-black md:text-5xl">Your Cart</h2>

          {cart.length === 0 ? (
            <div className="mt-8 rounded-[28px] border border-white/10 bg-white/[0.04] p-8 backdrop-blur-lg">
              <p className="text-zinc-300">Your cart is empty.</p>
            </div>
          ) : (
            <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_0.8fr]">
              <div className="space-y-4">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col gap-4 rounded-[28px] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-lg md:flex-row md:items-center"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-32 w-full rounded-[20px] object-cover md:w-40"
                      onError={(e) => {
                        e.currentTarget.src =
                          "https://placehold.co/400x300/111827/ffffff?text=Add+Your+Image";
                      }}
                    />

                    <div className="flex-1">
                      <p className="text-xs uppercase tracking-[0.25em] text-zinc-500">
                        {item.brand}
                      </p>
                      <h3 className="mt-1 text-xl font-semibold">{item.name}</h3>
                      <p className="mt-2 text-sm text-zinc-400">{item.scale}</p>
                      <p className="mt-3 text-lg font-bold text-orange-400">
                        ₹{item.price}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => decreaseQty(item.id)}
                        className="rounded-full border border-white/10 bg-white/5 p-2 transition hover:bg-white/10"
                      >
                        <Minus className="h-4 w-4" />
                      </button>

                      <span className="min-w-[24px] text-center font-semibold">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => increaseQty(item.id)}
                        className="rounded-full border border-white/10 bg-white/5 p-2 transition hover:bg-white/10"
                      >
                        <Plus className="h-4 w-4" />
                      </button>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="ml-2 rounded-full border border-red-500/20 bg-red-500/10 p-2 text-red-300 transition hover:bg-red-500/20"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="h-fit rounded-[28px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-lg">
                <h3 className="text-2xl font-bold">Order Summary</h3>
                <div className="mt-6 flex items-center justify-between text-zinc-300">
                  <span>Total Items</span>
                  <span>{cartCount}</span>
                </div>
                <div className="mt-3 flex items-center justify-between text-zinc-300">
                  <span>Total</span>
                  <span className="text-xl font-bold text-orange-400">₹{cartTotal}</span>
                </div>

                <button className="mt-6 w-full rounded-2xl bg-white px-6 py-3 font-semibold text-black shadow-2xl shadow-white/10 transition hover:-translate-y-0.5">
                  Proceed to Checkout
                </button>
              </div>
            </div>
          )}
        </section>
      </div>
    );
  }

  return (
    // React JSX
    <div className="min-h-screen overflow-x-hidden bg-[#06070b] text-white">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(249,115,22,0.18),transparent_22%),radial-gradient(circle_at_left,rgba(239,68,68,0.15),transparent_20%),linear-gradient(to_bottom,#09090b,#05060a)]" />

      {/* Styling React */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/30 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <h1 className="text-2xl font-black tracking-wide">Toy Collector India</h1>
            <p className="text-xs uppercase tracking-[0.25em] text-zinc-400">Diecast Store</p>
          </motion.div>

          <nav className="hidden items-center gap-7 text-sm text-zinc-300 md:flex">
            {/* Routing */}
            <a href="#brands" className="transition hover:text-white">Brands</a>
            {/* Routing */}
            <a href="#featured" className="transition hover:text-white">Featured</a>
            {/* Routing */}
            <a href="#categories" className="transition hover:text-white">Collections</a>
            {/* Routing */}
            <a href="#about" className="transition hover:text-white">Why Us</a>
          </nav>

          <div className="flex items-center gap-3">
            <button className="rounded-full border border-white/10 bg-white/5 p-2 transition hover:bg-white/10">
              <Search className="h-4 w-4" />
            </button>
            <button className="rounded-full border border-white/10 bg-white/5 p-2 transition hover:bg-white/10">
              <Heart className="h-4 w-4" />
            </button>
            <button
              onClick={() => setCurrentView("cart")}
              className="relative rounded-full border border-white/10 bg-white/5 p-2 transition hover:bg-white/10"
            >
              <ShoppingCart className="h-4 w-4" />
              {cartCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-orange-500 text-[10px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-14 pt-14 md:grid-cols-2 md:pt-20">
        <motion.div initial="hidden" animate="visible" variants={fadeUp}>
          <h2 className="max-w-2xl text-5xl font-black leading-[1.05] md:text-7xl">
            Buy your dream<span className="bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">Hot Wheels</span> and premium diecast collection in style.
          </h2>

          <div className="mt-8 flex flex-wrap gap-4">
            <button className="rounded-2xl bg-white px-6 py-3 font-semibold text-black shadow-2xl shadow-white/10 transition hover:-translate-y-0.5">
              Start Shopping
            </button>
            <button className="rounded-2xl border border-white/15 bg-white/5 px-6 py-3 font-semibold text-white transition hover:bg-white/10">
              Explore Brands
            </button>
          </div>

          <div className="mt-10 flex flex-wrap gap-6 text-sm text-zinc-400">
            <div className="flex items-center gap-2"><Star className="h-4 w-4 text-orange-400" /> Collector-friendly layout</div>
            <div className="flex items-center gap-2"><BadgeIndianRupee className="h-4 w-4 text-orange-400" /> Budget to premium</div>
            <div className="flex items-center gap-2"><Package className="h-4 w-4 text-orange-400" /> Multi-brand ready</div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative"
        >
          <div className="absolute -left-8 top-10 h-32 w-32 rounded-full bg-orange-500/20 blur-3xl" />
          <div className="absolute -bottom-6 right-6 h-36 w-36 rounded-full bg-red-500/20 blur-3xl" />

          <div className="grid gap-4 md:grid-cols-2">
            {featuredProducts.map((item, index) => (
              <motion.div
                key={item.name}
                custom={index}
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group rounded-[28px] border border-white/10 bg-white/6 p-4 backdrop-blur-xl"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs text-zinc-300">
                    {item.badge}
                  </span>
                  <button className="rounded-full border border-white/10 p-2 text-zinc-300 transition group-hover:text-white">
                    <Heart className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-4 overflow-hidden rounded-[22px] bg-[linear-gradient(135deg,rgba(255,255,255,0.08),rgba(255,255,255,0.02))] shadow-inner shadow-black/20">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-40 w-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src =
                        "https://placehold.co/600x400/111827/ffffff?text=Add+Your+Image";
                    }}
                  />
                </div>

                <p className="mt-5 text-xs uppercase tracking-[0.25em] text-zinc-500">{item.brand}</p>
                <h3 className="mt-2 text-lg font-semibold leading-6">{item.name}</h3>

                <div className="mt-4 flex items-center justify-between text-sm text-zinc-400">
                  <span>{item.scale}</span>
                  <span>₹{item.price}</span>
                </div>

                <button
                  onClick={() => {
                    setSelectedProduct(item);
                    setCurrentView("product");
                  }}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 font-medium transition hover:bg-white hover:text-black"
                >
                  View Product
                  <ChevronRight className="h-4 w-4" />
                </button>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      <section id="brands" className="mx-auto max-w-7xl px-6 py-10">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeUp}>
          <p className="text-sm uppercase tracking-[0.3em] text-zinc-500">Shop by brand</p>
          <h2 className="mt-2 text-3xl font-bold md:text-4xl">Browse all your current and future diecast brands</h2>
        </motion.div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {brands.map((brand, index) => (
            <motion.div
              key={brand}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              whileHover={{ scale: 1.03 }}
              className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 text-center text-sm font-semibold tracking-wide text-zinc-200 backdrop-blur-xl"
            >
              {brand}
            </motion.div>
          ))}
        </div>
      </section>

      <section id="featured" className="mx-auto max-w-7xl px-6 py-12">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeUp}>
          <h2 className="mt-2 text-3xl font-bold md:text-4xl">What makes our store premium</h2>
        </motion.div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {perks.map((perk, index) => {
            const Icon = perk.icon;
            return (
              <motion.div
                key={perk.title}
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                className="rounded-[28px] border border-white/10 bg-gradient-to-b from-white/8 to-white/[0.03] p-6"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500/10 text-orange-300">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-xl font-semibold">{perk.title}</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-300">{perk.text}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section id="categories" className="mx-auto max-w-7xl px-6 py-12">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeUp}>
          <p className="text-sm uppercase tracking-[0.3em] text-zinc-500">Collections</p>
          <h2 className="mt-2 text-3xl font-bold md:text-4xl">Sections you should definitely check</h2>
        </motion.div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {categories.map((item, index) => (
            <motion.div
              key={item.title}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-lg"
            >
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-zinc-300">{item.text}</p>
              <button className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-orange-300">
                Open Section
                <ChevronRight className="h-4 w-4" />
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-6 py-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-[36px] border border-white/10 bg-[linear-gradient(135deg,rgba(249,115,22,0.12),rgba(239,68,68,0.08),rgba(255,255,255,0.03))] p-8 md:p-12"
        >
          <div className="absolute right-0 top-0 h-44 w-44 rounded-full bg-orange-500/20 blur-3xl" />
          <p className="text-sm uppercase tracking-[0.3em] text-orange-200">Built for collectors</p>
          <h2 className="mt-3 max-w-3xl text-3xl font-black leading-tight md:text-5xl">
            Drive your passion, own the details - premium diecast models for true collectors.
            From Hot Wheels to Mini GT, every piece tells a story worth collecting.
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-7 text-zinc-200">
            Collect. Display. Repeat.
          </p>
        </motion.div>
      </section>

      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-zinc-500">
        Toy Collector India • 
      </footer>

      {/* React Dev Tools */}
      {/* React Component API */}
      {/* React Component Life Cycle */}
      {/* React Constructors */}
      {/* React Props */}
      {/* React Props Validation */}
      {/* Deploying React */}
    </div>
  );
}