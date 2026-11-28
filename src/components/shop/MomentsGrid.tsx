"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Play, X } from "lucide-react";
import { MOMENTS, type Moment } from "@data/avis";

const TAGS = ["Tous", "Client", "Boutique", "Arrivage", "Expédition"] as const;

export default function MomentsGrid() {
  const [tag, setTag] = useState<(typeof TAGS)[number]>("Tous");
  const [open, setOpen] = useState<Moment | null>(null);
  const list = MOMENTS.filter((m) => tag === "Tous" || m.tag === tag);
  return (
    <>
      <div className="flex flex-wrap gap-2">
        {TAGS.map((t) => (
          <button key={t} type="button" onClick={() => setTag(t)} aria-pressed={tag === t} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${tag === t ? "bg-ink text-white" : "bg-muted hover:bg-line"}`}>
            {t}
          </button>
        ))}
      </div>
      <motion.div layout className="mt-8 columns-2 gap-4 md:columns-3 lg:columns-4">
        <AnimatePresence>
          {list.map((m, i) => (
            <motion.button
              layout
              key={m.image}
              type="button"
              onClick={() => setOpen(m)}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, delay: i * 0.03 }}
              className="group relative mb-4 block w-full overflow-hidden rounded-[24px] text-left"
              style={{ aspectRatio: i % 3 === 0 ? "3/4" : "4/5" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={m.image} alt={m.legende} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
              <span className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-ynem">{m.tag}</span>
              <span className="absolute bottom-3 left-3 right-3 text-[13px] font-medium text-white">
                {m.legende}
                {m.vues && (
                  <span className="mt-1 flex items-center gap-1 text-[11px] text-white/70">
                    <Play size={11} fill="currentColor" /> {m.vues} vues
                  </span>
                )}
              </span>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[110] grid place-items-center bg-black/80 p-5 backdrop-blur" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)} role="dialog" aria-label={open.legende}>
            <motion.figure initial={{ scale: 0.92, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95 }} className="relative max-h-[86vh] w-[min(92vw,440px)] overflow-hidden rounded-[28px] bg-black" onClick={(e) => e.stopPropagation()}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={open.image} alt={open.legende} className="max-h-[70vh] w-full object-cover" />
              <figcaption className="flex items-center justify-between gap-4 p-4 text-white">
                <span className="text-sm">{open.legende}</span>
                <a href={open.lien} target="_blank" rel="noopener noreferrer" className="yn-btn yn-btn-dark h-10 shrink-0 text-sm">
                  Voir sur TikTok
                </a>
              </figcaption>
              <button type="button" onClick={() => setOpen(null)} className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-black/50 text-white" aria-label="Fermer">
                <X size={18} />
              </button>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
