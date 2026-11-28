import type { Metadata, Viewport } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Loader from "@/components/layout/Loader";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MusicDock from "@/components/layout/MusicDock";
import WhatsAppFab from "@/components/layout/WhatsAppFab";
import Chrome from "@/components/layout/Chrome";
import CartDrawer from "@/components/shop/CartDrawer";
import { PARAMETRES } from "@data/parametres";

const poppins = Poppins({ subsets: ["latin"], weight: ["500", "600", "700", "800"], variable: "--font-poppins", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(PARAMETRES.site),
  title: {
    default: "Ynem Store · iPhone, Mac, iPad, AirPods authentiques à Abidjan",
    template: "%s · Ynem Store",
  },
  description:
    "Ynem Store, boutique de produits Apple authentiques au Marché Samsung de Treichville, Abidjan : iPhone neufs scellés, non activés et reconditionnés, MacBook, iPad, AirPods, Apple Watch. Commande sur WhatsApp, livraison Yango, expédition internationale.",
  keywords: ["iPhone Abidjan", "iPhone 18 Pro Max Abidjan", "iPhone neuf scellé Côte d'Ivoire", "Ynem Store", "Marché Samsung Treichville", "MacBook Abidjan", "AirPods Abidjan", "reprise iPhone Abidjan"],
  openGraph: { type: "website", locale: "fr_CI", siteName: PARAMETRES.nom, images: ["/og.jpg"] },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/brand/ynem-app-icon.svg", apple: "/brand/apple-touch-icon.png" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#1e2a8a" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ElectronicsStore",
    name: PARAMETRES.nom,
    slogan: PARAMETRES.signature,
    url: PARAMETRES.site,
    logo: `${PARAMETRES.site}/logo.svg`,
    image: `${PARAMETRES.site}/og.jpg`,
    telephone: PARAMETRES.telephones.map((t) => t.international),
    address: { "@type": "PostalAddress", streetAddress: PARAMETRES.adresse.ligne, addressLocality: PARAMETRES.adresse.ville, addressCountry: "CI" },
    geo: { "@type": "GeoCoordinates", latitude: PARAMETRES.adresse.lat, longitude: PARAMETRES.adresse.lng },
    sameAs: PARAMETRES.tiktok.map((t) => t.lien),
    priceRange: "70 000 – 2 720 000 FCFA",
    currenciesAccepted: "XOF",
  };
  return (
    <html lang="fr" className={`${poppins.variable} ${inter.variable}`}>
      <body className="font-sans">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Chrome>
          <SmoothScroll />
          <Loader />
          <Navbar />
        </Chrome>
        <main>{children}</main>
        <Chrome>
          <Footer />
          <CartDrawer />
          <WhatsAppFab />
          <MusicDock />
        </Chrome>
      </body>
    </html>
  );
}
