"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { getProduit } from "./catalogue";

export type Ligne = { key: string; slug: string; stockage: string; couleur: string; qty: number };

type CartState = {
  lignes: Ligne[];
  drawer: boolean;
  bump: number;
  add: (l: Omit<Ligne, "key" | "qty">, qty?: number) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  replace: (lignes: Ligne[]) => void;
  clear: () => void;
  open: (v: boolean) => void;
};

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lignes: [],
      drawer: false,
      bump: 0,
      add: (l, qty = 1) =>
        set((s) => {
          const key = [l.slug, l.stockage, l.couleur].join("|");
          const found = s.lignes.find((x) => x.key === key);
          const lignes = found ? s.lignes.map((x) => (x.key === key ? { ...x, qty: x.qty + qty } : x)) : [...s.lignes, { ...l, key, qty }];
          return { lignes, bump: s.bump + 1, drawer: true };
        }),
      setQty: (key, qty) => set((s) => ({ lignes: qty <= 0 ? s.lignes.filter((x) => x.key !== key) : s.lignes.map((x) => (x.key === key ? { ...x, qty } : x)) })),
      remove: (key) => set((s) => ({ lignes: s.lignes.filter((x) => x.key !== key) })),
      replace: (lignes) => set({ lignes }),
      clear: () => set({ lignes: [] }),
      open: (drawer) => set({ drawer }),
    }),
    { name: "ynem-panier", partialize: (s) => ({ lignes: s.lignes }) },
  ),
);

export function prixLigne(l: Ligne) {
  const p = getProduit(l.slug);
  const v = p?.variantes.find((x) => x.stockage === l.stockage) ?? p?.variantes[0];
  return (v?.prix ?? 0) * l.qty;
}
export const total = (lignes: Ligne[]) => lignes.reduce((s, l) => s + prixLigne(l), 0);
export const nbArticles = (lignes: Ligne[]) => lignes.reduce((s, l) => s + l.qty, 0);

/** Panier partageable : /panier?c=<base64url> */
export function encodePanier(lignes: Ligne[]) {
  const raw = JSON.stringify(lignes.map((l) => [l.slug, l.stockage, l.couleur, l.qty]));
  return btoa(unescape(encodeURIComponent(raw))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
export function decodePanier(c: string): Ligne[] {
  try {
    const raw = decodeURIComponent(escape(atob(c.replace(/-/g, "+").replace(/_/g, "/"))));
    const arr = JSON.parse(raw) as [string, string, string, number][];
    return arr
      .filter(([slug]) => getProduit(slug))
      .map(([slug, stockage, couleur, qty]) => ({ slug, stockage, couleur, qty: Math.max(1, Math.min(9, qty | 0)), key: [slug, stockage, couleur].join("|") }));
  } catch {
    return [];
  }
}
