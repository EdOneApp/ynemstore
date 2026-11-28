"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import Logo from "@/components/brand/Logo";
import { useCart, nbArticles } from "@/lib/cart";
import { getCategories } from "@/lib/catalogue";
import SearchOverlay from "./SearchOverlay";

const LIENS = [
  { href: "/boutique/", label: "Boutique" },
  ...getCategories().slice(0, 5).map((c) => ({ href: `/boutique/${c.slug}/`, label: c.nom })),
  { href: "/reprise/", label: "Reprise" },
  { href: "/authentiques/", label: "Authentiques" },
  { href: "/contact/", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const lignes = useCart((s) => s.lignes);
  const bump = useCart((s) => s.bump);
  const open = useCart((s) => s.open);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const count = mounted ? nbArticles(lignes) : 0;

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setMenu(false), [pathname]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearch(true);
      }
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled || menu ? "yn-glass shadow-[0_1px_0_rgba(0,0,0,.06)]" : "bg-transparent"}`}>
        <nav className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-4 px-5 md:px-8" aria-label="Navigation principale">
          <Link href="/" aria-label="Ynem Store, accueil" className="shrink-0">
            <Logo />
          </Link>
          <ul className="hidden items-center gap-1 lg:flex">
            {LIENS.map((l) => {
              const active = l.href === "/boutique/" ? pathname === "/boutique/" : pathname.startsWith(l.href);
              return (
                <li key={l.href}>
                  <Link href={l.href} className={`relative rounded-full px-3 py-2 text-[13.5px] font-medium transition-colors ${active ? "text-ynem" : "text-ink/75 hover:text-ink"}`}>
                    {l.label}
                    {active && <motion.span layoutId="nav-dot" className="absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-ynem-light" />}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="flex items-center gap-1">
            <button type="button" onClick={() => setSearch(true)} className="grid h-10 w-10 place-items-center rounded-full text-ink/80 transition hover:bg-black/5 hover:text-ink" aria-label="Rechercher un produit">
              <Search size={19} />
            </button>
            <button type="button" onClick={() => open(true)} className="relative grid h-10 w-10 place-items-center rounded-full text-ink/80 transition hover:bg-black/5 hover:text-ink" aria-label={`Panier, ${count} article${count > 1 ? "s" : ""}`}>
              <ShoppingBag size={19} />
              <AnimatePresence>
                {count > 0 && (
                  <motion.span
                    key={bump}
                    initial={{ scale: 0.4 }}
                    animate={{ scale: [1.5, 1] }}
                    className="absolute right-0.5 top-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-ynem px-1 text-[10px] font-bold text-white"
                  >
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
            <button type="button" onClick={() => setMenu((m) => !m)} className="grid h-10 w-10 place-items-center rounded-full text-ink lg:hidden" aria-label={menu ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={menu}>
              {menu ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
        <AnimatePresence>
          {menu && (
            <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }} className="overflow-hidden lg:hidden">
              <ul className="px-5 pb-6 pt-2">
                {LIENS.map((l, i) => (
                  <motion.li key={l.href} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * i }}>
                    <Link href={l.href} className="flex items-center justify-between border-b border-line py-3.5 font-display text-2xl font-semibold tracking-tight">
                      {l.label}
                      <span className="text-ynem-light">→</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
      <SearchOverlay open={search} onClose={() => setSearch(false)} />
    </>
  );
}
