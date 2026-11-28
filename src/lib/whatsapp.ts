import { PARAMETRES, waLink } from "@data/parametres";
import { getProduit } from "./catalogue";
import { fcfa } from "./format";
import { encodePanier, prixLigne, total, type Ligne } from "./cart";

export type Reception = "retrait" | "yango" | "expedition";
export const RECEPTIONS: { id: Reception; label: string; detail: string }[] = [
  { id: "retrait", label: "Retrait en boutique", detail: "Marché Samsung, Treichville" },
  { id: "yango", label: "Livraison Yango à Abidjan", detail: "Frais selon la commune" },
  { id: "expedition", label: "Expédition hors Abidjan ou à l'étranger", detail: "Intérieur, Gabon, sous-région…" },
];

export type Client = { nom: string; telephone: string; reception: Reception; lieu: string; note: string };

/** YN-20261128-0042 : date du jour + 4 chiffres. */
export function numeroCommande(d = new Date()) {
  const ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  const n = String(Math.floor(Math.random() * 9000) + 1000);
  return `YN-${ymd}-${n}`;
}

export function messageCommande(numero: string, lignes: Ligne[], c: Client) {
  const rows = lignes.map((l) => {
    const p = getProduit(l.slug);
    const etat = p?.etat ?? "";
    const opt = [l.stockage !== "Standard" ? l.stockage : "", l.couleur, etat].filter(Boolean).join(" – ");
    return `${l.qty}x ${p?.modele ?? l.slug}${opt ? ` – ${opt}` : ""} : ${fcfa(prixLigne(l))}`;
  });
  const rec = RECEPTIONS.find((r) => r.id === c.reception)?.label ?? "";
  return [
    `Bonjour ${PARAMETRES.nom} 🍏`,
    `Nouvelle commande ${numero}`,
    "",
    ...rows,
    "",
    `Total : ${fcfa(total(lignes))}`,
    `Réception : ${rec}${c.lieu ? ` – ${c.lieu}` : ""}`,
    `Nom : ${c.nom}`,
    `Téléphone : ${c.telephone}`,
    c.note ? `Note : ${c.note}` : "",
    "",
    `Lien du panier : ${PARAMETRES.site}/panier/?c=${encodePanier(lignes)}`,
  ]
    .filter((x, i, a) => !(x === "" && a[i - 1] === ""))
    .join("\n");
}

export const lienCommande = (numero: string, lignes: Ligne[], c: Client) => waLink(messageCommande(numero, lignes, c));

export function lienProduit(modele: string, options: string, prix: number, url: string) {
  return waLink(`Bonjour ${PARAMETRES.nom} 🍏\nJe suis intéressé(e) par : ${modele}${options ? ` – ${options}` : ""} (${fcfa(prix)}).\nEst-il disponible ?\n${url}`);
}
