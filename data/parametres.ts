// Coordonnées de la boutique. Tous les composants lisent ces valeurs : ne jamais les écrire en dur ailleurs.
// À confirmer par Ynem Store : numéro WhatsApp qui reçoit les commandes, horaires, lien Google Maps exact.

export const PARAMETRES = {
  nom: "Ynem Store",
  signature: "Connectez-vous à l'authenticité",
  communaute: "les Authentiques",
  site: process.env.NEXT_PUBLIC_SITE_URL || "https://ynemstore.myoctogone.com",
  /** Numéro WhatsApp qui reçoit les commandes (format international, sans +). */
  whatsapp: "2250778803602",
  telephones: [
    { affichage: "07 78 80 36 02", international: "+2250778803602" },
    { affichage: "07 98 90 88 07", international: "+2250798908807" },
  ],
  adresse: {
    ligne: "Marché Samsung, Treichville",
    ville: "Abidjan",
    pays: "Côte d'Ivoire",
    lat: 5.2933,
    lng: -4.0128,
    mapsRecherche: "Marché Samsung Treichville Abidjan",
  },
  horaires: [
    { jours: "Lundi – Samedi", heures: "9 h – 19 h" },
    { jours: "Dimanche", heures: "Sur rendez-vous" },
  ],
  horairesAConfirmer: true,
  yango: { nom: "Ynem store", lien: "https://yango.com/fr_int/" },
  tiktok: [
    { compte: "@ynem1508", lien: "https://www.tiktok.com/@ynem1508", abonnes: "55,8 K", jaime: "2,2 M", role: "Boutique" },
    { compte: "@monsieuryobo", lien: "https://www.tiktok.com/@monsieuryobo", role: "Lives" },
  ],
  expedition: ["Abidjan (Yango)", "Intérieur du pays", "Gabon", "Afrique de l'Ouest et centrale"],
  realisation: { nom: "Daniel Guedegbe", lien: "https://guedegbe.com" },
} as const;

export const waLink = (text?: string) => `https://wa.me/${PARAMETRES.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
export const mapsEmbed = () => `https://www.google.com/maps?q=${encodeURIComponent(PARAMETRES.adresse.mapsRecherche)}&z=16&output=embed`;
export const mapsLink = () => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(PARAMETRES.adresse.mapsRecherche)}`;
