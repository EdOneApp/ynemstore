import type { Produit } from "@/lib/catalogue";

const STYLE: Record<string, string> = {
  Nouveau: "bg-ynem text-white",
  Promo: "bg-promo text-[#3a2400]",
  "Meilleure vente": "bg-ynem-50 text-ynem ring-1 ring-ynem/15",
  "Dernière pièce": "bg-[#fff1f1] text-sold ring-1 ring-sold/20",
};

export function ProductBadges({ p, className = "" }: { p: Produit; className?: string }) {
  return (
    <div className={`flex flex-wrap gap-1.5 ${className}`}>
      {p.badge && <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${STYLE[p.badge]}`}>{p.badge}</span>}
      {p.etat !== "Neuf scellé" && p.etat !== "Neuf" && <span className="rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-ink ring-1 ring-black/5">{p.etat}</span>}
      {p.statut === "Sur commande" && <span className="rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-ink-2 ring-1 ring-black/5">Sur commande</span>}
      {p.statut === "Réservé" && <span className="rounded-full bg-ink px-2.5 py-1 text-[11px] font-semibold text-white">Réservé</span>}
    </div>
  );
}

export function Swatches({ p, max = 6, size = 14 }: { p: Produit; max?: number; size?: number }) {
  return (
    <div className="flex items-center gap-1.5" aria-label={`${p.couleurs.length} couleur${p.couleurs.length > 1 ? "s" : ""}`}>
      {p.couleurs.slice(0, max).map((c) => (
        <span key={c.nom} title={c.nom} className="rounded-full shadow-[inset_0_0_0_1px_rgba(0,0,0,.14)]" style={{ width: size, height: size, background: c.hex }} />
      ))}
      {p.couleurs.length > max && <span className="text-[11px] text-ink-2">+{p.couleurs.length - max}</span>}
    </div>
  );
}
