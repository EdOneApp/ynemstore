"use client";
import { useState } from "react";
import type { Produit } from "@/lib/catalogue";
import { Mark } from "@/components/brand/Logo";

/** Image produit avec texte alternatif automatique et visuel de remplacement aux couleurs Ynem. */
export default function ProductImage({ p, src, couleur, className = "", eager = false, sizes }: { p: Produit; src?: string; couleur?: string; className?: string; eager?: boolean; sizes?: string }) {
  const [err, setErr] = useState(false);
  const url = src ?? p.images[0];
  const alt = `${p.modele}${couleur ? ` ${couleur}` : ""} – Ynem Store`;
  if (err || !url)
    return (
      <span className={`flex flex-col items-center justify-center gap-2 bg-ynem-50 text-ynem ${className}`} role="img" aria-label={alt}>
        <Mark className="h-1/3 w-1/3 opacity-90" />
        <span className="px-2 text-center font-display text-[12px] font-semibold">{p.modele}</span>
      </span>
    );
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={url} alt={alt} className={className} loading={eager ? "eager" : "lazy"} decoding="async" onError={() => setErr(true)} sizes={sizes} width={900} height={900} />;
}
