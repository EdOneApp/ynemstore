import type { MetadataRoute } from "next";
import { PARAMETRES } from "@data/parametres";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/", disallow: ["/studio/", "/panier/"] }], sitemap: `${PARAMETRES.site}/sitemap.xml` };
}
