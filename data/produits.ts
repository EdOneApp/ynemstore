// Les 25 produits par défaut. Prix = prix de marché relevés à Abidjan en novembre 2026 (point de départ) :
// Ynem Store les remplace par ses propres prix, stocks et états.
//
// Ajouter un produit : copier un bloc, donner un nouvel id (ynem-00xx), puis déposer ses photos dans
// public/produits/<slug>/01.webp (et couleurs/<couleur>.webp). Sans photo, le site affiche un visuel aux couleurs Ynem.

export type Etat = "Neuf scellé" | "Neuf non activé" | "Reconditionné" | "Occasion" | "Neuf";
export type Statut = "Disponible" | "Sur commande" | "Réservé" | "Vendu" | "Masqué";
export type Badge = "Nouveau" | "Promo" | "Meilleure vente" | "Dernière pièce";

/** Forme utilisée par le visuel 3D (rendus et visionneuse). */
export type Visuel3D =
  | { type: "iphone"; camera: "trio" | "duo" | "solo" | "plateau" | "plateau-solo"; taille: "normal" | "max" | "air" }
  | { type: "macbook"; taille: "13" | "16" }
  | { type: "ipad"; pro?: boolean }
  | { type: "watch" }
  | { type: "airpods"; pro?: boolean }
  | { type: "souris" };

export type Couleur = { nom: string; hex: string; image?: string };
export type Variante = { stockage: string; prix: number };

export type Produit = {
  id: string;
  slug: string;
  categorie: string;
  serie: string;
  modele: string;
  etat: Etat;
  variantes: Variante[];
  prixBarre?: number;
  couleurs: Couleur[];
  descriptionCourte: string;
  description: string;
  caracteristiques: { label: string; valeur: string }[];
  garantie: string;
  batterie?: number;
  statut: Statut;
  enAvant: boolean;
  badge?: Badge;
  ordre: number;
  tiktok?: string;
  images: string[];
  annee: number;
  visuel3d: Visuel3D;
};

