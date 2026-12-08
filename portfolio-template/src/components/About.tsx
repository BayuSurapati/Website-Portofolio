"use client";

import { motion } from "framer-motion";
import { Smile } from "lucide-react";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import { usePortfolio } from "@/context/LanguageContext";
import { ACCENTS } from "@/lib/accent";
import { revealViewport, springUp, staggerContainer } from "@/lib/motion";

export function About() {
  const { content } = usePortfolio();
  const about = content.about;

  return (
    <Section id="about">
      <SectionHeading heading={about.heading} />

      <motion.div
        className="grid gap-6 lg:grid-cols-3"
        variants={staggerContainer(0.1)}
        initial="hidden"
        whileInView="show"
        viewport={revealViewport}
      >
        <motion.div variants={springUp} className="lg:col-span-2 lg:row-span-3">
          <TiltCard className="relative flex h-full flex-col gap-5 overflow-hidden p-7 md:p-10" maxTilt={2.5}>
            <span
              aria-hidden="true"
              className="absolute -top-6 -right-6 grid size-24 rotate-12 place-items-center rounded-3xl border-[2.5px] border-ink bg-sun"
            >
              <Smile className="size-10" strokeWidth={2.25} />
            </span>
            {about.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className={`relative leading-relaxed ${
                  index === 0 ? "pr-14 text-xl font-semibold md:text-2xl" : "text-base text-muted md:text-lg"
                }`}
              >
                {paragraph}
              </p>
            ))}
          </TiltCard>
        </motion.div>

        {about.highlights.map((item, index) => (
          // Key berbasis indeks (bukan teks) agar kartu tidak hilang saat bahasa diganti.
          <motion.div key={`item-${index}`} variants={springUp}>
            <TiltCard className={`flex h-full items-center gap-5 p-6 ${ACCENTS[item.color].bg}`}>
              <motion.span
                className="grid size-14 shrink-0 place-items-center rounded-2xl border-[2.5px] border-ink bg-paper"
                whileHover={{ rotate: [0, -12, 12, 0] }}
                transition={{ duration: 0.5 }}
              >
                <DynamicIcon name={item.icon} className="size-7" />
              </motion.span>
              <div className="min-w-0">
                <p className="font-display text-3xl leading-none font-extrabold md:text-4xl">{item.value}</p>
                <p className="mt-1.5 text-sm font-bold">{item.label}</p>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
