"use client";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, BadgeCheck, ShieldCheck, Truck } from "lucide-react";
import { PARAMETRES } from "@data/parametres";
import { fcfa } from "@/lib/format";
import { getProduit, prixMin } from "@/lib/catalogue";
import type { HeroSlide } from "@/components/three/HeroScene";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), { ssr: false });

type Banniere = HeroSlide & { eyebrow: string; titre: [string, string]; texte: string; slug: string; tint: string };

const BANNIERES: Banniere[] = [
  {
    eyebrow: "Nouveau · iPhone 18 Pro Max",
    titre: ["Connectez-vous", "à l'authenticité."],
    texte: "Scellé, non activé, vérifié devant vous au Marché Samsung de Treichville.",
    slug: "ynem-0001-iphone-18-pro-max",
    device: "iphone",
    colors: ["#E8773A", "#2D3F66", "#E3E4E6"],
    tint: "#ffe3d1",
  },
  {
    eyebrow: "Meilleure vente · AirPods Pro 3",
    titre: ["Le silence,", "même au marché."],
    texte: "Réduction de bruit active et suivi cardiaque. Testés sous vos yeux avant l'achat.",
    slug: "ynem-0023-airpods-pro-3",
    device: "airpods",
    colors: ["#F4F4F2"],
    tint: "#e7ecff",
  },
  {
    eyebrow: "MacBook Air 13\" · puce M4",
    titre: ["Léger comme", "vos ambitions."],
    texte: "16 Go de mémoire, 18 h d'autonomie, sans ventilateur. Pour les études et le business.",
    slug: "ynem-0018-macbook-air-13-m4",
    device: "macbook",
    colors: ["#B9CBDA"],
    tint: "#e3eef7",
  },
  {
    eyebrow: "Apple Watch Series 12",
    titre: ["Votre santé,", "au poignet."],
    texte: "ECG, sommeil, détection des chutes. La montre qui veille sur vous.",
    slug: "ynem-0022-apple-watch-series-12",
    device: "watch",
    colors: ["#E8C6B8"],
    tint: "#f8e8e2",
  },
];

const DELAI = 6500;

export default function Hero() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const scroll = useRef(0);
  const section = useRef<HTMLElement>(null);
  const b = BANNIERES[i];
  const p = getProduit(b.slug);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setI((x) => (x + 1) % BANNIERES.length), DELAI);
    return () => clearTimeout(t);
  }, [i, paused]);

  useEffect(() => {
    const on = () => {
      const el = section.current;
      if (!el) return;
      scroll.current = Math.min(1, Math.max(0, window.scrollY / el.offsetHeight));
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <section ref={section} className="relative min-h-[100svh] overflow-hidden" aria-roledescription="carrousel" aria-label="Bannières" onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
      {/* fond qui change de teinte avec la bannière */}
      <motion.div className="absolute inset-0" animate={{ background: `radial-gradient(80% 70% at 70% 45%, ${b.tint} 0%, #ffffff 62%)` }} transition={{ duration: 1.2 }} />
      <div className="yn-grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_45%,black,transparent_65%)]" />
      <motion.div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[44%] h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full border border-ynem/10 md:left-[68%]" animate={{ rotate: 360 }} transition={{ duration: 60, repeat: Infinity, ease: "linear" }}>
        <span className="absolute -top-1.5 left-1/2 h-3 w-3 rounded-full bg-ynem-light shadow-[0_0_20px_#2f3fc4]" />
      </motion.div>

      <div className="relative mx-auto grid min-h-[100svh] max-w-[1320px] grid-rows-[auto_1fr] px-5 pt-24 md:grid-cols-[1.12fr_1fr] md:grid-rows-1 md:items-center md:px-8 md:pt-16">
        <div className="relative z-10 order-2 pb-28 md:order-1 md:pb-0">
          <AnimatePresence mode="wait">
            <motion.div key={i} initial="h" animate="v" exit="x" variants={{ h: {}, v: {}, x: {} }}>
              <motion.p className="yn-eyebrow" variants={{ h: { opacity: 0, y: 10 }, v: { opacity: 1, y: 0, transition: { duration: 0.6 } }, x: { opacity: 0, y: -10 } }}>
                {b.eyebrow}
              </motion.p>
              <h1 className="yn-display mt-5 text-[clamp(42px,5.3vw,84px)] md:whitespace-nowrap">
                {b.titre.map((l, k) => (
                  <span key={k} className="block overflow-hidden pb-[0.06em]">
                    <motion.span
                      className={`block ${k === 1 ? "yn-grad" : ""}`}
                      variants={{ h: { y: "105%" }, v: { y: 0, transition: { duration: 1, delay: 0.08 * k, ease: [0.16, 1, 0.3, 1] } }, x: { y: "-105%", transition: { duration: 0.5, ease: [0.7, 0, 0.84, 0] } } }}
                    >
                      {l}
                    </motion.span>
                  </span>
                ))}
              </h1>
              <motion.p className="mt-6 max-w-md text-lg text-ink-2" variants={{ h: { opacity: 0, y: 14 }, v: { opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.25 } }, x: { opacity: 0 } }}>
                {b.texte}
                {p && (
                  <span className="mt-2 block font-semibold text-ink">
                    {p.variantes.length > 1 ? "À partir de " : ""}
                    {fcfa(prixMin(p))}
                  </span>
                )}
              </motion.p>
            </motion.div>
          </AnimatePresence>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.8 }} className="mt-8 flex flex-wrap gap-3">
            <Link href={`/produit/${b.slug}/`} className="yn-btn yn-btn-primary">
              Découvrir <ArrowRight size={17} />
            </Link>
            <Link href="/boutique/" className="yn-btn yn-btn-ghost">
              Toute la boutique
            </Link>
          </motion.div>
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-[13px] font-medium text-ink-2">
            <li className="flex items-center gap-2">
              <BadgeCheck size={17} className="text-ynem-light" /> 100 % original
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheck size={17} className="text-ynem-light" /> Garantie boutique
            </li>
            <li className="flex items-center gap-2">
              <Truck size={17} className="text-ynem-light" /> Yango · {PARAMETRES.expedition[2]}
            </li>
          </ul>
        </div>

        <div className="relative order-1 h-[52svh] md:order-2 md:h-[88svh]">
          <HeroScene slide={i} slides={BANNIERES} scroll={scroll} />
        </div>
      </div>

      {/* pagination des bannières */}
      <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2">
        {BANNIERES.map((x, k) => (
          <button key={k} type="button" onClick={() => setI(k)} className="group relative h-1.5 overflow-hidden rounded-full bg-ynem/15 transition-all duration-500" style={{ width: k === i ? 56 : 18 }} aria-label={`Bannière ${k + 1} : ${x.eyebrow}`} aria-current={k === i}>
            {k === i && <motion.span key={`${i}-${paused}`} className="absolute inset-y-0 left-0 bg-ynem" initial={{ width: "0%" }} animate={{ width: paused ? "100%" : "100%" }} transition={{ duration: paused ? 0.3 : DELAI / 1000, ease: "linear" }} />}
          </button>
        ))}
      </div>
    </section>
  );
}
