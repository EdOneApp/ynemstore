import type { MetadataRoute } from "next";
import { PARAMETRES } from "@data/parametres";
import { getCategories, getProduits } from "@/lib/catalogue";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => `${PARAMETRES.site}${p}`;
  return [
    ...["/", "/boutique/", "/reprise/", "/authentiques/", "/contact/"].map((p) => ({ url: u(p), changeFrequency: "weekly" as const, priority: p === "/" ? 1 : 0.8 })),
    ...getCategories().map((c) => ({ url: u(`/boutique/${c.slug}/`), changeFrequency: "weekly" as const, priority: 0.8 })),
    ...getProduits().map((p) => ({ url: u(`/produit/${p.slug}/`), changeFrequency: "weekly" as const, priority: 0.7, images: [u(p.images[0])] })),
  ];
}
