"use client";
import { createContext, useContext, useMemo, useRef, type MutableRefObject, type ReactNode } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { MARK_PATHS } from "@/components/brand/mark";

/** Degré de démontage partagé (0 = appareil fermé, 1 = vue éclatée complète). */
export const ExplodeCtx = createContext<MutableRefObject<number> | null>(null);

export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
export const seg = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));
export const ease = {
  outExpo: (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t)),
  inOutCubic: (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
  outBack: (t: number) => {
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  },
};

/**
 * Pièce démontable : glisse de `to` (et pivote de `rot`) quand le démontage progresse.
 * `delay` décale la pièce dans la séquence pour un effet en cascade.
 */
export function Part({ to, rot, delay = 0, children }: { to: [number, number, number]; rot?: [number, number, number]; delay?: number; children: ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  const ex = useContext(ExplodeCtx);
  useFrame(() => {
    const g = ref.current;
    if (!g) return;
    const e = ease.inOutCubic(seg(ex?.current ?? 0, delay * 0.5, 0.5 + delay * 0.5));
    g.position.set(to[0] * e, to[1] * e, to[2] * e);
    if (rot) g.rotation.set(rot[0] * e, rot[1] * e, rot[2] * e);
  });
  return <group ref={ref}>{children}</group>;
}

/** Forme plane à coins arrondis (pour les écrans, plateaux, encoches). */
export function roundedRectShape(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  r = Math.min(r, w / 2, h / 2);
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

/** Rectangle à rayons distincts [haut-gauche, haut-droit, bas-droit, bas-gauche]. */
export function cornerRectShape(w: number, h: number, [tl, tr, br, bl]: [number, number, number, number]) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + bl, y);
  s.lineTo(x + w - br, y);
  if (br) s.quadraticCurveTo(x + w, y, x + w, y + br);
  s.lineTo(x + w, y + h - tr);
  if (tr) s.quadraticCurveTo(x + w, y + h, x + w - tr, y + h);
  s.lineTo(x + tl, y + h);
  if (tl) s.quadraticCurveTo(x, y + h, x, y + h - tl);
  s.lineTo(x, y + bl);
  if (bl) s.quadraticCurveTo(x, y, x + bl, y);
  return s;
}

export function useRoundedPlane(w: number, h: number, r: number) {
  return useMemo(() => new THREE.ShapeGeometry(roundedRectShape(w, h, r), 24), [w, h, r]);
}

export function useRoundedSlab(w: number, h: number, r: number, depth: number, bevel = 0.008) {
  return useMemo(() => {
    const g = new THREE.ExtrudeGeometry(roundedRectShape(w - bevel * 2, h - bevel * 2, Math.max(0.001, r - bevel)), {
      depth: Math.max(0.0005, depth - bevel * 2),
      bevelEnabled: true,
      bevelThickness: bevel,
      bevelSize: bevel,
      bevelSegments: 4,
      curveSegments: 20,
    });
    g.translate(0, 0, -depth / 2 + bevel);
    return g;
  }, [w, h, r, depth, bevel]);
}

