import type { Metadata } from "next";
import { PARAMETRES, waLink } from "@data/parametres";
import { CHIFFRES } from "@data/avis";
import PageHeader from "@/components/ui/PageHeader";
import MomentsGrid from "@/components/shop/MomentsGrid";
import Counter from "@/components/ui/Counter";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

export const metadata: Metadata = {
  title: "Les Authentiques : nos clients",
  description: "Les Authentiques, ce sont les clients de Ynem Store : photos et vidéos TikTok de remises en main propre, arrivages et expéditions jusqu'au Gabon.",
  alternates: { canonical: "/authentiques/" },
};

export default function Page() {
  return (
    <>
      <PageHeader eyebrow="Les Authentiques" title="Rejoignez les Authentiques." intro={<>Chez Ynem, nos clients ont un nom. Voici leurs moments, tirés de nos vidéos TikTok {PARAMETRES.tiktok[0].compte}.</>}>
        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
          {CHIFFRES.map((c) => (
            <div key={c.label} className="rounded-[24px] bg-white p-5 ring-1 ring-line">
              <p className="font-display text-4xl font-bold text-ynem">
                <Counter to={c.valeur} decimals={c.decimales} suffix={c.suffixe} />
              </p>
              <p className="mt-1 text-sm text-ink-2">{c.label}</p>
            </div>
          ))}
        </div>
      </PageHeader>
      <section className="mx-auto max-w-[1320px] px-5 pb-20 md:px-8">
        <MomentsGrid />
      </section>
      <section className="mx-auto max-w-[1320px] px-5 pb-28 md:px-8">
        <div className="relative overflow-hidden rounded-[32px] bg-ynem p-8 text-white md:p-14">
          <p className="yn-display max-w-2xl text-[clamp(30px,4vw,52px)]">Vous êtes un Authentique ? Envoyez-nous votre photo.</p>
          <p className="mt-3 max-w-xl text-white/75">Votre témoignage et votre photo avec votre appareil Ynem apparaîtront ici (avec votre accord).</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={waLink("Bonjour Ynem Store 🍏, je suis un Authentique ! Voici ma photo et mon avis :")} target="_blank" rel="noopener noreferrer" className="yn-btn yn-btn-wa">
              <WhatsAppIcon size={18} /> Envoyer mon témoignage
            </a>
            {PARAMETRES.tiktok.map((t) => (
              <a key={t.compte} href={t.lien} target="_blank" rel="noopener noreferrer" className="yn-btn yn-btn-dark">
                TikTok {t.compte}
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
