import type { TargetAndTransition, Transition, Variants } from "framer-motion";

/** Warna tinta utama (harus sama dengan `--color-ink` di globals.css). */
export const INK = "#16130f";

/** Bayangan offset "taktil" khas gaya Neo-Playful. */
export const offsetShadow = (size: number): string => `${size}px ${size}px 0px 0px ${INK}`;

export const springSnappy: Transition = { type: "spring", stiffness: 420, damping: 24, mass: 0.7 };
export const springSoft: Transition = { type: "spring", stiffness: 160, damping: 20 };

interface PressableMotion {
  whileHover: TargetAndTransition;
  whileTap: TargetAndTransition;
  transition: Transition;
}

/**
 * Props Framer Motion untuk elemen yang bisa ditekan (tombol, pil, kartu kecil).
 * Pasangkan dengan `style={{ boxShadow: offsetShadow(base) }}` pada elemen yang sama.
 */
export const pressable = (base = 4): PressableMotion => ({
  whileHover: { x: -2, y: -2, boxShadow: offsetShadow(base + 3) },
  whileTap: { x: base / 2, y: base / 2, boxShadow: offsetShadow(0) },
  transition: springSnappy,
});

/** Kontainer dengan anak-anak yang muncul bertahap. */
export const staggerContainer = (stagger = 0.1, delay = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren: delay } },
});

/** Item yang muncul dengan pegas dari bawah. */
export const springUp: Variants = {
  hidden: { opacity: 0, y: 32, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 260, damping: 20 } },
};

/** Pengaturan viewport standar untuk animasi muncul saat di-scroll. */
export const revealViewport = { once: true, amount: 0.2 } as const;
