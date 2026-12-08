import type { ReactNode } from "react";
import type { SectionId } from "@/types/portfolio";

interface SectionProps {
  id: SectionId;
  children: ReactNode;
  className?: string;
}

/** Pembungkus section dengan jarak & lebar konten yang konsisten. */
export function Section({ id, children, className = "" }: SectionProps) {
  return (
    <section id={id} className={`relative scroll-mt-28 py-20 md:py-28 ${className}`}>
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">{children}</div>
    </section>
  );
}
