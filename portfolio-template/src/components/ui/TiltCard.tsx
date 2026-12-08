"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { useTilt } from "@/hooks/useTilt";
import { offsetShadow, springSnappy } from "@/lib/motion";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}

/** Kartu dengan efek tilt halus + bayangan offset yang membesar saat hover. */
export function TiltCard({ children, className = "", maxTilt = 5 }: TiltCardProps) {
  const { rotateX, rotateY, onPointerMove, onPointerLeave } = useTilt(maxTilt);

  return (
    <motion.div
      className={`card-brutal ${className}`}
      style={{ rotateX, rotateY, transformPerspective: 900, boxShadow: offsetShadow(5) }}
      whileHover={{ y: -4, boxShadow: offsetShadow(9) }}
      transition={springSnappy}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      {children}
    </motion.div>
  );
}
