"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import { usePortfolio } from "@/context/LanguageContext";
import { ACCENTS } from "@/lib/accent";
import { revealViewport, springUp, staggerContainer } from "@/lib/motion";

export function Services() {
  const { content } = usePortfolio();
  const services = content.services;

  return (
    <Section id="services">
      <SectionHeading heading={services.heading} />

      <motion.ul
        className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        variants={staggerContainer(0.12)}
        initial="hidden"
        whileInView="show"
        viewport={revealViewport}
      >
        {services.items.map((service, index) => {
          const accent = ACCENTS[service.color];
          return (
            <motion.li key={`item-${index}`} variants={springUp}>
              <TiltCard className="group flex h-full flex-col gap-5 p-6 md:p-7">
                <div className="flex items-center justify-between">
                  <motion.span
                    className={`grid size-14 place-items-center rounded-2xl border-[2.5px] border-ink ${accent.bg}`}
                    whileHover={{ rotate: [0, -10, 10, -6, 0], scale: 1.08 }}
                    transition={{ duration: 0.5 }}
                  >
                    <DynamicIcon name={service.icon} className="size-7" />
                  </motion.span>
                  <span
                    aria-hidden="true"
                    className="font-display text-5xl font-extrabold text-ink/10 transition-colors duration-300 group-hover:text-ink/25"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  <h3 className="text-xl font-extrabold md:text-2xl">{service.title}</h3>
                  <p className="leading-relaxed text-muted">{service.description}</p>
                </div>

                <div className={`mt-auto rounded-2xl border-2 border-ink p-4 ${accent.soft}`}>
                  <p className="mb-3 text-xs font-extrabold tracking-[0.14em] uppercase">{services.deliverablesTitle}</p>
                  <ul className="flex flex-col gap-2">
                    {service.deliverables.map((item, itemIndex) => (
                      <li key={`item-${itemIndex}`} className="flex items-start gap-2.5 text-sm font-semibold">
                        <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border-2 border-ink bg-paper">
                          <Check className="size-3" strokeWidth={3.5} aria-hidden="true" />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </TiltCard>
            </motion.li>
          );
        })}
      </motion.ul>
    </Section>
  );
}
