import { MARK_PATHS } from "./mark";

export function Mark({ className = "", title = "Ynem Store" }: { className?: string; title?: string }) {
  return (
    <svg viewBox="-112 -112 224 224" className={className} role="img" aria-label={title} fill="currentColor">
      {MARK_PATHS.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  );
}

/** Logo horizontal : symbole + « ynem STORE » en Poppins. */
export default function Logo({ className = "", light = false }: { className?: string; light?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${light ? "text-white" : "text-ynem"} ${className}`}>
      <Mark className="h-9 w-9 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[22px] font-bold tracking-[-0.03em]">ynem</span>
        <span className="mt-[2px] font-display text-[8.5px] font-semibold tracking-[0.42em]">STORE</span>
      </span>
    </span>
  );
}
