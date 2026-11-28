"use client";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Fuse from "fuse.js";
import { Search, X } from "lucide-react";
import { getProduits, prixMin } from "@/lib/catalogue";
import { fcfa } from "@/lib/format";
import ProductImage from "@/components/shop/ProductImage";

const SUGGESTIONS = ["iPhone 17 Pro Max", "AirPods", "MacBook", "Reconditionné", "Orange cosmique"];

export default function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const fuse = useMemo(
    () =>
      new Fuse(getProduits(), {
        keys: [
          { name: "modele", weight: 3 },
          { name: "serie", weight: 2 },
          { name: "categorie", weight: 1 },
          { name: "etat", weight: 1 },
          { name: "couleurs.nom", weight: 1 },
        ],
        threshold: 0.35,
        ignoreLocation: true,
      }),
    [],
  );
  const res = q.trim() ? fuse.search(q).slice(0, 8).map((r) => r.item) : getProduits().filter((p) => p.enAvant).slice(0, 6);

  useEffect(() => {
    if (!open) return;
    setTimeout(() => input.current?.focus(), 60);
    window.__lenis?.stop();
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => {
      window.removeEventListener("keydown", k);
      window.__lenis?.start();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[90] bg-[#0b1150]/30 backdrop-blur-md" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div
            role="dialog"
            aria-label="Recherche"
            initial={{ y: -30, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="mx-auto mt-[9vh] w-[min(94vw,720px)] overflow-hidden rounded-[28px] bg-white shadow-[0_40px_120px_-30px_rgba(11,17,80,.55)]"
          >
            <div className="flex items-center gap-3 border-b border-line px-5">
              <Search size={20} className="text-ynem-light" />
              <input
                ref={input}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="iPhone, MacBook, couleur, état…"
                className="h-16 flex-1 bg-transparent text-lg outline-none placeholder:text-ink-2/60"
                aria-label="Rechercher"
              />
              <button type="button" onClick={onClose} className="grid h-9 w-9 place-items-center rounded-full hover:bg-muted" aria-label="Fermer">
                <X size={18} />
              </button>
            </div>
            {!q && (
              <div className="flex flex-wrap gap-2 px-5 pt-4">
                {SUGGESTIONS.map((s) => (
                  <button key={s} type="button" onClick={() => setQ(s)} className="rounded-full bg-ynem-50 px-3 py-1.5 text-[13px] font-medium text-ynem transition hover:bg-ynem-100">
                    {s}
                  </button>
                ))}
              </div>
            )}
            <ul className="max-h-[60vh] overflow-y-auto p-3" data-lenis-prevent>
              {res.length === 0 && <li className="px-3 py-10 text-center text-ink-2">Aucun résultat. Écrivez-nous sur WhatsApp, on le trouve pour vous.</li>}
              {res.map((p) => (
                <li key={p.slug}>
                  <Link href={`/produit/${p.slug}/`} onClick={onClose} className="flex items-center gap-4 rounded-2xl p-2.5 transition hover:bg-muted">
                    <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-muted">
                      <ProductImage p={p} className="h-full w-full object-contain p-1" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-display font-semibold">{p.modele}</span>
                      <span className="block text-[13px] text-ink-2">
                        {p.etat} · {p.couleurs.length} couleur{p.couleurs.length > 1 ? "s" : ""}
                      </span>
                    </span>
                    <span className="text-right text-[13px] font-semibold text-ynem">dès {fcfa(prixMin(p))}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
