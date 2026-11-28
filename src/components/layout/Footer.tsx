import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { PARAMETRES, mapsLink, waLink } from "@data/parametres";
import { getCategories } from "@/lib/catalogue";
import Logo from "@/components/brand/Logo";
import { Mark } from "@/components/brand/Logo";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ynem-ink text-white">
      <Mark className="pointer-events-none absolute -right-40 -top-24 h-[620px] w-[620px] text-white/[0.04]" title="" />
      <div className="relative mx-auto max-w-[1320px] px-5 pb-28 pt-20 md:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo light />
            <p className="yn-display mt-8 max-w-sm text-4xl">
              <span className="yn-grad-light">{PARAMETRES.signature}.</span>
            </p>
            <p className="mt-4 max-w-sm text-white/65">Produits Apple authentiques, vérifiés devant vous à Treichville. Livraison Yango à Abidjan, expédition jusqu&apos;au Gabon.</p>
          </div>
          <div>
            <p className="yn-eyebrow !text-white/50">Boutique</p>
            <ul className="mt-4 space-y-2.5 text-white/80">
              {getCategories().map((c) => (
                <li key={c.slug}>
                  <Link href={`/boutique/${c.slug}/`} className="hover:text-white">
                    {c.nom}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="yn-eyebrow !text-white/50">Ynem</p>
            <ul className="mt-4 space-y-2.5 text-white/80">
              <li><Link href="/reprise/" className="hover:text-white">Reprise &amp; échange</Link></li>
              <li><Link href="/authentiques/" className="hover:text-white">Les Authentiques</Link></li>
              <li><Link href="/contact/" className="hover:text-white">À propos &amp; contact</Link></li>
              <li><Link href="/panier/" className="hover:text-white">Panier</Link></li>
              {PARAMETRES.tiktok.map((t) => (
                <li key={t.compte}>
                  <a href={t.lien} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                    TikTok {t.compte}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="yn-eyebrow !text-white/50">Nous trouver</p>
            <ul className="mt-4 space-y-3 text-white/80">
              <li>
                <a href={mapsLink()} target="_blank" rel="noopener noreferrer" className="flex gap-2.5 hover:text-white">
                  <MapPin size={18} className="mt-0.5 shrink-0 text-[#8fa2ff]" />
                  {PARAMETRES.adresse.ligne}, {PARAMETRES.adresse.ville}
                </a>
              </li>
              {PARAMETRES.telephones.map((t) => (
                <li key={t.international}>
                  <a href={`tel:${t.international}`} className="flex gap-2.5 hover:text-white">
                    <Phone size={18} className="mt-0.5 shrink-0 text-[#8fa2ff]" />
                    {t.affichage}
                  </a>
                </li>
              ))}
              <li>
                <a href={waLink()} target="_blank" rel="noopener noreferrer" className="yn-btn yn-btn-wa mt-2 h-11 text-sm">
                  <WhatsAppIcon size={18} /> Écrire sur WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-3 border-t border-white/10 pt-6 text-[13px] text-white/50 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {PARAMETRES.nom} · Revendeur indépendant, non affilié à Apple Inc. Apple, iPhone, Mac, iPad, AirPods et Apple Watch sont des marques d&apos;Apple Inc.</p>
          <p>
            Site réalisé par{" "}
            <a href={PARAMETRES.realisation.lien} target="_blank" rel="noopener" className="text-white/80 hover:text-white">
              {PARAMETRES.realisation.nom}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
