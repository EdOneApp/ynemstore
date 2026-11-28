"use client";
import Link from "next/link";
import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { prixMin, type Produit } from "@/lib/catalogue";
import { fcfa } from "@/lib/format";
import ProductImage from "./ProductImage";
import { ProductBadges, Swatches } from "./Badges";

export default function ProductCard({ p, index = 0, priority = false }: { p: Produit; index?: number; priority?: boolean }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [7, -7]), { stiffness: 200, damping: 18 });
  const ry = useSpring(useTransform(mx, [0, 1], [-9, 9]), { stiffness: 200, damping: 18 });
  const glare = useTransform([mx, my] as never, ([x, y]: number[]) => `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(255,255,255,.65), transparent 45%)`);
  const vendu = p.statut === "Vendu";
  const court = (x: string) => x.split(" · ")[0].split(" (")[0];
  const variantesTxt = p.variantes.length > 1 ? `${court(p.variantes[0].stockage)} – ${court(p.variantes[p.variantes.length - 1].stockage)}` : p.variantes[0].stockage !== "Standard" ? p.variantes[0].stockage : "";

  return (
    <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.8, delay: (index % 4) * 0.07, ease: [0.16, 1, 0.3, 1] }} style={{ perspective: 1000 }}>
      <Link
        ref={ref}
        href={`/produit/${p.slug}/`}
        className="group block"
        onPointerMove={(e) => {
          const r = ref.current!.getBoundingClientRect();
          mx.set((e.clientX - r.left) / r.width);
          my.set((e.clientY - r.top) / r.height);
        }}
        onPointerLeave={() => {
          mx.set(0.5);
          my.set(0.5);
        }}
      >
        <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }} className="relative aspect-[4/5] overflow-hidden rounded-[26px] bg-muted">
          <div className="absolute inset-0 bg-[radial-gradient(70%_55%_at_50%_45%,#ffffff_0%,transparent_70%)]" />
          <ProductImage p={p} eager={priority} className={`absolute inset-0 h-full w-full object-contain p-6 transition duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.06] ${vendu ? "opacity-55 grayscale-[.4]" : ""} ${p.images[1] ? "group-hover:opacity-0" : ""}`} />
          {p.images[1] && <ProductImage p={p} src={p.images[1]} className="absolute inset-0 h-full w-full scale-95 object-contain p-6 opacity-0 transition duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-100 group-hover:opacity-100" />}
          <motion.div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: glare }} />
          <ProductBadges p={p} className="absolute left-4 top-4" />
          {vendu && (
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 -rotate-6 bg-sold py-2 text-center font-display text-sm font-bold uppercase tracking-[0.3em] text-white shadow-lg">Vendu</div>
          )}
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
            <Swatches p={p} />
            <span className="translate-y-2 rounded-full bg-ink px-3 py-1.5 text-[12px] font-semibold text-white opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">Voir →</span>
          </div>
        </motion.div>
        <div className="px-1.5 pt-4">
          <p className="text-[12px] font-medium text-ink-2">
            {p.etat}
            {variantesTxt ? ` · ${variantesTxt}` : ""}
          </p>
          <h3 className="mt-0.5 font-display text-[17px] font-semibold tracking-tight">{p.modele}</h3>
          <p className="mt-1 flex items-baseline gap-2 text-[15px]">
            <span className={`font-semibold ${vendu ? "text-ink-2 line-through" : "text-ynem"}`}>
              {p.variantes.length > 1 ? "dès " : ""}
              {fcfa(prixMin(p))}
            </span>
            {p.prixBarre && <span className="text-[13px] text-ink-2 line-through">{fcfa(p.prixBarre)}</span>}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}
