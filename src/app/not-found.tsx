import Link from "next/link";
import { Mark } from "@/components/brand/Logo";

export default function NotFound() {
  return (
    <section className="grid min-h-[80vh] place-items-center px-5 pt-24 text-center">
      <div>
        <Mark className="mx-auto h-24 w-24 animate-spin-slow text-ynem" />
        <p className="yn-display mt-8 text-6xl">404</p>
        <p className="mt-3 text-lg text-ink-2">Cette page n&apos;est pas authentique… elle n&apos;existe pas.</p>
        <Link href="/boutique/" className="yn-btn yn-btn-primary mt-8">
          Retour à la boutique
        </Link>
      </div>
    </section>
  );
}
