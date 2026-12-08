"use client";

import { motion } from "framer-motion";
import { BadgeCheck, ExternalLink } from "lucide-react";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import { usePortfolio } from "@/context/LanguageContext";
import { ACCENTS } from "@/lib/accent";
import { offsetShadow, pressable, revealViewport, springUp, staggerContainer } from "@/lib/motion";

export function Certifications() {
  const { content } = usePortfolio();
  const certifications = content.certifications;

  return (
    <Section id="certifications">
      <SectionHeading heading={certifications.heading} />

      <motion.ul
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        variants={staggerContainer(0.1)}
        initial="hidden"
        whileInView="show"
        viewport={revealViewport}
      >
        {certifications.items.map((cert, index) => {
          const accent = ACCENTS[cert.color];
          return (
            <motion.li key={`item-${index}`} variants={springUp}>
              <TiltCard className="relative flex h-full flex-col gap-5 overflow-hidden p-6">
                <div aria-hidden="true" className={`absolute inset-x-0 top-0 h-3 border-b-[2.5px] border-ink ${accent.bg}`} />
                <div className="flex items-start justify-between gap-4 pt-3">
                  <span
                    className={`grid size-14 place-items-center rounded-full border-[2.5px] border-ink ${accent.bg}`}
                  >
                    <DynamicIcon name={cert.icon} className="size-7" />
                  </span>
                  <span className="rounded-full border-2 border-ink bg-cream px-3 py-1 text-xs font-extrabold">
                    {cert.year}
                  </span>
                </div>

                <div className="flex flex-col gap-1.5">
                  <h3 className="text-lg leading-snug font-extrabold md:text-xl">{cert.title}</h3>
                  <p className="inline-flex items-center gap-1.5 text-sm font-bold text-muted">
                    <BadgeCheck className="size-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                    {cert.issuer}
                  </p>
                </div>

                {cert.credentialUrl !== "" && (
                  <motion.a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex w-fit items-center gap-2 rounded-full border-[2.5px] border-ink bg-paper px-4 py-2 text-sm font-extrabold"
                    style={{ boxShadow: offsetShadow(3) }}
                    {...pressable(3)}
                  >
                    {certifications.viewCredentialLabel}
                    <ExternalLink className="size-4" strokeWidth={2.5} aria-hidden="true" />
                  </motion.a>
                )}
              </TiltCard>
            </motion.li>
          );
        })}
      </motion.ul>
    </Section>
  );
}
