"use client";

import { motion } from "framer-motion";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import { usePortfolio } from "@/context/LanguageContext";
import { ACCENTS } from "@/lib/accent";
import { offsetShadow, revealViewport, springSnappy, springUp, staggerContainer } from "@/lib/motion";

export function Skills() {
  const { content } = usePortfolio();
  const skills = content.skills;

  // 2 atau 4 kategori → grid 2 kolom (2×2); jumlah lain → 3 kolom di layar lebar.
  const desktopColumns = skills.categories.length % 2 === 0 ? "" : "lg:grid-cols-3";

  return (
    <Section id="skills">
      <SectionHeading heading={skills.heading} />

      <motion.div
        className={`grid gap-6 md:grid-cols-2 ${desktopColumns}`}
        variants={staggerContainer(0.12)}
        initial="hidden"
        whileInView="show"
        viewport={revealViewport}
      >
        {skills.categories.map((category, categoryIndex) => {
          const accent = ACCENTS[category.color];
          return (
            <motion.div key={`item-${categoryIndex}`} variants={springUp}>
              <TiltCard className="flex h-full flex-col gap-6 p-6 md:p-7">
                <div className="flex items-center gap-4">
                  <span
                    className={`grid size-12 shrink-0 -rotate-6 place-items-center rounded-2xl border-[2.5px] border-ink ${accent.bg}`}
                  >
                    <DynamicIcon name={category.icon} className="size-6" />
                  </span>
                  <h3 className="min-w-0 text-xl font-extrabold break-words md:text-2xl">{category.name}</h3>
                </div>

                <ul className="flex flex-wrap gap-2.5">
                  {category.items.map((skill, skillIndex) => (
                    <motion.li
                      key={`item-${skillIndex}`}
                      className={`flex cursor-default items-center gap-2 rounded-full border-2 border-ink px-3.5 py-2 text-sm font-bold ${accent.soft}`}
                      style={{ boxShadow: offsetShadow(2) }}
                      whileHover={{
                        y: -3,
                        rotate: skillIndex % 2 === 0 ? -3 : 3,
                        scale: 1.06,
                        boxShadow: offsetShadow(4),
                      }}
                      whileTap={{ scale: 0.94, boxShadow: offsetShadow(0) }}
                      transition={springSnappy}
                    >
                      <DynamicIcon name={skill.icon} className="size-4" strokeWidth={2.5} />
                      {skill.name}
                    </motion.li>
                  ))}
                </ul>
              </TiltCard>
            </motion.div>
          );
        })}
      </motion.div>
    </Section>
  );
}
