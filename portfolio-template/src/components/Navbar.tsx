"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, Sparkles, X } from "lucide-react";
import { useEffect, useState, type MouseEvent } from "react";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { usePortfolio } from "@/context/LanguageContext";
import { offsetShadow, springSnappy } from "@/lib/motion";
import { scrollToSection, scrollToTop } from "@/lib/scroll";
import type { SectionId } from "@/types/portfolio";

export function Navbar() {
  const { content } = usePortfolio();
  const { brand, links, openMenuLabel, closeMenuLabel } = content.navbar;
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<SectionId | null>(null);

  // Tandai link aktif berdasarkan section yang sedang terlihat.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id as SectionId);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll("main section[id]").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Tutup menu mobile dengan tombol Escape.
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const handleNavigate = (event: MouseEvent<HTMLAnchorElement>, id: SectionId) => {
    event.preventDefault();
    setMenuOpen(false);
    scrollToSection(id);
  };

  const handleBrandClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setMenuOpen(false);
    scrollToTop();
  };

  return (
    <motion.header
      className="sticky top-0 z-50 px-3 pt-3 md:px-6 md:pt-4"
      initial={{ y: -90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 180, damping: 20, delay: 0.1 }}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full border-[2.5px] border-ink bg-paper/95 py-2 pr-2 pl-4 shadow-brutal backdrop-blur md:pl-5">
        <motion.a
          href="#hero"
          onClick={handleBrandClick}
          className="flex items-center gap-2 font-display text-lg font-extrabold whitespace-nowrap"
          whileHover={{ rotate: -3, scale: 1.04 }}
          whileTap={{ scale: 0.95 }}
          transition={springSnappy}
        >
          <span className="grid size-8 place-items-center rounded-full border-[2.5px] border-ink bg-sun">
            <Sparkles className="size-4" strokeWidth={2.5} aria-hidden="true" />
          </span>
          <span className="max-w-[9rem] truncate sm:max-w-none">{brand}</span>
        </motion.a>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((link) => {
            const active = activeId === link.targetId;
            return (
              <li key={link.targetId}>
                <a
                  href={`#${link.targetId}`}
                  onClick={(event) => handleNavigate(event, link.targetId)}
                  aria-current={active ? "true" : undefined}
                  className="relative block rounded-full px-3 py-1.5 text-sm font-bold"
                >
                  {active && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      className="absolute inset-0 rounded-full border-2 border-ink bg-sun"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <motion.button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? closeMenuLabel : openMenuLabel}
            className="grid size-10 cursor-pointer place-items-center rounded-full border-[2.5px] border-ink bg-pink lg:hidden"
            style={{ boxShadow: offsetShadow(3) }}
            whileTap={{ scale: 0.9, boxShadow: offsetShadow(0) }}
            transition={springSnappy}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={menuOpen ? "close" : "open"}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                {menuOpen ? (
                  <X className="size-5" strokeWidth={2.75} aria-hidden="true" />
                ) : (
                  <Menu className="size-5" strokeWidth={2.75} aria-hidden="true" />
                )}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            className="card-brutal absolute inset-x-3 top-full mx-auto mt-3 max-h-[75vh] max-w-6xl overflow-y-auto p-3 shadow-brutal md:inset-x-6 lg:hidden"
            initial={{ opacity: 0, y: -16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
          >
            <motion.ul
              className="grid gap-1.5 sm:grid-cols-2"
              initial="hidden"
              animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.04 } } }}
            >
              {links.map((link) => (
                <motion.li
                  key={link.targetId}
                  variants={{ hidden: { opacity: 0, x: -12 }, show: { opacity: 1, x: 0 } }}
                >
                  <a
                    href={`#${link.targetId}`}
                    onClick={(event) => handleNavigate(event, link.targetId)}
                    className={`block rounded-2xl border-2 px-4 py-3 font-bold transition-colors ${
                      activeId === link.targetId
                        ? "border-ink bg-sun"
                        : "border-transparent hover:border-ink hover:bg-cream"
                    }`}
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
