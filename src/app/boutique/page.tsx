import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import ShopBrowser from "@/components/shop/ShopBrowser";
import { getProduits } from "@/lib/catalogue";

export const metadata: Metadata = {
  title: "Boutique : iPhone, Mac, iPad, AirPods, Apple Watch",
  description: "Tout le catalogue Ynem Store : iPhone neufs scellés et reconditionnés, MacBook, iPad, AirPods, Apple Watch et accessoires. Prix en FCFA, commande sur WhatsApp.",
  alternates: { canonical: "/boutique/" },
};

export default function Page() {
  return (
    <>
      <PageHeader eyebrow="Boutique" title="Choisissez votre original." intro="Filtrez par série, état, stockage, couleur ou prix. Chaque appareil est vérifié devant vous avant la vente." />
      <ShopBrowser produits={getProduits()} />
    </>
  );
}
