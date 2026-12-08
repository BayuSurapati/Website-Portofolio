"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { portfolioData } from "@/data/portfolioData";
import type { Locale, PortfolioContent } from "@/types/portfolio";

interface LanguageContextValue {
  /** Bahasa yang sedang aktif. */
  locale: Locale;
  /** Mengganti bahasa aktif. */
  setLocale: (locale: Locale) => void;
  /** Membalik bahasa (id ⇄ en). */
  toggleLocale: () => void;
  /** Seluruh konten untuk bahasa aktif, diambil dari `src/data/portfolioData.ts`. */
  content: PortfolioContent;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

interface LanguageProviderProps {
  children: ReactNode;
  defaultLocale?: Locale;
}

export function LanguageProvider({ children, defaultLocale = "id" }: LanguageProviderProps) {
  const [locale, setLocaleState] = useState<Locale>(defaultLocale);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
  }, []);

  const toggleLocale = useCallback(() => {
    setLocaleState((current) => (current === "id" ? "en" : "id"));
  }, []);

  // Sinkronkan atribut <html lang> & judul tab agar sesuai bahasa aktif.
  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = portfolioData[locale].meta.title;
  }, [locale]);

  const value = useMemo<LanguageContextValue>(
    () => ({ locale, setLocale, toggleLocale, content: portfolioData[locale] }),
    [locale, setLocale, toggleLocale],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

/** Hook untuk membaca bahasa aktif & konten portofolio dari komponen mana pun. */
export function usePortfolio(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("usePortfolio() harus dipanggil di dalam <LanguageProvider>.");
  }
  return context;
}