const slugify = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/["']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const couleurSlug = slugify;

type Saisie = Omit<Produit, "id" | "slug" | "images" | "couleurs" | "ordre"> & { couleurs: [string, string][] };

const G_NEUF = "12 mois, échange immédiat si défaut constaté à la livraison";
const G_RECO = "6 mois boutique, appareil testé point par point";

function p(n: number, s: Saisie): Produit {
  const id = `ynem-${String(n).padStart(4, "0")}`;
  const slug = `${id}-${slugify(s.modele)}`;
  const couleurs = s.couleurs.map(([nom, hex]) => ({ nom, hex, image: `/produits/${slug}/couleurs/${slugify(nom)}.webp` }));
  return {
    ...s,
    id,
    slug,
    ordre: n,
    couleurs,
    images: [`/produits/${slug}/01.webp`, `/produits/${slug}/02.webp`],
  };
}

const IPHONE_PRO_SPECS = (puce: string, ecran: string, photo: string, autonomie: string) => [
  { label: "Puce", valeur: puce },
  { label: "Écran", valeur: ecran },
  { label: "Appareil photo", valeur: photo },
  { label: "Autonomie", valeur: autonomie },
  { label: "Connecteur", valeur: "USB-C" },
  { label: "Réseau", valeur: "5G, double SIM (nano + eSIM)" },
];

export const PRODUITS: Produit[] = [
  p(1, {
    categorie: "iphone",
    serie: "iPhone 18",
    modele: "iPhone 18 Pro Max",
    etat: "Neuf scellé",
    annee: 2026,
    variantes: [
      { stockage: "256 Go", prix: 1332900 },
      { stockage: "512 Go", prix: 1499900 },
    ],
    couleurs: [
      ["Orange cosmique", "#E8773A"],
      ["Bleu intense", "#2D3F66"],
      ["Argent", "#E3E4E6"],
      ["Noir sidéral", "#2B2B2E"],
    ],
    descriptionCourte: "Le plus grand, le plus puissant. Scellé, jamais activé.",
    description:
      "Le nouveau sommet de la gamme : grand écran, triple appareil photo pro, autonomie record. Livré scellé sous blister, vérifié devant vous en boutique, avec facture et garantie Ynem.",
    caracteristiques: IPHONE_PRO_SPECS("A20 Pro", "6,9 pouces Super Retina XDR, ProMotion 120 Hz", "Triple 48 Mpx, téléobjectif 5x", "Jusqu'à 2 jours"),
    garantie: G_NEUF,
    statut: "Disponible",
    enAvant: true,
    badge: "Nouveau",
    tiktok: "https://www.tiktok.com/@ynem1508",
    visuel3d: { type: "iphone", camera: "plateau", taille: "max" },
  }),
  p(2, {
    categorie: "iphone",
    serie: "iPhone 18",
    modele: "iPhone 18 Pro",
    etat: "Neuf scellé",
    annee: 2026,
    variantes: [{ stockage: "256 Go", prix: 1165900 }],
    couleurs: [
      ["Bleu intense", "#2D3F66"],
      ["Orange cosmique", "#E8773A"],
      ["Argent", "#E3E4E6"],
    ],
    descriptionCourte: "Toute la puissance Pro dans un format compact.",
    description: "La même puce et les mêmes caméras que le Pro Max, dans une taille qui tient dans la main. Scellé, non activé, vérifié en boutique.",
    caracteristiques: IPHONE_PRO_SPECS("A20 Pro", "6,3 pouces Super Retina XDR, ProMotion 120 Hz", "Triple 48 Mpx, téléobjectif 5x", "Toute la journée"),
    garantie: G_NEUF,
    statut: "Disponible",
    enAvant: true,
    badge: "Nouveau",
    visuel3d: { type: "iphone", camera: "plateau", taille: "normal" },
  }),
  p(3, {
    categorie: "iphone",
    serie: "iPhone 17",
    modele: "iPhone 17 Pro Max",
    etat: "Neuf scellé",
    annee: 2025,
    variantes: [
      { stockage: "256 Go", prix: 859900 },
      { stockage: "512 Go", prix: 989900 },
      { stockage: "1 To", prix: 1159900 },
    ],
    couleurs: [
      ["Orange cosmique", "#E8773A"],
      ["Bleu intense", "#2D3F66"],
      ["Argent", "#E3E4E6"],
    ],
    descriptionCourte: "Le best-seller des Authentiques.",
    description:
      "Celui que nos clients reprennent une deuxième fois. Châssis aluminium, plateau photo pleine largeur, batterie énorme. Scellé, vérifié devant vous.",
    caracteristiques: IPHONE_PRO_SPECS("A19 Pro", "6,9 pouces, ProMotion 120 Hz", "Triple 48 Mpx, téléobjectif 4x", "Jusqu'à 2 jours"),
    garantie: G_NEUF,
    statut: "Disponible",
    enAvant: true,
    badge: "Meilleure vente",
    tiktok: "https://www.tiktok.com/@ynem1508",
    visuel3d: { type: "iphone", camera: "plateau", taille: "max" },
  }),
  p(4, {
    categorie: "iphone",
    serie: "iPhone 17",
    modele: "iPhone 17 Pro",
    etat: "Neuf scellé",
    annee: 2025,
    variantes: [
      { stockage: "256 Go", prix: 890000 },
      { stockage: "512 Go", prix: 1020000 },
    ],
    couleurs: [
      ["Argent", "#E3E4E6"],
      ["Orange cosmique", "#E8773A"],
      ["Bleu intense", "#2D3F66"],
    ],
    descriptionCourte: "Pro, compact et endurant.",
    description: "Le format 6,3 pouces avec le plateau photo Pro. Idéal pour la vidéo et les lives TikTok.",
    caracteristiques: IPHONE_PRO_SPECS("A19 Pro", "6,3 pouces, ProMotion 120 Hz", "Triple 48 Mpx, téléobjectif 4x", "Toute la journée"),
    garantie: G_NEUF,
    statut: "Disponible",
    enAvant: false,
    visuel3d: { type: "iphone", camera: "plateau", taille: "normal" },
  }),
  p(5, {
    categorie: "iphone",
    serie: "iPhone 17",
    modele: "iPhone Air",
    etat: "Neuf scellé",
    annee: 2025,
    variantes: [
      { stockage: "256 Go", prix: 950000 },
      { stockage: "512 Go", prix: 1080000 },
    ],
    couleurs: [
      ["Bleu ciel", "#BCD3E8"],
      ["Or clair", "#E9D8B4"],
      ["Blanc nuage", "#F1F0EC"],
      ["Noir sidéral", "#2B2B2E"],
    ],
    descriptionCourte: "Le plus fin jamais conçu.",
    description: "Un iPhone d'une finesse folle, en titane, avec un grand écran 6,5 pouces. Pour ceux qui veulent l'élégance avant tout.",
    caracteristiques: IPHONE_PRO_SPECS("A19 Pro", "6,5 pouces, ProMotion 120 Hz", "48 Mpx Fusion", "Toute la journée"),
    garantie: G_NEUF,
    statut: "Disponible",
    enAvant: true,
    visuel3d: { type: "iphone", camera: "plateau-solo", taille: "air" },
  }),
  p(6, {
    categorie: "iphone",
    serie: "iPhone 17",
    modele: "iPhone 17",
    etat: "Neuf scellé",
    annee: 2025,
    variantes: [
      { stockage: "256 Go", prix: 800000 },
      { stockage: "512 Go", prix: 930000 },
    ],
    couleurs: [
      ["Lavande", "#CDBFE0"],
      ["Sauge", "#B7C7A8"],
      ["Bleu brume", "#A9BFD6"],
      ["Blanc", "#F2F2F0"],
      ["Noir", "#2A2A2C"],
    ],
    descriptionCourte: "L'essentiel, en mieux. Écran 120 Hz.",
    description: "Le nouvel iPhone de tous les jours : écran ProMotion, double caméra 48 Mpx, couleurs douces.",
    caracteristiques: IPHONE_PRO_SPECS("A19", "6,3 pouces, ProMotion 120 Hz", "Double 48 Mpx", "Toute la journée"),
    garantie: G_NEUF,
    statut: "Disponible",
    enAvant: false,
    visuel3d: { type: "iphone", camera: "duo", taille: "normal" },
  }),
  p(7, {
    categorie: "iphone",
    serie: "iPhone 16",
    modele: "iPhone 16 Pro Max",
    etat: "Neuf scellé",
    annee: 2024,
    variantes: [{ stockage: "256 Go", prix: 621900 }],
    prixBarre: 689900,
    couleurs: [
      ["Titane désert", "#C7A98A"],
      ["Titane naturel", "#BDB6AA"],
      ["Titane blanc", "#E9E7E2"],
      ["Titane noir", "#3A3A3C"],
    ],
    descriptionCourte: "Le grand écran titane, à prix doux.",
    description: "Titane, écran 6,9 pouces, bouton Commande de l'appareil photo. Une affaire depuis la sortie du 17. Expédié jusqu'au Gabon pour nos clients.",
    caracteristiques: IPHONE_PRO_SPECS("A18 Pro", "6,9 pouces, ProMotion 120 Hz", "Triple 48 Mpx, téléobjectif 5x", "Jusqu'à 33 h de vidéo"),
    garantie: G_NEUF,
    statut: "Disponible",
    enAvant: true,
    badge: "Promo",
    visuel3d: { type: "iphone", camera: "trio", taille: "max" },
  }),
  p(8, {
    categorie: "iphone",
    serie: "iPhone 16",
    modele: "iPhone 16 Pro",
    etat: "Neuf scellé",
    annee: 2024,
    variantes: [{ stockage: "256 Go", prix: 554900 }],
    couleurs: [
      ["Titane désert", "#C7A98A"],
      ["Titane naturel", "#BDB6AA"],
      ["Titane noir", "#3A3A3C"],
    ],
    descriptionCourte: "Pro et titane, format 6,3 pouces.",
    description: "Le confort d'un format compact avec les caméras Pro et le titane.",
    caracteristiques: IPHONE_PRO_SPECS("A18 Pro", "6,3 pouces, ProMotion 120 Hz", "Triple 48 Mpx, téléobjectif 5x", "Jusqu'à 27 h de vidéo"),
    garantie: G_NEUF,
    statut: "Disponible",
    enAvant: false,
    visuel3d: { type: "iphone", camera: "trio", taille: "normal" },
  }),
  p(9, {
    categorie: "iphone",
    serie: "iPhone 16",
    modele: "iPhone 16",
    etat: "Neuf scellé",
    annee: 2024,
    variantes: [
      { stockage: "128 Go", prix: 421900 },
      { stockage: "256 Go", prix: 465900 },
    ],
    couleurs: [
      ["Outremer", "#7C8CD9"],
      ["Sarcelle", "#9CC5C0"],
      ["Rose", "#F0B9CB"],
      ["Blanc", "#F2F2F0"],
      ["Noir", "#2A2A2C"],
    ],
    descriptionCourte: "Couleurs éclatantes, Apple Intelligence.",
    description: "Le premier iPhone standard avec le bouton Action et la commande de l'appareil photo.",
    caracteristiques: IPHONE_PRO_SPECS("A18", "6,1 pouces Super Retina XDR", "Double 48 Mpx", "Jusqu'à 22 h de vidéo"),
    garantie: G_NEUF,
    statut: "Disponible",
    enAvant: false,
    visuel3d: { type: "iphone", camera: "duo", taille: "normal" },
  }),
  p(10, {
    categorie: "iphone",
    serie: "iPhone 15",
    modele: "iPhone 15 Pro Max",
    etat: "Neuf scellé",
    annee: 2023,
    variantes: [
      { stockage: "256 Go", prix: 510900 },
      { stockage: "512 Go", prix: 554900 },
    ],
    couleurs: [
      ["Titane naturel", "#BDB6AA"],
      ["Titane bleu", "#4B5566"],
      ["Titane blanc", "#E9E7E2"],
      ["Titane noir", "#3A3A3C"],
    ],
    descriptionCourte: "Le premier titane, toujours au top.",
    description: "Téléobjectif 5x, USB-C, bouton Action. Un grand classique, scellé.",
    caracteristiques: IPHONE_PRO_SPECS("A17 Pro", "6,7 pouces, ProMotion 120 Hz", "Triple 48 Mpx, téléobjectif 5x", "Jusqu'à 29 h de vidéo"),
    garantie: G_NEUF,
    statut: "Disponible",
    enAvant: false,
    visuel3d: { type: "iphone", camera: "trio", taille: "max" },
  }),
  p(11, {
    categorie: "iphone",
    serie: "iPhone 15",
    modele: "iPhone 15 Pro",
    etat: "Neuf scellé",
    annee: 2023,
    variantes: [{ stockage: "256 Go", prix: 454900 }],
    couleurs: [
      ["Titane naturel", "#BDB6AA"],
      ["Titane bleu", "#4B5566"],
      ["Titane noir", "#3A3A3C"],
    ],
    descriptionCourte: "Titane et puce A17 Pro.",
    description: "Léger, robuste et taillé pour la photo. Scellé, vérifié en boutique.",
    caracteristiques: IPHONE_PRO_SPECS("A17 Pro", "6,1 pouces, ProMotion 120 Hz", "Triple 48 Mpx, téléobjectif 3x", "Jusqu'à 23 h de vidéo"),
    garantie: G_NEUF,
    statut: "Sur commande",
    enAvant: false,
    visuel3d: { type: "iphone", camera: "trio", taille: "normal" },
  }),
  p(12, {
    categorie: "iphone",
    serie: "iPhone 15",
    modele: "iPhone 15",
    etat: "Neuf scellé",
    annee: 2023,
    variantes: [
      { stockage: "128 Go", prix: 321900 },
      { stockage: "256 Go", prix: 332900 },
    ],
    couleurs: [
      ["Rose", "#F3D4DA"],
      ["Jaune", "#F4EBC3"],
      ["Vert", "#D3E0CF"],
      ["Bleu", "#CFDCE6"],
      ["Noir", "#3A3B3D"],
    ],
    descriptionCourte: "Dynamic Island et USB-C, couleurs pastel.",
    description: "Verre teinté dans la masse, 48 Mpx, Dynamic Island. Le meilleur rapport qualité-prix.",
    caracteristiques: IPHONE_PRO_SPECS("A16 Bionic", "6,1 pouces Super Retina XDR", "Double 48 Mpx", "Jusqu'à 20 h de vidéo"),
    garantie: G_NEUF,
    statut: "Disponible",
    enAvant: false,
    visuel3d: { type: "iphone", camera: "duo", taille: "normal" },
  }),
  p(13, {
    categorie: "iphone",
    serie: "iPhone 14",
    modele: "iPhone 14 Pro Max",
    etat: "Neuf scellé",
    annee: 2022,
    variantes: [
      { stockage: "128 Go", prix: 343900 },
      { stockage: "256 Go", prix: 365900 },
      { stockage: "512 Go", prix: 387900 },
    ],
    couleurs: [
      ["Violet intense", "#5E5370"],
      ["Or", "#F2E2C4"],
      ["Argent", "#E3E4E6"],
      ["Noir sidéral", "#3B3A3D"],
    ],
    descriptionCourte: "Le premier Dynamic Island, grand format.",
    description: "Écran toujours allumé, triple caméra 48 Mpx. Encore une valeur sûre.",
    caracteristiques: IPHONE_PRO_SPECS("A16 Bionic", "6,7 pouces, ProMotion 120 Hz", "Triple 48 Mpx, téléobjectif 3x", "Jusqu'à 29 h de vidéo"),
    garantie: G_NEUF,
    statut: "Disponible",
    enAvant: false,
    visuel3d: { type: "iphone", camera: "trio", taille: "max" },
  }),
  p(14, {
    categorie: "iphone",
    serie: "iPhone 14",
    modele: "iPhone 14",
    etat: "Neuf scellé",
    annee: 2022,
    variantes: [
      { stockage: "128 Go", prix: 232900 },
      { stockage: "256 Go", prix: 254900 },
    ],
    couleurs: [
      ["Minuit", "#2F3540"],
      ["Lumière stellaire", "#F0EBE3"],
      ["Bleu", "#A7C1D9"],
      ["Mauve", "#D9CBE3"],
      ["Rouge", "#C8283A"],
    ],
    descriptionCourte: "Fiable, simple, à petit prix.",
    description: "Le premier iPhone pour beaucoup d'Authentiques : double caméra, détection des accidents, autonomie solide.",
    caracteristiques: IPHONE_PRO_SPECS("A15 Bionic", "6,1 pouces Super Retina XDR", "Double 12 Mpx", "Jusqu'à 20 h de vidéo"),
    garantie: G_NEUF,
    statut: "Disponible",
    enAvant: false,
    visuel3d: { type: "iphone", camera: "duo", taille: "normal" },
  }),
  p(15, {
    categorie: "iphone",
    serie: "iPhone 13",
    modele: "iPhone 13 Pro Max",
    etat: "Neuf scellé",
    annee: 2021,
    variantes: [
      { stockage: "128 Go", prix: 287900 },
      { stockage: "256 Go", prix: 310900 },
    ],
    couleurs: [
      ["Bleu alpin", "#A8BCCF"],
      ["Vert alpin", "#5C6B5A"],
      ["Graphite", "#545457"],
      ["Or", "#F2E2C4"],
      ["Argent", "#E3E4E6"],
    ],
    descriptionCourte: "Le Pro Max légendaire, ProMotion inclus.",
    description: "Grand écran 120 Hz, triple caméra, autonomie de champion. Scellé.",
    caracteristiques: IPHONE_PRO_SPECS("A15 Bionic", "6,7 pouces, ProMotion 120 Hz", "Triple 12 Mpx, téléobjectif 3x", "Jusqu'à 28 h de vidéo"),
    garantie: G_NEUF,
    statut: "Disponible",
    enAvant: false,
    visuel3d: { type: "iphone", camera: "trio", taille: "max" },
  }),
  p(16, {
    categorie: "iphone",
    serie: "iPhone 12",
    modele: "iPhone 12 Pro Max",
    etat: "Reconditionné",
    annee: 2020,
    variantes: [{ stockage: "128 Go", prix: 249900 }],
    couleurs: [
      ["Bleu Pacifique", "#2F4A5E"],
      ["Graphite", "#545457"],
      ["Or", "#F2E2C4"],
    ],
    descriptionCourte: "Reconditionné, testé point par point.",
    description: "Écran, batterie, Face ID, caméras, haut-parleurs : chaque point est contrôlé en boutique avant la vente.",
    caracteristiques: IPHONE_PRO_SPECS("A14 Bionic", "6,7 pouces Super Retina XDR", "Triple 12 Mpx, LiDAR", "Jusqu'à 20 h de vidéo"),
    garantie: G_RECO,
    batterie: 89,
    statut: "Vendu",
    enAvant: false,
    visuel3d: { type: "iphone", camera: "trio", taille: "max" },
  }),
  p(17, {
    categorie: "iphone",
    serie: "iPhone XR",
    modele: "iPhone XR",
    etat: "Reconditionné",
    annee: 2018,
    variantes: [{ stockage: "128 Go", prix: 149900 }],
    couleurs: [
      ["Corail", "#F47C66"],
      ["Bleu", "#4FA6D9"],
      ["Jaune", "#F5CF47"],
      ["Blanc", "#F2F2F0"],
      ["Noir", "#2A2A2C"],
    ],
    descriptionCourte: "Le premier iPhone idéal, reconditionné.",
    description: "Parfait pour un premier iPhone ou un cadeau. Testé, nettoyé, garanti.",
    caracteristiques: [
      { label: "Puce", valeur: "A12 Bionic" },
      { label: "Écran", valeur: "6,1 pouces Liquid Retina" },
      { label: "Appareil photo", valeur: "12 Mpx" },
      { label: "Connecteur", valeur: "Lightning" },
      { label: "Face ID", valeur: "Oui" },
    ],
    garantie: G_RECO,
    batterie: 86,
    statut: "Disponible",
    enAvant: false,
    badge: "Dernière pièce",
    visuel3d: { type: "iphone", camera: "solo", taille: "normal" },
  }),
  p(18, {
    categorie: "mac",
    serie: "MacBook Air",
    modele: 'MacBook Air 13" M4',
    etat: "Neuf scellé",
    annee: 2025,
    variantes: [
      { stockage: "256 Go · 16 Go RAM", prix: 900000 },
      { stockage: "512 Go · 16 Go RAM", prix: 1200000 },
    ],
    couleurs: [
      ["Bleu ciel", "#B9CBDA"],
      ["Minuit", "#2E3642"],
      ["Lumière stellaire", "#E6DFD3"],
      ["Argent", "#DCDDDF"],
    ],
    descriptionCourte: "Fin, silencieux, 18 h d'autonomie.",
    description: "Le portable idéal pour les études et le business : sans ventilateur, ultra léger, puce M4 et 16 Go de mémoire.",
    caracteristiques: [
      { label: "Puce", valeur: "Apple M4, CPU 10 cœurs" },
      { label: "Mémoire", valeur: "16 Go unifiée" },
      { label: "Écran", valeur: "13,6 pouces Liquid Retina" },
      { label: "Autonomie", valeur: "Jusqu'à 18 h" },
      { label: "Ports", valeur: "2 × Thunderbolt 4, MagSafe 3" },
    ],
    garantie: G_NEUF,
    statut: "Disponible",
    enAvant: true,
    visuel3d: { type: "macbook", taille: "13" },
  }),
  p(19, {
    categorie: "mac",
    serie: "MacBook Pro",
    modele: 'MacBook Pro 16" M4 Pro',
    etat: "Neuf scellé",
    annee: 2024,
    variantes: [{ stockage: "512 Go · 24 Go RAM", prix: 2720000 }],
    couleurs: [
      ["Noir sidéral", "#2C2C2F"],
      ["Argent", "#DCDDDF"],
    ],
    descriptionCourte: "La bête de travail : montage, 3D, code.",
    description: "Écran XDR 16 pouces, puce M4 Pro, 24 h d'autonomie. Pour les créateurs et les pros.",
    caracteristiques: [
      { label: "Puce", valeur: "Apple M4 Pro, CPU 14 cœurs" },
      { label: "Mémoire", valeur: "24 Go unifiée" },
      { label: "Écran", valeur: "16,2 pouces Liquid Retina XDR" },
      { label: "Autonomie", valeur: "Jusqu'à 24 h" },
      { label: "Ports", valeur: "3 × Thunderbolt 5, HDMI, SDXC, MagSafe 3" },
    ],
    garantie: G_NEUF,
    statut: "Sur commande",
    enAvant: false,
    visuel3d: { type: "macbook", taille: "16" },
  }),
  p(20, {
    categorie: "ipad",
    serie: "iPad",
    modele: "iPad (A16) Wi-Fi",
    etat: "Neuf scellé",
    annee: 2025,
    variantes: [
      { stockage: "128 Go", prix: 380000 },
      { stockage: "256 Go", prix: 450000 },
    ],
    couleurs: [
      ["Bleu", "#A8C1DC"],
      ["Rose", "#F0C4CE"],
      ["Jaune", "#F3E19A"],
      ["Argent", "#DCDDDF"],
    ],
    descriptionCourte: "L'iPad pour toute la famille.",
    description: "Écran 11 pouces, puce A16, compatible Apple Pencil (USB-C). Parfait pour l'école et les séries.",
    caracteristiques: [
      { label: "Puce", valeur: "A16" },
      { label: "Écran", valeur: "11 pouces Liquid Retina" },
      { label: "Connectivité", valeur: "Wi-Fi 6" },
      { label: "Connecteur", valeur: "USB-C" },
    ],
    garantie: G_NEUF,
    statut: "Disponible",
    enAvant: false,
    visuel3d: { type: "ipad" },
  }),
  p(21, {
    categorie: "ipad",
    serie: "iPad Pro",
    modele: "iPad Pro M5",
    etat: "Neuf scellé",
    annee: 2025,
    variantes: [
      { stockage: "256 Go", prix: 900000 },
      { stockage: "512 Go", prix: 1100000 },
    ],
    couleurs: [
      ["Noir sidéral", "#2C2C2F"],
      ["Argent", "#DCDDDF"],
    ],
    descriptionCourte: "Écran OLED tandem, puce M5.",
    description: "L'iPad le plus fin et le plus puissant. Pour dessiner, monter et présenter comme un pro.",
    caracteristiques: [
      { label: "Puce", valeur: "Apple M5" },
      { label: "Écran", valeur: "11 ou 13 pouces Ultra Retina XDR (OLED)" },
      { label: "Épaisseur", valeur: "5,1 mm" },
      { label: "Connecteur", valeur: "Thunderbolt / USB 4" },
    ],
    garantie: G_NEUF,
    statut: "Disponible",
    enAvant: true,
    badge: "Nouveau",
    visuel3d: { type: "ipad", pro: true },
  }),
  p(22, {
    categorie: "apple-watch",
    serie: "Series 12",
    modele: "Apple Watch Series 12",
    etat: "Neuf scellé",
    annee: 2026,
    variantes: [
      { stockage: "42 mm", prix: 340000 },
      { stockage: "46 mm", prix: 370000 },
    ],
    couleurs: [
      ["Noir de jais", "#1F1F22"],
      ["Or rose", "#E8C6B8"],
      ["Argent", "#DCDDDF"],
    ],
    descriptionCourte: "Santé, sport et notifications au poignet.",
    description: "Suivi du sommeil, ECG, détection des chutes, écran toujours allumé. Le coach qui ne vous lâche pas.",
    caracteristiques: [
      { label: "Écran", valeur: "OLED toujours allumé" },
      { label: "Santé", valeur: "ECG, oxygène sanguin, sommeil" },
      { label: "Étanchéité", valeur: "50 m" },
      { label: "Autonomie", valeur: "Jusqu'à 24 h" },
    ],
    garantie: G_NEUF,
    statut: "Disponible",
    enAvant: true,
    badge: "Nouveau",
    visuel3d: { type: "watch" },
  }),
  p(23, {
    categorie: "airpods",
    serie: "AirPods Pro",
    modele: "AirPods Pro 3",
    etat: "Neuf scellé",
    annee: 2025,
    variantes: [{ stockage: "Standard", prix: 200000 }],
    couleurs: [["Blanc", "#F4F4F2"]],
    descriptionCourte: "Réduction de bruit active, suivi cardiaque.",
    description: "Le silence total dans les gbakas, le son spatial à la maison. Boîtier USB-C, résistants à l'eau.",
    caracteristiques: [
      { label: "Réduction de bruit", valeur: "Active, mode Transparence adaptatif" },
      { label: "Santé", valeur: "Capteur de fréquence cardiaque" },
      { label: "Autonomie", valeur: "Jusqu'à 8 h (30 h avec boîtier)" },
      { label: "Résistance", valeur: "IP57" },
    ],
    garantie: G_NEUF,
    statut: "Disponible",
    enAvant: true,
    badge: "Meilleure vente",
    visuel3d: { type: "airpods", pro: true },
  }),
  p(24, {
    categorie: "airpods",
    serie: "AirPods",
    modele: "AirPods 4 (réduction de bruit)",
    etat: "Neuf scellé",
    annee: 2024,
    variantes: [{ stockage: "Standard", prix: 160000 }],
    couleurs: [["Blanc", "#F4F4F2"]],
    descriptionCourte: "Ouverts, légers, avec réduction de bruit.",
    description: "Le confort des AirPods ouverts avec la réduction de bruit active. Boîtier USB-C.",
    caracteristiques: [
      { label: "Réduction de bruit", valeur: "Active" },
      { label: "Autonomie", valeur: "Jusqu'à 5 h (30 h avec boîtier)" },
      { label: "Connecteur", valeur: "USB-C" },
    ],
    garantie: G_NEUF,
    statut: "Disponible",
    enAvant: false,
    visuel3d: { type: "airpods" },
  }),
  p(25, {
    categorie: "accessoires",
    serie: "Accessoires",
    modele: "Magic Mouse",
    etat: "Neuf",
    annee: 2024,
    variantes: [
      { stockage: "Blanc", prix: 70000 },
      { stockage: "Noir (surface Multi-Touch)", prix: 90000 },
    ],
    couleurs: [
      ["Blanc", "#F4F4F2"],
      ["Noir", "#2A2A2C"],
    ],
    descriptionCourte: "Sans fil, rechargeable, gestes Multi-Touch.",
    description: "La souris parfaite pour votre Mac. Recharge USB-C.",
    caracteristiques: [
      { label: "Connexion", valeur: "Bluetooth" },
      { label: "Recharge", valeur: "USB-C" },
      { label: "Surface", valeur: "Multi-Touch" },
    ],
    garantie: "6 mois",
    statut: "Disponible",
    enAvant: false,
    visuel3d: { type: "souris" },
  }),
];
