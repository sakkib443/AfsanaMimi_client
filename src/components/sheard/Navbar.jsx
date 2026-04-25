"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { BiMenu, BiX } from "react-icons/bi";
import {
  LuShoppingCart, LuUser, LuArrowRight,
  LuLogOut, LuLayoutDashboard, LuChevronDown,
  LuSun, LuMoon,
} from "react-icons/lu";
import { useSelector } from "react-redux";
import { useLanguage } from "@/context/LanguageContext";
import { motion, AnimatePresence } from "framer-motion";

// ─────────────────────────────────────────────────────────────────────────────
const Navbar = () => {
  const [scrolled, setScrolled]               = useState(false);
  const [drawerOpen, setDrawerOpen]           = useState(false);
  const [profileOpen, setProfileOpen]         = useState(false);
  const [isDark, setIsDark]                   = useState(false);
  const [user, setUser]                       = useState(null);
  const [mounted, setMounted]                 = useState(false);

  const pathname  = usePathname();
  const router    = useRouter();
  const { language } = useLanguage();
  const { items = [] } = useSelector((s) => s.cart || {});

  const isHome    = pathname === "/";
  const isTop     = isHome && !scrolled;           // transparent zone
  const bn        = language === "bn";
  const bengaliClass = bn ? "hind-siliguri" : "";

  /* scroll */
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  /* mount + user */
  useEffect(() => {
    setMounted(true);
    try {
      const saved = localStorage.getItem("user");
      if (saved) setUser(JSON.parse(saved));
      const theme = localStorage.getItem("theme");
      if (theme === "dark") {
        setIsDark(true);
        document.documentElement.classList.add("dark");
      }
    } catch (_) {}
  }, []);

  /* click-outside profile */
  useEffect(() => {
    const fn = (e) => {
      if (profileOpen && !e.target.closest(".profile-wrap"))
        setProfileOpen(false);
    };
    document.addEventListener("click", fn);
    return () => document.removeEventListener("click", fn);
  }, [profileOpen]);

  const toggleDark = () => {
    const next = !isDark;
    setIsDark(next);
    try {
      if (next) {
        document.documentElement.classList.add("dark");
        localStorage.setItem("theme", "dark");
      } else {
        document.documentElement.classList.remove("dark");
        localStorage.setItem("theme", "light");
      }
    } catch (_) {}
  };

  const logout = () => {
    try { localStorage.removeItem("token"); localStorage.removeItem("user"); } catch (_) {}
    setUser(null);
    setDrawerOpen(false);
    router.replace("/login");
  };

  const links = [
    { href: "/",             label: bn ? "হোম"                  : "HOME"          },
    { href: "/website",      label: bn ? "ওয়েবসাইট"            : "WEBSITES"      },
    { href: "/ielts-software", label: bn ? "IELTS সফটওয়্যার"   : "IELTS"         },
    { href: "/happy-clients",label: bn ? "ক্লায়েন্ট"           : "CLIENTS"       },
    { href: "/about",        label: bn ? "সম্পর্কে"             : "ABOUT"         },
    { href: "/contact",      label: bn ? "যোগাযোগ"             : "CONTACT"       },
  ];

  /* nav bg */
  const navClass = isTop
    ? "bg-transparent"
    : scrolled
    ? "bg-black/75 backdrop-blur-xl border-b border-white/10 shadow-[0_2px_24px_rgba(0,0,0,0.35)]"
    : "bg-white dark:bg-[#0a0a0a] border-b border-gray-100 dark:border-white/10";

  /* text color helpers */
  const linkColor = (active) =>
    isTop
      ? active ? "text-white" : "text-white/65 hover:text-white"
      : active
      ? "text-[#0d9488] dark:text-[#0d9488]"
      : "text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white";

  const iconRing = isTop
    ? "border-white/25 text-white/70 hover:text-white hover:border-white/60 hover:bg-white/10"
    : "border-gray-200 dark:border-white/10 text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white hover:bg-gray-50 dark:hover:bg-white/5";

  return (
    <>
      {/* ── MOBILE DRAWER ───────────────────────────────────────────────── */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 bg-black/65 backdrop-blur-sm z-[80] lg:hidden"
            />
            <motion.aside
              initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 240 }}
              className="fixed top-0 left-0 h-full w-72 bg-[#080808] border-r border-white/8 z-[90] flex flex-col lg:hidden"
            >
              {/* header */}
              <div className="flex items-center justify-between px-6 py-5 border-b border-white/8">
                <Link href="/" onClick={() => setDrawerOpen(false)}>
                  <span className="text-xl font-black font-teko uppercase text-white tracking-tight">
                    AFSANA <span className="text-[#0d9488]">MIMI</span>
                  </span>
                </Link>
                <button
                  onClick={() => setDrawerOpen(false)}
                  className="w-8 h-8 flex items-center justify-center rounded-full border border-white/10 text-white/40 hover:text-white transition"
                >
                  <BiX size={18} />
                </button>
              </div>

              {/* links */}
              <nav className="flex-1 px-4 py-5 overflow-y-auto space-y-0.5">
                {links.map(({ href, label }) => (
                  <Link
                    key={href} href={href}
                    onClick={() => setDrawerOpen(false)}
                    className={`flex items-center justify-between px-4 py-3 rounded-lg text-[13px] font-bold tracking-widest font-teko uppercase transition-all ${bengaliClass} ${
                      pathname === href
                        ? "text-[#0d9488] bg-[#0d9488]/8 border-l-2 border-[#0d9488]"
                        : "text-white/50 hover:text-white hover:bg-white/4 border-l-2 border-transparent"
                    }`}
                  >
                    {label}
                    <LuArrowRight size={12} className="opacity-30" />
                  </Link>
                ))}
              </nav>

              {/* footer */}
              <div className="px-4 py-5 border-t border-white/8 space-y-2">
                {/* dark mode */}
                <button
                  onClick={toggleDark}
                  className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg border border-white/8 text-white/40 hover:text-white text-[12px] font-bold uppercase font-teko tracking-widest transition"
                >
                  {isDark ? <LuMoon size={14} className="text-amber-400" /> : <LuSun size={14} className="text-amber-400" />}
                  {isDark ? "Dark" : "Light"} Mode
                </button>

                {/* user */}
                {mounted && user ? (
                  <>
                    <Link
                      href={user.role === "admin" ? "/dashboard/admin" : "/dashboard/user"}
                      onClick={() => setDrawerOpen(false)}
                      className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/8 text-white/50 hover:text-white text-[12px] font-bold uppercase font-teko tracking-widest transition"
                    >
                      <LuLayoutDashboard size={14} /> Dashboard
                    </Link>
                    <button
                      onClick={logout}
                      className="w-full flex items-center gap-2 px-4 py-2.5 rounded-lg border border-red-900/30 text-red-400/60 hover:text-red-400 text-[12px] font-bold uppercase font-teko tracking-widest transition"
                    >
                      <LuLogOut size={14} /> Logout
                    </button>
                  </>
                ) : (
                  <Link
                    href={`/login?redirect=${encodeURIComponent(pathname)}`}
                    onClick={() => setDrawerOpen(false)}
                    className="block w-full text-center py-2.5 rounded-lg bg-[#0d9488] text-white text-[12px] font-black uppercase font-teko tracking-widest hover:bg-[#0b8076] transition"
                  >
                    Login
                  </Link>
                )}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* ── MAIN NAV ────────────────────────────────────────────────────── */}
      <nav className={`transition-all duration-400 ${navClass}`}>
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-[70px]">

            {/* LOGO */}
            <Link href="/" className="flex-shrink-0">
              <span className={`text-2xl font-black font-teko uppercase tracking-tight leading-none transition-colors duration-300 ${
                isTop ? "text-white" : "text-black dark:text-white"
              }`}>
                AFSANA <span className="text-[#0d9488]">MIMI</span>
              </span>
            </Link>

            {/* CENTER LINKS — desktop */}
            <div className="hidden lg:flex items-center gap-1">
              {links.map(({ href, label }) => {
                const active = pathname === href;
                return (
                  <Link
                    key={href} href={href}
                    className={`relative px-4 py-1.5 text-[14px] font-medium transition-all duration-200 group ${bengaliClass} ${linkColor(active)}`}
                  >
                    {label}
                    <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] rounded-full transition-all duration-300 ${
                      isTop ? "bg-white" : "bg-[#0d9488]"
                    } ${active ? "w-4" : "w-0 group-hover:w-4"}`} />
                  </Link>
                );
              })}
            </div>

            {/* RIGHT — minimal icons */}
            <div className="flex items-center gap-1.5">

              {/* Cart (with badge) */}
              {mounted && (
                <Link
                  href="/cart"
                  className={`relative w-9 h-9 flex items-center justify-center rounded-full border transition-all ${iconRing}`}
                >
                  <LuShoppingCart size={15} />
                  {items.length > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#0d9488] text-white text-[9px] font-black rounded-full flex items-center justify-center">
                      {items.length}
                    </span>
                  )}
                </Link>
              )}

              {/* Dark mode */}
              <button
                onClick={toggleDark}
                className={`hidden lg:flex w-9 h-9 items-center justify-center rounded-full border transition-all ${iconRing}`}
              >
                {mounted && (isDark
                  ? <LuMoon size={15} className="text-amber-400" />
                  : <LuSun size={15} className="text-amber-400" />
                )}
              </button>

              {/* User / login — desktop */}
              {mounted && user ? (
                <div className="profile-wrap relative hidden sm:block">
                  <button
                    onClick={() => setProfileOpen(!profileOpen)}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all ${iconRing}`}
                  >
                    <div className="w-6 h-6 rounded-full bg-[#0d9488] flex items-center justify-center overflow-hidden">
                      {user.image
                        ? <img src={user.image} alt={user.name} className="w-full h-full object-cover" />
                        : <span className="text-white text-[9px] font-black font-teko uppercase">{(user.name || "U")[0]}</span>
                      }
                    </div>
                    <LuChevronDown size={11} className={`transition-transform duration-200 ${profileOpen ? "rotate-180" : ""}`} />
                  </button>

                  <AnimatePresence>
                    {profileOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 6, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.97 }}
                        transition={{ duration: 0.15 }}
                        className="absolute top-full right-0 mt-2 w-44 bg-[#0a0a0a] border border-white/10 rounded-xl shadow-[0_16px_50px_rgba(0,0,0,0.6)] overflow-hidden z-50"
                      >
                        <div className="p-3 border-b border-white/8">
                          <p className="text-[11px] font-black font-teko uppercase text-white tracking-widest truncate">
                            {user.name || user.gmail?.split("@")[0]}
                          </p>
                          <p className="text-[9px] text-white/25 uppercase tracking-widest">{user.role || "Member"}</p>
                        </div>
                        <div className="p-1.5">
                          <Link
                            href={user.role === "admin" ? "/dashboard/admin" : "/dashboard/user"}
                            onClick={() => setProfileOpen(false)}
                            className="flex items-center gap-2 px-3 py-2 rounded-lg text-white/50 hover:text-white hover:bg-white/5 text-[11px] font-bold uppercase font-teko tracking-widest transition"
                          >
                            <LuLayoutDashboard size={13} /> Dashboard
                          </Link>
                          <button
                            onClick={() => { setProfileOpen(false); logout(); }}
                            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-red-400/60 hover:text-red-400 hover:bg-red-900/10 text-[11px] font-bold uppercase font-teko tracking-widest transition mt-0.5"
                          >
                            <LuLogOut size={13} /> Logout
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : mounted ? (
                <Link
                  href={`/login?redirect=${encodeURIComponent(pathname)}`}
                  className={`hidden sm:flex items-center gap-1.5 px-5 py-2 rounded-full border text-[13px] font-semibold transition-all ${
                    isTop
                      ? "border-white/25 text-white/70 hover:bg-white hover:text-black hover:border-white"
                      : "border-[#0d9488] text-[#0d9488] hover:bg-[#0d9488] hover:text-white"
                  }`}
                >
                  <LuUser size={12} /> Login
                </Link>
              ) : null}

              {/* Separator + hamburger — reference style */}
              <span className={`hidden lg:block w-px h-5 mx-1 ${isTop ? "bg-white/20" : "bg-gray-200 dark:bg-white/10"}`} />

              <button
                onClick={() => setDrawerOpen(true)}
                className={`w-9 h-9 flex items-center justify-center rounded-full border transition-all lg:rounded-none lg:border-none lg:w-auto lg:h-auto lg:px-0 ${iconRing}`}
              >
                <BiMenu size={18} />
              </button>

            </div>
          </div>
        </div>
      </nav>

      <style jsx global>{`
        .hind-siliguri { font-family: 'Hind Siliguri', sans-serif; }
      `}</style>
    </>
  );
};

export default Navbar;