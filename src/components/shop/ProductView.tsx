"use client";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BadgeCheck, BatteryMedium, Box, Check, ChevronRight, Clock, Minus, Plus, Share2, ShieldCheck, Truck, X } from "lucide-react";
import { PARAMETRES } from "@data/parametres";
import { peutAcheter, type Produit } from "@/lib/catalogue";
import { fcfa } from "@/lib/format";
import { useCart } from "@/lib/cart";
import { lienProduit } from "@/lib/whatsapp";
import ProductImage from "./ProductImage";
import ProductCard from "./ProductCard";
import { ProductBadges } from "./Badges";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import Reveal from "@/components/ui/Reveal";

const ExplodedScene = dynamic(() => import("@/components/three/ExplodedScene"), { ssr: false });

function Viewer3D({ p, couleur, onClose }: { p: Produit; couleur: number; onClose: () => void }) {
  const explode = useRef(0);
  const [v, setV] = useState(0);
  const [c, setC] = useState(couleur);
  const auto = useRef(true);
  useEffect(() => {
    window.__lenis?.stop();
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    // démontage automatique à l'ouverture
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      if (!auto.current) return;
      const k2 = Math.min(1, (t - t0 - 600) / 2200);
      if (k2 > 0) {
        const e = k2 < 0.5 ? 4 * k2 * k2 * k2 : 1 - Math.pow(-2 * k2 + 2, 3) / 2;
        explode.current = e;
        setV(Math.round(e * 100));
      }
      if (k2 < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.__lenis?.start();
      window.removeEventListener("keydown", k);
    };
  }, [onClose]);
  const col = p.couleurs[c];
  return (
    <motion.div className="fixed inset-0 z-[120] bg-[radial-gradient(70%_60%_at_50%_45%,#1e2a8a_0%,#0b1150_55%,#05072a_100%)] text-white" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-label={`${p.modele} en 3D`}>
      <div className="absolute inset-0">
        <ExplodedScene target={{ v: p.visuel3d, hex: col.hex, couleur: col.nom }} explode={explode} interactive />
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between p-5 md:p-8">
        <div>
          <p className="yn-eyebrow !text-[#8fa2ff]">Vue 3D · glissez pour tourner</p>
          <p className="mt-2 font-display text-2xl font-semibold md:text-3xl">{p.modele}</p>
          <p className="text-white/60">{col.nom}</p>
        </div>
        <button type="button" onClick={onClose} className="pointer-events-auto grid h-11 w-11 place-items-center rounded-full bg-white/10 ring-1 ring-white/20 hover:bg-white/20" aria-label="Fermer la vue 3D">
          <X size={20} />
        </button>
      </div>
      <div className="absolute inset-x-0 bottom-0 p-5 md:p-8">
        <div className="mx-auto flex max-w-xl flex-col gap-4 rounded-[24px] bg-white/10 p-5 ring-1 ring-white/15 backdrop-blur-xl">
          <label className="flex items-center gap-4">
            <span className="w-24 text-sm font-semibold">Démonter</span>
            <input
              type="range"
              min={0}
              max={100}
              value={v}
              onChange={(e) => {
                auto.current = false;
                const n = Number(e.target.value);
                setV(n);
                explode.current = n / 100;
              }}
              className="flex-1 accent-white"
              aria-label="Degré de démontage"
            />
            <span className="w-10 text-right font-display text-sm tabular-nums">{v}%</span>
          </label>
          {p.couleurs.length > 1 && (
            <div className="flex items-center gap-3">
              <span className="w-24 text-sm font-semibold">Couleur</span>
              <div className="flex flex-wrap gap-2">
                {p.couleurs.map((x, i) => (
                  <button key={x.nom} type="button" onClick={() => setC(i)} title={x.nom} aria-label={x.nom} className={`rounded-full p-[3px] ${i === c ? "ring-2 ring-white" : ""}`}>
                    <span className="yn-swatch block h-6 w-6" style={{ background: x.hex }} />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
        <p className="mt-3 text-center text-[12px] text-white/50">Modèle 3D illustratif réalisé pour Ynem Store, non contractuel.</p>
      </div>
    </motion.div>
  );
}

export default function ProductView({ p, categorie, similaires }: { p: Produit; categorie: string; similaires: Produit[] }) {
  const [ci, setCi] = useState(0);
  const [si, setSi] = useState(0);
  const [vue, setVue] = useState<"dos" | "face">("dos");
  const [qty, setQty] = useState(1);
  const [viewer, setViewer] = useState(false);
  const [added, setAdded] = useState(false);
  const [copied, setCopied] = useState(false);
  const add = useCart((s) => s.add);
  const close = useCallback(() => setViewer(false), []);

  const c = p.couleurs[ci];
  const v = p.variantes[si];
  const img = vue === "dos" ? c.image : c.image?.replace(/\.webp$/, "-face.webp");
  const achat = peutAcheter(p.statut);
  const url = `${PARAMETRES.site}/produit/${p.slug}/`;
  const options = [v.stockage !== "Standard" ? v.stockage : "", c.nom, p.etat].filter(Boolean).join(" – ");

  function ajouter() {
    add({ slug: p.slug, stockage: v.stockage, couleur: c.nom }, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  }
  async function partager() {
    const data = { title: `${p.modele} – Ynem Store`, text: `${p.modele} chez Ynem Store : ${fcfa(v.prix)}`, url };
    try {
      if (navigator.share) await navigator.share(data);
      else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      }
    } catch {}
  }

  return (
    <>
      <section className="mx-auto max-w-[1320px] px-5 pb-16 pt-24 md:px-8 md:pt-28">
        <nav className="flex items-center gap-1 text-[13px] text-ink-2" aria-label="Fil d'Ariane">
          <Link href="/boutique/" className="hover:text-ink">
            Boutique
          </Link>
          <ChevronRight size={14} />
          <Link href={`/boutique/${p.categorie}/`} className="hover:text-ink">
            {categorie}
          </Link>
          <ChevronRight size={14} />
          <span className="truncate text-ink">{p.modele}</span>
        </nav>

        <div className="mt-6 grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          {/* galerie */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="relative aspect-square overflow-hidden rounded-[32px] bg-muted">
              <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_45%,#ffffff_0%,transparent_75%)]" />
              <AnimatePresence mode="wait">
                <motion.div key={`${ci}-${vue}`} className="absolute inset-0" initial={{ opacity: 0, scale: 0.94, rotate: vue === "dos" ? -2 : 2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} exit={{ opacity: 0, scale: 1.04 }} transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}>
                  <ProductImage p={p} src={img} couleur={c.nom} eager className="h-full w-full object-contain p-8 md:p-14" />
                </motion.div>
              </AnimatePresence>
              <ProductBadges p={p} className="absolute left-5 top-5" />
              {p.statut === "Vendu" && <div className="absolute inset-x-0 top-1/2 -rotate-6 bg-sold py-3 text-center font-display text-lg font-bold uppercase tracking-[0.3em] text-white">Vendu</div>}
              <button type="button" onClick={() => setViewer(true)} className="yn-btn yn-btn-ghost absolute bottom-5 right-5 h-11 text-sm">
                <Box size={17} className="text-ynem-light" /> Voir en 3D &amp; démonter
              </button>
            </div>
            <div className="mt-3 flex gap-3">
              {(["dos", "face"] as const).map((x) => (
                <button key={x} type="button" onClick={() => setVue(x)} className={`relative h-20 w-20 overflow-hidden rounded-2xl bg-muted transition ${vue === x ? "ring-2 ring-ynem" : "ring-1 ring-line hover:ring-ynem/40"}`} aria-label={x === "dos" ? "Vue de dos" : "Vue de face"} aria-pressed={vue === x}>
                  <ProductImage p={p} src={x === "dos" ? c.image : c.image?.replace(/\.webp$/, "-face.webp")} couleur={c.nom} className="h-full w-full object-contain p-2" />
                </button>
              ))}
              <button type="button" onClick={() => setViewer(true)} className="grid h-20 w-20 place-items-center rounded-2xl bg-ynem-ink text-center text-[11px] font-semibold leading-tight text-white ring-1 ring-ynem">
                <span>
                  <Box size={20} className="mx-auto mb-1 text-[#8fa2ff]" />
                  3D
                </span>
              </button>
            </div>
            <p className="mt-3 text-[12px] text-ink-2">Visuels 3D illustratifs. Les photos réelles de votre appareil vous sont envoyées sur WhatsApp avant l&apos;achat.</p>
          </div>

          {/* infos */}
          <div>
            <p className="yn-eyebrow">
              {p.serie} · {p.etat}
            </p>
            <h1 className="yn-display mt-3 text-[clamp(36px,4.6vw,60px)]">{p.modele}</h1>
            <p className="mt-3 text-lg text-ink-2">{p.descriptionCourte}</p>
            <div className="mt-6 flex items-baseline gap-3">
              <AnimatePresence mode="popLayout">
                <motion.span key={v.prix} initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -16, opacity: 0 }} className={`font-display text-4xl font-bold ${p.statut === "Vendu" ? "text-ink-2 line-through" : "text-ynem"}`}>
                  {fcfa(v.prix)}
                </motion.span>
              </AnimatePresence>
              {p.prixBarre && <span className="text-lg text-ink-2 line-through">{fcfa(p.prixBarre)}</span>}
            </div>
            <p className="mt-1 text-[13px] text-ink-2">Prix indicatif, confirmé sur WhatsApp.</p>

            {/* couleur */}
            <div className="mt-8">
              <p className="text-sm font-semibold">
                Couleur <span className="font-normal text-ink-2">· {c.nom}</span>
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {p.couleurs.map((x, i) => (
                  <button key={x.nom} type="button" onClick={() => setCi(i)} title={x.nom} aria-label={x.nom} aria-pressed={i === ci} className={`rounded-full p-[3px] transition ${i === ci ? "ring-2 ring-ynem" : "ring-1 ring-transparent hover:ring-line"}`}>
                    <span className="yn-swatch block h-9 w-9" style={{ background: x.hex }} />
                  </button>
                ))}
              </div>
            </div>

            {/* stockage */}
            {(p.variantes.length > 1 || p.variantes[0].stockage !== "Standard") && (
              <div className="mt-6">
                <p className="text-sm font-semibold">{p.categorie === "apple-watch" ? "Taille" : p.categorie === "accessoires" ? "Version" : "Stockage"}</p>
                <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {p.variantes.map((x, i) => (
                    <button key={x.stockage} type="button" onClick={() => setSi(i)} aria-pressed={i === si} className={`rounded-2xl px-4 py-3 text-left transition ${i === si ? "bg-ynem-50 ring-2 ring-ynem" : "bg-white ring-1 ring-line hover:ring-ynem/40"}`}>
                      <span className="block font-display font-semibold">{x.stockage}</span>
                      <span className="block text-[13px] text-ink-2">{fcfa(x.prix)}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* état */}
            <dl className="mt-8 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-2xl bg-muted p-4">
                <dt className="flex items-center gap-2 text-ink-2">
                  <BadgeCheck size={16} className="text-ynem-light" /> État
                </dt>
                <dd className="mt-1 font-semibold">{p.etat}</dd>
              </div>
              <div className="rounded-2xl bg-muted p-4">
                <dt className="flex items-center gap-2 text-ink-2">
                  <Clock size={16} className="text-ynem-light" /> Disponibilité
                </dt>
                <dd className={`mt-1 font-semibold ${p.statut === "Vendu" ? "text-sold" : ""}`}>{p.statut === "Sur commande" ? "Sur commande · délai à confirmer" : p.statut}</dd>
              </div>
              <div className="col-span-2 rounded-2xl bg-muted p-4">
                <dt className="flex items-center gap-2 text-ink-2">
                  <ShieldCheck size={16} className="text-ynem-light" /> Garantie
                </dt>
                <dd className="mt-1 font-semibold">{p.garantie}</dd>
              </div>
              {p.batterie && (
                <div className="col-span-2 rounded-2xl bg-muted p-4">
                  <dt className="flex items-center gap-2 text-ink-2">
                    <BatteryMedium size={16} className="text-ynem-light" /> Santé de la batterie
                  </dt>
                  <dd className="mt-2 flex items-center gap-3">
                    <span className="relative h-2 flex-1 overflow-hidden rounded-full bg-line">
                      <motion.span className="absolute inset-y-0 left-0 rounded-full bg-whatsapp" initial={{ width: 0 }} animate={{ width: `${p.batterie}%` }} transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }} />
                    </span>
                    <span className="font-display font-semibold">{p.batterie} %</span>
                  </dd>
                </div>
              )}
            </dl>

            {/* achat */}
            <div className="mt-8 flex flex-col gap-3">
              {achat ? (
                <>
                  <div className="flex gap-3">
                    <div className="flex h-12 items-center rounded-full ring-1 ring-line">
                      <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid h-12 w-11 place-items-center" aria-label="Diminuer la quantité">
                        <Minus size={16} />
                      </button>
                      <span className="w-6 text-center font-semibold tabular-nums">{qty}</span>
                      <button type="button" onClick={() => setQty((q) => Math.min(9, q + 1))} className="grid h-12 w-11 place-items-center" aria-label="Augmenter la quantité">
                        <Plus size={16} />
                      </button>
                    </div>
                    <button type="button" onClick={ajouter} className="yn-btn yn-btn-primary flex-1">
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.span key={String(added)} initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -12, opacity: 0 }} className="flex items-center gap-2">
                          {added ? (
                            <>
                              <Check size={18} /> Ajouté au panier
                            </>
                          ) : (
                            "Ajouter au panier"
                          )}
                        </motion.span>
                      </AnimatePresence>
                    </button>
                  </div>
                  <a href={lienProduit(p.modele, options, v.prix * qty, url)} target="_blank" rel="noopener noreferrer" className="yn-btn yn-btn-wa">
                    <WhatsAppIcon size={19} /> Commander sur WhatsApp
                  </a>
                </>
              ) : (
                <div className={`rounded-2xl p-4 text-center font-semibold ${p.statut === "Vendu" ? "bg-[#fff1f1] text-sold" : "bg-muted"}`}>
                  {p.statut === "Vendu" ? "Vendu : ce modèle est parti chez un Authentique." : "Réservé par un client."}
                  <a href={lienProduit(p.modele, options, v.prix, url)} target="_blank" rel="noopener noreferrer" className="mt-2 block text-sm font-medium text-ynem underline">
                    Être prévenu du prochain arrivage
                  </a>
                </div>
              )}
              <button type="button" onClick={partager} className="flex items-center justify-center gap-2 py-2 text-sm font-semibold text-ink-2 hover:text-ink">
                <Share2 size={16} /> {copied ? "Lien copié" : "Partager ce produit"}
              </button>
            </div>

            <ul className="mt-6 space-y-3 border-t border-line pt-6 text-sm text-ink-2">
              <li className="flex gap-3">
                <BadgeCheck size={18} className="shrink-0 text-ynem-light" /> Numéro de série vérifié devant vous, facture fournie.
              </li>
              <li className="flex gap-3">
                <Truck size={18} className="shrink-0 text-ynem-light" /> Retrait au {PARAMETRES.adresse.ligne}, livraison Yango à Abidjan ou expédition (Gabon…).
              </li>
              {p.tiktok && (
                <li className="flex gap-3">
                  <span className="shrink-0 font-bold text-ynem-light">▶</span>
                  <a href={p.tiktok} target="_blank" rel="noopener noreferrer" className="font-medium text-ynem hover:underline">
                    Voir le déballage sur TikTok
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-muted py-20">
        <div className="mx-auto grid max-w-[1320px] gap-10 px-5 md:grid-cols-[1fr_1.3fr] md:px-8">
          <Reveal>
            <p className="yn-eyebrow">Description</p>
            <p className="yn-display mt-3 text-3xl md:text-4xl">{p.descriptionCourte}</p>
            <p className="mt-4 text-ink-2">{p.description}</p>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="yn-eyebrow">Caractéristiques</p>
            <dl className="mt-4 divide-y divide-line overflow-hidden rounded-[24px] bg-white">
              {p.caracteristiques.map((x) => (
                <div key={x.label} className="flex justify-between gap-6 px-5 py-4 text-sm">
                  <dt className="text-ink-2">{x.label}</dt>
                  <dd className="text-right font-medium">{x.valeur}</dd>
                </div>
              ))}
              <div className="flex justify-between gap-6 px-5 py-4 text-sm">
                <dt className="text-ink-2">Référence Ynem</dt>
                <dd className="font-mono text-[13px]">{p.id.toUpperCase()}</dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </section>

      {similaires.length > 0 && (
        <section className="mx-auto max-w-[1320px] px-5 py-20 md:px-8">
          <p className="yn-eyebrow">Vous aimerez aussi</p>
          <h2 className="yn-display mt-3 text-4xl">Produits similaires</h2>
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
            {similaires.map((x, i) => (
              <ProductCard key={x.slug} p={x} index={i} />
            ))}
          </div>
        </section>
      )}

      <AnimatePresence>{viewer && <Viewer3D p={p} couleur={ci} onClose={close} />}</AnimatePresence>
    </>
  );
}
