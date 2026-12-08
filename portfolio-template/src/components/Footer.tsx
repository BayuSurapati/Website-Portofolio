"use client";

import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { usePortfolio } from "@/context/LanguageContext";
import { offsetShadow, pressable, springSnappy } from "@/lib/motion";
import { scrollToTop } from "@/lib/scroll";

export function Footer() {
  const { content } = usePortfolio();
  const footer = content.footer;

  return (
    <footer className="border-t-[2.5px] border-ink bg-paper">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-6 px-5 py-8 text-center md:flex-row md:px-8 md:text-left">
        <div className="flex flex-col gap-1">
          <p className="font-display text-lg font-extrabold">{footer.copyright}</p>
          <p className="text-sm font-semibold text-muted">{footer.tagline}</p>
        </div>

        <div className="flex items-center gap-3">
          {footer.links.length > 0 && (
            <ul aria-label={footer.linksLabel} className="flex flex-wrap items-center justify-center gap-3">
              {footer.links.map((link, index) => (
                <li key={`item-${index}`}>
                  <motion.a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={link.label}
                    className="inline-flex h-12 items-center gap-2 rounded-full border-[2.5px] border-ink bg-pink px-4 text-sm font-extrabold"
                    style={{ boxShadow: offsetShadow(4) }}
                    {...pressable(4)}
                  >
                    <DynamicIcon name={link.icon} className="size-5" strokeWidth={2.5} />
                    {link.label}
                  </motion.a>
                </li>
              ))}
            </ul>
          )}

          <motion.button
            type="button"
            onClick={scrollToTop}
            aria-label={footer.scrollToTopLabel}
            title={footer.scrollToTopLabel}
            className="grid size-12 cursor-pointer place-items-center rounded-full border-[2.5px] border-ink bg-sun"
            style={{ boxShadow: offsetShadow(4) }}
            whileHover={{ y: -5, boxShadow: offsetShadow(7) }}
            whileTap={{ y: 2, boxShadow: offsetShadow(0) }}
            transition={springSnappy}
          >
            <motion.span
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowUp className="size-5" strokeWidth={3} aria-hidden="true" />
            </motion.span>
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
