"use client";

import { motion } from "framer-motion";
import { usePortfolio } from "@/context/LanguageContext";
import { springSnappy } from "@/lib/motion";

/** Tombol pengalih bahasa ID | EN dengan pil aktif beranimasi (layoutId). */
export function LanguageSwitcher() {
  const { locale, setLocale, content } = usePortfolio();
  const { languageOptions, languageSwitcherLabel } = content.navbar;

  return (
    <div
      role="group"
      aria-label={languageSwitcherLabel}
      className="relative flex items-center rounded-full border-[2.5px] border-ink bg-paper p-1 shadow-brutal-sm"
    >
      {languageOptions.map((option) => {
        const active = option.code === locale;
        return (
          <motion.button
            key={option.code}
            type="button"
            aria-pressed={active}
            onClick={() => setLocale(option.code)}
            whileTap={{ scale: 0.88 }}
            transition={springSnappy}
            className="relative cursor-pointer rounded-full px-3 py-1 text-xs font-extrabold tracking-wider"
          >
            {active && (
              <motion.span
                layoutId="language-switcher-pill"
                className="absolute inset-0 rounded-full bg-ink"
                transition={{ type: "spring", stiffness: 500, damping: 32 }}
              />
            )}
            <span className={`relative z-10 transition-colors duration-200 ${active ? "text-sun" : "text-ink"}`}>
              {option.label}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}
