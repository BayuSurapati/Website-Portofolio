"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Code2, ExternalLink, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { ACCENTS } from "@/lib/accent";
import { offsetShadow, pressable, springSnappy } from "@/lib/motion";
import type { Project, ProjectModalLabels } from "@/types/portfolio";

interface ProjectModalProps {
  project: Project;
  labels: ProjectModalLabels;
  onClose: () => void;
}

export function ProjectModal({ project, labels, onClose }: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const accent = ACCENTS[project.color];
  const titleId = `${project.id}-modal-title`;
  const hasActions = project.liveDemoUrl !== "" || project.sourceCodeUrl !== "";

  // Fokuskan tombol tutup saat modal terbuka (penguncian scroll & tombol Escape diatur di Projects).
  useEffect(() => {
    closeButtonRef.current?.focus();
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-ink/45 p-3 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="card-brutal relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden"
        style={{ boxShadow: offsetShadow(10) }}
        initial={{ opacity: 0, y: 80, scale: 0.9, rotate: -2 }}
        animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
        exit={{ opacity: 0, y: 60, scale: 0.92, rotate: 2 }}
        transition={{ type: "spring", stiffness: 260, damping: 24 }}
        onClick={(event) => event.stopPropagation()}
      >
        <motion.button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label={labels.closeLabel}
          className="absolute top-4 right-4 z-10 grid size-11 cursor-pointer place-items-center rounded-full border-[2.5px] border-ink bg-paper"
          style={{ boxShadow: offsetShadow(3) }}
          whileHover={{ rotate: 90, scale: 1.08 }}
          whileTap={{ scale: 0.9, boxShadow: offsetShadow(0) }}
          transition={springSnappy}
        >
          <X className="size-5" strokeWidth={2.75} aria-hidden="true" />
        </motion.button>

        <div className="overflow-y-auto overscroll-contain">
          <div className={`relative aspect-[16/9] w-full border-b-[2.5px] border-ink ${accent.bg}`}>
            <Image
              src={project.thumbnail.src}
              alt={project.thumbnail.alt}
              fill
              sizes="(min-width: 768px) 768px, 100vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col gap-7 p-6 md:p-9">
            <div className="flex flex-col items-start gap-3">
              <span
                className={`rounded-full border-2 border-ink px-3 py-1 text-xs font-extrabold tracking-wider uppercase ${accent.bg}`}
              >
                {project.category}
              </span>
              <h3 id={titleId} className="text-3xl leading-tight font-extrabold md:text-4xl">
                {project.title}
              </h3>
            </div>

            <div className="flex flex-col gap-2">
              <h4 className="text-sm font-extrabold tracking-[0.14em] text-muted uppercase">
                {labels.descriptionTitle}
              </h4>
              <p className="leading-relaxed md:text-lg">{project.description}</p>
            </div>

            {project.highlights.length > 0 && (
              <div className="flex flex-col gap-3">
                <h4 className="text-sm font-extrabold tracking-[0.14em] text-muted uppercase">
                  {labels.highlightsTitle}
                </h4>
                <ul className="grid gap-2.5 sm:grid-cols-2">
                  {project.highlights.map((highlight, index) => (
                    <motion.li
                      key={`item-${index}`}
                      className={`flex items-start gap-2.5 rounded-2xl border-2 border-ink p-3 text-sm font-semibold ${accent.soft}`}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.15 + index * 0.06 }}
                    >
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                      {highlight}
                    </motion.li>
                  ))}
                </ul>
              </div>
            )}

            {project.techStack.length > 0 && (
              <div className="flex flex-col gap-3">
                <h4 className="text-sm font-extrabold tracking-[0.14em] text-muted uppercase">
                  {labels.techStackTitle}
                </h4>
                <ul className="flex flex-wrap gap-2">
                  {project.techStack.map((tech, index) => (
                    <li
                      key={`item-${index}`}
                      className="rounded-full border-2 border-ink bg-paper px-3 py-1 text-sm font-bold shadow-brutal-sm"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {hasActions && (
              <div className="flex flex-wrap gap-3 border-t-2 border-dashed border-ink/30 pt-6">
                {project.liveDemoUrl !== "" && (
                  <motion.a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border-[2.5px] border-ink bg-ink px-5 py-3 font-bold text-cream"
                    style={{ boxShadow: offsetShadow(4) }}
                    {...pressable(4)}
                  >
                    <ExternalLink className="size-4" strokeWidth={2.5} aria-hidden="true" />
                    {labels.liveDemoLabel}
                  </motion.a>
                )}
                {project.sourceCodeUrl !== "" && (
                  <motion.a
                    href={project.sourceCodeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border-[2.5px] border-ink bg-sun px-5 py-3 font-bold"
                    style={{ boxShadow: offsetShadow(4) }}
                    {...pressable(4)}
                  >
                    <Code2 className="size-4" strokeWidth={2.5} aria-hidden="true" />
                    {labels.sourceCodeLabel}
                  </motion.a>
                )}
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
