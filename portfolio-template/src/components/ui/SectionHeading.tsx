"use client";

import { motion } from "framer-motion";
import { revealViewport, springUp, staggerContainer } from "@/lib/motion";
import type { SectionHeading as SectionHeadingData } from "@/types/portfolio";

interface SectionHeadingProps {
  heading: SectionHeadingData;
  align?: "left" | "center";
}

export function SectionHeading({ heading, align = "center" }: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <motion.div
      className={`mb-12 flex flex-col gap-4 md:mb-16 ${centered ? "items-center text-center" : "items-start text-left"}`}
      variants={staggerContainer(0.08)}
      initial="hidden"
      whileInView="show"
      viewport={revealViewport}
    >
      <motion.span
        variants={springUp}
        className="inline-flex -rotate-2 items-center rounded-full border-[2.5px] border-ink bg-paper px-4 py-1.5 text-xs font-extrabold tracking-[0.18em] uppercase shadow-brutal-sm"
      >
        {heading.eyebrow}
      </motion.span>
      <motion.h2 variants={springUp} className="max-w-3xl text-4xl leading-[1.05] font-extrabold md:text-5xl lg:text-6xl">
        {heading.title}
      </motion.h2>
      <motion.p variants={springUp} className="max-w-2xl text-base leading-relaxed text-muted md:text-lg">
        {heading.subtitle}
      </motion.p>
    </motion.div>
  );
}
