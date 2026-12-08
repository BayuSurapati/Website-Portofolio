"use client";

import { motion } from "framer-motion";
import { ArrowRight, MousePointer2, Send } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { usePortfolio } from "@/context/LanguageContext";
import { useTilt } from "@/hooks/useTilt";
import { ACCENTS } from "@/lib/accent";
import { offsetShadow, pressable, springUp, staggerContainer } from "@/lib/motion";
import { scrollToSection } from "@/lib/scroll";

/** Posisi & ritme melayang untuk tiap lencana (berputar jika lencana lebih dari 3). */
const BADGE_LAYOUT = [
  { position: "-top-4 -left-6 md:-left-12", duration: 3.2, rotate: -8 },
  { position: "top-1/2 -right-6 md:-right-14", duration: 3.8, rotate: 6 },
  { position: "-bottom-5 left-4 md:left-0", duration: 4.4, rotate: -4 },
  { position: "-top-6 right-8", duration: 3.5, rotate: 8 },
] as const;

export function Hero() {
  const { content } = usePortfolio();
  const hero = content.hero;
  const frameRef = useRef<HTMLDivElement>(null);
  const { rotateX, rotateY, onPointerMove, onPointerLeave } = useTilt(8);

  return (
    <section id="hero" className="relative overflow-hidden pt-10 pb-20 md:pt-16 md:pb-28">
      {/* Dekorasi latar */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-24 -left-24 size-72 rounded-full bg-pink/30 blur-3xl" />
        <div className="absolute -right-20 bottom-10 size-80 rounded-full bg-sky/30 blur-3xl" />
        <svg
          viewBox="0 0 100 100"
          className="absolute top-16 right-[8%] hidden size-16 animate-spin-slow text-ink md:block"
        >
          <path
            d="M50 5l9 31 31 9-31 9-9 31-9-31-31-9 31-9z"
            fill="var(--color-sun)"
            stroke="currentColor"
            strokeWidth="5"
            strokeLinejoin="round"
          />
        </svg>
        <div className="absolute bottom-24 left-[6%] hidden size-10 animate-wiggle rounded-xl border-[2.5px] border-ink bg-mint md:block" />
      </div>

      <div className="mx-auto grid w-full max-w-6xl items-center gap-16 px-5 md:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        {/* Kolom teks */}
        <motion.div
          className="flex flex-col items-start gap-6"
          variants={staggerContainer(0.12, 0.25)}
          initial="hidden"
          animate="show"
        >
          <motion.div variants={springUp} className="flex flex-wrap items-center gap-3">
            <span className="inline-flex -rotate-2 items-center rounded-full border-[2.5px] border-ink bg-paper px-4 py-1.5 text-sm font-bold shadow-brutal-sm">
              {hero.greetingBadge}
            </span>
            <span className="inline-flex rotate-1 items-center gap-2 rounded-full border-[2.5px] border-ink bg-mint px-4 py-1.5 text-sm font-bold shadow-brutal-sm">
              <span className="relative flex size-2.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-ink opacity-60" />
                <span className="relative inline-flex size-2.5 rounded-full bg-ink" />
              </span>
              {hero.statusBadge}
            </span>
          </motion.div>

          <motion.h1
            variants={springUp}
            className="text-[2.6rem] leading-[1.02] font-extrabold sm:text-6xl lg:text-7xl"
          >
            {hero.headline.before} <span className="marker">{hero.headline.highlight}</span> {hero.headline.after}
          </motion.h1>

          <motion.p variants={springUp} className="max-w-xl text-lg leading-relaxed text-muted md:text-xl">
            {hero.intro}
          </motion.p>

          <motion.div variants={springUp} className="flex flex-wrap gap-4 pt-2">
            <motion.button
              type="button"
              onClick={() => scrollToSection("projects")}
              className="group inline-flex cursor-pointer items-center gap-2 rounded-full border-[2.5px] border-ink bg-ink px-6 py-3.5 font-bold text-cream"
              style={{ boxShadow: offsetShadow(4) }}
              {...pressable(4)}
            >
              {hero.primaryCta}
              <ArrowRight
                className="size-5 transition-transform group-hover:translate-x-1"
                strokeWidth={2.5}
                aria-hidden="true"
              />
            </motion.button>
            <motion.button
              type="button"
              onClick={() => scrollToSection("contact")}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border-[2.5px] border-ink bg-sun px-6 py-3.5 font-bold"
              style={{ boxShadow: offsetShadow(4) }}
              {...pressable(4)}
            >
              {hero.secondaryCta}
              <Send className="size-4" strokeWidth={2.5} aria-hidden="true" />
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Kolom avatar */}
        <motion.div
          className="relative mx-auto w-full max-w-[22rem] sm:max-w-sm"
          initial={{ opacity: 0, scale: 0.8, rotate: 8 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 140, damping: 14, delay: 0.45 }}
        >
          <div ref={frameRef} className="relative">
            <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4 rotate-3 rounded-[2rem] border-[2.5px] border-ink bg-pink" />
            <motion.div
              className="relative aspect-square overflow-hidden rounded-[2rem] border-[2.5px] border-ink bg-sun"
              style={{ rotateX, rotateY, transformPerspective: 900, boxShadow: offsetShadow(6) }}
              onPointerMove={onPointerMove}
              onPointerLeave={onPointerLeave}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Image
                src={hero.avatar.src}
                alt={hero.avatar.alt}
                fill
                priority
                sizes="(min-width: 1024px) 384px, 90vw"
                className="object-cover"
              />
            </motion.div>

            {hero.floatingBadges.map((badge, index) => {
              const layout = BADGE_LAYOUT[index % BADGE_LAYOUT.length];
              return (
                <motion.div
                  key={`item-${index}`}
                  className={`absolute z-10 ${layout.position}`}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
                  transition={{
                    opacity: { delay: 0.8 + index * 0.15 },
                    scale: { type: "spring", stiffness: 300, damping: 14, delay: 0.8 + index * 0.15 },
                    y: { duration: layout.duration, repeat: Infinity, ease: "easeInOut" },
                  }}
                >
                  <motion.div
                    drag
                    dragConstraints={frameRef}
                    dragElastic={0.35}
                    dragSnapToOrigin
                    whileHover={{ scale: 1.08, rotate: 0 }}
                    whileTap={{ scale: 0.95 }}
                    whileDrag={{ scale: 1.12, cursor: "grabbing" }}
                    style={{ rotate: layout.rotate, boxShadow: offsetShadow(3) }}
                    className={`flex cursor-grab touch-none items-center gap-2 rounded-full border-[2.5px] border-ink px-3.5 py-2 text-sm font-extrabold whitespace-nowrap select-none ${ACCENTS[badge.color].bg}`}
                  >
                    <DynamicIcon name={badge.icon} className="size-4" strokeWidth={2.5} />
                    {badge.label}
                  </motion.div>
                </motion.div>
              );
            })}
          </div>

          <p className="mt-10 flex items-center justify-center gap-1.5 text-sm font-semibold text-muted">
            <MousePointer2 className="size-4" aria-hidden="true" />
            {hero.dragHint}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
