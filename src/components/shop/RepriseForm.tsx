"use client";
import { useState } from "react";
import { Camera, Check } from "lucide-react";
import { PARAMETRES, waLink } from "@data/parametres";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

const MODELES = ["iPhone 17 Pro Max", "iPhone 17 Pro", "iPhone Air", "iPhone 17", "iPhone 16 Pro Max", "iPhone 16 Pro", "iPhone 16", "iPhone 15 Pro Max", "iPhone 15 Pro", "iPhone 15", "iPhone 14 Pro Max", "iPhone 14 Pro", "iPhone 14", "iPhone 13 Pro Max", "iPhone 13", "iPhone 12 Pro Max", "iPhone 12", "iPhone 11", "iPhone XR", "Autre (préciser en note)"];
const STOCKAGES = ["64 Go", "128 Go", "256 Go", "512 Go", "1 To"];
const ETATS = [
  { id: "Comme neuf", d: "Aucune rayure visible" },
  { id: "Très bon état", d: "Micro-rayures légères" },
  { id: "Bon état", d: "Rayures ou chocs visibles" },
  { id: "Écran ou dos fissuré", d: "Casse à réparer" },
];
const input = "h-12 w-full rounded-2xl bg-white px-4 text-[15px] outline-none ring-1 ring-line transition focus:ring-2 focus:ring-ynem";

export default function RepriseForm() {
  const [f, setF] = useState({ modele: MODELES[4], stockage: "256 Go", etat: ETATS[1].id, batterie: 88, boite: true, faceid: true, nom: "", note: "" });
  const [photos, setPhotos] = useState<string[]>([]);
  const set = <K extends keyof typeof f>(k: K, v: (typeof f)[K]) => setF((x) => ({ ...x, [k]: v }));

  const message = [
    `Bonjour ${PARAMETRES.nom} 🍏`,
    "Je souhaite une estimation de reprise :",
    `• Modèle : ${f.modele}`,
    `• Stockage : ${f.stockage}`,
    `• État : ${f.etat}`,
    `• Batterie : ${f.batterie} %`,
    `• Face ID / Touch ID : ${f.faceid ? "fonctionne" : "ne fonctionne pas"}`,
    `• Boîte d'origine : ${f.boite ? "oui" : "non"}`,
    f.nom ? `• Nom : ${f.nom}` : "",
    f.note ? `• Note : ${f.note}` : "",
    photos.length ? `J'envoie ${photos.length} photo${photos.length > 1 ? "s" : ""} juste après ce message.` : "J'envoie les photos (face, dos, réglages batterie) juste après.",
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <form onSubmit={(e) => (e.preventDefault(), window.open(waLink(message), "_blank", "noopener"))} className="grid gap-6 rounded-[32px] bg-muted p-6 md:grid-cols-2 md:p-10">
      <label className="block">
        <span className="mb-1.5 block text-[13px] font-semibold">Modèle</span>
        <select className={input} value={f.modele} onChange={(e) => set("modele", e.target.value)}>
          {MODELES.map((m) => (
            <option key={m}>{m}</option>
          ))}
        </select>
      </label>
      <fieldset>
        <legend className="mb-1.5 text-[13px] font-semibold">Stockage</legend>
        <div className="flex flex-wrap gap-2">
          {STOCKAGES.map((s) => (
            <button key={s} type="button" onClick={() => set("stockage", s)} aria-pressed={f.stockage === s} className={`h-12 rounded-2xl px-4 text-sm font-semibold transition ${f.stockage === s ? "bg-ynem text-white" : "bg-white ring-1 ring-line"}`}>
              {s}
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset className="md:col-span-2">
        <legend className="mb-1.5 text-[13px] font-semibold">État général</legend>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {ETATS.map((x) => (
            <button key={x.id} type="button" onClick={() => set("etat", x.id)} aria-pressed={f.etat === x.id} className={`rounded-2xl p-4 text-left transition ${f.etat === x.id ? "bg-ynem-50 ring-2 ring-ynem" : "bg-white ring-1 ring-line"}`}>
              <span className="block font-semibold">{x.id}</span>
              <span className="block text-[12px] text-ink-2">{x.d}</span>
            </button>
          ))}
        </div>
      </fieldset>
      <label className="block">
        <span className="mb-1.5 flex justify-between text-[13px] font-semibold">
          Santé de la batterie <span className="font-display text-ynem">{f.batterie} %</span>
        </span>
        <input type="range" min={60} max={100} value={f.batterie} onChange={(e) => set("batterie", Number(e.target.value))} className="w-full accent-[#1e2a8a]" />
        <span className="text-[12px] text-ink-2">Réglages → Batterie → État et capacité</span>
      </label>
      <div className="flex flex-col gap-3">
        {(
          [
            ["faceid", "Face ID / Touch ID fonctionne"],
            ["boite", "J'ai la boîte d'origine"],
          ] as const
        ).map(([k, l]) => (
          <label key={k} className="flex cursor-pointer items-center gap-3 rounded-2xl bg-white p-3.5 ring-1 ring-line">
            <input type="checkbox" checked={f[k]} onChange={(e) => set(k, e.target.checked)} className="sr-only" />
            <span className={`grid h-6 w-6 place-items-center rounded-lg ${f[k] ? "bg-ynem text-white" : "ring-2 ring-line"}`}>{f[k] && <Check size={14} />}</span>
            <span className="text-sm font-medium">{l}</span>
          </label>
        ))}
      </div>
      <label className="block md:col-span-2">
        <span className="mb-1.5 block text-[13px] font-semibold">Photos (face, dos, écran batterie)</span>
        <span className="flex cursor-pointer items-center gap-4 rounded-2xl border-2 border-dashed border-ynem/25 bg-white p-5 transition hover:border-ynem/50">
          <Camera className="text-ynem-light" />
          <span className="text-sm text-ink-2">{photos.length ? `${photos.length} photo${photos.length > 1 ? "s" : ""} prête${photos.length > 1 ? "s" : ""} : vous les enverrez dans la conversation WhatsApp.` : "Choisissez vos photos : vous les enverrez dans la conversation WhatsApp qui va s'ouvrir."}</span>
          <input type="file" accept="image/*" multiple className="sr-only" onChange={(e) => setPhotos(Array.from(e.target.files ?? []).map((x) => URL.createObjectURL(x)))} />
        </span>
        {photos.length > 0 && (
          <span className="mt-3 flex gap-2">
            {photos.slice(0, 6).map((u) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={u} src={u} alt="" className="h-16 w-16 rounded-xl object-cover" />
            ))}
          </span>
        )}
      </label>
      <label className="block">
        <span className="mb-1.5 block text-[13px] font-semibold">Votre nom</span>
        <input className={input} value={f.nom} onChange={(e) => set("nom", e.target.value)} placeholder="Facultatif" />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-[13px] font-semibold">Note</span>
        <input className={input} value={f.note} onChange={(e) => set("note", e.target.value)} placeholder="Échange contre un 17 Pro Max…" />
      </label>
      <div className="md:col-span-2">
        <button type="submit" className="yn-btn yn-btn-wa w-full md:w-auto">
          <WhatsAppIcon size={19} /> Recevoir mon estimation sur WhatsApp
        </button>
        <p className="mt-3 text-[12px] text-ink-2">L&apos;estimation définitive se fait en boutique après test de l&apos;appareil.</p>
      </div>
    </form>
  );
}
