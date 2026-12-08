"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useTilt } from "@/hooks/useTilt";
import { ACCENTS } from "@/lib/accent";
import { offsetShadow, springSnappy } from "@/lib/motion";
import type { Project } from "@/types/portfolio";

interface ProjectCardProps {
  project: Project;
  viewDetailsLabel: string;
  onOpen: (projectId: string) => void;
}

export function ProjectCard({ project, viewDetailsLabel, onOpen }: ProjectCardProps) {
  const { rotateX, rotateY, onPointerMove, onPointerLeave } = useTilt(5);
  const accent = ACCENTS[project.color];

  return (
    <motion.button
      type="button"
      onClick={() => onOpen(project.id)}
      aria-haspopup="dialog"
      className="card-brutal group flex h-full w-full cursor-pointer flex-col overflow-hidden text-left"
      style={{ rotateX, rotateY, transformPerspective: 1000, boxShadow: offsetShadow(5) }}
      whileHover={{ y: -6, boxShadow: offsetShadow(10) }}
      whileTap={{ scale: 0.98, boxShadow: offsetShadow(2) }}
      transition={springSnappy}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <div className={`relative aspect-[3/2] w-full overflow-hidden border-b-[2.5px] border-ink ${accent.bg}`}>
        <Image
          src={project.thumbnail.src}
          alt={project.thumbnail.alt}
          fill
          sizes="(min-width: 1024px) 360px, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 rounded-full border-2 border-ink bg-paper px-3 py-1 text-xs font-extrabold shadow-brutal-sm">
          {project.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5 md:p-6">
        <h3 className="text-xl font-extrabold md:text-2xl">{project.title}</h3>
        <p className="line-clamp-3 text-sm leading-relaxed text-muted md:text-base">{project.summary}</p>

        <ul className="mt-auto flex flex-wrap gap-2 pt-2">
          {project.techStack.map((tech, index) => (
            <li
              key={`item-${index}`}
              className={`rounded-full border-2 border-ink px-2.5 py-0.5 text-xs font-bold ${accent.soft}`}
            >
              {tech}
            </li>
          ))}
        </ul>

        <span className="inline-flex items-center gap-1.5 pt-1 text-sm font-extrabold">
          {viewDetailsLabel}
          <ArrowUpRight
            className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            strokeWidth={2.75}
            aria-hidden="true"
          />
        </span>
      </div>
    </motion.button>
  );
}
