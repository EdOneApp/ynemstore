import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PARAMETRES } from "@data/parametres";
import { getCategorie, getProduit, getProduits, getSimilaires, prixMin } from "@/lib/catalogue";
import ProductView from "@/components/shop/ProductView";

export function generateStaticParams() {
  return getProduits().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProduit((await params).slug);
  if (!p) return {};
  const title = `${p.modele} ${p.etat.toLowerCase()} à Abidjan`;
  return {
    title,
    description: `${p.modele} (${p.etat}) chez Ynem Store, Treichville. ${p.descriptionCourte} Dès ${new Intl.NumberFormat("fr-FR").format(prixMin(p))} FCFA. Commande sur WhatsApp, livraison Yango.`,
    alternates: { canonical: `/produit/${p.slug}/` },
    openGraph: { title: `${p.modele} – Ynem Store`, images: [{ url: p.images[0], width: 900, height: 900, alt: `${p.modele} – Ynem Store` }] },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProduit((await params).slug);
  if (!p) notFound();
  const cat = getCategorie(p.categorie);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.modele,
    sku: p.id,
    brand: { "@type": "Brand", name: "Apple" },
    image: p.couleurs.map((c) => `${PARAMETRES.site}${c.image}`),
    description: p.description,
    itemCondition: p.etat === "Reconditionné" || p.etat === "Occasion" ? "https://schema.org/RefurbishedCondition" : "https://schema.org/NewCondition",
    offers: p.variantes.map((v) => ({
      "@type": "Offer",
      name: `${p.modele} ${v.stockage}`,
      price: v.prix,
      priceCurrency: "XOF",
      availability: p.statut === "Disponible" ? "https://schema.org/InStock" : p.statut === "Sur commande" ? "https://schema.org/PreOrder" : "https://schema.org/SoldOut",
      url: `${PARAMETRES.site}/produit/${p.slug}/`,
      seller: { "@type": "Organization", name: PARAMETRES.nom },
    })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ProductView p={p} categorie={cat?.nom ?? ""} similaires={getSimilaires(p)} />
    </>
  );
}
