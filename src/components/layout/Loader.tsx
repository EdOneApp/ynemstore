"use client";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import { PARAMETRES } from "@data/parametres";

const LoaderScene = dynamic(() => import("@/components/three/LoaderScene"), { ssr: false });

const DURATION = 3600;
const PHASES = ["Vérification du numéro de série", "Contrôle de la batterie", "Test de l'écran", "Scellé intact", "Authentique ✓"];

export default function Loader() {
  const [show, setShow] = useState(true);
  const [pct, setPct] = useState(0);
  const progress = useRef(0);

  useEffect(() => {
    let seen = false;
    try {
      seen = !!sessionStorage.getItem("yn-loaded");
    } catch {}
    if (seen || new URLSearchParams(location.search).has("sansintro")) {
      setShow(false);
      window.dispatchEvent(new Event("yn:loaded"));
      return;
    }
    document.documentElement.style.overflow = "hidden";
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION);
      progress.current = t;
      setPct(Math.round((1 - Math.pow(1 - t, 2)) * 100));
      if (t < 1) raf = requestAnimationFrame(tick);
      else
        setTimeout(() => {
          setShow(false);
          try {
            sessionStorage.setItem("yn-loaded", "1");
          } catch {}
          document.documentElement.style.overflow = "";
          window.dispatchEvent(new Event("yn:loaded"));
        }, 500);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const phase = PHASES[Math.min(PHASES.length - 1, Math.floor((pct / 100) * PHASES.length))];

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="loader"
          className="yn-noise fixed inset-0 z-[200] overflow-hidden bg-[radial-gradient(120%_90%_at_50%_35%,#2f3fc4_0%,#1e2a8a_35%,#0b1150_70%,#05072a_100%)] text-white"
          exit={{ clipPath: ["circle(150% at 50% 45%)", "circle(0% at 50% 45%)"], transition: { duration: 1, ease: [0.87, 0, 0.13, 1] } }}
        >
          <div className="yn-grid-bg absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" style={{ filter: "invert(1)" }} />
          <div className="absolute inset-0">
            <LoaderScene progress={progress} />
          </div>
          <div className="pointer-events-none absolute left-6 top-6 md:left-10 md:top-8">
            <span className="yn-eyebrow !text-white/70">Treichville · Marché Samsung</span>
          </div>
          <div className="pointer-events-none absolute right-6 top-6 hidden md:right-10 md:top-8 md:block">
            <span className="yn-eyebrow !text-white/70">100 % original</span>
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-[7vh] flex flex-col items-center px-6 text-center">
            <motion.p
              initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
              animate={{ opacity: pct > 55 ? 1 : 0, y: pct > 55 ? 0 : 18, filter: pct > 55 ? "blur(0px)" : "blur(8px)" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="yn-display text-[clamp(30px,5.4vw,64px)]"
            >
              <span className="yn-grad-light">{PARAMETRES.signature}</span>
            </motion.p>
            <div className="mt-6 w-[min(82vw,420px)]">
              <div className="mb-2 flex items-end justify-between text-[12px] font-medium text-white/75">
                <span>{phase}</span>
                <span className="font-display text-2xl font-semibold tabular-nums text-white">{pct}%</span>
              </div>
              <div className="relative h-[3px] overflow-hidden rounded-full bg-white/15">
                <div className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[#8fa2ff] to-white shadow-[0_0_18px_#8fa2ff]" style={{ width: `${pct}%` }} />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
