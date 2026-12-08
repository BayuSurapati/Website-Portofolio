"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { Calendar } from "lucide-react";
import { useRef } from "react";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { usePortfolio } from "@/context/LanguageContext";
import { ACCENTS } from "@/lib/accent";
import { offsetShadow, revealViewport, springSnappy } from "@/lib/motion";

export function Experience() {
  const { content } = usePortfolio();
  const experience = content.experience;
  const timelineRef = useRef<HTMLOListElement>(null);

  // Garis linimasa "terisi" mengikuti progres scroll.
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ["start 75%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <Section id="experience">
      <SectionHeading heading={experience.heading} />

      <ol ref={timelineRef} className="relative mx-auto flex max-w-3xl flex-col gap-10">
        {/* Garis dasar & garis progres */}
        <span aria-hidden="true" className="absolute top-2 bottom-2 left-[1.45rem] w-1 rounded-full bg-ink/15" />
        <motion.span
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-[1.45rem] w-1 origin-top rounded-full bg-ink"
          style={{ scaleY: progress }}
        />

        {experience.items.map((item, index) => {
          const accent = ACCENTS[item.color];
          return (
            <motion.li
              key={`item-${index}`}
              className="relative pl-20"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={revealViewport}
              transition={{ type: "spring", stiffness: 200, damping: 22, delay: 0.05 }}
            >
              <motion.span
                className={`absolute top-1 left-0 z-10 grid size-12 place-items-center rounded-2xl border-[2.5px] border-ink ${accent.bg}`}
                style={{ boxShadow: offsetShadow(3) }}
                initial={{ scale: 0, rotate: -30 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={revealViewport}
                whileHover={{ rotate: 12, scale: 1.12 }}
                transition={springSnappy}
              >
                <DynamicIcon name={item.icon} className="size-5" strokeWidth={2.5} />
              </motion.span>

              <motion.article
                className="card-brutal p-6 md:p-7"
                style={{ boxShadow: offsetShadow(5) }}
                whileHover={{ x: 4, y: -4, boxShadow: offsetShadow(9) }}
                transition={springSnappy}
              >
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span className={`rounded-full border-2 border-ink px-3 py-0.5 text-xs font-extrabold ${accent.bg}`}>
                    {item.typeLabel}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-muted">
                    <Calendar className="size-4" strokeWidth={2.5} aria-hidden="true" />
                    {item.period}
                  </span>
                </div>
                <h3 className="text-xl font-extrabold md:text-2xl">{item.role}</h3>
                <p className="mt-1 font-bold text-muted">{item.organization}</p>
                <ul className="mt-4 flex flex-col gap-2">
                  {item.points.map((point, pointIndex) => (
                    <li key={`item-${pointIndex}`} className="flex gap-3 leading-relaxed">
                      <span aria-hidden="true" className={`mt-2 size-2.5 shrink-0 rounded-full border-2 border-ink ${accent.bg}`} />
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.article>
            </motion.li>
          );
        })}
      </ol>
    </Section>
  );
}