/** Fond d'écran Ynem dessiné à la volée (aucune image externe). */
const screenCache = new Map<string, THREE.CanvasTexture>();
export function screenTexture(kind: "phone" | "wide" | "watch" = "phone") {
  if (typeof document === "undefined") return null;
  const hit = screenCache.get(kind);
  if (hit) return hit;
  const W = kind === "wide" ? 1024 : kind === "watch" ? 384 : 512;
  const H = kind === "wide" ? 680 : kind === "watch" ? 460 : 1040;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const g = c.getContext("2d")!;
  const grd = g.createLinearGradient(0, 0, W * 0.4, H);
  grd.addColorStop(0, "#0b1150");
  grd.addColorStop(0.45, "#1e2a8a");
  grd.addColorStop(1, "#4a63ff");
  g.fillStyle = grd;
  g.fillRect(0, 0, W, H);
  // halos
  const halo = (x: number, y: number, r: number, col: string) => {
    const rg = g.createRadialGradient(x, y, 0, x, y, r);
    rg.addColorStop(0, col);
    rg.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = rg;
    g.fillRect(0, 0, W, H);
  };
  halo(W * 0.85, H * 0.15, W * 0.7, "rgba(120,160,255,.55)");
  halo(W * 0.1, H * 0.9, W * 0.8, "rgba(10,20,90,.7)");
  // symbole Ynem
  const size = Math.min(W, H) * (kind === "wide" ? 0.32 : 0.5);
  g.save();
  g.translate(W / 2, kind === "phone" ? H * 0.58 : H / 2);
  g.scale(size / 240, size / 240);
  g.fillStyle = "rgba(255,255,255,.92)";
  for (const d of MARK_PATHS) g.fill(new Path2D(d));
  g.restore();
  if (kind !== "wide") {
    g.fillStyle = "rgba(255,255,255,.95)";
    g.textAlign = "center";
    g.font = `600 ${kind === "watch" ? 70 : 120}px system-ui, sans-serif`;
    g.fillText("09:41", W / 2, kind === "watch" ? H * 0.28 : H * 0.24);
    if (kind === "phone") {
      g.font = "500 30px system-ui, sans-serif";
      g.fillStyle = "rgba(255,255,255,.75)";
      g.fillText("Connectez-vous à l'authenticité", W / 2, H * 0.3);
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  screenCache.set(kind, t);
  return t;
}

/** Variante de couleur : teinte du dos (verre dépoli) et du châssis. */
export function useFinish(hex: string, titanium = false) {
  return useMemo(() => {
    const base = new THREE.Color(hex);
    const hsl = { h: 0, s: 0, l: 0 };
    base.getHSL(hsl);
    const frame = base.clone().offsetHSL(0, titanium ? -0.2 : -0.05, titanium ? -0.05 : -0.08);
    return {
      back: new THREE.MeshPhysicalMaterial({ color: base, roughness: 0.42, metalness: 0.05, clearcoat: 0.6, clearcoatRoughness: 0.5, sheen: 0.3 }),
      frame: new THREE.MeshPhysicalMaterial({ color: frame, roughness: titanium ? 0.38 : 0.22, metalness: 0.9, clearcoat: 0.4 }),
      plateau: new THREE.MeshPhysicalMaterial({ color: base.clone().offsetHSL(0, 0, hsl.l > 0.6 ? -0.04 : 0.03), roughness: 0.3, metalness: 0.35, clearcoat: 1, clearcoatRoughness: 0.15 }),
      dark: hsl.l < 0.3,
    };
  }, [hex, titanium]);
}

export const MAT = {
  screenOff: new THREE.MeshPhysicalMaterial({ color: "#050507", roughness: 0.05, metalness: 0.2, clearcoat: 1, clearcoatRoughness: 0.02 }),
  glass: new THREE.MeshPhysicalMaterial({ color: "#d8e4ff", roughness: 0.02, transmission: 0.9, thickness: 0.02, transparent: true, opacity: 0.35, metalness: 0 }),
  lensGlass: new THREE.MeshPhysicalMaterial({ color: "#020205", roughness: 0.08, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 0.25, iridescence: 0.5, iridescenceIOR: 1.5 }),
  lensRing: new THREE.MeshStandardMaterial({ color: "#2a2a30", roughness: 0.25, metalness: 0.95 }),
  lensRingLight: new THREE.MeshStandardMaterial({ color: "#c9cbd1", roughness: 0.2, metalness: 1 }),
  flash: new THREE.MeshStandardMaterial({ color: "#f3e9c8", roughness: 0.3, emissive: "#3a3320", emissiveIntensity: 0.3 }),
  pcb: new THREE.MeshStandardMaterial({ color: "#0f3d2e", roughness: 0.55, metalness: 0.2 }),
  chip: new THREE.MeshStandardMaterial({ color: "#16161a", roughness: 0.35, metalness: 0.6 }),
  chipLid: new THREE.MeshStandardMaterial({ color: "#b8bcc4", roughness: 0.25, metalness: 1 }),
  battery: new THREE.MeshStandardMaterial({ color: "#1c1c21", roughness: 0.5, metalness: 0.3 }),
  batteryLabel: new THREE.MeshStandardMaterial({ color: "#2f3fc4", roughness: 0.4, metalness: 0.1 }),
  copper: new THREE.MeshStandardMaterial({ color: "#c27b45", roughness: 0.3, metalness: 1 }),
  steel: new THREE.MeshStandardMaterial({ color: "#9ea3ab", roughness: 0.3, metalness: 1 }),
  shield: new THREE.MeshStandardMaterial({ color: "#c5c8cf", roughness: 0.35, metalness: 0.9 }),
  white: new THREE.MeshPhysicalMaterial({ color: "#f6f6f4", roughness: 0.28, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.12 }),
  black: new THREE.MeshStandardMaterial({ color: "#0c0c0f", roughness: 0.6 }),
  mesh: new THREE.MeshStandardMaterial({ color: "#3a3a40", roughness: 0.8, metalness: 0.2 }),
  keys: new THREE.MeshStandardMaterial({ color: "#121215", roughness: 0.7 }),
};
