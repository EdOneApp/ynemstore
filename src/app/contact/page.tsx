import type { Metadata } from "next";
import { Clock, MapPin, Phone, Truck } from "lucide-react";
import { PARAMETRES, mapsEmbed, mapsLink, waLink } from "@data/parametres";
import PageHeader from "@/components/ui/PageHeader";
import Reveal from "@/components/ui/Reveal";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

export const metadata: Metadata = {
  title: "À propos et contact : Marché Samsung, Treichville",
  description: "Ynem Store, boutique Apple authentique au Marché Samsung de Treichville, Abidjan. Adresse, carte, horaires, téléphones, WhatsApp et livraison Yango.",
  alternates: { canonical: "/contact/" },
};

export default function Page() {
  return (
    <>
      <PageHeader eyebrow="À propos & contact" title="Une boutique, une promesse : l'authentique." />
      <section className="mx-auto grid max-w-[1320px] gap-12 px-5 pb-20 md:grid-cols-2 md:px-8">
        <Reveal>
          <p className="yn-eyebrow">Notre histoire</p>
          <div className="mt-4 space-y-4 text-lg text-ink-2">
            <p>
              Au cœur du <strong className="text-ink">Marché Samsung de Treichville</strong>, Ynem Store est né d&apos;une idée simple : à Abidjan, acheter un iPhone ne devrait jamais être un pari.
            </p>
            <p>Chaque appareil est déballé, testé et vérifié devant le client. Neuf scellé, non activé ou reconditionné, l&apos;état est annoncé franchement, la garantie est écrite.</p>
            <p>
              Sur TikTok, des dizaines de milliers de personnes suivent nos arrivages, nos lives et les remises en main propre. Nos clients ont même un nom : <strong className="text-ink">les Authentiques</strong>.
            </p>
            <p>Livraison partout à Abidjan avec Yango, expédition à l&apos;intérieur du pays et à l&apos;étranger, jusqu&apos;au Gabon.</p>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="grid gap-3">
            <a href={mapsLink()} target="_blank" rel="noopener noreferrer" className="flex gap-4 rounded-[24px] bg-muted p-6 transition hover:bg-ynem-50">
              <MapPin className="shrink-0 text-ynem-light" />
              <span>
                <span className="block font-display text-lg font-semibold">{PARAMETRES.adresse.ligne}</span>
                <span className="text-ink-2">
                  {PARAMETRES.adresse.ville}, {PARAMETRES.adresse.pays} · ouvrir l&apos;itinéraire
                </span>
              </span>
            </a>
            <div className="flex gap-4 rounded-[24px] bg-muted p-6">
              <Clock className="shrink-0 text-ynem-light" />
              <span className="flex-1">
                <span className="block font-display text-lg font-semibold">Horaires</span>
                {PARAMETRES.horaires.map((h) => (
                  <span key={h.jours} className="flex justify-between text-ink-2">
                    <span>{h.jours}</span>
                    <span className="font-medium text-ink">{h.heures}</span>
                  </span>
                ))}
                {PARAMETRES.horairesAConfirmer && <span className="mt-1 block text-[12px] text-ink-2">Horaires indicatifs : appelez avant de passer.</span>}
              </span>
            </div>
            <div className="flex gap-4 rounded-[24px] bg-muted p-6">
              <Phone className="shrink-0 text-ynem-light" />
              <span>
                <span className="block font-display text-lg font-semibold">Téléphones</span>
                {PARAMETRES.telephones.map((t) => (
                  <a key={t.international} href={`tel:${t.international}`} className="block text-ink-2 hover:text-ynem">
                    {t.affichage}
                  </a>
                ))}
              </span>
            </div>
            <div className="flex gap-4 rounded-[24px] bg-muted p-6">
              <Truck className="shrink-0 text-ynem-light" />
              <span>
                <span className="block font-display text-lg font-semibold">Livraison Yango</span>
                <span className="text-ink-2">
                  Dans l&apos;application Yango, cherchez « {PARAMETRES.yango.nom} » comme destination de départ.
                </span>
              </span>
            </div>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="yn-btn yn-btn-wa mt-2">
              <WhatsAppIcon size={19} /> Écrire sur WhatsApp
            </a>
          </div>
        </Reveal>
      </section>
      <section className="mx-auto max-w-[1320px] px-5 pb-28 md:px-8">
        <div className="overflow-hidden rounded-[32px] ring-1 ring-line">
          <iframe title="Carte : Ynem Store, Marché Samsung de Treichville" src={mapsEmbed()} className="h-[460px] w-full grayscale-[.2]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </section>
    </>
  );
}
