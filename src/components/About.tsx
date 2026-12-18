"use client";

import { CodeXml, GraduationCap, Target } from "lucide-react";
import Image from "next/image";
import { aboutFacts, aboutQuote, personalInfo } from "@/data/portofolioData";
import { motion } from "framer-motion";
import TypedHeading from "@/components/TypedHeading";
import { fadeUp, staggerContainer } from "@/lib/animations";

// Container Utama (Grid Kiri & Kanan), jeda 0.2 detik antar kolom
const containerVariants = staggerContainer(0.2);

// Kartu Utama (Fade In Slide Up)
const cardVariants = fadeUp({ y: 40, duration: 0.8 });

const factIcons = { focus: Target, education: GraduationCap, principle: CodeXml };

// Bio ditulis dengan penanda **…** untuk bagian yang ditebalkan
function BioText({ text }: { text: string }) {
  return text.split("**").map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-semibold text-light-text dark:text-accent-cream">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

export default function About() {
  return (
    <section id="about" className="py-20 px-6 max-w-6xl mx-auto">

      <TypedHeading
        file="about-me.tsx"
        label="Bridging Design and Code"
        parts={[
          { text: "Bridging " },
          { text: "Design", accent: true },
          { text: " and " },
          { text: "<Code/>", accent: true },
        ]}
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14"
      >
        {/* Kolom Kiri: kartu bio tanpa border, ditutup kutipan */}
        <motion.div
          variants={cardVariants}
          className="lg:col-span-7 flex flex-col gap-4.5 rounded-3xl bg-light-card dark:bg-dark-card/40 p-9 lg:p-11"
        >
          <p className="font-mono text-xs text-light-text/70 dark:text-accent-muted">{"// tentang saya"}</p>

          <p className="text-base leading-[1.75] text-light-text/80 dark:text-accent-muted">
            <BioText text={personalInfo.aboutBio || personalInfo.bio} />
          </p>

          <blockquote className="mt-1.5 border-l-2 border-accent-amber-deep dark:border-accent-amber pl-4 py-0.5 text-[15px] italic leading-relaxed text-light-text dark:text-accent-cream">
            &ldquo;{aboutQuote}&rdquo;
          </blockquote>
        </motion.div>

        {/* Kolom Kanan: foto kotak dengan bingkai bergeser + fakta singkat. Di HP tampil paling atas, sebelum bio */}
        <motion.div variants={cardVariants} className="order-first lg:order-none lg:col-span-5 flex flex-col items-center gap-7">
          <div className="group relative w-60 max-w-[80%] aspect-square">
            {/* Bingkai amber di belakang foto; mendekat ke foto saat disentuh */}
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-3xl border-2 border-accent-amber-deep dark:border-accent-amber translate-x-3.5 translate-y-3.5 transition-transform duration-300 group-hover:translate-x-2 group-hover:translate-y-2"
            />
            <div className="relative h-full w-full overflow-hidden rounded-3xl bg-light-card dark:bg-dark-card">
              <Image
                src="/profile.jpeg"
                alt={personalInfo.name}
                fill
                sizes="240px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </div>

          <ul className="grid w-full max-w-80 gap-1.5">
            {aboutFacts.map((fact) => {
              const Icon = factIcons[fact.icon];
              return (
                <li key={fact.label} className="flex items-center gap-3.5 px-1 py-2">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-light-card dark:bg-dark-card">
                    <Icon className="size-4.5 text-accent-amber-deep dark:text-accent-amber" />
                  </span>
                  <span>
                    <span className="block text-xs text-light-text/70 dark:text-accent-muted">{fact.label}</span>
                    <span className="block text-sm font-bold text-light-text dark:text-accent-cream">{fact.value}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </motion.div>
      </motion.div>
    </section>
  );
}
