import type { AccentColor } from "@/types/portfolio";

interface AccentClasses {
  /** Latar warna penuh. */
  bg: string;
  /** Latar warna lembut (transparan). */
  soft: string;
}

/**
 * Kelas Tailwind per warna aksen. Ditulis lengkap (bukan string dinamis)
 * agar Tailwind dapat mendeteksinya saat build.
 */
export const ACCENTS: Record<AccentColor, AccentClasses> = {
  sun: { bg: "bg-sun", soft: "bg-sun/25" },
  pink: { bg: "bg-pink", soft: "bg-pink/20" },
  sky: { bg: "bg-sky", soft: "bg-sky/20" },
  mint: { bg: "bg-mint", soft: "bg-mint/20" },
  tangerine: { bg: "bg-tangerine", soft: "bg-tangerine/20" },
  grape: { bg: "bg-grape", soft: "bg-grape/20" },
};
