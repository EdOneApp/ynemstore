"use client";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Masque l'habillage (menu, loader, musique…) sur la page technique /studio. */
export default function Chrome({ children }: { children: ReactNode }) {
  const path = usePathname();
  if (path.startsWith("/studio")) return null;
  return <>{children}</>;
}
