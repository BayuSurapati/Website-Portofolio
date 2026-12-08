"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectModal } from "@/components/ProjectModal";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { usePortfolio } from "@/context/LanguageContext";
import { useIsClient } from "@/hooks/useIsClient";
import { springSnappy } from "@/lib/motion";

/** Nilai internal untuk tab "Semua / All" (tidak pernah tampil di layar). */
const ALL = "__all__";

export function Projects() {
  const { content } = usePortfolio();
  const projects = content.projects;
  const isClient = useIsClient();

  const [activeCategory, setActiveCategory] = useState<string>(ALL);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // Kategori dibuat otomatis dari data proyek (urutan sesuai kemunculan pertama).
  const categories = useMemo(
    () => Array.from(new Set(projects.items.map((project) => project.category))),
    [projects.items],
  );

  // Jika bahasa diganti dan kategori lama tidak ada, kembali ke "Semua".
  const currentCategory = categories.includes(activeCategory) ? activeCategory : ALL;

  const visibleProjects = useMemo(
    () =>
      currentCategory === ALL
        ? projects.items
        : projects.items.filter((project) => project.category === currentCategory),
    [projects.items, currentCategory],
  );

  const selectedProject = projects.items.find((project) => project.id === selectedId) ?? null;
  const isModalOpen = selectedProject !== null;
  const closeModal = useCallback(() => setSelectedId(null), []);

  // Saat modal terbuka: kunci scroll halaman utama & aktifkan tombol Escape untuk menutup.
  useEffect(() => {
    if (!isModalOpen) return;
    const { body, documentElement } = document;
    const previousOverflow = body.style.overflow;
    const previousPaddingRight = body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - documentElement.clientWidth;

    body.style.overflow = "hidden";
    if (scrollbarWidth > 0) body.style.paddingRight = `${scrollbarWidth}px`;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      body.style.overflow = previousOverflow;
      body.style.paddingRight = previousPaddingRight;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isModalOpen, closeModal]);

  const tabs = [{ value: ALL, label: projects.allCategoryLabel }, ...categories.map((c) => ({ value: c, label: c }))];

  return (
    <Section id="projects">
      <SectionHeading heading={projects.heading} />

      <Reveal className="mb-10 flex justify-center">
        <div
          role="tablist"
          aria-label={projects.filterLabel}
          className="flex max-w-full flex-wrap justify-center gap-2 rounded-[1.75rem] border-[2.5px] border-ink bg-paper p-1.5 shadow-brutal-sm"
        >
          {tabs.map((tab) => {
            const active = tab.value === currentCategory;
            return (
              <motion.button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(tab.value)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.92 }}
                transition={springSnappy}
                className="relative cursor-pointer rounded-full px-4 py-2 text-sm font-extrabold"
              >
                {active && (
                  <motion.span
                    layoutId="project-filter-pill"
                    className="absolute inset-0 rounded-full border-2 border-ink bg-sun"
                    transition={{ type: "spring", stiffness: 420, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </motion.button>
            );
          })}
        </div>
      </Reveal>

      <motion.ul layout className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {visibleProjects.map((project) => (
            <motion.li
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.85, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 24 }}
              transition={{ type: "spring", stiffness: 300, damping: 26 }}
            >
              <ProjectCard project={project} viewDetailsLabel={projects.viewDetailsLabel} onOpen={setSelectedId} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      {isClient &&
        createPortal(
          <AnimatePresence>
            {selectedProject && (
              <ProjectModal
                key={selectedProject.id}
                project={selectedProject}
                labels={projects.modal}
                onClose={closeModal}
              />
            )}
          </AnimatePresence>,
          document.body,
        )}
    </Section>
  );
}
