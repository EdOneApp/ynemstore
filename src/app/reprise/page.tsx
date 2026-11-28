import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import RepriseForm from "@/components/shop/RepriseForm";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Reprise et échange de votre iPhone",
  description: "Faites estimer votre ancien iPhone chez Ynem Store et échangez-le contre un modèle récent. Estimation sur WhatsApp, test en boutique à Treichville.",
  alternates: { canonical: "/reprise/" },
};

const ETAPES = [
  { n: "1", t: "Décrivez votre appareil", d: "Modèle, stockage, état et batterie : 30 secondes." },
  { n: "2", t: "Recevez l'estimation", d: "Sur WhatsApp, avec vos photos, rapidement." },
  { n: "3", t: "Échangez en boutique", d: "On teste, on déduit la valeur du nouvel appareil." },
];

export default function Page() {
  return (
    <>
      <PageHeader eyebrow="Reprise & échange" title="Votre ancien iPhone vaut de l'argent." intro="Reprise de vos anciens téléphones et échange contre un appareil plus récent. Remplissez le formulaire, l'estimation arrive sur WhatsApp." />
      <section className="mx-auto max-w-[1320px] px-5 pb-28 md:px-8">
        <div className="mb-10 grid gap-3 md:grid-cols-3">
          {ETAPES.map((e, i) => (
            <Reveal key={e.n} delay={i * 0.08}>
              <div className="flex h-full gap-4 rounded-[24px] bg-ynem-50 p-6">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ynem font-display font-bold text-white">{e.n}</span>
                <div>
                  <p className="font-display text-lg font-semibold">{e.t}</p>
                  <p className="text-sm text-ink-2">{e.d}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <RepriseForm />
      </section>
    </>
  );
}
