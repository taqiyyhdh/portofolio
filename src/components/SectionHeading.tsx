"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";

interface SectionHeadingProps {
  title: string;
  /** Teks pendek di bawah judul (opsional). */
  subtitle?: string;
  /** Perataan judul; "center" dipakai di section Contact. */
  align?: "left" | "center";
}

const headingVariants = fadeUp();

// Judul section yang seragam: huruf kapital, muncul dengan animasi saat masuk layar
export default function SectionHeading({ title, subtitle, align = "left" }: SectionHeadingProps) {
  const isCenter = align === "center";

  return (
    <motion.div
      variants={headingVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      className={isCenter ? "mb-8 text-center" : "mb-12"}
    >
      <h2 className="text-2xl sm:text-3xl font-bold tracking-tight uppercase text-light-text dark:text-accent-cream">
        {title}
      </h2>

      {subtitle && (
        <p
          className={`mt-4 max-w-2xl text-sm sm:text-base text-light-text dark:text-accent-muted ${isCenter ? "mx-auto" : ""}`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
