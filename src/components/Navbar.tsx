"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { personalInfo } from "@/data/portofolioData";
import { motion, AnimatePresence } from "framer-motion";
import { ThemeToggle } from "@/components/ThemeToggle";

// Dipindahkan ke luar komponen agar nilainya konstan
const NAV_LINKS = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

// Section yang tidak punya link sendiri di navbar, beserta link yang ikut disorot saat section itu terlihat
const SECTION_PARENT: Record<string, string> = {
  "tech-stack": "about",
};

const RESUME_URL = "/resume.pdf";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredPath, setHoveredPath] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<string>("#home");

  // Deteksi section aktif: section yang paling banyak terlihat di layar menjadi aktif.
  // IntersectionObserver hanya memanggil callback saat visibilitas section berubah,
  // dan langsung memanggilnya sekali saat mulai mengamati (posisi setelah reload ikut terdeteksi).
  useEffect(() => {
    const visibleHeights = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleHeights.set(entry.target.id, entry.intersectionRect.height);
        }

        // Section tanpa link sendiri dihitung sebagai bagian dari link induknya
        const heightPerLink = new Map<string, number>();
        for (const [id, height] of visibleHeights) {
          const linkId = SECTION_PARENT[id] ?? id;
          heightPerLink.set(linkId, (heightPerLink.get(linkId) ?? 0) + height);
        }

        let activeId = "";
        let maxHeight = 0;
        for (const [id, height] of heightPerLink) {
          if (height > maxHeight) {
            activeId = id;
            maxHeight = height;
          }
        }

        if (activeId) setActiveSection(`#${activeId}`);
      },
      // Callback dipanggil setiap kali visibilitas section berubah 5%
      { threshold: Array.from({ length: 21 }, (_, i) => i / 20) }
    );

    const sectionIds = [...NAV_LINKS.map((link) => link.href.substring(1)), ...Object.keys(SECTION_PARENT)];
    for (const id of sectionIds) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <motion.header 
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="sticky top-0 z-50 px-4 pt-2"
    >
      {/* Kapsul navbar mengambang. Tinggi total header tetap 64px (pt-2 + h-14),
          sesuai min-h-[calc(100vh-4rem)] di Hero. */}
      <div className="isolate max-w-5xl mx-auto h-14 pl-5 pr-2 flex items-center justify-between gap-4 rounded-full border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-lg shadow-dark-bg/10 dark:shadow-black/40 transition-colors duration-300">

        {/* Logo / Name: selalu satu baris; terpotong "..." bila ruang sangat sempit */}
        <Link
          href="/"
          className="min-w-0 truncate text-xl font-bold tracking-tight text-light-text dark:text-accent-cream hover:text-accent-amber-deep dark:hover:text-accent-amber transition-colors"
        >
          {personalInfo.name}
        </Link>

        {/* Desktop Navigation Links */}
        <nav 
          className="hidden md:flex items-center gap-2 text-base font-medium"
          onMouseLeave={() => setHoveredPath(null)}
        >
          {NAV_LINKS.map((link) => {
            const isHighlighted = (hoveredPath || activeSection) === link.href;

            return (
              <Link 
                key={link.name} 
                href={link.href}
                onClick={() => setActiveSection(link.href)}
                onMouseEnter={() => setHoveredPath(link.href)}
                className="relative px-4 py-2 text-sm transition-colors"
              >
                {/* Efek Sorotan Latar Belakang */}
                {isHighlighted && (
                  <motion.div
                    layoutId="navbar-highlight"
                    className="absolute inset-0 bg-light-border/60 dark:bg-dark-border/70 rounded-full -z-10"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 30,
                    }}
                  />
                )}
                
                <span className={isHighlighted ? "text-light-text dark:text-accent-cream font-semibold" : "text-light-text/70 dark:text-accent-muted"}>
                  {link.name}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Right Side: ThemeToggle, Resume & Hamburger Button */}
        <div className="flex shrink-0 items-center gap-3">
          {/* Tombol Sakelar Tema */}
          <ThemeToggle />

          {/* Tombol Resume (desktop); di HP tombol ini ada di dalam menu hamburger */}
          <motion.a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 text-sm font-bold rounded-full bg-accent-amber dark:bg-accent-cream text-dark-bg hover:opacity-90 transition-opacity shadow-sm"
          >
            <span>Resume</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </motion.a>

          {/* Hamburger Button (Mobile Only) */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-1.5 rounded-lg text-light-text dark:text-accent-cream hover:text-accent-amber-deep dark:hover:text-accent-amber md:hidden"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu: panel melayang di bawah kapsul, menimpa konten (tidak mendorongnya) */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="md:hidden absolute left-4 right-4 top-full mt-2 rounded-2xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card shadow-lg shadow-dark-bg/10 dark:shadow-black/40 px-5 py-4 flex flex-col gap-4 text-base font-medium transition-colors duration-300"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => {
                  setActiveSection(link.href);
                  setIsOpen(false);
                }}
                className={`py-1 transition-colors ${
                  activeSection === link.href 
                    ? "text-light-text dark:text-accent-cream font-bold" 
                    : "text-light-text/70 dark:text-accent-muted hover:text-light-text dark:hover:text-accent-cream"
                }`}
              >
                {link.name}
              </Link>
            ))}

            {/* Tombol Resume versi HP: lebar penuh di bawah daftar link */}
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-1.5 w-full py-3 text-sm font-bold rounded-full bg-accent-amber dark:bg-accent-cream text-dark-bg hover:opacity-90 transition-opacity shadow-sm"
            >
              <span>Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}