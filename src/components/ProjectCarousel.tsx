"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion, type PanInfo, type Variants } from "framer-motion";
import { Check, ChevronLeft, ChevronRight, Code2, ExternalLink } from "lucide-react";
import { projects } from "@/data/portofolioData";
import { buttonPrimary, buttonSecondary } from "@/lib/buttonStyles";
import { EASE_OUT_EXPO, fadeUp } from "@/lib/animations";

const pad = (n: number) => String(n).padStart(2, "0");
const hostOf = (url?: string) => (url ? new URL(url).host : "");

/** Jarak geser minimal (px) agar dianggap pindah project. */
const SWIPE_DISTANCE = 80;

// Slide masuk dari arah tombol yang ditekan: 1 = berikutnya (dari kanan), -1 = sebelumnya (dari kiri)
const slideVariants: Variants = {
  enter: (direction: number) => ({ opacity: 0, x: direction * 40 }),
  center: { opacity: 1, x: 0, transition: { duration: 0.45, ease: EASE_OUT_EXPO } },
  exit: (direction: number) => ({ opacity: 0, x: direction * -40, transition: { duration: 0.2 } }),
};

const appearVariants = fadeUp({ y: 40, duration: 0.8 });

const arrowButton =
  "grid size-12 shrink-0 place-items-center rounded-full border border-light-border dark:border-dark-border text-light-text dark:text-accent-cream transition-colors hover:border-accent-amber disabled:opacity-35 disabled:hover:border-light-border dark:disabled:hover:border-dark-border";

