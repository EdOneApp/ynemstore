"use client";
import { motion } from "framer-motion";
import type { ReactNode } from "react";

export default function Reveal({ children, delay = 0, y = 40, className = "" }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}>
      {children}
    </motion.div>
  );
}

/** Titre qui monte mot par mot (le déclencheur est sur le conteneur, pas sur les mots masqués). */
export function WordsUp({ text, className = "", delay = 0 }: { text: string; className?: string; delay?: number }) {
  return (
    <motion.span className={className} aria-label={text} initial="h" whileInView="v" viewport={{ once: true, margin: "-40px" }} transition={{ staggerChildren: 0.06, delayChildren: delay }}>
      {text.split(" ").map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom" aria-hidden="true">
          <motion.span className="inline-block" variants={{ h: { y: "110%" }, v: { y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } } }}>
            {w}&nbsp;
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
