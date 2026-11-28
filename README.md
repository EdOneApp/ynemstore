# Ynem Store — site vitrine (phase 1)

Boutique de produits Apple authentiques, Marché Samsung de Treichville, Abidjan.
Signature : **« Connectez-vous à l'authenticité »**. En ligne sur **https://ynemstore.myoctogone.com**.

Next.js (App Router, TypeScript, Tailwind CSS 4) en **export statique**, hébergé sur GitHub Pages.
Animations : React Three Fiber (loader 3D du logo, bannières 3D, vues éclatées des appareils), GSAP + Lenis, Framer Motion.
Panier : Zustand (localStorage) → commande envoyée sur WhatsApp avec un numéro `YN-AAAAMMJJ-XXXX`.

## Lancer le projet

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # génère le site statique dans out/
```

## Où sont les données

| Fichier | Contenu |
| --- | --- |
| `data/parametres.ts` | WhatsApp, téléphones, adresse, horaires, Yango, TikTok |
| `data/categories.ts` | Les 6 catégories (nom, slug, ordre, image) |
| `data/produits.ts` | Les 25 produits (variantes, couleurs, prix, statut, badge…) |
| `data/avis.ts` | Galerie des Authentiques (moments TikTok) et chiffres |
| `src/lib/catalogue.ts` | **Seule source de données** lue par les pages. En phase 2, seul ce fichier appellera l'API. |

Les numéros, adresses et liens ne sont jamais écrits en dur dans les composants.

## Ajouter un produit

1. Dans `data/produits.ts`, copier un bloc `p(…)` et lui donner le numéro suivant (`p(26, { … })`).
   Le slug est créé automatiquement : `ynem-0026-<modele>`.
2. Renseigner `variantes` (stockage + prix en FCFA), `couleurs` (`["Nom", "#hex"]`), `etat`, `statut`
   (`Disponible`, `Sur commande`, `Réservé`, `Vendu`, `Masqué`), `badge` éventuel et `visuel3d`.
3. Déposer les photos :
   - `public/produits/<slug>/01.webp` (photo principale), `02.webp` (seconde vue)
   - `public/produits/<slug>/couleurs/<couleur>.webp` et `<couleur>-face.webp` (ex. `orange-cosmique.webp`)
   - WebP, 1200 px de large maximum. Sans photo, le site affiche un visuel aux couleurs Ynem.
4. `git push` : le site est republié.

### Visuels 3D des produits

Les visuels actuels sont des rendus 3D originaux, modélisés en code (`src/components/three/devices.tsx`),
sans aucune image d'Apple ni de concurrent. Pour les régénérer :

```bash
npm run dev -- -p 3210
PLAYWRIGHT=<chemin vers playwright> node scripts/render.mjs [slug]
python3 scripts/webp.py
```

À terme, remplacer par les **vraies photos Ynem** (boutique, TikTok) : elles prouvent l'authenticité.

## Logo

Redessiné en vectoriel depuis la photo du sac (`node scripts/logo.mjs`) :
`public/logo.svg`, `public/brand/` (symbole, version blanche, horizontale, icône d'app).
Bleu roi provisoire `#1E2A8A` : à remplacer par le code exact quand Ynem fournit le fichier original.

## Publier

Chaque `git push` sur `main` lance `.github/workflows/deploy.yml` (build + GitHub Pages, 1 à 2 min).
Réglages du dépôt : Settings → Pages → Source = « GitHub Actions », domaine `ynemstore.myoctogone.com`
(enregistrement DNS CNAME `ynemstore` → `edoneapp.github.io`, « Enforce HTTPS » activé).

## À fournir par Ynem Store

Logo original (code exact du bleu), numéro WhatsApp des commandes, vrais prix / stocks / états,
photos produits et boutique, horaires et lien Google Maps exact, conditions de garantie, de reprise et
d'expédition, frais Yango par zone, accord pour les vidéos TikTok et photos clients.

## Phase 2

Back-office (produits, stock à l'unité par IMEI, commandes, reprises, clients, factures), paiement mobile
(Wave, Orange Money, MTN, Moov via CinetPay ou PayDunya), page « Vérifier mon produit Ynem ».
Voir le cahier des charges.

---
Réalisé par [Daniel Guedegbe](https://guedegbe.com).
