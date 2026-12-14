"use client";

import { DotLottiePlayer } from "@dotlottie/react-player";
import "@dotlottie/react-player/dist/index.css";
import { BookText, Sparkles } from "lucide-react";
import { personalInfo, socialIcons } from "@/data/portofolioData";
import { motion, useReducedMotion } from "framer-motion";
import { fadeUp, popIn, staggerContainer } from "@/lib/animations";
import { buttonPrimary, buttonSecondary } from "@/lib/buttonStyles";

// Role dipecah dua baris: kata terakhir diberi warna aksen ("Frontend" + "Developer")
const roleWords = personalInfo.role.split(" ");
const roleAccent = roleWords.pop();
const roleMain = roleWords.join(" ");

// Kolom teks: badge, judul, bio, dan tombol muncul bergantian
const containerVariants = staggerContainer(0.22, 0.1);
const itemVariants = fadeUp({ y: 40, duration: 0.9 });

// Animasi Lottie membesar perlahan
const lottieVariants = popIn({ scale: 0.85, duration: 1.1, delay: 0.2, ease: "easeOut" });

export default function Hero() {
  // true bila pengguna memilih "kurangi gerakan" di perangkatnya
  const shouldReduceMotion = useReducedMotion() ?? false;

  // Section setinggi layar hanya mulai md; di HP tingginya mengikuti konten.
  // Mulai md, lebar dan padding meniru kapsul navbar (px-4 + max-w-5xl + px-5),
  // sehingga tepi kiri teks Hero sejajar dengan nama di navbar. Di HP tetap 24px seperti section lain.
  return (
    <section id="home" className="md:min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 md:px-4">
      <div className="max-w-5xl mx-auto w-full px-6 md:px-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr_400px] items-center gap-8 md:gap-0 lg:gap-x-8">

        {/* Kolom Kiri: Teks & Action */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="@container flex flex-col items-start"
        >
          {/* Jarak bertingkat: badge–judul 20px, judul–bio 24px, bio–tombol 40px */}
          {/* Badge Status */}
          <motion.div 
            variants={itemVariants}
            className="inline-flex gap-2 px-3 py-1.5 rounded-full border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card/50 text-sm font-medium text-light-text dark:text-accent-amber"
          >
            <Sparkles className="w-4 h-4 motion-safe:animate-pulse" />
            <span>Ready to innovate</span>
          </motion.div>

          {/* Headline Utama: ukuran dibatasi 20% lebar kolom (cqi) agar "Developer" tidak keluar kolom */}
          <motion.h1
            variants={itemVariants}
            className="mt-5 text-[length:min(3rem,20cqi)] sm:text-[length:min(4.5rem,20cqi)] font-extrabold tracking-tight leading-none text-left"
          >
            <span className="text-light-text dark:text-accent-cream block mb-2">{roleMain}</span>
            <span className="text-accent-amber-deep dark:text-accent-amber block">{roleAccent}</span>
          </motion.h1>

          {/* Bio / Deskripsi */}
          <motion.p 
            variants={itemVariants}
            className="mt-6 max-w-xl text-base sm:text-lg text-light-text dark:text-accent-muted leading-relaxed text-left"
          >
            {personalInfo.bio}
          </motion.p>

          {/* Area Tombol Call to Action */}
          <motion.div 
            variants={itemVariants}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`${buttonPrimary} px-6`}
            >
              <BookText className="w-4 h-4" />
              <span>Projects</span>
            </motion.a>

            <motion.a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`${buttonSecondary} px-6`}
            >
              <svg 
                className="w-4 h-4 fill-current" 
                viewBox="0 0 24 24"
              >
                <path d={socialIcons.github} />
              </svg>
              <span>GitHub</span>
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Kolom Kanan: Lottie + Floating Loop Effect. Mulai lg kolom ini tetap 400px dan rata kanan,
            sehingga jaraknya ke tepi kanan sama dengan jarak teks ke tepi kiri (bio muat 3 baris). */}
        <motion.div 
          variants={lottieVariants}
          initial="hidden"
          animate="visible"
          className="flex justify-center lg:justify-end w-full mt-8 md:mt-0"
        >
          {/* Pembungkus seukuran animasi, tempat bayangan diposisikan */}
          <div className="relative w-[280px] md:w-[400px] aspect-square max-w-full">
            {/* Bayangan "lantai" yang mengecil saat animasi naik dan membesar saat turun.
                Mode gelap memakai amber tipis karena bayangan gelap tidak terlihat di latar gelap. */}
            <motion.div
              aria-hidden="true"
              animate={shouldReduceMotion ? undefined : { scaleX: [1, 0.82, 1], opacity: [1, 0.55, 1] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-[14%] w-[62%] h-7 rounded-[50%] bg-light-text/25 dark:bg-accent-amber/20 blur-[14px]"
            />

            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="relative w-full h-full"
            >
              <DotLottiePlayer
                src="/hero-animation.lottie"
                autoplay={!shouldReduceMotion}
                loop={!shouldReduceMotion}
                className="w-full h-full object-contain"
              />
            </motion.div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}