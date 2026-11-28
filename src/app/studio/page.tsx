import type { Metadata } from "next";
import Studio from "./Studio";

export const metadata: Metadata = { title: "Studio de rendu", robots: { index: false, follow: false } };

/** Page technique : génère les visuels 3D des produits (scripts/render.mjs). */
export default function Page() {
  return <Studio />;
}
