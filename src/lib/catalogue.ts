// Seule source de données du site. En phase 2, seul ce fichier changera pour appeler l'API du back-end.
import { CATEGORIES, type Categorie } from "@data/categories";
import { PRODUITS, type Produit, type Statut } from "@data/produits";

export type { Categorie, Produit, Statut };
export type { Couleur, Variante, Visuel3D, Badge, Etat } from "@data/produits";

const visibles = () => PRODUITS.filter((p) => p.statut !== "Masqué");
/** Les produits vendus restent visibles, en fin de liste : ils prouvent que la boutique vend vraiment. */
const finDeListe = (a: Produit, b: Produit) => Number(a.statut === "Vendu") - Number(b.statut === "Vendu") || a.ordre - b.ordre;

export function getProduits(): Produit[] {
  return visibles().sort(finDeListe);
}
export function getProduit(slug: string): Produit | undefined {
  return visibles().find((p) => p.slug === slug);
}
export function getCategories(): Categorie[] {
  return [...CATEGORIES].sort((a, b) => a.ordre - b.ordre);
}
export function getCategorie(slug: string): Categorie | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
export function getProduitsParCategorie(slug: string): Produit[] {
  return getProduits().filter((p) => p.categorie === slug);
}
export function getEnAvant(): Produit[] {
  return getProduits().filter((p) => p.enAvant && p.statut !== "Vendu");
}
export function getNouveautes(n = 6): Produit[] {
  return getProduits()
    .filter((p) => p.statut !== "Vendu")
    .sort((a, b) => b.annee - a.annee || a.ordre - b.ordre)
    .slice(0, n);
}
export function getSimilaires(p: Produit, n = 4): Produit[] {
  const memeCat = getProduits().filter((x) => x.slug !== p.slug && x.categorie === p.categorie && x.statut !== "Vendu");
  const prix = prixMin(p);
  return memeCat.sort((a, b) => Math.abs(prixMin(a) - prix) - Math.abs(prixMin(b) - prix)).slice(0, n);
}
export const prixMin = (p: Produit) => Math.min(...p.variantes.map((v) => v.prix));
export const peutAcheter = (s: Statut) => s === "Disponible" || s === "Sur commande";
export const nomComplet = (p: Produit, couleur?: string) => `${p.modele}${couleur ? ` ${couleur}` : ""} – Ynem Store`;
