"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { ExplodeTarget } from "@/components/three/ExplodedScene";

gsap.registerPlugin(ScrollTrigger);
const ExplodedScene = dynamic(() => import("@/components/three/ExplodedScene"), { ssr: false });

const APPAREILS: (ExplodeTarget & { nom: string })[] = [
  { nom: "iPhone", v: { type: "iphone", camera: "plateau", taille: "max" }, hex: "#E8773A", couleur: "Orange cosmique" },
  { nom: "MacBook", v: { type: "macbook", taille: "13" }, hex: "#B9CBDA" },
  { nom: "Watch", v: { type: "watch" }, hex: "#DCDDDF" },
  { nom: "AirPods", v: { type: "airpods", pro: true }, hex: "#F4F4F2" },
];

const ETAPES = [
  { n: "01", titre: "On ouvre la boîte devant vous.", texte: "Le scellé est intact, le numéro de série correspond à la boîte. Rien n'est caché." },
  { n: "02", titre: "On vérifie chaque pièce.", texte: "Écran, batterie, caméras, Face ID, haut-parleurs : chaque composant est contrôlé, comme sur cette vue éclatée." },
  { n: "03", titre: "Vous repartez serein.", texte: "Facture, garantie boutique et suivi WhatsApp. Bienvenue chez les Authentiques." },
];

export default function Anatomie() {
  const wrap = useRef<HTMLDivElement>(null);
  const explode = useRef(0);
  const [dev, setDev] = useState(0);
  const [step, setStep] = useState(0);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (s) => {
        // 0 → 0,15 fermé, 0,15 → 0,7 démontage, 0,7 → 1 vue éclatée tenue
        const e = Math.min(1, Math.max(0, (s.progress - 0.12) / 0.55));
        explode.current = e;
        setPct(Math.round(e * 100));
        setStep(s.progress < 0.3 ? 0 : s.progress < 0.68 ? 1 : 2);
      },
    });
    return () => st.kill();
  }, []);

  return (
    <section ref={wrap} className="relative h-[330vh] bg-[#05072a] text-white" aria-label="Vue éclatée : ce que nous vérifions">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(60%_55%_at_60%_50%,#1e2a8a_0%,#0b1150_45%,#05072a_100%)]" />
        <div className="yn-grid-bg absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_60%_50%,black,transparent_70%)]" style={{ filter: "invert(1)" }} />
        <div className="absolute inset-x-0 bottom-[30%] top-[26%] md:inset-0 md:left-[30%]">
          <ExplodedScene target={APPAREILS[dev]} explode={explode} />
        </div>

        <div className="relative mx-auto flex h-full max-w-[1320px] flex-col justify-between px-5 pb-8 pt-24 md:px-8 md:pb-12">
          <div>
            <p className="yn-eyebrow !text-[#8fa2ff]">Anatomie d&apos;un original</p>
            <h2 className="yn-display mt-4 max-w-xl text-[clamp(36px,5.6vw,78px)]">
              Démonté. <span className="yn-grad-light">Vérifié.</span> Garanti.
            </h2>
            <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Choisir l'appareil à démonter">
              {APPAREILS.map((a, k) => (
                <button
                  key={a.nom}
                  role="tab"
                  aria-selected={dev === k}
                  type="button"
                  onClick={() => setDev(k)}
                  className={`relative rounded-full px-4 py-2 text-[13px] font-semibold transition ${dev === k ? "text-ynem-ink" : "text-white/70 ring-1 ring-white/15 hover:text-white"}`}
                >
                  {dev === k && <motion.span layoutId="anat-tab" className="absolute inset-0 -z-0 rounded-full bg-white" transition={{ type: "spring", stiffness: 380, damping: 30 }} />}
                  <span className="relative">{a.nom}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="max-w-md">
            <div className="relative min-h-[150px]">
              {ETAPES.map((e, k) => (
                <motion.div key={e.n} className="absolute inset-0" initial={false} animate={{ opacity: step === k ? 1 : 0, y: step === k ? 0 : step > k ? -24 : 24 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }} aria-hidden={step !== k}>
                  <p className="font-display text-sm font-semibold text-[#8fa2ff]">{e.n} / 03</p>
                  <p className="mt-2 font-display text-2xl font-semibold md:text-3xl">{e.titre}</p>
                  <p className="mt-2 text-white/65">{e.texte}</p>
                </motion.div>
              ))}
            </div>
            <div className="mt-6 flex items-center gap-4">
              <div className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-white/15">
                <div className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[#8fa2ff] to-white" style={{ width: `${pct}%` }} />
              </div>
              <span className="w-24 text-right font-display text-sm tabular-nums text-white/70">Démontage {pct}%</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
