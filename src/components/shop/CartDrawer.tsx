"use client";
import Link from "next/link";
import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useCart, prixLigne, total, nbArticles } from "@/lib/cart";
import { getProduit } from "@/lib/catalogue";
import { fcfa } from "@/lib/format";
import ProductImage from "./ProductImage";

export default function CartDrawer() {
  const { lignes, drawer, open, setQty, remove } = useCart();
  useEffect(() => {
    if (!drawer) return;
    window.__lenis?.stop();
    const k = (e: KeyboardEvent) => e.key === "Escape" && open(false);
    window.addEventListener("keydown", k);
    return () => {
      window.__lenis?.start();
      window.removeEventListener("keydown", k);
    };
  }, [drawer, open]);

  return (
    <AnimatePresence>
      {drawer && (
        <motion.div className="fixed inset-0 z-[95]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-[#0b1150]/30 backdrop-blur-sm" onClick={() => open(false)} />
          <motion.aside
            role="dialog"
            aria-label="Votre panier"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="absolute right-0 top-0 flex h-full w-[min(100vw,440px)] flex-col bg-white shadow-[-30px_0_80px_-30px_rgba(11,17,80,.4)]"
          >
            <div className="flex items-center justify-between border-b border-line px-6 py-5">
              <div>
                <p className="font-display text-xl font-semibold">Votre panier</p>
                <p className="text-[13px] text-ink-2">{nbArticles(lignes)} article{nbArticles(lignes) > 1 ? "s" : ""} · gardé sur cet appareil</p>
              </div>
              <button type="button" onClick={() => open(false)} className="grid h-10 w-10 place-items-center rounded-full bg-muted hover:bg-line" aria-label="Fermer le panier">
                <X size={18} />
              </button>
            </div>
            <ul className="flex-1 space-y-3 overflow-y-auto px-4 py-4" data-lenis-prevent>
              {lignes.length === 0 && (
                <li className="flex flex-col items-center px-6 py-16 text-center">
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-ynem-50 text-ynem">
                    <ShoppingBag />
                  </span>
                  <p className="mt-4 font-display text-lg font-semibold">Panier vide</p>
                  <p className="mt-1 text-sm text-ink-2">Ajoutez un appareil, on s&apos;occupe du reste sur WhatsApp.</p>
                  <Link href="/boutique/" onClick={() => open(false)} className="yn-btn yn-btn-primary mt-6">
                    Voir la boutique
                  </Link>
                </li>
              )}
              <AnimatePresence initial={false}>
                {lignes.map((l) => {
                  const p = getProduit(l.slug);
                  if (!p) return null;
                  const c = p.couleurs.find((x) => x.nom === l.couleur);
                  return (
                    <motion.li key={l.key} layout initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 40, height: 0 }} className="flex gap-3 rounded-2xl bg-muted p-3">
                      <ProductImage p={p} src={c?.image} couleur={l.couleur} className="h-20 w-20 shrink-0 rounded-xl bg-white object-contain p-1" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-display text-[15px] font-semibold">{p.modele}</p>
                        <p className="text-[12px] text-ink-2">{[l.stockage !== "Standard" ? l.stockage : "", l.couleur, p.etat].filter(Boolean).join(" · ")}</p>
                        <div className="mt-2 flex items-center justify-between">
                          <div className="flex items-center rounded-full bg-white ring-1 ring-line">
                            <button type="button" onClick={() => setQty(l.key, l.qty - 1)} className="grid h-8 w-8 place-items-center" aria-label="Retirer un">
                              <Minus size={14} />
                            </button>
                            <span className="w-6 text-center text-sm font-semibold tabular-nums">{l.qty}</span>
                            <button type="button" onClick={() => setQty(l.key, Math.min(9, l.qty + 1))} className="grid h-8 w-8 place-items-center" aria-label="Ajouter un">
                              <Plus size={14} />
                            </button>
                          </div>
                          <span className="text-sm font-semibold text-ynem">{fcfa(prixLigne(l))}</span>
                        </div>
                      </div>
                      <button type="button" onClick={() => remove(l.key)} className="self-start p-1 text-ink-2 hover:text-sold" aria-label={`Supprimer ${p.modele}`}>
                        <Trash2 size={15} />
                      </button>
                    </motion.li>
                  );
                })}
              </AnimatePresence>
            </ul>
            {lignes.length > 0 && (
              <div className="border-t border-line px-6 pb-6 pt-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-ink-2">Total</span>
                  <span className="font-display text-2xl font-bold text-ink">{fcfa(total(lignes))}</span>
                </div>
                <p className="mt-1 text-[12px] text-ink-2">Livraison Yango ou expédition calculée sur WhatsApp.</p>
                <Link href="/panier/#commande" onClick={() => open(false)} className="yn-btn yn-btn-wa mt-4 w-full">
                  Commander sur WhatsApp
                </Link>
                <Link href="/panier/" onClick={() => open(false)} className="mt-2 block text-center text-[13px] font-medium text-ynem hover:underline">
                  Voir le panier complet
                </Link>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
