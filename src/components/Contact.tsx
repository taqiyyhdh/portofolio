"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { contactInfo, personalInfo, socialIcons } from "@/data/portofolioData";
import { motion } from "framer-motion";
import TypedHeading from "@/components/TypedHeading";
import { fadeUp } from "@/lib/animations";
import { buttonPrimary, buttonSecondary } from "@/lib/buttonStyles";

// Kartu utama sedikit membesar sambil naik
const cardVariants = fadeUp({ scale: 0.97, delay: 0.1 });

const groupLabel = "mb-3 font-mono text-xs text-light-text/70 dark:text-accent-muted";
const iconTile =
  "grid size-10 shrink-0 place-items-center rounded-xl bg-light-bg dark:bg-dark-card transition-colors";
const fieldClass =
  "w-full rounded-xl border border-transparent bg-light-card dark:bg-dark-bg/60 px-4 py-3 text-sm text-light-text dark:text-accent-cream placeholder:text-light-text/50 dark:placeholder:text-accent-muted/70 focus:border-accent-amber focus:outline-none transition-colors";

// Profil yang dikunjungi (bukan tempat mengirim pesan), tampil sebagai kapsul kecil
const profiles = contactInfo.socials.filter((social) => social.name !== "Email");

function BrandIcon({ path, className = "size-4.5" }: { path: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`${className} fill-current text-accent-amber-deep dark:text-accent-amber`}>
      <path d={path} />
    </svg>
  );
}

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", message: "" });
  const [isCopied, setIsCopied] = useState(false);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (copyTimer.current) clearTimeout(copyTimer.current);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
    } catch {
      return;
    }
    setIsCopied(true);
    if (copyTimer.current) clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setIsCopied(false), 1800);
  };

  // Dua tombol kirim memakai satu form; tombol yang ditekan menentukan jalurnya
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const text = `Halo, saya *${formData.name}*.\n${formData.message}`;

    if (submitter?.value === "email") {
      const subject = encodeURIComponent(`Halo dari ${formData.name}`);
      const body = encodeURIComponent(`Halo, saya ${formData.name}.\n\n${formData.message}`);
      window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
      return;
    }

    window.open(`https://wa.me/${contactInfo.phone}?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <section id="contact" className="py-20 px-6 max-w-6xl mx-auto">
      <TypedHeading file="contact.tsx" parts={[{ text: "Let's " }, { text: "Connect", accent: true }]} align="center" />

      <p className="-mt-6 mb-10 mx-auto max-w-xl text-center text-[15px] leading-relaxed text-light-text dark:text-accent-muted">
        Mau diskusi soal kerja, kolaborasi project, atau sekadar berkenalan dan bertukar cerita seputar web? Jangan ragu
        untuk menyapa.
      </p>

      {/* Kartu tanpa border: kiri kontak langsung + profil, kanan form */}
      <motion.div
        variants={cardVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="grid grid-cols-1 overflow-hidden rounded-3xl bg-light-card dark:bg-dark-card/40 lg:grid-cols-[5fr_7fr]"
      >
        <div className="flex flex-col gap-8 p-8 lg:p-10">
          <div>
            <p className={groupLabel}>{"// hubungi langsung"}</p>
            <ul className="grid grid-cols-1 gap-1.5">
              {/* Email: tautan dan tombol salin bersebelahan (tombol tidak boleh di dalam tautan) */}
              <li className="group flex items-center gap-2 rounded-2xl pr-3 transition-colors hover:bg-light-bg/60 dark:hover:bg-dark-card">
                <a href={`mailto:${personalInfo.email}`} className="flex min-w-0 flex-1 items-center gap-3.5 rounded-2xl p-3">
                  <span className={iconTile}>
                    <BrandIcon path={socialIcons.email} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-bold text-light-text dark:text-accent-cream">Email</span>
                    <span className="block truncate text-[13px] text-light-text/70 dark:text-accent-muted">{personalInfo.email}</span>
                  </span>
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    isCopied
                      ? "border-green-600 text-green-700 dark:border-green-400 dark:text-green-400"
                      : "border-light-border dark:border-dark-border text-light-text dark:text-accent-cream hover:border-accent-amber"
                  }`}
                >
                  <span aria-live="polite">{isCopied ? "Tersalin ✓" : "Salin"}</span>
                </button>
              </li>

              <li>
                <a
                  href={`https://wa.me/${contactInfo.phone}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3.5 rounded-2xl p-3 transition-colors hover:bg-light-bg/60 dark:hover:bg-dark-card"
                >
                  <span className={iconTile}>
                    <BrandIcon path={socialIcons.whatsapp} />
                  </span>
                  <span className="flex-1">
                    <span className="block text-sm font-bold text-light-text dark:text-accent-cream">WhatsApp</span>
                    <span className="block text-[13px] text-light-text/70 dark:text-accent-muted">Chat langsung</span>
                  </span>
                  <ArrowUpRight className="size-4 shrink-0 text-light-text/50 dark:text-accent-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-amber-deep dark:group-hover:text-accent-amber" />
                </a>
              </li>

              {/* Lokasi: bentuk sama dengan baris lain, tanpa panah karena bukan tautan */}
              <li className="flex items-center gap-3.5 p-3">
                <span className={iconTile}>
                  <MapPin className="size-4.5 text-accent-amber-deep dark:text-accent-amber" />
                </span>
                <span>
                  <span className="block text-sm font-bold text-light-text dark:text-accent-cream">Lokasi</span>
                  <span className="block text-[13px] text-light-text/70 dark:text-accent-muted">{personalInfo.location}</span>
                </span>
              </li>
            </ul>
          </div>

          {/* Didorong ke dasar kolom agar sejajar dengan tombol kirim di kolom kanan */}
          <div className="mt-auto">
            <p className={groupLabel}>{"// temukan saya di"}</p>
            <div className="flex flex-wrap gap-2 pl-3">
              {profiles.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-light-bg dark:bg-dark-card px-4 text-[13px] font-semibold text-light-text dark:text-accent-cream transition-colors hover:bg-light-bg/60 dark:hover:bg-dark-bg"
                >
                  <BrandIcon path={social.svgPath} className="size-4" />
                  {social.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col bg-light-bg/70 dark:bg-dark-card p-8 lg:p-10">
          <p className={`${groupLabel} mb-4.5`}>{"// kirim pesan"}</p>

          <form onSubmit={handleSubmit} className="flex flex-1 flex-col gap-3.5">
            <div>
              <label htmlFor="contact-name" className="mb-1.5 block text-[13px] font-semibold text-light-text dark:text-accent-cream">
                Nama
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                placeholder="Nama kamu"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className={fieldClass}
              />
            </div>

            {/* Kolom pesan memanjang mengisi sisa tinggi kartu */}
            <div className="flex flex-1 flex-col">
              <label htmlFor="contact-message" className="mb-1.5 block text-[13px] font-semibold text-light-text dark:text-accent-cream">
                Pesan
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={4}
                placeholder="Halo Taqi! Saya ingin ngobrol soal…"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className={`${fieldClass} min-h-30 flex-1 resize-none`}
              />
            </div>

            <div className="mt-1 grid gap-2.5 sm:grid-cols-2">
              <button type="submit" value="whatsapp" className={`${buttonPrimary} w-full cursor-pointer px-5`}>
                <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-current">
                  <path d={socialIcons.whatsapp} />
                </svg>
                <span>Kirim via WhatsApp</span>
              </button>
              <button type="submit" value="email" className={`${buttonSecondary} w-full cursor-pointer px-5`}>
                <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-current">
                  <path d={socialIcons.email} />
                </svg>
                <span>Kirim via Email</span>
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    </section>
  );
}
