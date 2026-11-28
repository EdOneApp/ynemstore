"use client";
import { useEffect, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import Stage from "@/components/three/Stage";
import { Device } from "@/components/three/devices";
import { cadrage, type Vue } from "@/components/three/framing";
import { getProduit, getProduits } from "@/lib/catalogue";
import { couleurSlug } from "@data/produits";

declare global {
  interface Window {
    __ready?: boolean;
    __catalogue?: { slug: string; couleurs: string[] }[];
  }
}

function Ready() {
  const n = useRef(0);
  useFrame(() => {
    n.current++;
    if (n.current === 40) window.__ready = true;
  });
  return null;
}

export default function Studio() {
  const [q, setQ] = useState<{ slug: string; couleur: number; vue: Vue; explode: number } | null>(null);
  useEffect(() => {
    document.documentElement.style.background = "transparent";
    document.body.style.background = "transparent";
    window.__catalogue = getProduits().map((p) => ({ slug: p.slug, couleurs: p.couleurs.map((c) => couleurSlug(c.nom)) }));
    const sp = new URLSearchParams(location.search);
    setQ({ slug: sp.get("slug") ?? "ynem-0001-iphone-18-pro-max", couleur: Number(sp.get("c") ?? 0), vue: (sp.get("vue") as Vue) ?? "dos", explode: Number(sp.get("e") ?? -1) });
  }, []);
  const explode = useRef(0);
  if (!q) return null;
  const p = getProduit(q.slug);
  if (!p) return <p>Produit introuvable</p>;
  const c = p.couleurs[q.couleur] ?? p.couleurs[0];
  const k = cadrage(p.visuel3d, q.vue);
  explode.current = q.explode >= 0 ? q.explode : (k.explode ?? 0);
  return (
    <div style={{ position: "fixed", inset: 0, background: "transparent" }} id="studio">
      <Stage camera={k.camera} fov={k.fov} explode={explode} shadow={false} dpr={1} preserve>
        <group rotation={k.rot} position={[0, k.y ?? 0, 0]} scale={k.scale ?? 1}>
          <Device v={p.visuel3d} hex={c.hex} couleur={c.nom} labels={q.explode > 0} />
        </group>
        <Ready />
      </Stage>
    </div>
  );
}
