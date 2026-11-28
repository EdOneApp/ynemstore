import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHeader from "@/components/ui/PageHeader";
import ShopBrowser from "@/components/shop/ShopBrowser";
import { getCategorie, getCategories, getProduitsParCategorie } from "@/lib/catalogue";

export function generateStaticParams() {
  return getCategories().map((c) => ({ categorie: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ categorie: string }> }): Promise<Metadata> {
  const c = getCategorie((await params).categorie);
  if (!c) return {};
  return {
    title: `${c.nom} authentiques à Abidjan`,
    description: `${c.nom} chez Ynem Store, Marché Samsung de Treichville : ${c.accroche} Commande sur WhatsApp, livraison Yango.`,
    alternates: { canonical: `/boutique/${c.slug}/` },
    openGraph: { images: [c.image] },
  };
}

export default async function Page({ params }: { params: Promise<{ categorie: string }> }) {
  const c = getCategorie((await params).categorie);
  if (!c) notFound();
  return (
    <>
      <PageHeader eyebrow={`Boutique · ${c.nom}`} title={`${c.nom}.`} intro={c.accroche} />
      <ShopBrowser produits={getProduitsParCategorie(c.slug)} categorie={c.slug} />
    </>
  );
}
