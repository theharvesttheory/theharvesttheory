import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Logo from "./Logo";
import { EASE } from "./Reveal";
import { lenisRef } from "@/context/app";

const SHOP_SUBMENU = [
  { to: "/products?cat=botanical-infusions", label: "Botanical Infusions" },
  { to: "/products?cat=leaf-teas", label: "Leaf Teas" },
  { to: "/products?cat=cacao", label: "Cacao Products" },
  { to: "/products", label: "All Products" },
];

const LINKS = [
  { to: "/products", label: "Shop", submenu: SHOP_SUBMENU },
  { to: "/collections", label: "Gifting" },
  { to: "/story", label: "Our Theory" },
  { to: "/recipes", label: "Recipes & Rituals" },
  { to: "/journal", label: "Journal" },
];

const MOBILE_LINKS = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Shop All" },
  { to: "/products?cat=botanical-infusions", label: "Botanical Infusions", indent: true },
  { to: "/products?cat=leaf-teas", label: "Leaf Teas", indent: true },
  { to: "/products?cat=cacao", label: "Cacao Products", indent: true },
  { to: "/collections", label: "Gifting" },
  { to: "/story", label: "Our Theory" },
  { to: "/recipes", label: "Recipes & Rituals" },
  { to: "/journal", label: "Journal" },
  { to: "/quiz", label: "Find Your Match" },
  { to: "/contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setShopOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (open) lenisRef.current?.stop();
    else lenisRef.current?.start();
  }, [open]);

  const isActive = (to) => {
    if (to === "/products") return location.pathname === "/products";
    return location.pathname.startsWith(to);
  };

  return (
    <>
      <header
        data-testid="site-nav"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-cream/85 backdrop-blur-xl border-b border-linewarm"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-[1500px] items-center justify-between px-6 md:px-10 lg:px-16 py-4">
          <Link
            to="/"
            data-testid="nav-logo-home"
            className="flex items-center"
            aria-label="The Harvest Theory  - home"
          >
            <Logo className="h-14 md:h-16 w-auto" />
          </Link>

          <nav className="hidden lg:flex items-center gap-6 lg:gap-8 xl:gap-12">
            {LINKS.map((l) =>
              l.submenu ? (
                <div
                  key={l.to}
                  className="relative"
                  onMouseEnter={() => setShopOpen(true)}
                  onMouseLeave={() => setShopOpen(false)}
                >
                  <Link
                    to={l.to}
                    className={`relative flex items-center gap-1 px-1 py-2 text-[11px] uppercase tracking-[0.18em] transition-colors duration-300 ${
                      isActive(l.to) ? "text-olive" : "text-ink/75 hover:text-olive"
                    }`}
                  >
                    {l.label}
                    <ChevronDown size={12} strokeWidth={1.5} className={`transition-transform duration-300 ${shopOpen ? "rotate-180" : ""}`} />
                    {isActive(l.to) && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute bottom-1 left-1 right-1 h-px bg-olive"
                      />
                    )}
                  </Link>
                  <AnimatePresence>
                    {shopOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2, ease: EASE }}
                        className="absolute left-0 top-full pt-2"
                      >
                        <div className="min-w-[200px] border border-linewarm bg-cream/95 backdrop-blur-xl py-3">
                          {l.submenu.map((s) => (
                            <Link
                              key={s.to}
                              to={s.to}
                              className="block px-5 py-2.5 text-[11px] uppercase tracking-[0.16em] text-ink/75 transition-colors duration-200 hover:text-olive hover:bg-creamdeep/60"
                            >
                              {s.label}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={l.to}
                  to={l.to}
                  className={`relative px-1 py-2 text-[11px] uppercase tracking-[0.18em] transition-colors duration-300 ${
                    isActive(l.to) ? "text-olive" : "text-ink/75 hover:text-olive"
                  }`}
                >
                  {l.label}
                  {isActive(l.to) && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute bottom-1 left-1 right-1 h-px bg-olive"
                    />
                  )}
                </Link>
              )
            )}
            <Link
              to="/contact"
              data-testid="nav-cta"
              className="ml-2 bg-olive px-5 py-2.5 text-[11px] uppercase tracking-[0.18em] text-cream transition-colors duration-300 hover:bg-olivedeep"
            >
              Get in Touch
            </Link>
          </nav>

          <button
            data-testid="nav-mobile-toggle"
            className="lg:hidden flex flex-col justify-center items-end gap-[7px] w-10 h-10"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <span
              className={`h-px bg-ink transition-all duration-300 ${
                open ? "w-7 rotate-45 translate-y-[4px]" : "w-7"
              }`}
            />
            <span
              className={`h-px bg-ink transition-all duration-300 ${
                open ? "w-7 -rotate-45 -translate-y-[4px]" : "w-5"
              }`}
            />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            data-testid="nav-mobile-menu"
            className="fixed inset-0 z-40 bg-cream flex flex-col justify-between pt-28 pb-10 px-6 overflow-y-auto"
            initial={{ opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <nav className="flex flex-col gap-1">
              {MOBILE_LINKS.map((l, i) => (
                <motion.div
                  key={l.to + l.label}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: EASE, delay: 0.08 + i * 0.04 }}
                >
                  <Link
                    to={l.to}
                    className={`block py-2 ${
                      l.indent
                        ? "pl-8 font-sans text-base font-light text-ink/70"
                        : "font-display font-light text-[2.4rem] leading-tight text-ink"
                    } ${
                      location.pathname === l.to ||
                      (l.to.includes("?") && location.pathname + location.search === l.to)
                        ? "!text-olive"
                        : ""
                    }`}
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <motion.p
              className="text-[11px] uppercase tracking-[0.24em] text-ink/55"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              The right ingredients. Harvested at the right time.
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
