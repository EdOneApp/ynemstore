import type { ReactNode } from "react";
import { WordsUp } from "./Reveal";

export default function PageHeader({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro?: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(90%_70%_at_50%_0%,#eef1fb_0%,#ffffff_70%)] pb-12 pt-32 md:pb-16 md:pt-40">
      <div className="yn-grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="relative mx-auto max-w-[1320px] px-5 md:px-8">
        <p className="yn-eyebrow">{eyebrow}</p>
        <h1 className="yn-display mt-4 max-w-4xl text-[clamp(40px,7vw,92px)]">
          <WordsUp text={title} />
        </h1>
        {intro && <div className="mt-5 max-w-2xl text-lg text-ink-2">{intro}</div>}
        {children}
      </div>
    </section>
  );
}
