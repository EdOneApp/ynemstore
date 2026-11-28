import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import PanierView from "@/components/shop/PanierView";

export const metadata: Metadata = { title: "Panier", description: "Votre panier Ynem Store : commande envoyée sur WhatsApp, livraison Yango ou expédition.", robots: { index: false } };

export default function Page() {
  return (
    <>
      <PageHeader eyebrow="Panier" title="Votre sélection." intro="Remplissez le formulaire : la commande part sur WhatsApp avec son numéro, Ynem confirme en quelques minutes." />
      <PanierView />
    </>
  );
}
