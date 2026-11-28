"use client";
import { motion } from "framer-motion";
import { waLink } from "@data/parametres";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

export default function WhatsAppFab() {
  return (
    <motion.a
      href={waLink("Bonjour Ynem Store 🍏, j'ai une question.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Écrire à Ynem Store sur WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.2, type: "spring", stiffness: 260, damping: 18 }}
      className="group fixed bottom-5 right-5 z-[60] flex h-14 items-center gap-2 rounded-full bg-whatsapp pl-4 pr-4 text-[#06301a] shadow-[0_18px_40px_-12px_rgba(37,211,102,.75)] transition-[padding] duration-500 hover:pr-5"
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-whatsapp/40 [animation-duration:2.6s]" />
      <WhatsAppIcon size={24} />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-[max-width] duration-500 group-hover:max-w-[160px]">Une question ?</span>
    </motion.a>
  );
}
