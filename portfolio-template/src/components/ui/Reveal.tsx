"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { revealViewport } from "@/lib/motion";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/** Membungkus konten agar muncul dengan pegas saat di-scroll ke dalam layar. */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={revealViewport}
      transition={{ type: "spring", stiffness: 200, damping: 22, delay }}
    >
      {children}
    </motion.div>
  );
}
