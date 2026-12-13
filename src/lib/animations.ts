import type { Easing, Variants } from "framer-motion";

// Kumpulan pembuat variant framer-motion yang dipakai bersama oleh komponen section.
// Setiap variant punya dua state: "hidden" (sebelum muncul) dan "visible" (sudah muncul).

/** Kurva "ease-out-expo": cepat di awal lalu melambat halus. Dipakai di hampir semua animasi masuk. */
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

interface FadeUpOptions {
  /** Jarak awal di bawah posisi akhir (px). */
  y?: number;
  /** Skala awal; kosongkan jika elemen tidak perlu membesar. */
  scale?: number;
  duration?: number;
  delay?: number;
}

/** Memudar masuk sambil naik dari bawah, dengan kurva EASE_OUT_EXPO. */
export function fadeUp({ y = 30, scale, duration = 0.7, delay = 0 }: FadeUpOptions = {}): Variants {
  const hasScale = scale !== undefined;

  return {
    hidden: { opacity: 0, y, ...(hasScale && { scale }) },
    visible: {
      opacity: 1,
      y: 0,
      ...(hasScale && { scale: 1 }),
      transition: { duration, delay, ease: EASE_OUT_EXPO },
    },
  };
}

interface PopInOptions {
  /** Skala awal sebelum membesar ke ukuran asli. */
  scale?: number;
  y?: number;
  duration?: number;
  delay?: number;
  /** Kosongkan untuk memakai transisi bawaan framer-motion. */
  ease?: Easing;
}

/** Muncul sambil membesar dari ukuran kecil. Cocok untuk badge dan ikon. */
export function popIn({ scale = 0.8, y = 0, duration = 0.3, delay = 0, ease }: PopInOptions = {}): Variants {
  return {
    hidden: { opacity: 0, scale, y },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration, delay, ...(ease && { ease }) },
    },
  };
}

/** Container yang memunculkan anak-anaknya secara bergantian (stagger). */
export function staggerContainer(staggerChildren = 0.2, delayChildren = 0): Variants {
  return {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren, delayChildren },
    },
  };
}
