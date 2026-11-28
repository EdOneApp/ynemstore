import type { Visuel3D } from "@/lib/catalogue";

export type Vue = "dos" | "face";
type Cadre = { camera: [number, number, number]; fov: number; rot: [number, number, number]; y?: number; explode?: number; scale?: number };

/** Cadrages des rendus produits et de la visionneuse. */
export function cadrage(v: Visuel3D, vue: Vue): Cadre {
  switch (v.type) {
    case "iphone":
      return vue === "dos"
        ? { camera: [0, 0.1, 4.6], fov: 30, rot: [0.06, Math.PI + 0.5, 0.02], scale: v.taille === "max" ? 1.2 : 1.3 }
        : { camera: [0, 0.1, 4.6], fov: 30, rot: [0.04, -0.42, 0], scale: v.taille === "max" ? 1.2 : 1.3 };
    case "macbook":
      return vue === "dos"
        ? { camera: [0, 1.9, 4.6], fov: 32, rot: [0, -0.5, 0], y: -0.2, scale: v.taille === "16" ? 0.8 : 0.88 }
        : { camera: [0, 1.4, 4.9], fov: 32, rot: [0, 0.3, 0], y: -0.2, scale: 0.82 };
    case "ipad":
      return vue === "dos"
        ? { camera: [0, 0, 5.2], fov: 32, rot: [0.05, Math.PI + 0.45, 0], scale: 1 }
        : { camera: [0, 0, 5.2], fov: 32, rot: [0.05, -0.4, 0], scale: 1 };
    case "watch":
      return vue === "dos"
        ? { camera: [0, 0.2, 4], fov: 30, rot: [0.1, -0.55, 0], scale: 1.45 }
        : { camera: [0, 0.2, 4], fov: 30, rot: [0.15, 0.4, 0], scale: 1.45 };
    case "airpods":
      return vue === "dos"
        ? { camera: [0, 0.4, 4], fov: 30, rot: [0.1, -0.5, 0], scale: 2 }
        : { camera: [0, 0.6, 4.4], fov: 30, rot: [0.1, 0.35, 0], scale: 1.7, explode: 0.5 };
    case "souris":
      return vue === "dos"
        ? { camera: [0, 1.6, 3.6], fov: 30, rot: [0, -0.6, 0], scale: 1.35 }
        : { camera: [0, 2.6, 2.2], fov: 30, rot: [0, 0.4, 0], scale: 1.35 };
  }
}
