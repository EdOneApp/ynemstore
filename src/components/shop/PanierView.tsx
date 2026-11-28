"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart, decodePanier, prixLigne, total, nbArticles, type Ligne } from "@/lib/cart";
import { getProduit } from "@/lib/catalogue";
import { fcfa } from "@/lib/format";
import { RECEPTIONS, lienCommande, numeroCommande, type Client, type Reception } from "@/lib/whatsapp";
import ProductImage from "./ProductImage";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

const input = "h-12 w-full rounded-2xl bg-white px-4 text-[15px] outline-none ring-1 ring-line transition focus:ring-2 focus:ring-ynem";

export default function PanierView() {
  const { lignes, setQty, remove, replace } = useCart();
  const [mounted, setMounted] = useState(false);
  const [partage, setPartage] = useState<Ligne[] | null>(null);
  const [client, setClient] = useState<Client>({ nom: "", telephone: "", reception: "yango", lieu: "", note: "" });
  const [envoye, setEnvoye] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
    const c = new URLSearchParams(location.search).get("c");
    if (c) {
      const l = decodePanier(c);
      if (l.length) setPartage(l);
    }
    try {
      const saved = localStorage.getItem("ynem-client");
      if (saved) setClient((x) => ({ ...x, ...JSON.parse(saved) }));
    } catch {}
  }, []);

  const set = <K extends keyof Client>(k: K, v: Client[K]) => setClient((c) => ({ ...c, [k]: v }));
  const valide = client.nom.trim().length > 1 && client.telephone.replace(/\D/g, "").length >= 8 && (client.reception === "retrait" || client.lieu.trim().length > 1);

  function commander(e: React.FormEvent) {
    e.preventDefault();
    if (!valide || lignes.length === 0) return;
    const n = numeroCommande();
    try {
      localStorage.setItem("ynem-client", JSON.stringify({ nom: client.nom, telephone: client.telephone, reception: client.reception, lieu: client.lieu }));
    } catch {}
    window.open(lienCommande(n, lignes, client), "_blank", "noopener");
    setEnvoye(n);
  }

  if (!mounted) return <div className="min-h-[50vh]" />;

  return (
    <div className="mx-auto max-w-[1320px] px-5 pb-28 md:px-8">
      {partage && (
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-[24px] bg-ynem-50 p-5">
          <p className="text-sm">
            <strong>Un panier vous a été partagé</strong> ({partage.reduce((s, l) => s + l.qty, 0)} article{partage.length > 1 ? "s" : ""}, {fcfa(total(partage))}).
          </p>
          <div className="flex gap-2">
            <button type="button" className="yn-btn yn-btn-primary h-10 text-sm" onClick={() => (replace(partage), setPartage(null))}>
              Utiliser ce panier
            </button>
            <button type="button" className="yn-btn yn-btn-ghost h-10 text-sm" onClick={() => setPartage(null)}>
              Ignorer
            </button>
          </div>
        </div>
      )}

      {lignes.length === 0 ? (
        <div className="flex flex-col items-center py-20 text-center">
          <span className="grid h-20 w-20 place-items-center rounded-full bg-ynem-50 text-ynem">
            <ShoppingBag size={30} />
          </span>
          <p className="mt-6 font-display text-3xl font-semibold">Votre panier est vide.</p>
          <p className="mt-2 text-ink-2">Choisissez un appareil, la commande se finalise sur WhatsApp.</p>
          <Link href="/boutique/" className="yn-btn yn-btn-primary mt-8">
            Voir la boutique
          </Link>
        </div>
      ) : (
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
          <ul className="space-y-3">
            <AnimatePresence initial={false}>
              {lignes.map((l) => {
                const p = getProduit(l.slug);
                if (!p) return null;
                const c = p.couleurs.find((x) => x.nom === l.couleur);
                return (
                  <motion.li key={l.key} layout exit={{ opacity: 0, x: -40 }} className="flex gap-4 rounded-[24px] bg-muted p-4">
                    <Link href={`/produit/${p.slug}/`} className="shrink-0">
                      <ProductImage p={p} src={c?.image} couleur={l.couleur} className="h-28 w-28 rounded-2xl bg-white object-contain p-2" />
                    </Link>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <Link href={`/produit/${p.slug}/`} className="font-display text-lg font-semibold hover:text-ynem">
                            {p.modele}
                          </Link>
                          <p className="text-[13px] text-ink-2">{[l.stockage !== "Standard" ? l.stockage : "", l.couleur, p.etat].filter(Boolean).join(" · ")}</p>
                          {p.statut === "Sur commande" && <p className="text-[12px] font-medium text-promo">Sur commande · délai à confirmer</p>}
                        </div>
                        <button type="button" onClick={() => remove(l.key)} className="p-1 text-ink-2 hover:text-sold" aria-label={`Supprimer ${p.modele}`}>
                          <Trash2 size={17} />
                        </button>
                      </div>
                      <div className="mt-auto flex items-center justify-between pt-3">
                        <div className="flex items-center rounded-full bg-white ring-1 ring-line">
                          <button type="button" onClick={() => setQty(l.key, l.qty - 1)} className="grid h-9 w-9 place-items-center" aria-label="Retirer un">
                            <Minus size={14} />
                          </button>
                          <span className="w-6 text-center font-semibold tabular-nums">{l.qty}</span>
                          <button type="button" onClick={() => setQty(l.key, Math.min(9, l.qty + 1))} className="grid h-9 w-9 place-items-center" aria-label="Ajouter un">
                            <Plus size={14} />
                          </button>
                        </div>
                        <span className="font-display text-lg font-semibold text-ynem">{fcfa(prixLigne(l))}</span>
                      </div>
                    </div>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </ul>

          <form id="commande" onSubmit={commander} className="h-fit scroll-mt-24 rounded-[28px] bg-white p-6 shadow-[0_30px_80px_-40px_rgba(11,17,80,.35)] ring-1 ring-line lg:sticky lg:top-24">
            <p className="font-display text-2xl font-semibold">Commander</p>
            <p className="mt-1 text-sm text-ink-2">
              {nbArticles(lignes)} article{nbArticles(lignes) > 1 ? "s" : ""} · total <strong className="text-ink">{fcfa(total(lignes))}</strong>
            </p>
            <div className="mt-6 space-y-3">
              <label className="block">
                <span className="mb-1.5 block text-[13px] font-semibold">Nom</span>
                <input className={input} value={client.nom} onChange={(e) => set("nom", e.target.value)} autoComplete="name" required placeholder="Awa K." />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-[13px] font-semibold">Téléphone</span>
                <input className={input} value={client.telephone} onChange={(e) => set("telephone", e.target.value)} type="tel" autoComplete="tel" inputMode="tel" required placeholder="07 00 00 00 00" />
              </label>
              <fieldset>
                <legend className="mb-1.5 text-[13px] font-semibold">Réception</legend>
                <div className="space-y-2">
                  {RECEPTIONS.map((r) => (
                    <label key={r.id} className={`flex cursor-pointer items-center gap-3 rounded-2xl p-3.5 transition ${client.reception === r.id ? "bg-ynem-50 ring-2 ring-ynem" : "ring-1 ring-line hover:ring-ynem/40"}`}>
                      <input type="radio" name="reception" className="sr-only" checked={client.reception === r.id} onChange={() => set("reception", r.id as Reception)} />
                      <span className={`grid h-5 w-5 place-items-center rounded-full ring-2 ${client.reception === r.id ? "bg-ynem ring-ynem" : "ring-line"}`}>{client.reception === r.id && <Check size={12} className="text-white" />}</span>
                      <span>
                        <span className="block text-[14px] font-semibold">{r.label}</span>
                        <span className="block text-[12px] text-ink-2">{r.detail}</span>
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
              {client.reception !== "retrait" && (
                <label className="block">
                  <span className="mb-1.5 block text-[13px] font-semibold">{client.reception === "yango" ? "Commune" : "Ville ou pays"}</span>
                  <input className={input} value={client.lieu} onChange={(e) => set("lieu", e.target.value)} placeholder={client.reception === "yango" ? "Cocody, Yopougon, Marcory…" : "Bouaké, Libreville (Gabon)…"} required />
                </label>
              )}
              <label className="block">
                <span className="mb-1.5 block text-[13px] font-semibold">Note (facultatif)</span>
                <textarea className={`${input} h-20 py-3`} value={client.note} onChange={(e) => set("note", e.target.value)} placeholder="Reprise de mon ancien iPhone, horaire de livraison…" />
              </label>
            </div>
            <button type="submit" disabled={!valide} className="yn-btn yn-btn-wa mt-6 w-full disabled:cursor-not-allowed disabled:opacity-50">
              <WhatsAppIcon size={19} /> Envoyer la commande sur WhatsApp
            </button>
            <p className="mt-3 text-center text-[12px] text-ink-2">Un numéro de commande est généré. Ynem vous confirme le prix, la disponibilité et la livraison sur WhatsApp. Aucun paiement en ligne.</p>
            <AnimatePresence>
              {envoye && (
                <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-4 rounded-2xl bg-[#e9fbef] p-3 text-center text-sm text-[#0b5d2a]">
                  Commande <strong>{envoye}</strong> préparée. WhatsApp ne s&apos;est pas ouvert ?{" "}
                  <a className="underline" href={lienCommande(envoye, lignes, client)} target="_blank" rel="noopener noreferrer">
                    Cliquez ici
                  </a>
                  .
                </motion.p>
              )}
            </AnimatePresence>
          </form>
        </div>
      )}
    </div>
  );
}
