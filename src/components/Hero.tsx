"use client";

import { DotLottiePlayer } from "@dotlottie/react-player";
import "@dotlottie/react-player/dist/index.css";
import { ArrowDown, MessageSquare } from "lucide-react";
import { contactInfo, personalInfo } from "@/data/portofolioData";
import { motion, useReducedMotion } from "framer-motion";
import { fadeUp, popIn, staggerContainer } from "@/lib/animations";
import { buttonPrimary, buttonSecondary } from "@/lib/buttonStyles";

// Role dipecah dua baris: kata terakhir diberi warna aksen ("Frontend" + "Developer")
const roleWords = personalInfo.role.split(" ");
const roleAccent = roleWords.pop();
const roleMain = roleWords.join(" ");

// Profil kecil di bawah tombol Hero
const heroProfiles = contactInfo.socials.filter((social) => social.name === "GitHub" || social.name === "LinkedIn");

// Kolom teks: sapaan, judul, bio, tombol, dan tautan muncul bergantian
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
    <section id="home" className="relative md:min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 md:px-4">
      <div className="max-w-5xl mx-auto w-full px-6 md:px-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr_400px] items-center gap-8 md:gap-0 lg:gap-x-8">

        {/* Kolom Kiri: Teks & Action */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="@container flex flex-col items-start"
        >
          {/* Jarak bertingkat: sapaan–judul 20px, judul–bio 24px, bio–tombol 40px */}
          {/* Sapaan bergaya label kode, menampilkan nama */}
          <motion.p variants={itemVariants} className="font-mono text-sm sm:text-[15px] text-light-text/70 dark:text-accent-muted">
            {"// halo, saya "}
            <span className="font-semibold text-light-text dark:text-accent-cream">{personalInfo.name}</span>
          </motion.p>

          {/* Headline Utama: ukuran dibatasi 20% lebar kolom (cqi) agar "Developer" tidak keluar kolom */}
          <motion.h1
            variants={itemVariants}
            className="mt-5 text-[length:min(3rem,20cqi)] sm:text-[length:min(4.5rem,20cqi)] font-extrabold tracking-tight leading-none text-left"
          >
            <span className="text-light-text dark:text-accent-cream block mb-2">{roleMain}</span>
            <span className="text-accent-amber-deep dark:text-accent-amber block">{roleAccent}</span>
          </motion.h1>

          {/* Bio satu kalimat; teks di antara **…** ditebalkan */}
          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-xl text-base sm:text-lg text-light-text/80 dark:text-accent-muted leading-relaxed text-left"
          >
            {personalInfo.bio.split("**").map((part, i) =>
              i % 2 === 1 ? (
                <strong key={i} className="font-semibold text-light-text dark:text-accent-cream">
                  {part}
                </strong>
              ) : (
                part
              ),
            )}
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
              <span>Lihat Project</span>
              <ArrowDown className="w-4 h-4" />
            </motion.a>

            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`${buttonSecondary} px-6`}
            >
              <MessageSquare className="w-4 h-4" />
              <span>Hubungi Saya</span>
            </motion.a>
          </motion.div>

          {/* Tautan kecil ke profil, di bawah tombol */}
          <motion.div
            variants={itemVariants}
            className="mt-5 flex flex-wrap items-center gap-3.5 text-[13px] text-light-text/70 dark:text-accent-muted"
          >
            <span>atau lihat</span>
            <span aria-hidden="true" className="h-px w-6 bg-light-border dark:bg-dark-border" />
            {heroProfiles.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-light-text dark:text-accent-cream hover:text-accent-amber-deep dark:hover:text-accent-amber transition-colors"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" className="w-[15px] h-[15px] fill-current text-accent-amber-deep dark:text-accent-amber">
                  <path d={social.svgPath} />
                </svg>
                {social.name}
              </a>
            ))}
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

      {/* Petunjuk gulir di bawah tengah; hanya mulai md, saat Hero setinggi layar */}
      <a
        href="#about"
        aria-label="Gulir ke bagian About"
        className="hidden md:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-1.5 font-mono text-xs text-light-text/60 dark:text-accent-muted hover:text-accent-amber-deep dark:hover:text-accent-amber transition-colors"
      >
        scroll
        <span aria-hidden="true" className="h-7 w-px origin-top bg-linear-to-b from-current to-transparent motion-safe:animate-[scroll-cue_2s_ease-in-out_infinite]" />
      </a>
    </section>
  );
}