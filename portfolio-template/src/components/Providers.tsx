"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
import { LanguageProvider } from "@/context/LanguageContext";

export function Providers({ children }: { children: ReactNode }) {
  return (
    // `reducedMotion="user"` menghormati pengaturan "kurangi animasi" di perangkat pengunjung.
    <MotionConfig reducedMotion="user">
      <LanguageProvider defaultLocale="id">{children}</LanguageProvider>
    </MotionConfig>
  );
}
