"use client";
import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

/**
 * Bande-son du site (même titre que Dabali Xpress, coupé pour démarrer à 0:19), en boucle.
 * Les navigateurs bloquent le son sans geste : on tente la lecture à la fin du loader, puis au premier
 * clic / toucher / touche. Le choix « couper le son » est mémorisé.
 */
export default function MusicDock() {
  const audio = useRef<HTMLAudioElement>(null);
  const wanted = useRef(true);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = audio.current;
    if (!el) return;
    el.volume = 0.35;
    try {
      wanted.current = localStorage.getItem("ynem-son") !== "off";
    } catch {}
    let disposed = false;
    const events = ["pointerdown", "keydown", "touchstart"] as const;
    const remove = () => events.forEach((e) => window.removeEventListener(e, gesture));
    const start = () => {
      if (!wanted.current || !el.paused) return;
      el.play()
        .then(() => {
          if (!disposed) remove();
        })
        .catch(() => {});
    };
    function gesture(event: Event) {
      if ((event.target as HTMLElement)?.closest?.(".yn-music")) return;
      start();
    }
    if (wanted.current) {
      start();
      window.addEventListener("yn:loaded", start);
      events.forEach((e) => window.addEventListener(e, gesture, { passive: true }));
    }
    return () => {
      disposed = true;
      remove();
      window.removeEventListener("yn:loaded", start);
    };
  }, []);

  function toggle() {
    const el = audio.current;
    if (!el) return;
    wanted.current = el.paused;
    try {
      localStorage.setItem("ynem-son", wanted.current ? "on" : "off");
    } catch {}
    if (wanted.current) el.play().catch(() => {});
    else el.pause();
  }

  return (
    <div className="yn-music fixed bottom-5 left-5 z-[60]">
      <audio ref={audio} src="/audio/ynem.mp3" loop autoPlay preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => setFailed(true)} />
      <button
        type="button"
        onClick={toggle}
        disabled={failed}
        aria-label={playing ? "Couper le son" : "Activer le son"}
        aria-pressed={playing}
        className="yn-glass flex h-11 items-center gap-2 rounded-full px-4 text-[13px] font-medium text-ink shadow-[0_10px_30px_-12px_rgba(11,17,80,.35)] ring-1 ring-black/5 transition hover:bg-white"
      >
        {playing ? <Volume2 size={16} className="text-ynem-light" /> : <VolumeX size={16} />}
        <span className="hidden sm:inline">{failed ? "Son indisponible" : playing ? "Couper le son" : "Activer le son"}</span>
        <span className={`yn-eq text-ynem-light ${playing ? "on" : ""}`} aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </span>
      </button>
    </div>
  );
}
