export type Categorie = {
  slug: string;
  nom: string;
  accroche: string;
  icone: "smartphone" | "laptop" | "tablet" | "watch" | "headphones" | "mouse";
  ordre: number;
  /** Visuel de la tuile (rendu 3D d'un produit de la catégorie). */
  image: string;
};

export const CATEGORIES: Categorie[] = [
  { slug: "iphone", nom: "iPhone", accroche: "Du XR à l'iPhone 18 Pro Max, neufs scellés ou reconditionnés.", icone: "smartphone", ordre: 1, image: "/produits/ynem-0001-iphone-18-pro-max/01.webp" },
  { slug: "mac", nom: "Mac", accroche: "MacBook Air et MacBook Pro, puces M4.", icone: "laptop", ordre: 2, image: "/produits/ynem-0018-macbook-air-13-m4/01.webp" },
  { slug: "ipad", nom: "iPad", accroche: "Pour les cours, le dessin et le travail.", icone: "tablet", ordre: 3, image: "/produits/ynem-0021-ipad-pro-m5/01.webp" },
  { slug: "apple-watch", nom: "Apple Watch", accroche: "Santé, sport et notifications au poignet.", icone: "watch", ordre: 4, image: "/produits/ynem-0022-apple-watch-series-12/01.webp" },
  { slug: "airpods", nom: "AirPods", accroche: "Réduction de bruit et son spatial.", icone: "headphones", ordre: 5, image: "/produits/ynem-0023-airpods-pro-3/01.webp" },
  { slug: "accessoires", nom: "Accessoires", accroche: "Souris, chargeurs et indispensables.", icone: "mouse", ordre: 6, image: "/produits/ynem-0025-magic-mouse/01.webp" },
];
