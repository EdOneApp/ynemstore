"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Fuse from "fuse.js";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { getCategories, prixMin, type Produit } from "@/lib/catalogue";
import { fcfa } from "@/lib/format";
import ProductCard from "./ProductCard";

type Tri = "pertinence" | "prix-asc" | "prix-desc" | "nouveautes";
const PRIX = [
  { id: "all", label: "Tous les prix", min: 0, max: Infinity },
  { id: "300", label: "Moins de 300 000", min: 0, max: 300000 },
  { id: "700", label: "300 000 – 700 000", min: 300000, max: 700000 },
  { id: "1200", label: "700 000 – 1 200 000", min: 700000, max: 1200000 },
  { id: "plus", label: "Plus de 1 200 000", min: 1200000, max: Infinity },
];

function Chip({ on, children, onClick }: { on: boolean; children: React.ReactNode; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={on} className={`rounded-full px-3.5 py-2 text-[13px] font-medium transition ${on ? "bg-ynem text-white" : "bg-white text-ink ring-1 ring-line hover:ring-ynem/30"}`}>
      {children}
    </button>
  );
}

export default function ShopBrowser({ produits, categorie }: { produits: Produit[]; categorie?: string }) {
  const [q, setQ] = useState("");
  const [series, setSeries] = useState<string[]>([]);
  const [etats, setEtats] = useState<string[]>([]);
  const [stockages, setStockages] = useState<string[]>([]);
  const [couleur, setCouleur] = useState<string | null>(null);
  const [prix, setPrix] = useState("all");
  const [dispo, setDispo] = useState(false);
  const [tri, setTri] = useState<Tri>("pertinence");
  const [panel, setPanel] = useState(false);

  const opts = useMemo(() => {
    const uniq = (a: string[]) => [...new Set(a)];
    return {
      series: uniq(produits.map((p) => p.serie)),
      etats: uniq(produits.map((p) => p.etat)),
      stockages: uniq(produits.flatMap((p) => p.variantes.map((v) => v.stockage))).filter((s) => /Go|To/.test(s) && s.length < 8),
      couleurs: uniq(produits.flatMap((p) => p.couleurs.map((c) => `${c.nom}|${c.hex}`))).slice(0, 28),
    };
  }, [produits]);

  const fuse = useMemo(() => new Fuse(produits, { keys: ["modele", "serie", "etat", "couleurs.nom", "descriptionCourte"], threshold: 0.35, ignoreLocation: true }), [produits]);

  const list = useMemo(() => {
    let l = q.trim() ? fuse.search(q).map((r) => r.item) : produits;
    const tg = (arr: string[], v: string) => arr.length === 0 || arr.includes(v);
    const pr = PRIX.find((x) => x.id === prix)!;
    l = l.filter(
      (p) =>
        tg(series, p.serie) &&
        tg(etats, p.etat) &&
        (stockages.length === 0 || p.variantes.some((v) => stockages.includes(v.stockage))) &&
        (!couleur || p.couleurs.some((c) => c.nom === couleur)) &&
        prixMin(p) >= pr.min &&
        prixMin(p) < pr.max &&
        (!dispo || p.statut === "Disponible"),
    );
    const vendu = (p: Produit) => Number(p.statut === "Vendu");
    const sorted = [...l];
    if (tri === "prix-asc") sorted.sort((a, b) => vendu(a) - vendu(b) || prixMin(a) - prixMin(b));
    if (tri === "prix-desc") sorted.sort((a, b) => vendu(a) - vendu(b) || prixMin(b) - prixMin(a));
    if (tri === "nouveautes") sorted.sort((a, b) => vendu(a) - vendu(b) || b.annee - a.annee);
    return sorted;
  }, [q, fuse, produits, series, etats, stockages, couleur, prix, dispo, tri]);

  const toggle = (set: (f: (a: string[]) => string[]) => void, v: string) => set((a) => (a.includes(v) ? a.filter((x) => x !== v) : [...a, v]));
  const nbFiltres = series.length + etats.length + stockages.length + (couleur ? 1 : 0) + (prix !== "all" ? 1 : 0) + (dispo ? 1 : 0);
  const reset = () => {
    setSeries([]);
    setEtats([]);
    setStockages([]);
    setCouleur(null);
    setPrix("all");
    setDispo(false);
    setQ("");
  };

  return (
    <div className="mx-auto max-w-[1320px] px-5 pb-28 md:px-8">
      {/* catégories */}
      <nav className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-2" aria-label="Catégories">
        <Link href="/boutique/" className={`shrink-0 rounded-full px-4 py-2.5 text-sm font-semibold transition ${!categorie ? "bg-ink text-white" : "bg-muted text-ink hover:bg-line"}`}>
          Tout
        </Link>
        {getCategories().map((c) => (
          <Link key={c.slug} href={`/boutique/${c.slug}/`} className={`shrink-0 rounded-full px-4 py-2.5 text-sm font-semibold transition ${categorie === c.slug ? "bg-ink text-white" : "bg-muted text-ink hover:bg-line"}`}>
            {c.nom}
          </Link>
        ))}
      </nav>

      {/* barre d'outils */}
      <div className="sticky top-16 z-30 -mx-5 mt-4 flex flex-wrap items-center gap-3 px-5 py-3 md:mx-0 md:px-0">
        <div className="yn-glass flex h-12 flex-1 items-center gap-2 rounded-full px-4 ring-1 ring-line md:max-w-md">
          <Search size={18} className="text-ink-2" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Rechercher un modèle, une couleur…" className="h-full flex-1 bg-transparent text-[15px] outline-none" aria-label="Recherche instantanée" />
          {q && (
            <button type="button" onClick={() => setQ("")} aria-label="Effacer">
              <X size={16} />
            </button>
          )}
        </div>
        <button type="button" onClick={() => setPanel((v) => !v)} className="yn-glass flex h-12 items-center gap-2 rounded-full px-5 text-sm font-semibold ring-1 ring-line" aria-expanded={panel}>
          <SlidersHorizontal size={16} /> Filtres {nbFiltres > 0 && <span className="grid h-5 min-w-5 place-items-center rounded-full bg-ynem px-1 text-[11px] text-white">{nbFiltres}</span>}
        </button>
        <label className="yn-glass flex h-12 items-center gap-2 rounded-full px-4 text-sm ring-1 ring-line">
          <span className="text-ink-2">Trier</span>
          <select value={tri} onChange={(e) => setTri(e.target.value as Tri)} className="bg-transparent font-semibold outline-none">
            <option value="pertinence">Pertinence</option>
            <option value="nouveautes">Nouveautés</option>
            <option value="prix-asc">Prix croissant</option>
            <option value="prix-desc">Prix décroissant</option>
          </select>
        </label>
        <span className="ml-auto text-sm text-ink-2" aria-live="polite">
          {list.length} produit{list.length > 1 ? "s" : ""}
        </span>
      </div>

      <AnimatePresence initial={false}>
        {panel && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }} className="overflow-hidden">
            <div className="mt-2 grid gap-6 rounded-[28px] bg-muted p-6 md:grid-cols-2 lg:grid-cols-3">
              {opts.series.length > 1 && (
                <fieldset>
                  <legend className="mb-3 text-[13px] font-semibold text-ink-2">Série</legend>
                  <div className="flex flex-wrap gap-2">
                    {opts.series.map((s) => (
                      <Chip key={s} on={series.includes(s)} onClick={() => toggle(setSeries, s)}>
                        {s}
                      </Chip>
                    ))}
                  </div>
                </fieldset>
              )}
              <fieldset>
                <legend className="mb-3 text-[13px] font-semibold text-ink-2">État</legend>
                <div className="flex flex-wrap gap-2">
                  {opts.etats.map((s) => (
                    <Chip key={s} on={etats.includes(s)} onClick={() => toggle(setEtats, s)}>
                      {s}
                    </Chip>
                  ))}
                </div>
                <label className="mt-4 flex cursor-pointer items-center gap-3 text-sm font-medium">
                  <input type="checkbox" checked={dispo} onChange={(e) => setDispo(e.target.checked)} className="h-5 w-5 accent-[#1e2a8a]" />
                  Disponibles uniquement
                </label>
              </fieldset>
              {opts.stockages.length > 0 && (
                <fieldset>
                  <legend className="mb-3 text-[13px] font-semibold text-ink-2">Stockage</legend>
                  <div className="flex flex-wrap gap-2">
                    {opts.stockages.map((s) => (
                      <Chip key={s} on={stockages.includes(s)} onClick={() => toggle(setStockages, s)}>
                        {s}
                      </Chip>
                    ))}
                  </div>
                </fieldset>
              )}
              <fieldset>
                <legend className="mb-3 text-[13px] font-semibold text-ink-2">Prix (FCFA)</legend>
                <div className="flex flex-wrap gap-2">
                  {PRIX.map((x) => (
                    <Chip key={x.id} on={prix === x.id} onClick={() => setPrix(x.id)}>
                      {x.label}
                    </Chip>
                  ))}
                </div>
              </fieldset>
              <fieldset className="md:col-span-2">
                <legend className="mb-3 text-[13px] font-semibold text-ink-2">Couleur {couleur && <span className="text-ink">· {couleur}</span>}</legend>
                <div className="flex flex-wrap gap-2">
                  {opts.couleurs.map((c) => {
                    const [nom, hex] = c.split("|");
                    return (
                      <button key={c} type="button" title={nom} aria-label={nom} aria-pressed={couleur === nom} onClick={() => setCouleur(couleur === nom ? null : nom)} className={`rounded-full p-[3px] transition ${couleur === nom ? "ring-2 ring-ynem" : "ring-1 ring-transparent hover:ring-line"}`}>
                        <span className="yn-swatch block" style={{ background: hex }} />
                      </button>
                    );
                  })}
                </div>
              </fieldset>
              {nbFiltres > 0 && (
                <button type="button" onClick={reset} className="self-end justify-self-start text-sm font-semibold text-ynem hover:underline">
                  Effacer les filtres
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
        {list.map((p, i) => (
          <ProductCard key={p.slug} p={p} index={i} priority={i < 4} />
        ))}
      </div>
      {list.length === 0 && (
        <div className="py-24 text-center">
          <p className="font-display text-2xl font-semibold">Aucun produit ne correspond.</p>
          <p className="mt-2 text-ink-2">Le modèle que vous cherchez n&apos;est pas en ligne ? Demandez-le sur WhatsApp, on le trouve.</p>
          <button type="button" onClick={reset} className="yn-btn yn-btn-primary mt-6">
            Effacer les filtres
          </button>
        </div>
      )}
      {list.length > 0 && <p className="mt-16 text-center text-[13px] text-ink-2">Prix indicatifs en FCFA à confirmer sur WhatsApp. À partir de {fcfa(Math.min(...list.map(prixMin)))}.</p>}
    </div>
  );
}
