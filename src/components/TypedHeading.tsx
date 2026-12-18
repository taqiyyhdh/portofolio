"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

export interface TypedPart {
  text: string;
  /** true = berwarna amber. */
  accent?: boolean;
}

interface TypedHeadingProps {
  /** Nama file kecil di atas judul, contoh "about-me.tsx". */
  file: string;
  /** Potongan judul berurutan; potongan beraksen diberi warna amber. */
  parts: TypedPart[];
  /** Judul untuk pembaca layar bila berbeda dari teks yang tampil (contoh "<Code/>" dibaca "Code"). */
  label?: string;
  /** Bila diisi, penghitung (00)→(nn) muncul di depan garis setelah judul selesai diketik. */
  count?: number;
  /** "center" = label dan judul di tengah, garis di kedua sisi judul. Bawaan "left". */
  align?: "left" | "center";
}

const pad = (n: number) => String(n).padStart(2, "0");
const amber = "text-accent-amber-deep dark:text-accent-amber";

// Judul section yang diketik seperti di editor kode. Setelah selesai, garis memanjang ke kanan
// dan titik cahaya berjalan di atasnya. Diketik sekali saat masuk layar; pembaca layar langsung mendapat judul lengkap.
export default function TypedHeading({ file, parts, label, count, align = "left" }: TypedHeadingProps) {
  const isCenter = align === "center";
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const shouldReduceMotion = useReducedMotion() ?? false;
  const full = parts.map((part) => part.text).join("");

  const [typed, setTyped] = useState(0);
  const [shownCount, setShownCount] = useState(0);
  const isDone = shouldReduceMotion || typed >= full.length;

  // Ketik huruf demi huruf dengan jeda sedikit acak agar terasa seperti diketik manusia
  useEffect(() => {
    if (!isInView || shouldReduceMotion) return;
    let timer: ReturnType<typeof setTimeout>;
    const step = (n: number) => {
      setTyped(n);
      if (n < full.length) timer = setTimeout(() => step(n + 1), 55 + Math.random() * 40);
    };
    step(0);
    return () => clearTimeout(timer);
  }, [isInView, shouldReduceMotion, full.length]);

  // Penghitung naik satu per satu setelah judul selesai diketik
  useEffect(() => {
    if (!isDone || count === undefined || shouldReduceMotion) return;
    let timer: ReturnType<typeof setTimeout>;
    const step = (n: number) => {
      setShownCount(n);
      if (n < count) timer = setTimeout(() => step(n + 1), 140);
    };
    timer = setTimeout(() => step(1), 300);
    return () => clearTimeout(timer);
  }, [isDone, count, shouldReduceMotion]);

  // Potong tiap bagian sesuai jumlah huruf yang sudah terketik
  const shownLength = shouldReduceMotion ? full.length : typed;
  const typedParts = parts.map((part, i) => {
    const start = parts.slice(0, i).reduce((sum, prev) => sum + prev.text.length, 0);
    const visible = part.text.slice(0, Math.max(0, shownLength - start));
    return (
      <span key={i} className={part.accent ? amber : undefined}>
        {visible}
      </span>
    );
  });

  return (
    <div ref={ref} className={`mb-12 ${isCenter ? "text-center" : ""}`}>
      <span aria-hidden="true" className="block mb-2 font-mono text-sm text-light-text/70 dark:text-accent-muted">
        {`// ${file}`}
      </span>

      {/* Rata kiri: garis ke kanan saja. Rata tengah: garis di kedua sisi judul, memanjang keluar dari tengah */}
      <div
        className={
          isCenter
            ? "flex items-center justify-center gap-3 sm:gap-5"
            : "flex flex-wrap items-center gap-x-5 gap-y-3"
        }
      >
        {isCenter && (
          <>
            <EndRing show={isDone} delay={shouldReduceMotion ? 0 : 1.8} />
            <SparkLine show={isDone} withSpark={!shouldReduceMotion} reverse className="min-w-6" />
          </>
        )}

        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-light-text dark:text-accent-cream">
          <span className="sr-only">{label ?? full}</span>

          {/* Teks tak terlihat menahan ukuran judul lengkap agar tata letak tidak bergeser saat diketik */}
          <span aria-hidden="true" className="inline-grid">
            <span className="invisible col-start-1 row-start-1">{full}</span>
            <span className="col-start-1 row-start-1">
              {typedParts}
              {/* Kursor hanya tampil selama mengetik */}
              {!isDone && (
                <span className="inline-block w-[0.5em] h-[1em] ml-1 align-[-0.12em] bg-accent-amber-deep dark:bg-accent-amber" />
              )}
            </span>
          </span>
        </h2>

        {count !== undefined && (
          <motion.span
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: isDone ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            className={`self-start mt-1 font-mono text-base ${amber}`}
          >
            ({pad(shouldReduceMotion && count !== undefined ? count : shownCount)})
          </motion.span>
        )}

        <SparkLine show={isDone} withSpark={!shouldReduceMotion} className={isCenter ? "min-w-6" : "min-w-16"} />
        <EndRing show={isDone} delay={shouldReduceMotion ? 0 : 1.8} />
      </div>
    </div>
  );
}

// Garis yang memanjang dari sisi judul, lalu titik cahaya berjalan di atasnya.
// reverse = memanjang ke kiri (dipakai di sisi kiri judul yang rata tengah).
function SparkLine({
  show,
  withSpark,
  reverse = false,
  className = "",
}: {
  show: boolean;
  withSpark: boolean;
  reverse?: boolean;
  className?: string;
}) {
  return (
    <span aria-hidden="true" className={`relative flex-1 h-0.5 ${className}`}>
      <motion.span
        initial={{ scaleX: 0 }}
        animate={{ scaleX: show ? 1 : 0 }}
        transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className={`absolute inset-0 ${reverse ? "origin-right" : "origin-left"} bg-light-border dark:bg-dark-border`}
      />
      {withSpark && (
        <motion.span
          initial={{ left: reverse ? "100%" : "0%", opacity: 0 }}
          animate={show ? { left: reverse ? "0%" : "100%", opacity: [0, 1, 1, 0] } : undefined}
          transition={{
            left: { duration: 1.1, delay: 0.8, ease: "easeInOut" },
            opacity: { duration: 1.1, delay: 0.8, times: [0, 0.1, 0.9, 1] },
          }}
          className="absolute top-1/2 size-2 -ml-1 -mt-1 rounded-full bg-accent-amber-deep dark:bg-[#FFE3B8] dark:shadow-[0_0_8px_#D4A373,0_0_16px_#D4A373]"
        />
      )}
    </span>
  );
}

// Bulatan kecil di ujung garis, muncul setelah titik cahaya tiba
function EndRing({ show, delay }: { show: boolean; delay: number }) {
  return (
    <motion.span
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: show ? 1 : 0 }}
      transition={{ duration: 0.3, delay }}
      className="size-2 shrink-0 rounded-full border-[1.5px] border-accent-amber-deep dark:border-accent-amber"
    />
  );
}
