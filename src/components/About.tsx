"use client";

import { User, Terminal, Code2, Boxes } from "lucide-react";
import Image from "next/image";
import { personalInfo, techStack } from "@/data/portofolioData";
import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { fadeUp, popIn, staggerContainer } from "@/lib/animations";

// Container Utama (Grid Kiri & Kanan), jeda 0.2 detik antar kolom
const containerVariants = staggerContainer(0.2);

// Kartu Utama (Fade In Slide Up)
const cardVariants = fadeUp({ y: 40, duration: 0.8 });

// Tech Stack Badges, jeda 0.1 detik antar badge (10 badge, total ±1 detik)
const badgeContainerVariants = staggerContainer(0.1);
const badgeItemVariants = popIn({ y: 15, duration: 0.4, ease: "easeOut" });

export default function About() {
  return (
    <section id="about" className="py-20 px-6 max-w-6xl mx-auto">

      <SectionHeading title="Bridging Design and Code" />

      {/* Grid Container */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start lg:items-center"
      >
        
        {/* Kolom Kiri: Deskripsi & Tech Stack (7 Kolom) */}
        <motion.div variants={cardVariants} className="lg:col-span-7 flex flex-col gap-4">
          <div className="p-8 rounded-2xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card/40 backdrop-blur-sm flex flex-col gap-6">
            
            {/* Getting to know me */}
            <div className="flex items-center gap-3 text-accent-amber-deep dark:text-accent-amber">
              <User className="w-6 h-6" />
              <h3 className="text-xl font-bold">Getting to know me</h3>
            </div>
            
            <p className="text-light-text dark:text-accent-muted text-base leading-relaxed">
              {personalInfo.aboutBio || personalInfo.bio}
            </p>

            {/* Tech Stack */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 text-accent-amber-deep dark:text-accent-amber">
                <Boxes className="w-6 h-6" />
                <h3 className="text-xl font-bold text-accent-amber-deep dark:text-accent-amber">Tech Stack</h3>
              </div>

              {/* Ubin logo dengan animasi Staggered: 3 kolom di HP, 5 kolom mulai layar sm */}
              <motion.div
                variants={badgeContainerVariants}
                className="grid grid-cols-3 sm:grid-cols-5 gap-2 sm:gap-3 pt-2"
              >
                {techStack.map((tech) => (
                  <motion.div
                    key={tech.name}
                    variants={badgeItemVariants}
                    whileHover={{ y: -3 }}
                    style={tech.brandColor ? ({ "--brand": tech.brandColor } as React.CSSProperties) : undefined}
                    className="flex flex-col items-center justify-center gap-2 px-2 py-3 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg/60 text-center hover:border-accent-amber/60 transition-colors cursor-default"
                  >
                    {/* Logo berwarna merek: sedikit digelapkan di mode terang dan dicerahkan di mode gelap
                        agar tetap terlihat. Merek hitam/putih (Next.js, Vercel) memakai warna teks. */}
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      className={`w-8 h-8 shrink-0 fill-current ${
                        tech.brandColor
                          ? "text-[color:color-mix(in_oklab,var(--brand),black_30%)] dark:text-[color:color-mix(in_oklab,var(--brand),white_20%)]"
                          : "text-light-text dark:text-accent-cream"
                      }`}
                    >
                      <path d={tech.iconPath} />
                    </svg>
                    <span className="text-xs font-medium leading-tight text-light-text dark:text-accent-cream">
                      {tech.name}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </div>

          </div>
        </motion.div>

        {/* Kolom Kanan: Foto Bulat & Core Values (5 Kolom) */}
        <motion.div variants={cardVariants} className="lg:col-span-5 flex flex-col items-center gap-4">

          {/* Foto Profil dengan Hover Animation */}
          <div 
            className="relative w-64 max-w-full aspect-square rounded-full p-1 border-2 border-accent-amber/50 bg-light-card dark:bg-dark-card/40 overflow-hidden shadow-xl group cursor-pointer"
          >
            <Image
              src="/profile.jpeg"
              alt={personalInfo.name}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover rounded-full transition-transform duration-500 group-hover:scale-110"
            />
          </div>

          {/* Badges Highlight */}
          <div className="flex flex-wrap justify-center gap-2">
            <motion.div 
              whileHover={{ y: -3 }}
              className="inline-flex gap-2 px-3 py-1.5 rounded-full border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card/50 text-sm font-medium text-accent-amber-deep dark:text-accent-amber hover:border-accent-amber/50 transition-colors"
            >
              <Code2 className="w-6 h-6 text-accent-amber-deep dark:text-accent-amber shrink-0 motion-safe:animate-pulse" />
              <h4 className="font-bold text-light-text dark:text-accent-cream text-sm">Frontend Focus</h4>
            </motion.div>

            <motion.div 
              whileHover={{ y: -3 }}
              className="inline-flex gap-2 px-3 py-1.5 rounded-full border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card/50 text-sm font-medium text-accent-amber-deep dark:text-accent-amber hover:border-accent-amber/50 transition-colors"
            >
              <Terminal className="w-6 h-6 text-accent-amber-deep dark:text-accent-amber shrink-0 motion-safe:animate-pulse" />
              <h4 className="font-bold text-light-text dark:text-accent-cream text-sm">Clean Code & UI</h4>
            </motion.div>
          </div>

          {/* Quote Box */}
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="w-full p-4 rounded-xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card/30 backdrop-blur-sm flex items-center hover:border-accent-amber/40 transition-colors"
          >
            <p className="text-base sm:text-base text-center italic text-light-text dark:text-accent-cream/90 font-medium leading-relaxed">
              &quot;Code is the foundation, but intuitive user experience is the true destination.&quot;
            </p>
          </motion.div>

        </motion.div>

      </motion.div>
    </section>
  );
}