"use client";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, BadgeCheck, Globe2, Play, Recycle, ShieldCheck, Truck } from "lucide-react";
import { PARAMETRES, waLink } from "@data/parametres";
import { MOMENTS, CHIFFRES } from "@data/avis";
import { getCategories, getEnAvant, getNouveautes, getProduitsParCategorie } from "@/lib/catalogue";
import ProductCard from "@/components/shop/ProductCard";
import Reveal, { WordsUp } from "@/components/ui/Reveal";
import Counter from "@/components/ui/Counter";
import { Mark } from "@/components/brand/Logo";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

export function Marquee() {
  const items = ["100 % original", "Vérifié devant vous", "Garantie boutique", "Reprise de votre ancien téléphone", "Livraison Yango", "Expédition au Gabon", "Neuf scellé & reconditionné"];
  return (
    <div className="relative overflow-hidden border-y border-line bg-white py-5" aria-hidden="true">
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
        {[...items, ...items].map((t, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-xl font-semibold tracking-tight text-ink/80 md:text-2xl">
            {t}
            <Mark className="h-5 w-5 text-ynem-light" title="" />
          </span>
        ))}
      </div>
    </div>
  );
}

export function Categories() {
  const cats = getCategories();
  return (
    <section className="mx-auto max-w-[1320px] px-5 py-24 md:px-8 md:py-32">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="yn-eyebrow">Catégories</p>
          <h2 className="yn-display mt-3 text-[clamp(34px,5vw,64px)]">
            <WordsUp text="Tout l'univers Apple, au même endroit." />
          </h2>
        </div>
        <Link href="/boutique/" className="yn-btn yn-btn-ghost">
          Tout voir <ArrowRight size={16} />
        </Link>
      </div>
      <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-12 md:gap-4">
        {cats.map((c, i) => (
          <Reveal key={c.slug} delay={i * 0.06} className={i < 2 ? "col-span-2 md:col-span-6" : "md:col-span-6 lg:col-span-3"}>
            <Link href={`/boutique/${c.slug}/`} className={`group relative flex h-full flex-col overflow-hidden rounded-[28px] bg-muted p-6 transition duration-500 hover:bg-ynem-50 ${i < 2 ? "min-h-[320px] md:min-h-[400px]" : "min-h-[240px]"}`}>
              <span className="font-display text-[22px] font-semibold tracking-tight md:text-2xl">{c.nom}</span>
              <span className="mt-1 max-w-[16rem] text-sm text-ink-2">{c.accroche}</span>
              <span className="mt-1 text-[12px] font-medium text-ynem-light">{getProduitsParCategorie(c.slug).length} modèle{getProduitsParCategorie(c.slug).length > 1 ? "s" : ""}</span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.image} alt={`${c.nom} – Ynem Store`} loading="lazy" className={`pointer-events-none absolute object-contain transition duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-2 group-hover:scale-105 ${i < 2 ? "-bottom-6 right-0 h-[85%] w-[70%]" : "-bottom-3 right-0 h-[62%] w-[80%]"}`} />
              <span className="absolute bottom-5 left-6 grid h-10 w-10 place-items-center rounded-full bg-white text-ynem shadow-sm transition duration-500 group-hover:bg-ynem group-hover:text-white">
                <ArrowUpRight size={18} />
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Selection() {
  const list = getEnAvant().slice(0, 8);
  return (
    <section className="bg-muted py-24 md:py-32">
      <div className="mx-auto max-w-[1320px] px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="yn-eyebrow">La sélection Ynem</p>
            <h2 className="yn-display mt-3 max-w-3xl text-[clamp(34px,5vw,64px)]">
              <WordsUp text="Les coups de cœur des Authentiques." />
            </h2>
          </div>
          <p className="max-w-sm text-ink-2">Visuels 3D de nos modèles. En boutique, chaque appareil est déballé et vérifié devant vous.</p>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
          {list.map((p, i) => (
            <ProductCard key={p.slug} p={p} index={i} priority={i < 4} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function Nouveautes() {
  const list = getNouveautes(8);
  const track = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["6%", "-28%"]);
  return (
    <section ref={track} className="overflow-hidden py-24 md:py-32">
      <div className="mx-auto max-w-[1320px] px-5 md:px-8">
        <p className="yn-eyebrow">Nouveautés</p>
        <h2 className="yn-display mt-3 text-[clamp(34px,5vw,64px)]">
          <WordsUp text="Fraîchement arrivés en boutique." />
        </h2>
      </div>
      <motion.div style={{ x }} className="mt-12 flex gap-4 pl-5 md:pl-[max(2rem,calc((100vw-1320px)/2+2rem))]">
        {list.map((p, i) => (
          <div key={p.slug} className="w-[68vw] shrink-0 sm:w-[42vw] md:w-[300px]">
            <ProductCard p={p} index={i} />
          </div>
        ))}
      </motion.div>
    </section>
  );
}

const POURQUOI = [
  { icon: BadgeCheck, titre: "100 % original", texte: "Chaque numéro de série est vérifié. Jamais de copie, jamais de pièce douteuse.", grand: true },
  { icon: ShieldCheck, titre: "Garantie boutique", texte: "12 mois sur le neuf, 6 mois sur le reconditionné, échange immédiat si défaut à la livraison." },
  { icon: Recycle, titre: "Reprise & échange", texte: "Votre ancien iPhone vaut de l'argent : estimation rapide sur WhatsApp." },
  { icon: Truck, titre: "Livraison Yango", texte: "Partout à Abidjan, commandez la course « Ynem store »." },
  { icon: Globe2, titre: "Expédition internationale", texte: "Intérieur du pays, Gabon, sous-région : on emballe, on expédie, on suit." },
];

export function Pourquoi() {
  return (
    <section className="relative overflow-hidden bg-ynem-ink py-24 text-white md:py-32">
      <Mark className="pointer-events-none absolute -left-40 top-10 h-[540px] w-[540px] animate-spin-slow text-white/[0.035]" title="" />
      <div className="relative mx-auto max-w-[1320px] px-5 md:px-8">
        <p className="yn-eyebrow !text-[#8fa2ff]">Pourquoi Ynem</p>
        <h2 className="yn-display mt-3 max-w-3xl text-[clamp(34px,5vw,64px)]">
          <WordsUp text="La confiance, ça se prouve." />
        </h2>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {POURQUOI.map((x, i) => (
            <Reveal key={x.titre} delay={i * 0.07} className={x.grand ? "md:row-span-2" : ""}>
              <div className={`group relative h-full overflow-hidden rounded-[28px] bg-white/[0.06] p-7 ring-1 ring-white/10 transition duration-500 hover:bg-white/[0.1] ${x.grand ? "md:min-h-[440px]" : ""}`}>
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-[#8fa2ff] transition group-hover:scale-110 group-hover:bg-ynem-light group-hover:text-white">
                  <x.icon size={22} />
                </span>
                <p className={`mt-6 font-display font-semibold ${x.grand ? "text-4xl md:text-5xl" : "text-xl"}`}>{x.titre}</p>
                <p className="mt-3 max-w-sm text-white/65">{x.texte}</p>
                {x.grand && (
                  <div className="absolute bottom-7 left-7 right-7 grid grid-cols-2 gap-3">
                    {CHIFFRES.slice(0, 2).map((c) => (
                      <div key={c.label} className="rounded-2xl bg-white/[0.06] p-4">
                        <p className="font-display text-3xl font-bold">
                          <Counter to={c.valeur} decimals={c.decimales} suffix={c.suffixe} />
                        </p>
                        <p className="text-[12px] text-white/60">{c.label}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function GalerieAuthentiques() {
  const rows = [MOMENTS.slice(0, 5), MOMENTS.slice(5)];
  return (
    <section className="overflow-hidden py-24 md:py-32">
      <div className="mx-auto flex max-w-[1320px] flex-wrap items-end justify-between gap-6 px-5 md:px-8">
        <div>
          <p className="yn-eyebrow">Les Authentiques</p>
          <h2 className="yn-display mt-3 max-w-3xl text-[clamp(34px,5vw,64px)]">
            <WordsUp text="Ils sont repartis avec un vrai." />
          </h2>
          <p className="mt-4 max-w-lg text-ink-2">Clients, arrivages et expéditions : de vraies photos tirées de nos vidéos TikTok, filmées en boutique.</p>
        </div>
        <Link href="/authentiques/" className="yn-btn yn-btn-primary">
          Rejoindre les Authentiques <ArrowRight size={16} />
        </Link>
      </div>
      <div className="mt-12 space-y-4">
        {rows.map((r, k) => (
          <div key={k} className="flex w-max gap-4" style={{ animation: `marquee ${k ? 46 : 38}s linear infinite ${k ? "reverse" : ""}` }}>
            {[...r, ...r].map((m, i) => (
              <a key={i} href={m.lien} target="_blank" rel="noopener noreferrer" className="group relative h-[280px] w-[220px] shrink-0 overflow-hidden rounded-[24px] md:h-[340px] md:w-[270px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={m.image} alt={m.legende} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/0 to-black/0" />
                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-ynem">{m.tag}</span>
                <span className="absolute bottom-3 left-3 right-3 text-[13px] font-medium leading-snug text-white">
                  {m.legende}
                  {m.vues && (
                    <span className="mt-1 flex items-center gap-1 text-[11px] text-white/70">
                      <Play size={11} fill="currentColor" /> {m.vues} vues
                    </span>
                  )}
                </span>
              </a>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

export function TikTokBloc() {
  const t = PARAMETRES.tiktok[0];
  const videos = MOMENTS.filter((m) => m.vues).slice(0, 4);
  return (
    <section className="mx-auto max-w-[1320px] px-5 pb-24 md:px-8 md:pb-32">
      <div className="relative overflow-hidden rounded-[36px] bg-ink p-8 text-white md:p-14">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[#25f4ee]/20 blur-3xl" />
        <div className="absolute -bottom-24 left-1/3 h-80 w-80 rounded-full bg-[#fe2c55]/20 blur-3xl" />
        <div className="relative grid gap-10 md:grid-cols-[1fr_1.3fr] md:items-center">
          <div>
            <p className="yn-eyebrow !text-white/60">Dernières vidéos TikTok</p>
            <h2 className="yn-display mt-3 text-[clamp(32px,4.4vw,56px)]">On déballe tout, en direct.</h2>
            <p className="mt-4 text-white/65">Arrivages, essais, livraisons : suivez la boutique sur {t.compte} et les lives de {PARAMETRES.tiktok[1].compte}.</p>
            <div className="mt-8 grid grid-cols-2 gap-3">
              {CHIFFRES.slice(0, 2).map((c) => (
                <div key={c.label} className="rounded-2xl bg-white/[0.07] p-4 ring-1 ring-white/10">
                  <p className="font-display text-4xl font-bold">
                    <Counter to={c.valeur} decimals={c.decimales} suffix={c.suffixe} />
                  </p>
                  <p className="text-[12px] text-white/60">{c.label}</p>
                </div>
              ))}
            </div>
            <a href={t.lien} target="_blank" rel="noopener noreferrer" className="yn-btn yn-btn-dark mt-8">
              Suivre {t.compte} <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {videos.map((v, i) => (
              <motion.a
                key={v.image}
                href={v.lien}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 40, rotate: i % 2 ? 3 : -3 }}
                whileInView={{ opacity: 1, y: i % 2 ? 24 : 0, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="group relative aspect-[9/14] overflow-hidden rounded-2xl"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={v.image} alt={v.legende} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                <span className="absolute inset-0 grid place-items-center bg-black/10 transition group-hover:bg-black/30">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-white/90 text-ink transition group-hover:scale-110">
                    <Play size={18} fill="currentColor" />
                  </span>
                </span>
                <span className="absolute bottom-2 left-2 text-[11px] font-semibold text-white drop-shadow">▶ {v.vues}</span>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function CtaFinal() {
  return (
    <section className="mx-auto grid max-w-[1320px] gap-4 px-5 pb-24 md:grid-cols-2 md:px-8 md:pb-32">
      <Reveal>
        <Link href="/reprise/" className="group relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-[32px] bg-ynem p-8 text-white md:p-10">
          <Recycle className="absolute -right-8 -top-8 h-56 w-56 text-white/10 transition duration-1000 group-hover:rotate-180" />
          <p className="yn-eyebrow !text-white/70">Reprise &amp; échange</p>
          <div>
            <p className="yn-display text-[clamp(30px,3.8vw,48px)]">Votre ancien iPhone paie une partie du nouveau.</p>
            <span className="mt-6 inline-flex items-center gap-2 font-semibold">
              Estimer mon appareil <ArrowRight size={18} className="transition group-hover:translate-x-1" />
            </span>
          </div>
        </Link>
      </Reveal>
      <Reveal delay={0.08}>
        <div className="relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-[32px] bg-muted p-8 md:p-10">
          <p className="yn-eyebrow">Venez nous voir</p>
          <div>
            <p className="yn-display text-[clamp(30px,3.8vw,48px)]">{PARAMETRES.adresse.ligne}, Abidjan.</p>
            <p className="mt-3 text-ink-2">Passez tester, comparer et repartir avec votre appareil, vérifié devant vous.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/contact/" className="yn-btn yn-btn-primary">
                Itinéraire &amp; horaires
              </Link>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="yn-btn yn-btn-wa">
                <WhatsAppIcon size={18} /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
