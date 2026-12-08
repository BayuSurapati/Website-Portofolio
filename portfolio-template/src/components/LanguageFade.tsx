"use client";

import { motion, useAnimationControls } from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";
import { usePortfolio } from "@/context/LanguageContext";

/** Memberi transisi pudar singkat setiap kali bahasa diganti (tanpa reload halaman). */
export function LanguageFade({ children }: { children: ReactNode }) {
  const { locale } = usePortfolio();
  const controls = useAnimationControls();
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    void controls.start({
      opacity: [0.25, 1],
      filter: ["blur(3px)", "blur(0px)"],
      transition: { duration: 0.45, ease: "easeOut" },
      transitionEnd: { filter: "none" },
    });
  }, [locale, controls]);

  return (
    <motion.div animate={controls} className="flex flex-1 flex-col">
      {children}
    </motion.div>
  );
}
