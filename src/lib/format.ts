const fmt = new Intl.NumberFormat("fr-FR");
/** 1350000 → « 1 350 000 FCFA » (espaces normales, lisibles sur WhatsApp). */
export const fcfa = (n: number) => `${fmt.format(n).replace(/\s/g, " ")} FCFA`;
export const nombre = (n: number) => fmt.format(n).replace(/\s/g, " ");
