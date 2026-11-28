// Les Authentiques : moments réels tirés du TikTok @ynem1508 (vignettes du profil, novembre 2026).
// Accord de Ynem Store à confirmer pour l'usage des vidéos et des photos clients.
// Pour ajouter un témoignage écrit : renseigner `citation` et `auteur` (vrais avis uniquement).

export type Moment = {
  image: string;
  legende: string;
  vues?: string;
  lien: string;
  citation?: string;
  auteur?: string;
  tag: "Client" | "Boutique" | "Arrivage" | "Expédition";
};

const TIKTOK = "https://www.tiktok.com/@ynem1508";

export const MOMENTS: Moment[] = [
  { image: "/media/tiktok/client-17-pro-max.webp", legende: "Pour son 2e 17 Pro Max de chez Ynem", vues: "2 051", lien: TIKTOK, tag: "Client" },
  { image: "/media/tiktok/expedition-gabon.webp", legende: "2 iPhone 16 Pro Max non activés, expédition Gabon", vues: "3 317", lien: TIKTOK, tag: "Expédition" },
  { image: "/media/tiktok/mur-airpods.webp", legende: "Le mur des AirPods à la boutique", vues: "105,4 K", lien: TIKTOK, tag: "Boutique" },
  { image: "/media/tiktok/authentique-boite.webp", legende: "Quand une Authentique passe à la boutique", vues: "2 499", lien: TIKTOK, tag: "Client" },
  { image: "/media/tiktok/boite-orange.webp", legende: "L'orange cosmique est arrivé", vues: "2 485", lien: TIKTOK, tag: "Arrivage" },
  { image: "/media/tiktok/clients-selfie.webp", legende: "Selfie avec une Authentique", vues: "1 185", lien: TIKTOK, tag: "Client" },
  { image: "/media/tiktok/boutique-sac-ynem.webp", legende: "Remise en main propre, sac Ynem", vues: "1 770", lien: TIKTOK, tag: "Boutique" },
  { image: "/media/tiktok/iphone-18-pro-max.webp", legende: "L'iPhone 18 Pro Max en main", vues: "3 522", lien: TIKTOK, tag: "Arrivage" },
  { image: "/media/tiktok/boutique-entree.webp", legende: "Bienvenue au Marché Samsung", vues: "42,8 K", lien: TIKTOK, tag: "Boutique" },
  { image: "/media/tiktok/deballage.webp", legende: "Déballage devant le client", vues: "4 339", lien: TIKTOK, tag: "Client" },
];

export const CHIFFRES = [
  { valeur: 55.8, suffixe: " K", label: "abonnés TikTok", decimales: 1 },
  { valeur: 2.2, suffixe: " M", label: "J'aime sur nos vidéos", decimales: 1 },
  { valeur: 100, suffixe: " %", label: "produits originaux vérifiés", decimales: 0 },
  { valeur: 25, suffixe: "", label: "modèles prêts à commander", decimales: 0 },
];
