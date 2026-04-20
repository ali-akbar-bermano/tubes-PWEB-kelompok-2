import React, { useState, useEffect, useMemo, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingBag,
  User,
  Heart,
  X,
  ArrowRight,
  Clock,
  MessageCircle,
  CheckCircle2,
  LogOut,
  Settings,
  Menu,
} from "lucide-react";
import Login from "./components/Login";

// --- KONFIGURASI PRODUK ---
const PRODUCTS = [
  {
    id: 1,
    name: "Noir Silhouette Blazer",
    price: 1850,
    category: "Tailored",
    gender: "men",
    image: "/assets/men/noir_blazer.png",
    description:
      "Didesain untuk ekspresi diri yang paling jujur. Blazer ini menggabungkan struktur maskulin dengan kelembutan sutra Italia.",
    material: "100% Italian Wool & Silk Lining",
    stock: 2,
    isLimited: true,
    dropEndTime: new Date(Date.now() + 86400000).toISOString(),
  },
  {
    id: 2,
    name: "Ethereal Silk Gown",
    price: 4200,
    category: "Evening Wear",
    gender: "women",
    image: "/assets/women/ethereal_gown.png",
    description:
      "Sentuhan elegan yang timeless. Gaun ini mengalir mengikuti setiap gerakan, menciptakan aura daya tarik yang tak terabaikan.",
    material: "Hand-woven Mulberry Silk",
    stock: 5,
    isLimited: false,
  },
  {
    id: 3,
    name: "Golden Hour Stiletto",
    price: 950,
    category: "Footwear",
    gender: "women",
    image: "/assets/women/golden_stiletto.png",
    description:
      "Keseimbangan antara kenyamanan dan kemewahan. Aksen emas 24k pada setiap langkah Anda.",
    material: "Calf Leather with 24K Gold Leaf Details",
    stock: 3,
    isLimited: true,
    dropEndTime: new Date(Date.now() + 172800000).toISOString(),
  },
  {
    id: 4,
    name: "L'Essentiel Clutch",
    price: 2600,
    category: "Accessories",
    gender: "women",
    image: "/assets/women/essentiel_clutch.png",
    description:
      "Lebih dari sekadar aksesori. Ini adalah pernyataan tentang siapa Anda.",
    material: "Exotic Vegan Leather",
    stock: 12,
    isLimited: false,
  },
  {
    id: 5,
    name: "Midnight Velvet Coat",
    price: 3100,
    category: "Outerwear",
    gender: "men",
    image: "/assets/men/velvet_coat.png",
    description:
      "Kehangatan yang memeluk dalam keheningan malam kelas atas. Velvet premium yang menyerap cahaya dan mencuri perhatikan.",
    material: "100% Silk Velvet",
    stock: 4,
    isLimited: true,
  },
  {
    id: 6,
    name: "Lumina Diamond Choker",
    price: 8500,
    category: "Jewelry",
    gender: "women",
    image: "/assets/women/diamond_choker.png",
    description:
      "Kecemerlangan abadi. Berlian utuh yang dirangkai untuk menghasilkan pantulan cahaya sempurna.",
    material: "White Gold & Lab-grown Diamonds",
    stock: 1,
    isLimited: true,
    dropEndTime: new Date(Date.now() + 43200000).toISOString(),
  },
  {
    id: 7,
    name: "Onyx Leather Trousers",
    price: 1450,
    category: "Bottoms",
    gender: "men",
    image: "/assets/men/onyx_trousers.png",
    description:
      "Simbol ketegasan. Potongan lurus yang mengikuti lekuk tubuh dengan bahan kulit vegan kualitas terbaik.",
    material: "Vegan Onyx Leather",
    stock: 8,
    isLimited: false,
  },
  {
    id: 8,
    name: "Ivoire Pearl Blouse",
    price: 1100,
    category: "Tops",
    gender: "women",
    image: "/assets/women/pearl_blouse.png",
    description:
      "Klasik, suci, dan penuh pesona. Blus sutra dengan detail kancing mutiara asli yang dirangkai dengan tangan.",
    material: "Italian Silk & Natural Pearls",
    stock: 6,
    isLimited: false,
  },
  {
    id: 9,
    name: "Obsidian Dress Shirt",
    price: 780,
    category: "Tops",
    gender: "men",
    image: "/assets/men/obsidian_shirt.png",
    description:
      "Kesederhanaan yang berbicara keras. Kemeja dress berwarna obsidian dengan detail kerah French spread yang presisi.",
    material: "Egyptian Cotton 140s",
    stock: 10,
    isLimited: false,
  },
  {
    id: 10,
    name: "Velours Draped Dress",
    price: 2200,
    category: "Dresses",
    gender: "women",
    image: "/assets/women/velours_dress.png",
    description:
      "Gaun berdraping yang mengalun sempurna dalam setiap gerakan. Ekspresi feminitas tanpa batas.",
    material: "100% Silk Velours",
    stock: 6,
    isLimited: false,
  },
];

// --- VARIAN ANIMASI FRAmER MOTION ---
const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemAnim = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", damping: 25, stiffness: 200 },
  },
};

// --- KOMPONEN PENDUKUNG ---

