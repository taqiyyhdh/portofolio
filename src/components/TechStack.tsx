"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { techStackRows, type TechGroup, type TechItem } from "@/data/portofolioData";
import TypedHeading from "@/components/TypedHeading";
import { popIn, staggerContainer } from "@/lib/animations";

// Ubin muncul bergantian, jeda 0,04 detik (18 ubin, total ±0,7 detik)
const rowsVariants = staggerContainer(0.04);
const tileVariants = popIn({ y: 12, duration: 0.4, ease: "easeOut" });

function TechLogo({ tech }: { tech: TechItem }) {
  // Logo putih di kotak berwarna merek (MySQL: lumba-lumbanya bergaris, jadi diberi latar penuh)
  if (tech.iconSrc && tech.badgeColor) {
    return (
      <span
        aria-hidden="true"
        style={{ backgroundColor: tech.badgeColor }}
        className="grid w-7 h-7 shrink-0 place-items-center rounded-md"
      >
        <Image src={tech.iconSrc} alt="" width={20} height={20} unoptimized className="w-5 h-5" />
      </span>
    );
  }

  // Logo resmi berwarna penuh (Node.js, PostgreSQL, Firebase)
  if (tech.iconSrc) {
    return <Image src={tech.iconSrc} alt="" width={28} height={28} unoptimized className="w-7 h-7 shrink-0" />;
  }

  // Logo yang hanya berupa tulisan tipis (Express) ditaruh di kotak penuh agar setebal logo lain
  if (tech.filledBadge) {
    return (
      <span aria-hidden="true" className="grid w-7 h-7 shrink-0 place-items-center rounded-md bg-light-text dark:bg-accent-cream">
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-light-card dark:fill-dark-bg">
          <path d={tech.iconPath} />
        </svg>
      </span>
    );
  }

  // Logo berwarna merek: sedikit digelapkan di mode terang dan dicerahkan di mode gelap agar tetap terlihat.
  // Merek hitam/putih (Next.js, Vercel, GitHub) memakai warna teks.
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`w-7 h-7 shrink-0 fill-current ${
        tech.brandColor
          ? "text-[color-mix(in_oklab,var(--brand),black_30%)] dark:text-[color-mix(in_oklab,var(--brand),white_20%)]"
          : "text-light-text dark:text-accent-cream"
      }`}
    >
      <path d={tech.iconPath} />
    </svg>
  );
}

function TechTiles({ group }: { group: TechGroup }) {
  return (
    <div className="flex flex-col items-center gap-3">
      <span className="font-mono text-sm text-light-text/70 dark:text-accent-muted">
        {`// ${group.name.toLowerCase()}`}
      </span>

      <ul className="flex flex-wrap justify-center gap-2.5">
        {group.items.map((tech) => (
          <motion.li
            key={tech.name}
            variants={tileVariants}
            whileHover={{ y: -3 }}
            style={tech.brandColor ? ({ "--brand": tech.brandColor } as React.CSSProperties) : undefined}
            className="w-24 sm:w-26 flex flex-col items-center gap-2 px-2 py-3.5 rounded-xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card/40 text-center hover:border-accent-amber/60 transition-colors cursor-default"
          >
            <TechLogo tech={tech} />
            <span className="text-xs font-medium leading-tight text-light-text dark:text-accent-cream">{tech.name}</span>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

// Section Tech Stack: tiap baris berisi satu atau lebih kelompok, rata tengah
export default function TechStack() {
  return (
    <section id="tech-stack" className="py-20 px-6 max-w-6xl mx-auto">
      <TypedHeading
        file="tech-stack.tsx"
        parts={[{ text: "Tech " }, { text: "Stack", accent: true }]}
        align="center"
      />

      <motion.div
        variants={rowsVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="flex flex-col items-center gap-6"
      >
        {techStackRows.map((row) => (
          <div key={row.map((group) => group.name).join("-")} className="flex flex-wrap justify-center gap-x-10 gap-y-6">
            {row.map((group) => (
              <TechTiles key={group.name} group={group} />
            ))}
          </div>
        ))}
      </motion.div>
    </section>
  );
}
