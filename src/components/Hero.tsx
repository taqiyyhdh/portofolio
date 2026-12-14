"use client";

import { DotLottiePlayer } from "@dotlottie/react-player";
import "@dotlottie/react-player/dist/index.css";
import { BookText, Sparkles } from "lucide-react";
import { personalInfo, socialIcons } from "@/data/portofolioData";
import { motion, useReducedMotion } from "framer-motion";
import { fadeUp, popIn, staggerContainer } from "@/lib/animations";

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

  return (
    <section id="home" className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-6">
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 items-center gap-8 md:gap-0">

        {/* Kolom Kiri: Teks & Action */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="@container flex flex-col items-start gap-6 pl-4 md:pl-8"
        >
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
            className="text-[length:min(3rem,20cqi)] sm:text-[length:min(4.5rem,20cqi)] font-extrabold tracking-tight leading-none text-left"
          >
            <span className="text-light-text dark:text-accent-cream block mb-2">{roleMain}</span>
            <span className="text-accent-amber-deep dark:text-accent-amber block">{roleAccent}</span>
          </motion.h1>

          {/* Bio / Deskripsi */}
          <motion.p 
            variants={itemVariants}
            className="max-w-xl text-base sm:text-lg text-light-text dark:text-accent-muted leading-relaxed text-left"
          >
            {personalInfo.bio}
          </motion.p>

          {/* Area Tombol Call to Action */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent-amber text-dark-bg font-bold text-sm hover:bg-accent-cream transition-colors shadow-md"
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
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-light-border dark:border-dark-border text-light-text dark:text-accent-cream font-semibold text-sm hover:border-accent-amber hover:text-accent-amber-deep dark:hover:text-accent-amber transition-colors bg-light-card dark:bg-dark-card/30"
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

        {/* Kolom Kanan: Lottie + Floating Loop Effect */}
        <motion.div 
          variants={lottieVariants}
          initial="hidden"
          animate="visible"
          className="flex justify-center md:justify-center w-full mt-8 md:mt-0"
        >
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="w-[400px] h-[400px] max-w-full"
          >
            <DotLottiePlayer
              src="/hero-animation.lottie"
              autoplay={!shouldReduceMotion}
              loop={!shouldReduceMotion}
              className="w-full h-full object-contain"
            />
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}