const Navbar = React.memo(
  ({
    setActivePage,
    cartCount,
    wishlistCount,
    setIsCartOpen,
    setIsWishlistOpen,
    setIsLoginOpen,
    user,
    setUser,
    activeGender,
    setActiveGender,
  }) => {
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
    const [isGenderMenuOpen, setIsGenderMenuOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isMobileCollectionOpen, setIsMobileCollectionOpen] = useState(false);

    const handleGenderSelect = (gender) => {
      setActiveGender(gender);
      setActivePage("shop");
      setIsGenderMenuOpen(false);
      setIsMobileMenuOpen(false);
      setIsMobileCollectionOpen(false);
    };

    const handleNav = (page) => {
      setActivePage(page);
      setIsMobileMenuOpen(false);
    };

    return (
      <>
        <nav className="fixed top-0 w-full z-50 transition-all duration-500 bg-white/80 backdrop-blur-xl border-b border-[#E8E2D6]">
          {/* Main navbar row */}
          <div className="h-16 md:h-20 flex items-center justify-between px-4 md:px-6 relative">

            {/* ── DESKTOP left nav ── */}
            <div className="hidden md:flex gap-10 items-center">
              <div className="relative">
                <button
                  onClick={() => setIsGenderMenuOpen((prev) => !prev)}
                  className="text-[10px] uppercase tracking-[0.3em] font-medium hover:text-amber-700 transition-colors flex items-center gap-1.5"
                >
                  Collection
                  <motion.span
                    animate={{ rotate: isGenderMenuOpen ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="inline-block text-[8px] leading-none"
                  >
                    ▾
                  </motion.span>
                </button>

                <AnimatePresence>
                  {isGenderMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.97 }}
                      transition={{ duration: 0.2 }}
                      className="absolute left-0 top-full mt-3 w-52 bg-white border border-[#E8E2D6] shadow-[0_20px_50px_rgba(0,0,0,0.10)] z-50 overflow-hidden"
                    >
                      {["all", "men", "women"].map((g, i) => (
                        <button
                          key={g}
                          onClick={() => handleGenderSelect(g)}
                          className={`w-full text-left px-6 py-4 text-[10px] uppercase tracking-[0.3em] transition-all flex items-center justify-between ${
                            activeGender === g
                              ? "bg-[#B89650]/10 text-[#B89650] font-semibold"
                              : "text-stone-600 hover:bg-stone-50 hover:text-stone-900"
                          } ${i === 0 ? "" : ""}`}
                        >
                          {g === "all" ? "All" : g === "men" ? "Men" : "Women"}
                          {activeGender === g && (
                            <span className="w-1.5 h-1.5 rounded-full bg-[#B89650] block" />
                          )}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button
                onClick={() => setActivePage("about")}
                className="text-[10px] uppercase tracking-[0.3em] font-medium hover:text-amber-700 transition-colors"
              >
                Our Story
              </button>
              <button
                onClick={() => setActivePage("orders")}
                className="text-[10px] uppercase tracking-[0.3em] font-medium hover:text-amber-700 transition-colors"
              >
                Riwayat
              </button>
            </div>

            {/* ── MOBILE: hamburger (left) ── */}
            <button
              className="md:hidden p-2 -ml-1 text-[#0F0F0F] hover:text-amber-700 transition-colors"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* ── Center Brand ── */}
            <div
              onClick={() => handleNav("home")}
              className="cursor-pointer group text-center absolute left-1/2 -translate-x-1/2"
            >
              <h1 className="text-2xl md:text-3xl font-serif tracking-[0.25em] md:tracking-[0.35em] uppercase transition-all group-hover:tracking-[0.35em] md:group-hover:tracking-[0.45em] text-[#0F0F0F] relative">
                d'jadore
                <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-0 group-hover:w-full h-[1.5px] bg-gradient-to-r from-transparent via-[#B89650] to-transparent transition-all duration-500 block" />
              </h1>
              <span className="block mt-1.5 h-[1px] w-10 md:w-12 mx-auto bg-gradient-to-r from-transparent via-[#B89650] to-transparent opacity-70" />
            </div>

            {/* ── Right icons ── */}
            <div className="flex gap-4 md:gap-8 items-center text-[#0F0F0F]">
              <div
                className="relative cursor-pointer"
                onClick={() => setIsWishlistOpen(true)}
              >
                <Heart className="w-5 h-5 hover:text-red-500 transition-colors" />
                {wishlistCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"
                  />
                )}
              </div>
              <div
                className="relative cursor-pointer group"
                onClick={() => setIsCartOpen(true)}
              >
                <ShoppingBag className="w-5 h-5 group-hover:text-amber-700 transition-colors" />
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-2 -right-2 bg-black text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold shadow-md"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </div>
              {user ? (
                <div className="relative">
                  <motion.button
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className="w-8 h-8 rounded-full bg-gradient-to-r from-[#0F0F0F] to-[#B89650] text-white flex items-center justify-center hover:shadow-lg transition-all text-sm font-bold uppercase"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {user.name.charAt(0).toUpperCase()}
                  </motion.button>
                  <AnimatePresence>
                    {isUserMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        className="absolute right-0 mt-2 w-48 bg-white border border-stone-200 rounded-lg shadow-xl z-50 overflow-hidden"
                      >
                        <div className="px-4 py-3 border-b border-stone-100 bg-stone-50">
                          <p className="text-xs text-stone-500 uppercase tracking-widest">Akun Saya</p>
                          <p className="text-sm font-medium text-stone-900 truncate">{user.email}</p>
                        </div>
                        <button className="w-full text-left px-4 py-3 text-sm hover:bg-stone-50 transition-colors flex items-center gap-2 text-stone-700">
                          <Settings className="w-4 h-4" />
                          Pengaturan
                        </button>
                        <button
                          onClick={() => {
                            setUser(null);
                            localStorage.removeItem("user");
                            setIsUserMenuOpen(false);
                          }}
                          className="w-full text-left px-4 py-3 text-sm hover:bg-red-50 transition-colors flex items-center gap-2 text-red-600 border-t border-stone-100"
                        >
                          <LogOut className="w-4 h-4" />
                          Keluar
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <motion.button
                  onClick={() => setIsLoginOpen(true)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="text-[#0F0F0F] hover:text-amber-700 transition-colors cursor-pointer"
                >
                  <User className="w-5 h-5" />
                </motion.button>
              )}
            </div>
          </div>

          {/* Gender indicator sub-bar */}
          {activeGender !== "all" && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="border-t border-[#E8E2D6] bg-white/60 backdrop-blur-sm flex items-center justify-center gap-6 py-2"
            >
              <span className="text-[9px] uppercase tracking-[0.5em] text-[#B89650] font-semibold">
                {activeGender === "men" ? "Men's Collection" : "Women's Collection"}
              </span>
              <button
                onClick={() => setActiveGender("all")}
                className="text-[8px] uppercase tracking-widest text-stone-400 hover:text-stone-700 transition-colors border-b border-transparent hover:border-stone-400"
              >
                Clear Filter
              </button>
            </motion.div>
          )}
        </nav>

        {/* ── MOBILE DRAWER ── */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsMobileMenuOpen(false)}
                className="fixed inset-0 bg-black/40 z-[60] md:hidden backdrop-blur-sm"
              />

              {/* Drawer panel */}
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                transition={{ type: "spring", damping: 28, stiffness: 260 }}
                className="fixed left-0 top-0 h-full w-72 bg-white z-[70] flex flex-col shadow-2xl md:hidden"
              >
                {/* Drawer header */}
                <div className="flex items-center justify-between px-6 h-16 border-b border-[#E8E2D6]">
                  <span className="font-serif text-xl tracking-widest uppercase text-[#0F0F0F]">d'jadore</span>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-1 text-stone-400 hover:text-stone-900 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Drawer links */}
                <div className="flex-1 overflow-y-auto py-6 px-6 space-y-1">

                  {/* Collection accordion */}
                  <div>
                    <button
                      onClick={() => setIsMobileCollectionOpen((p) => !p)}
                      className="w-full flex items-center justify-between py-3 text-[11px] uppercase tracking-[0.3em] font-medium text-stone-700 hover:text-amber-700 transition-colors"
                    >
                      Collection
                      <motion.span
                        animate={{ rotate: isMobileCollectionOpen ? 180 : 0 }}
                        transition={{ duration: 0.22 }}
                        className="text-[9px]"
                      >
                        ▾
                      </motion.span>
                    </button>

                    <AnimatePresence>
                      {isMobileCollectionOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden pl-4 border-l border-[#E8E2D6] ml-1 space-y-1"
                        >
                          {["all", "men", "women"].map((g) => (
                            <button
                              key={g}
                              onClick={() => handleGenderSelect(g)}
                              className={`w-full text-left py-2.5 text-[10px] uppercase tracking-[0.25em] flex items-center justify-between transition-colors ${
                                activeGender === g
                                  ? "text-[#B89650] font-semibold"
                                  : "text-stone-500 hover:text-stone-900"
                              }`}
                            >
                              {g === "all" ? "All" : g === "men" ? "Men" : "Women"}
                              {activeGender === g && (
                                <span className="w-1.5 h-1.5 rounded-full bg-[#B89650] block" />
                              )}
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="h-px bg-[#E8E2D6] my-2" />

                  {[
                    { label: "Our Story", page: "about" },
                    { label: "Riwayat", page: "orders" },
                  ].map(({ label, page }) => (
                    <button
                      key={page}
                      onClick={() => handleNav(page)}
                      className="w-full text-left py-3 text-[11px] uppercase tracking-[0.3em] font-medium text-stone-700 hover:text-amber-700 transition-colors"
                    >
                      {label}
                    </button>
                  ))}

                  <div className="h-px bg-[#E8E2D6] my-2" />

                  {/* Account in drawer */}
                  {user ? (
                    <div className="pt-1">
                      <p className="text-[9px] uppercase tracking-widest text-stone-400 mb-2">Akun</p>
                      <p className="text-sm font-medium text-stone-800 truncate mb-4">{user.email}</p>
                      <button
                        onClick={() => {
                          setUser(null);
                          localStorage.removeItem("user");
                          setIsMobileMenuOpen(false);
                        }}
                        className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-red-500 hover:text-red-700 transition-colors"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        Keluar
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => {
                        setIsLoginOpen(true);
                        setIsMobileMenuOpen(false);
                      }}
                      className="flex items-center gap-2 py-3 text-[11px] uppercase tracking-[0.3em] font-medium text-stone-700 hover:text-amber-700 transition-colors"
                    >
                      <User className="w-4 h-4" />
                      Login
                    </button>
                  )}
                </div>

                {/* Drawer footer */}
                <div className="px-6 py-5 border-t border-[#E8E2D6]">
                  <p className="text-[8px] uppercase tracking-[0.4em] text-stone-400">
                    © 2026 d'jadore Atelier
                  </p>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </>
    );
  },
);

const HeroSection = ({ onShopClick }) => {
  // "logo" = D'Jadore logo visible | "video" = video playing, logo hidden
  const [view, setView] = useState("logo");
  const videoRef = useRef(null);

  useEffect(() => {
    // After 3s, transition to video and play it
    const t = setTimeout(() => {
      setView("video");
      if (videoRef.current) {
        videoRef.current.play().catch(() => {});
      }
    }, 3000);
    return () => clearTimeout(t);
  }, []);

  const handleVideoEnd = () => {
    // When video ends, fade logo back in
    setView("logo");
  };

  const isVideo = view === "video";

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-black">
      {/* Gradient overlay — always on top of video */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10 pointer-events-none" />

      {/* Local video background — always in DOM, opacity-toggled */}
      <video
        ref={videoRef}
        src="/assets/video_latar.mp4"
        muted
        playsInline
        preload="auto"
        onEnded={handleVideoEnd}
        className="absolute inset-0 w-full h-full object-cover z-0"
        style={{
          opacity: isVideo ? 1 : 0,
          transition: "opacity 900ms ease-in-out",
        }}
      />

      {/* Text content */}
      <div className="relative z-20 text-center text-white px-4 flex flex-col items-center">

        {/* D'Jadore logo — fades out when video plays, back in when video ends */}
        <div
          style={{
            opacity: isVideo ? 0 : 1,
            transition: "opacity 900ms ease-in-out",
            pointerEvents: isVideo ? "none" : "auto",
          }}
        >
          <motion.span
            initial={{ opacity: 0, letterSpacing: "0.1em" }}
            animate={{ opacity: 1, letterSpacing: "0.6em" }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="uppercase text-xs mb-6 block font-light text-[#E8E2D6]"
          >
            Elegansi Tanpa Batas
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1.2, ease: "easeOut" }}
            className="text-5xl sm:text-7xl md:text-9xl font-serif mb-10 md:mb-12 tracking-tight"
          >
            D'JADORE
          </motion.h2>
        </div>

        {/* CTA Button — ALWAYS visible, outside the logo opacity group */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          onClick={onShopClick}
          className="group relative px-12 py-4 overflow-hidden border border-white/50 hover:border-transparent transition-all duration-500 mt-4"
        >
          <span className="relative z-10 uppercase text-[10px] tracking-[0.3em] group-hover:text-black transition-colors duration-500">
            Koleksi Atelier
          </span>
          <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
        </motion.button>
      </div>
    </section>
  );
};

const ProductCard = React.memo(
  ({ product, handleProductClick, toggleWishlist, isWishlisted }) => (
    <motion.div
      variants={itemAnim}
      className="group cursor-pointer flex flex-col h-full"
      onClick={() => handleProductClick(product)}
    >
      <div className="aspect-[3/4] bg-stone-100 overflow-hidden mb-6 relative">
        <img
          src={product.image}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110"
          alt={product.name}
        />
        {/* Refined gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product);
          }}
          className="absolute top-6 right-6 p-3 rounded-full bg-white/20 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-500 hover:bg-white border border-transparent hover:border-stone-200"
        >
          <Heart
            className={`w-4 h-4 ${isWishlisted ? "fill-red-500 text-red-500" : "text-white group-hover:text-black"}`}
          />
        </button>

        {product.isLimited && (
          <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-sm text-black text-[9px] uppercase tracking-widest px-4 py-1.5 shadow-sm">
            Tertinggi
          </div>
        )}

        <div className="absolute bottom-6 left-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-700 translate-y-4 group-hover:translate-y-0 ease-out">
          <span className="text-[10px] uppercase tracking-widest text-[#B89650]">
            Jelajahi
          </span>
        </div>
      </div>

      <div className="flex flex-col flex-1 justify-between gap-4">
        <div>
          <p className="text-[9px] uppercase tracking-widest text-amber-700/80 mb-2">
            {product.category}
          </p>
          <h3 className="text-xl font-serif text-stone-900 group-hover:text-[#B89650] transition-colors duration-300">
            {product.name}
          </h3>
        </div>
        <p className="text-lg font-serif font-medium">
          ${product.price.toLocaleString()}
        </p>
      </div>
    </motion.div>
  ),
);

const CheckoutPage = ({ cart, cartTotal, onComplete, onCancel }) => {
  const [method, setMethod] = useState("");

  if (cart.length === 0) {
    return (
      <div className="pt-40 pb-20 text-center">
        <p className="text-stone-400 uppercase tracking-widest text-xs">
          Tas Belanja Kosong
        </p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.6 }}
      className="pt-40 pb-32 px-6 max-w-6xl mx-auto bg-[#FDFCF9]"
    >
      <div className="mb-14">
        <button
          onClick={onCancel}
          className="text-[10px] uppercase tracking-[0.2em] text-stone-400 hover:text-[#B89650] mb-8 flex items-center gap-2 transition-colors"
        >
          &larr; Kembali ke Tas
        </button>
        <h2 className="text-5xl font-serif text-stone-900 tracking-tight">
          Finalisasi Reservasi
        </h2>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          onComplete();
        }}
        className="grid md:grid-cols-2 gap-16 lg:gap-24"
      >
        <div className="space-y-16">
          <section>
            <h3 className="text-[11px] text-[#B89650] uppercase tracking-[0.4em] font-medium border-b border-stone-200 pb-4 mb-8">
              Informasi Penerima
            </h3>
            <div className="space-y-6">
              <input
                required
                type="text"
                placeholder="NAMA LENGKAP"
                className="w-full bg-transparent border-b border-stone-300 py-3 text-[11px] tracking-widest focus:border-[#B89650] outline-none transition-colors"
              />
              <input
                required
                type="email"
                placeholder="ALAMAT EMAIL"
                className="w-full bg-transparent border-b border-stone-300 py-3 text-[11px] tracking-widest focus:border-[#B89650] outline-none transition-colors"
              />
              <input
                required
                type="text"
                placeholder="ALAMAT PENGIRIMAN DETAIL"
                className="w-full bg-transparent border-b border-stone-300 py-3 text-[11px] tracking-widest focus:border-[#B89650] outline-none transition-colors"
              />
            </div>
          </section>

          <section>
            <h3 className="text-[11px] text-[#B89650] uppercase tracking-[0.4em] font-medium border-b border-stone-200 pb-4 mb-8">
              Metode Pembayaran
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                "Kartu Kredit Pribadi",
                "Transfer Bank",
                "White-Glove Courier",
                "D'jadore Platinum",
              ].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMethod(m)}
                  className={`border p-5 text-[10px] uppercase tracking-[0.2em] text-center transition-all ${method === m ? "border-[#B89650] bg-[#B89650]/5 text-stone-900 font-bold shadow-md" : "border-stone-200 hover:border-stone-300 text-stone-500"}`}
                >
                  {m}
                </button>
              ))}
            </div>
          </section>
        </div>

        <div className="bg-white border border-stone-100 p-10 lg:p-12 shadow-[0_10px_40px_rgba(0,0,0,0.05)] h-fit">
          <h3 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-10 text-stone-900 border-b border-stone-200 pb-4">
            Ringkasan Koleksi
          </h3>
          <div className="space-y-6 mb-10">
            {cart.map((item, i) => (
              <div key={i} className="flex justify-between items-center">
                <span className="text-sm font-serif text-stone-600 truncate pr-4">
                  {item.name}
                </span>
                <span className="text-sm tracking-wide font-medium text-stone-800">
                  ${item.price.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
          <div className="border-t border-stone-100 pt-8 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-[10px] text-stone-400 uppercase tracking-[0.2em]">
                Subtotal
              </span>
              <span className="text-sm">${cartTotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[10px] text-stone-400 uppercase tracking-[0.2em]">
                Pajak & Asuransi
              </span>
              <span className="text-[10px] uppercase tracking-widest text-[#B89650] font-medium">
                Ditanggung Maison
              </span>
            </div>
          </div>
          <div className="border-t border-black mt-8 pt-8 flex justify-between items-baseline mb-12">
            <span className="text-[11px] uppercase tracking-[0.3em] font-bold">
              Total
            </span>
            <span className="text-4xl font-serif text-stone-900">
              ${cartTotal.toLocaleString()}
            </span>
          </div>
          <button
            type="submit"
            disabled={!method}
            className={`w-full py-5 uppercase tracking-[0.3em] text-[10px] transition-colors shadow-lg ${method ? "bg-stone-900 text-white hover:bg-[#B89650]" : "bg-stone-200 text-stone-400 cursor-not-allowed"}`}
          >
            {method ? "Konfirmasi Reservasi" : "Pilih Metode Terlebih Dahulu"}
          </button>
        </div>
      </form>
    </motion.div>
  );
};

const OrderHistoryPage = ({ orders }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="pt-40 pb-32 px-6 max-w-5xl mx-auto bg-[#FDFCF9] min-h-screen"
    >
      <div className="mb-14 text-center">
        <h2 className="text-4xl font-serif text-stone-900 tracking-tight">
          Riwayat Reservasi
        </h2>
        <div className="w-12 h-[1px] bg-[#B89650] mx-auto mt-6"></div>
      </div>

      {orders.length === 0 ? (
        <div className="text-center text-stone-400 py-20">
          <p className="uppercase tracking-widest text-xs">
            Belum ada riwayat transaksi.
          </p>
        </div>
      ) : (
        <div className="space-y-8">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-white border border-stone-100 p-8 shadow-[0_5px_20px_rgba(0,0,0,0.02)] flex flex-col md:flex-row justify-between gap-8"
            >
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-4">
                  <h3 className="text-lg font-serif tracking-widest">
                    #{order.id}
                  </h3>
                  <span className="bg-[#B89650]/10 text-[#B89650] px-3 py-1 text-[9px] uppercase tracking-widest font-medium">
                    {order.status}
                  </span>
                </div>
                <p className="text-xs text-stone-400 mb-6">
                  {new Date(order.date).toLocaleDateString("id-ID", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
                <div className="space-y-4">
                  {order.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-4 border-b border-stone-100 pb-4 last:border-0 last:pb-0"
                    >
                      <img
                        src={item.image}
                        className="w-12 h-16 object-cover border border-stone-100"
                        alt={item.name}
                      />
                      <div>
                        <p className="text-[13px] font-medium text-stone-800">
                          {item.name}
                        </p>
                        <p className="text-xs text-stone-500 italic">
                          ${item.price.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="md:text-right border-t md:border-t-0 md:border-l border-stone-100 pt-6 md:pt-0 md:pl-8 flex flex-col justify-end">
                <p className="text-[10px] text-stone-400 uppercase tracking-[0.2em] mb-1">
                  Total Pembayaran
                </p>
                <p className="text-2xl font-serif text-stone-900">
                  ${order.total.toLocaleString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
};

const ChatWidget = ({ isChatOpen, setIsChatOpen }) => {
  const [messages, setMessages] = useState([
    {
      sender: "stylist",
      text: "Selamat datang di d'jadore. Ada yang bisa kami bantu dalam perjalanan kurasi Anda hari ini?",
    },
  ]);
  const [input, setInput] = useState("");
  const endRef = React.useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isChatOpen]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    setMessages((prev) => [...prev, { sender: "user", text: input }]);
    setInput("");
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          sender: "stylist",
          text: "Tentu, hal tersebut memungkinkan. Penata gaya khusus kami akan segera mengonfirmasi ketersediaan untuk Anda.",
        },
      ]);
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isChatOpen && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.95 }}
          className="fixed bottom-28 right-10 z-[80] w-[350px] bg-white border border-stone-100 shadow-[0_20px_50px_rgba(0,0,0,0.15)] overflow-hidden flex flex-col"
        >
          <div className="bg-stone-900 text-white p-5 flex justify-between items-center">
            <div>
              <p className="text-[9px] uppercase tracking-[0.3em] text-[#B89650] mb-1">
                Live Concierge
              </p>
              <h3 className="font-serif text-[15px]">Privilege Stylist</h3>
            </div>
            <button
              onClick={() => setIsChatOpen(false)}
              className="hover:text-[#B89650] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="h-80 bg-stone-50 p-5 overflow-y-auto flex flex-col gap-4 scrollbar-hide">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] p-3.5 text-[13px] leading-relaxed ${msg.sender === "user" ? "bg-stone-900 text-white shadow-md" : "bg-white text-stone-700 border border-stone-200/50 shadow-sm"}`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          <form
            onSubmit={handleSend}
            className="border-t border-stone-100 p-4 bg-white flex gap-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Tulis pesan..."
              className="flex-1 bg-transparent text-[13px] focus:outline-none placeholder:text-stone-400"
            />
            <button
              type="submit"
              className="text-[10px] uppercase tracking-[0.2em] text-stone-900 hover:text-[#B89650] transition-colors font-bold"
            >
              Kirim
            </button>
          </form>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const ToastNotification = React.memo(({ toastNotif, setIsCartOpen }) => (
  <AnimatePresence>
    {toastNotif && (
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 1.05 }}
        className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[100] bg-white text-stone-900 p-3 shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-stone-100 flex items-center gap-5 min-w-[340px] overflow-hidden"
      >
        <div className="w-14 h-16 overflow-hidden bg-stone-50">
          <img
            src={toastNotif.image}
            className="w-full h-full object-cover"
            alt="product"
          />
        </div>
        <div className="flex-1 pr-2">
          <p className="flex items-center gap-1.5 text-[9px] uppercase tracking-[0.2em] text-[#B89650] font-bold mb-1">
            <CheckCircle2 className="w-3 h-3" /> Termuat ke Tas
          </p>
          <h4 className="font-serif text-[13px] leading-tight truncate">
            {toastNotif.productName}
          </h4>
        </div>
        <button
          onClick={() => setIsCartOpen(true)}
          className="text-[9px] uppercase tracking-widest bg-stone-900 text-white px-4 py-2 hover:bg-[#B89650] transition-colors"
        >
          Lihat
        </button>
      </motion.div>
    )}
  </AnimatePresence>
));

const CartSidebar = React.memo(
  ({
    isCartOpen,
    setIsCartOpen,
    cart,
    removeFromCart,
    cartTotal,
    setActivePage,
  }) => (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-stone-900/40 z-[60] backdrop-blur-sm"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-[70] p-10 flex flex-col shadow-2xl"
          >
            <div className="flex justify-between items-center mb-12">
              <h2 className="text-xl font-serif tracking-[0.2em] uppercase text-stone-900">
                Tas Belanja{" "}
                <span className="text-stone-400 font-sans text-sm tracking-normal">
                  ({cart.length})
                </span>
              </h2>
              <button
                onClick={() => setIsCartOpen(false)}
                className="group p-2 -mr-2"
              >
                <X className="w-6 h-6 text-stone-400 group-hover:text-stone-900 group-hover:rotate-90 transition-all duration-300" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-8 pr-2 scrollbar-hide">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-stone-300 opacity-60">
                  <ShoppingBag className="w-12 h-12 mb-6" strokeWidth={1} />
                  <p className="text-xs uppercase tracking-widest">
                    Tas Belanja Kosong
                  </p>
                </div>
              ) : (
                <AnimatePresence>
                  {cart.map((item, i) => (
                    <motion.div
                      layout
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20, scale: 0.95 }}
                      key={`${item.id}-${i}`}
                      className="flex gap-6 group"
                    >
                      <div className="w-20 h-28 bg-stone-50 overflow-hidden shrink-0 border border-stone-100">
                        <img
                          src={item.image}
                          loading="lazy"
                          className="w-full h-full object-cover"
                          alt={item.name}
                        />
                      </div>
                      <div className="flex-1 flex flex-col justify-center py-1">
                        <h3 className="font-serif text-[15px] leading-snug text-stone-800 mb-1">
                          {item.name}
                        </h3>
                        <p className="text-sm text-stone-400 italic mb-4">
                          ${item.price.toLocaleString()}
                        </p>
                        <button
                          onClick={() => removeFromCart(i)}
                          className="text-[9px] uppercase tracking-widest text-[#B89650] hover:text-red-600 w-fit transition-colors"
                        >
                          Hapus
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            <div className="pt-8 border-t border-stone-100 mt-4 bg-white">
              <div className="flex justify-between items-baseline mb-8">
                <span className="uppercase text-[10px] tracking-[0.2em] text-stone-500">
                  Estimasi Total
                </span>
                <span className="text-3xl font-serif text-stone-900">
                  ${cartTotal.toLocaleString()}
                </span>
              </div>
              <button
                onClick={() => {
                  if (cart.length > 0) {
                    setIsCartOpen(false);
                    setActivePage("checkout");
                  }
                }}
                className="w-full bg-stone-900 text-white py-5 uppercase tracking-[0.3em] text-[10px] hover:bg-[#B89650] transition-colors duration-300 flex items-center justify-center gap-3"
              >
                Lanjutkan <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  ),
);

const WishlistSidebar = React.memo(
  ({
    isWishlistOpen,
    setIsWishlistOpen,
    wishlist,
    toggleWishlist,
    addToCart,
  }) => (
    <AnimatePresence>
      {isWishlistOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsWishlistOpen(false)}
            className="fixed inset-0 bg-stone-900/40 z-[60] backdrop-blur-sm"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-[70] p-10 flex flex-col shadow-2xl"
          >
            <div className="flex justify-between items-center mb-12">
              <h2 className="text-xl font-serif tracking-[0.2em] uppercase text-stone-900">
                Wishlist{" "}
                <span className="text-stone-400 font-sans text-sm tracking-normal">
                  ({wishlist.length})
                </span>
              </h2>
              <button
                onClick={() => setIsWishlistOpen(false)}
                className="group p-2 -mr-2"
              >
                <X className="w-6 h-6 text-stone-400 group-hover:text-stone-900 group-hover:rotate-90 transition-all duration-300" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-8 pr-2 scrollbar-hide">
              {wishlist.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-stone-300 opacity-60">
                  <Heart className="w-12 h-12 mb-6" strokeWidth={1} />
                  <p className="text-xs uppercase tracking-widest text-[#B89650]">
                    Belum Ada Simpanan
                  </p>
                </div>
              ) : (
                <AnimatePresence>
                  {wishlist.map((item, i) => (
                    <motion.div
                      layout
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20, scale: 0.95 }}
                      key={`${item.id}-wishlist`}
                      className="flex gap-6 group"
                    >
                      <div className="w-20 h-28 bg-stone-50 overflow-hidden shrink-0 border border-stone-100">
                        <img
                          src={item.image}
                          loading="lazy"
                          className="w-full h-full object-cover"
                          alt={item.name}
                        />
                      </div>
                      <div className="flex-1 flex flex-col justify-center py-1">
                        <h3 className="font-serif text-[15px] leading-snug text-stone-800 mb-1">
                          {item.name}
                        </h3>
                        <p className="text-sm text-stone-400 italic mb-4">
                          ${item.price.toLocaleString()}
                        </p>
                        <div className="flex gap-4 items-center">
                          <button
                            onClick={() => addToCart(item)}
                            className="text-[9px] uppercase tracking-widest text-stone-900 hover:text-[#B89650] transition-colors border-b border-stone-300 hover:border-[#B89650] pb-0.5"
                          >
                            Ke Tas
                          </button>
                          <button
                            onClick={() => toggleWishlist(item)}
                            className="text-[9px] uppercase tracking-widest text-[#B89650] hover:text-red-600 w-fit transition-colors"
                          >
                            Hapus
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  ),
);

const Footer = React.memo(() => (
  <footer className="bg-[#0F0F0F] text-white pt-32 pb-16 px-6">
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-20 text-center md:text-left mb-20"
    >
      <div>
        <h2 className="text-2xl font-serif tracking-[0.4em] uppercase mb-8 text-white/90">
          d’jadore
        </h2>
        <p className="text-[10px] text-stone-400 leading-relaxed uppercase tracking-[0.2em] font-light">
          Menghadirkan eksklusivitas melalui ketelitian desain dan pesona
          keabadian.
        </p>
      </div>
      <div>
        <h4 className="text-[11px] uppercase tracking-[0.4em] text-white/80 font-semibold mb-8 border-b border-white/10 pb-4 inline-block">
          The Maison
        </h4>
        <div className="flex flex-col gap-4 text-[10px] text-stone-400 uppercase tracking-[0.15em] font-light">
          <span className="hover:text-white transition-colors cursor-pointer w-fit">
            The Heritage
          </span>
          <span className="hover:text-white transition-colors cursor-pointer w-fit">
            Bespoke Service
          </span>
          <span className="hover:text-white transition-colors cursor-pointer w-fit">
            Sustainability
          </span>
        </div>
      </div>
      <div>
        <h4 className="text-[11px] uppercase tracking-[0.4em] text-white/80 font-semibold mb-8 border-b border-white/10 pb-4 inline-block">
          Privilege Access
        </h4>
        <div className="flex border-b border-white/30 pb-4 focus-within:border-white transition-colors">
          <input
            type="email"
            placeholder="ALAMAT EMAIL ANDA"
            className="bg-transparent outline-none text-[10px] w-full placeholder:text-stone-600 tracking-widest text-white font-light"
          />
          <ArrowRight className="w-4 h-4 text-stone-400" />
        </div>
      </div>
    </motion.div>
    <div className="text-center flex flex-col md:flex-row items-center justify-center gap-2 text-[9px] text-stone-600 uppercase tracking-[0.5em] pt-10 border-t border-white/10 font-light mix-blend-screen">
      <span>© 2026 d’jadore Atelier.</span>
      <span className="flex items-center gap-1.5 lowercase tracking-wider">
        Made with <Heart className="w-3 h-3 text-red-700 fill-red-700" /> by 2
      </span>
    </div>
  </footer>
));

// --- MAIN APP COMPONENT ---

export default function App() {
  const [activePage, setActivePage] = useState("home");
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [orders, setOrders] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [toastNotif, setToastNotif] = useState(null);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [activeGender, setActiveGender] = useState("all"); // "all" | "men" | "women"
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    // Reset gender filter otomatis saat keluar dari halaman shop
    if (activePage !== "shop") {
      setActiveGender("all");
    }
  }, [activePage]);

  // Memoizing calculations and callbacks for optimization
  const cartTotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price, 0),
    [cart],
  );

  const addToCart = useCallback((product) => {
    setCart((prev) => [...prev, product]);
    setToastNotif({
      title: "Berhasil Ditambahkan",
      productName: product.name,
      image: product.image,
    });
    setTimeout(() => setToastNotif(null), 3000);
  }, []);

  const removeFromCart = useCallback((index) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const toggleWishlist = useCallback((product) => {
    setWishlist((prev) => {
      const exists = prev.find((p) => p.id === product.id);
      if (exists) return prev.filter((p) => p.id !== product.id);
      return [...prev, product];
    });
  }, []);

  const handleProductClick = useCallback((product) => {
    setSelectedProduct(product);
    setActivePage("detail");
  }, []);

  const handleCheckoutComplete = useCallback(() => {
    const newOrder = {
      id: "DJA-" + Math.floor(100000 + Math.random() * 900000),
      date: new Date().toISOString(),
      items: [...cart],
      total: cartTotal,
      status: "Dikemas",
    };

    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    setActivePage("orders");
    setToastNotif({
      title: "Transaksi Selesai",
      productName: "Konfirmasi telah dikirim ke kurir kami.",
      image:
        "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=200",
    });
    setTimeout(() => setToastNotif(null), 5000);
  }, [cart, cartTotal]);

  return (
    <div className="min-h-screen bg-[#FDFCF9] text-[#0F0F0F] font-sans selection:bg-[#B89650]/20 selection:text-black">
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Inter:wght@200;300;400;500;600&display=swap');
          body { font-family: 'Inter', sans-serif; -webkit-font-smoothing: antialiased; }
          .font-serif { font-family: 'Playfair Display', serif; }
          .scrollbar-hide::-webkit-scrollbar { display: none; }
          .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        `}
      </style>

      <Navbar
        setActivePage={setActivePage}
        cartCount={cart.length}
        wishlistCount={wishlist.length}
        setIsCartOpen={setIsCartOpen}
        setIsWishlistOpen={setIsWishlistOpen}
        setIsLoginOpen={setIsLoginOpen}
        user={user}
        setUser={setUser}
        activeGender={activeGender}
        setActiveGender={setActiveGender}
      />

      <CartSidebar
        isCartOpen={isCartOpen}
        setIsCartOpen={setIsCartOpen}
        cart={cart}
        removeFromCart={removeFromCart}
        cartTotal={cartTotal}
        setActivePage={setActivePage}
      />

      <WishlistSidebar
        isWishlistOpen={isWishlistOpen}
        setIsWishlistOpen={setIsWishlistOpen}
        wishlist={wishlist}
        toggleWishlist={toggleWishlist}
        addToCart={addToCart}
      />

      <main className="min-h-screen">
        <AnimatePresence mode="wait">
          {activePage === "home" && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="bg-[#FDFCF9]"
            >
              <HeroSection onShopClick={() => setActivePage("shop")} />

              <section className="py-20 md:py-40 px-4 md:px-6 max-w-7xl mx-auto text-center">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8 }}
                >
                  <span className="text-[10px] uppercase tracking-[0.4em] text-[#B89650] mb-6 block font-medium">
                    Koleksi Terpilih
                  </span>
                  <h2 className="text-3xl md:text-5xl font-serif mb-12 md:mb-20 tracking-tight text-stone-900">
                    The Modern Expression
                  </h2>
                </motion.div>

                <motion.div
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, margin: "-50px" }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 md:gap-x-12 gap-y-16 md:gap-y-20 text-left"
                >
                  {PRODUCTS.slice(0, 2).map((product, idx) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      handleProductClick={handleProductClick}
                      toggleWishlist={toggleWishlist}
                      isWishlisted={!!wishlist.find((p) => p.id === product.id)}
                    />
                  ))}
                </motion.div>
              </section>
            </motion.div>
          )}

          {activePage === "shop" && (
            <motion.div
              key="shop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="pt-28 md:pt-40 pb-20 md:pb-32 px-4 md:px-6 max-w-7xl mx-auto bg-[#FDFCF9]"
            >
              <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="mb-16 text-center"
              >
                <h2 className="text-4xl md:text-6xl font-serif tracking-tighter mb-6 text-stone-900 uppercase">
                  {activeGender === "men"
                    ? "Men's Atelier"
                    : activeGender === "women"
                    ? "Women's Atelier"
                    : "The Atelier"}
                </h2>
                <div className="w-12 h-[1px] bg-[#B89650] mx-auto mb-6"></div>
                <p className="text-stone-500 uppercase text-[10px] tracking-[0.4em] font-medium">
                  Kurasi Estetika Eksklusif
                </p>
              </motion.div>

              {/* Gender pill tabs */}
              <div className="flex items-center justify-center gap-3 mb-20">
                {["all", "men", "women"].map((g) => (
                  <motion.button
                    key={g}
                    onClick={() => setActiveGender(g)}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    className={`px-8 py-2.5 text-[9px] uppercase tracking-[0.35em] font-medium transition-all duration-300 border ${
                      activeGender === g
                        ? "bg-[#0F0F0F] text-white border-[#0F0F0F] shadow-md"
                        : "bg-white text-stone-500 border-stone-200 hover:border-stone-400 hover:text-stone-800"
                    }`}
                  >
                    {g === "all" ? "All" : g === "men" ? "Men" : "Women"}
                  </motion.button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeGender}
                  variants={staggerContainer}
                  initial="hidden"
                  animate="show"
                  exit={{ opacity: 0 }}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 md:gap-x-10 gap-y-16 md:gap-y-24"
                >
                  {PRODUCTS.filter(
                    (p) => activeGender === "all" || p.gender === activeGender
                  ).map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      handleProductClick={handleProductClick}
                      toggleWishlist={toggleWishlist}
                      isWishlisted={!!wishlist.find((p) => p.id === product.id)}
                    />
                  ))}
                </motion.div>
              </AnimatePresence>
            </motion.div>
          )}

          {activePage === "detail" && selectedProduct && (
            <motion.div
              key="detail"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="pt-28 md:pt-40 pb-20 md:pb-32 px-4 md:px-6 max-w-7xl mx-auto bg-[#FDFCF9]"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 lg:gap-24">
                <div className="aspect-[3/4] bg-stone-50 relative group overflow-hidden border border-stone-100 shadow-sm max-w-sm mx-auto w-full md:max-w-none">
                  <motion.img
                    initial={{ scale: 1.05 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.8 }}
                    src={selectedProduct.image}
                    className="w-full h-full object-cover"
                    alt={selectedProduct.name}
                  />
                </div>

                <div className="flex flex-col justify-center py-6 md:py-10">
                  <span className="text-[#B89650] text-[10px] uppercase tracking-[0.5em] mb-6 font-medium">
                    Maison {selectedProduct.category}
                  </span>
                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif mb-6 md:mb-8 tracking-tight uppercase text-stone-900 leading-tight">
                    {selectedProduct.name}
                  </h2>
                  <p className="text-2xl font-serif mb-12 text-stone-900/90">
                    ${selectedProduct.price.toLocaleString()}
                  </p>

                  <div className="h-[1px] bg-stone-200/60 w-full mb-12"></div>

                  <p className="text-stone-600 leading-relaxed mb-12 text-base lg:text-lg font-light tracking-wide text-justify">
                    {selectedProduct.description}
                  </p>

                  <div className="mb-14 p-8 bg-white border border-stone-100 shadow-sm">
                    <p className="text-[10px] uppercase tracking-[0.3em] text-stone-400 mb-3 font-medium">
                      Material Composition
                    </p>
                    <p className="text-sm font-medium text-stone-800">
                      {selectedProduct.material}
                    </p>
                  </div>

                  <div className="flex gap-4">
                    <button
                      onClick={() => addToCart(selectedProduct)}
                      className="flex-1 bg-stone-900 text-white py-5 uppercase tracking-[0.3em] text-[10px] hover:bg-[#B89650] transition-colors duration-300 shadow-lg"
                    >
                      Tambah Ke keranjang
                    </button>
                    <button
                      onClick={() => toggleWishlist(selectedProduct)}
                      className={`w-16 flex items-center justify-center transition-colors duration-300 border shadow-sm ${wishlist.find((p) => p.id === selectedProduct.id) ? "bg-stone-50 border-stone-200" : "bg-white border-stone-200 hover:border-stone-400"}`}
                    >
                      <Heart
                        className={`w-5 h-5 transition-colors ${wishlist.find((p) => p.id === selectedProduct.id) ? "fill-red-500 text-red-500" : "text-stone-400"}`}
                      />
                    </button>
                  </div>

                  {selectedProduct.stock <= 3 && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 }}
                      className="mt-8 text-[#B89650] text-[9px] uppercase tracking-[0.2em] flex items-center gap-2 font-medium bg-[#B89650]/10 w-fit px-4 py-2"
                    >
                      <Clock className="w-3 h-3" /> Edisi Terbatas — Sisa{" "}
                      {selectedProduct.stock} unit
                    </motion.p>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {activePage === "about" && (
            <motion.div
              key="about"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="pt-28 md:pt-40 pb-16 md:pb-24 px-4 md:px-6 max-w-5xl mx-auto bg-[#FDFCF9]"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 lg:gap-24 items-center">
                <motion.div
                  initial={{ x: -30, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.8 }}
                  className="space-y-10"
                >
                  <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif tracking-tight text-stone-900">
                    Filosofi <br />
                    <span className="text-amber-700/80 italic font-light">
                      d’jadore
                    </span>
                  </h2>
                  <div className="w-16 h-[1px] bg-[#B89650]"></div>
                  <p className="text-stone-600 leading-loose text-lg lg:text-xl font-serif italic text-justify">
                    "Lahir dari sebuah gagasan bahwa tekstil bukan semata alat
                    untuk menutupi, tetapi kanvas ekspresi pribadi yang utuh."
                  </p>
                  <div className="space-y-6 text-stone-500 leading-relaxed font-light text-[15px] text-justify">
                    <p>
                      Setiap kurasi kami diseleksi berdasarkan standar *haute
                      couture* tinggi, di mana akurasi potongan bertemu dengan
                      material paling murni di dunia. Kami meyakini bahwa
                      sentuhan *timeless* lebih berharga ketimbang sekadar
                      musiman.
                    </p>
                    <p>
                      Dengan d'jadore, Anda tidak hanya mengenakan busana, Anda
                      merangkul bagian dari pesona seni dan daya tarik
                      intelektual Anda.
                    </p>
                  </div>
                </motion.div>
                <div className="relative aspect-[3/4] overflow-hidden shadow-xl border border-stone-100">
                  <motion.img
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=800&auto=format&fit=crop"
                    className="w-full h-full object-cover grayscale-[40%] hover:grayscale-0 transition-all duration-1000"
                    alt="Heritage Atelier"
                  />
                  <div className="absolute inset-0 border-[10px] border-white/20 pointer-events-none"></div>
                </div>
              </div>
            </motion.div>
          )}

          {activePage === "checkout" && (
            <CheckoutPage
              key="checkout"
              cart={cart}
              cartTotal={cartTotal}
              onCancel={() => {
                setIsCartOpen(true);
                setActivePage("shop");
              }}
              onComplete={handleCheckoutComplete}
            />
          )}

          {activePage === "orders" && (
            <OrderHistoryPage key="orders" orders={orders} />
          )}
        </AnimatePresence>
      </main>

      <ChatWidget isChatOpen={isChatOpen} setIsChatOpen={setIsChatOpen} />

      <AnimatePresence>
        {isLoginOpen && (
          <Login
            onClose={() => setIsLoginOpen(false)}
            onLoginSuccess={(userData) => {
              setUser(userData);
              setIsLoginOpen(false);
              setToastNotif({
                title: "Selamat datang",
                productName: `Terima kasih telah login, ${userData.name}!`,
                image:
                  "https://images.unsplash.com/photo-1519671482677-e5e4844187f2?q=80&w=200",
              });
              setTimeout(() => setToastNotif(null), 4000);
            }}
          />
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsChatOpen((prev) => !prev)}
        className="fixed bottom-10 right-10 bg-stone-900 text-white p-4 lg:p-5 rounded-full shadow-[0_10px_40px_rgba(0,0,0,0.2)] z-[90] group hover:-translate-y-2 transition-all duration-300"
      >
        <MessageCircle className="w-5 h-5 lg:w-6 lg:h-6" strokeWidth={1.5} />
        <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-white text-stone-900 text-[9px] uppercase tracking-[0.2em] px-5 py-3 shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border border-stone-100 font-medium">
          Privilege Stylist
        </span>
      </button>

      <Footer />
    </div>
  );
}