// Carousel Featured Projects: satu project per slide, galeri tangkapan layar, dan navigasi nama project
export default function ProjectCarousel() {
  const [[index, direction], setPage] = useState<[number, number]>([0, 0]);
  const [shot, setShot] = useState(0);
  const shouldReduceMotion = useReducedMotion() ?? false;
  const tabsRef = useRef<HTMLDivElement>(null);

  const project = projects[index];
  // Tanpa gambar utama, slide menampilkan placeholder dan galeri disembunyikan
  const shots = project.image ? [project.image, ...(project.gallery ?? [])] : [];
  const fullTitle = project.subtitle ? `${project.title} - ${project.subtitle}` : project.title;

  const goTo = (next: number) => {
    if (next < 0 || next >= projects.length || next === index) return;
    setPage([next, next > index ? 1 : -1]);
    setShot(0);
  };

  // Tab project yang aktif digeser ke tengah deretan bila deretan lebih lebar dari layar
  useEffect(() => {
    const tabs = tabsRef.current;
    const active = tabs?.children[index] as HTMLElement | undefined;
    if (!tabs || !active) return;
    tabs.scrollTo({
      left: active.offsetLeft - tabs.clientWidth / 2 + active.clientWidth / 2,
      behavior: shouldReduceMotion ? "auto" : "smooth",
    });
  }, [index, shouldReduceMotion]);

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -SWIPE_DISTANCE) goTo(index + 1);
    else if (info.offset.x > SWIPE_DISTANCE) goTo(index - 1);
  };

  return (
    <motion.div
      variants={appearVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured Projects"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") goTo(index + 1);
        if (e.key === "ArrowLeft") goTo(index - 1);
      }}
    >
      {/* Diumumkan ke pembaca layar setiap kali project berganti */}
      <p className="sr-only" aria-live="polite">
        {`Project ${index + 1} dari ${projects.length}: ${fullTitle}`}
      </p>

      {/* Navigasi di atas kartu: nama project (tab) di kiri, posisi dan panah di kanan.
          Pengunjung langsung melihat semua project sebelum membaca slide pertama. */}
      <div className="mb-5 flex items-center gap-3.5">
        <div ref={tabsRef} className="relative flex flex-1 gap-2 overflow-x-auto p-1 [scrollbar-width:none]">
          {projects.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => goTo(i)}
              aria-current={i === index}
              className={`flex shrink-0 items-baseline gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors ${
                i === index
                  ? "border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card text-light-text dark:text-accent-cream"
                  : "border-transparent text-light-text/60 dark:text-accent-muted hover:text-light-text dark:hover:text-accent-cream"
              }`}
            >
              <span className={`font-mono text-xs font-normal ${i === index ? "text-accent-amber-deep dark:text-accent-amber" : ""}`}>
                {pad(i + 1)}
              </span>
              {p.title}
            </button>
          ))}
        </div>

        <span aria-hidden="true" className="hidden sm:block shrink-0 font-mono text-sm text-light-text/70 dark:text-accent-muted">
          <span className="text-accent-amber-deep dark:text-accent-amber">{pad(index + 1)}</span> / {pad(projects.length)}
        </span>

        <div className="flex shrink-0 gap-2">
          <button type="button" onClick={() => goTo(index - 1)} disabled={index === 0} aria-label="Project sebelumnya" className={arrowButton}>
            <ChevronLeft className="size-5" />
          </button>
          <button
            type="button"
            onClick={() => goTo(index + 1)}
            disabled={index === projects.length - 1}
            aria-label="Project berikutnya"
            className={arrowButton}
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>

      {/* Kartu tanpa border, hanya latar tipis */}
      <div className="overflow-hidden rounded-3xl bg-light-card dark:bg-dark-card/40">
        <AnimatePresence mode="wait" custom={direction} initial={false}>
          <motion.div
            key={project.id}
            custom={direction}
            variants={slideVariants}
            initial={shouldReduceMotion ? false : "enter"}
            animate="center"
            exit={shouldReduceMotion ? undefined : "exit"}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.15}
            onDragEnd={handleDragEnd}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} dari ${projects.length}`}
            className="grid grid-cols-1 items-center lg:min-h-140 lg:grid-cols-[1.2fr_1fr] touch-pan-y"
          >
            {/* Kolom gambar: bingkai browser 2:1 (sama dengan screenshot layar laptop) + galeri kecil */}
            <div className="flex flex-col gap-3.5 p-6 pb-0 lg:p-8 lg:pr-0">
              <div className="overflow-hidden rounded-xl bg-light-bg dark:bg-dark-bg shadow-[0_10px_30px_-12px_rgb(0_0_0/0.35)]">
                <div aria-hidden="true" className="flex h-8 items-center gap-1.5 px-3">
                  <span className="size-2.5 rounded-full bg-light-border dark:bg-dark-border" />
                  <span className="size-2.5 rounded-full bg-light-border dark:bg-dark-border" />
                  <span className="size-2.5 rounded-full bg-light-border dark:bg-dark-border" />
                  {project.demoLink && (
                    <span className="ml-2.5 truncate rounded-md bg-light-card dark:bg-dark-card px-2.5 py-0.5 font-mono text-xs text-light-text/70 dark:text-accent-muted">
                      {hostOf(project.demoLink)}
                    </span>
                  )}
                </div>
                <div className="relative aspect-[2/1]">
                  {shots.length > 0 ? (
                    <Image
                      src={shots[shot]}
                      alt={`Tangkapan layar ${fullTitle}`}
                      fill
                      sizes="(min-width: 1024px) 600px, 100vw"
                      draggable={false}
                      className="object-cover object-top"
                    />
                  ) : (
                    // Placeholder sementara sampai tangkapan layar project tersedia
                    <div className="absolute inset-0 grid place-items-center bg-light-card/70 dark:bg-dark-card/60 text-center">
                      <div>
                        <p className="font-mono text-xs text-light-text/60 dark:text-accent-muted">{"// screenshot menyusul"}</p>
                        <p className="mt-1.5 text-xl font-bold tracking-tight text-light-text/80 dark:text-accent-cream/80">{project.title}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {shots.length > 1 && (
                <div className="flex flex-wrap gap-2">
                  {shots.map((src, i) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setShot(i)}
                      aria-label={`Tangkapan layar ${i + 1}`}
                      aria-current={i === shot}
                      className={`relative w-15 sm:w-19 aspect-[2/1] overflow-hidden rounded-lg border-2 transition ${
                        i === shot ? "border-accent-amber-deep dark:border-accent-amber" : "border-transparent opacity-50 hover:opacity-80"
                      }`}
                    >
                      <Image src={src} alt="" fill sizes="76px" className="object-cover object-top" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Kolom detail */}
            <div className="flex flex-col gap-4 p-7 lg:px-10 lg:py-9">
              <div>
                <h3 className="text-2xl sm:text-[28px] font-bold tracking-tight text-light-text dark:text-accent-cream">
                  {project.title}
                </h3>
                {project.subtitle && (
                  <p className="mt-1 font-medium text-light-text/70 dark:text-accent-muted">{project.subtitle}</p>
                )}
              </div>

              {/* 14px agar deskripsi ±150 huruf muat 3 baris di laptop */}
              <p className="text-sm leading-[1.6] text-light-text dark:text-accent-muted">{project.description}</p>

              <div>
                <p className="mb-2 font-mono text-xs text-light-text/70 dark:text-accent-muted">{project.team ? "// fitur aplikasi" : "// fitur utama"}</p>
                <ul className="grid gap-2">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-[15px] leading-snug text-light-text dark:text-accent-cream">
                      <Check className="mt-0.5 size-4.5 shrink-0 text-accent-amber-deep dark:text-accent-amber" strokeWidth={2.5} />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <ul className="flex flex-wrap gap-1.5" aria-label="Teknologi">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-md bg-light-bg dark:bg-dark-bg/60 px-2.5 py-1 text-xs font-semibold text-light-text dark:text-accent-cream"
                  >
                    {tag}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2.5 pt-1">
                {project.demoLink && (
                  <a href={project.demoLink} target="_blank" rel="noopener noreferrer" className={`${buttonPrimary} px-5`}>
                    <ExternalLink className="w-4 h-4" />
                    <span>Live Demo</span>
                  </a>
                )}
                {/* Satu tombol "Source Code", atau beberapa tombol bila kode terbagi di beberapa repo */}
                {(project.sourceLinks ?? (project.githubLink ? [{ label: "Source Code", url: project.githubLink }] : [])).map(
                  (link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${buttonSecondary} px-5`}
                    >
                      <Code2 className="w-4 h-4" />
                      <span>{link.label}</span>
                    </a>
                  ),
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

    </motion.div>
  );
}
