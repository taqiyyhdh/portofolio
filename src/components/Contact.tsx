"use client";

import { useState, FormEvent } from "react";
import { MessageSquare, ArrowUpRight } from "lucide-react";
import { contactInfo } from "@/data/portofolioData";
import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { fadeUp, popIn, staggerContainer } from "@/lib/animations";

// Card Utama (sedikit membesar sambil naik)
const cardVariants = fadeUp({ scale: 0.95, delay: 0.1 });

// Social Icons: jeda 0.1 detik antar ikon, mulai setelah 0.2 detik
const socialContainerVariants = staggerContainer(0.1, 0.2);
const socialItemVariants = popIn({ y: 10 });

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    message: "",
  });

  const phoneNumber = contactInfo.phone;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const textMessage = `Halo, saya *${formData.name}*.\n${formData.message}`;
    const encodedMessage = encodeURIComponent(textMessage);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    window.open(whatsappUrl, "_blank");
  };

  return (
    <section id="contact" className="py-20 px-6 max-w-4xl mx-auto text-center">
      
      <SectionHeading
        title="Get in Touch!"
        subtitle="Saya selalu terbuka untuk diskusi proyek baru, ide kreatif, atau peluang kolaborasi."
        align="center"
      />

      {/* Main CTA Card */}
      <motion.div
        variants={cardVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        className="p-6 sm:p-10 rounded-2xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card/40 backdrop-blur-sm flex flex-col items-center gap-4 hover:border-accent-amber/40 transition-colors duration-300 shadow-xl"
      >
        
        {/* Socials (Clickable) */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
          
          {/* Social Icons dengan Staggered Animation */}
          <motion.div
            variants={socialContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-wrap items-center justify-center gap-3"
          >
            {contactInfo.socials.map((social, idx) => (
              <motion.a
                key={idx}
                variants={socialItemVariants}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg/60 text-light-text dark:text-accent-muted hover:text-accent-amber-deep dark:hover:text-accent-amber hover:border-accent-amber/50 transition-colors duration-200"
                aria-label={social.name}
              >
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                  <path d={social.svgPath} />
                </svg>
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* Separator Line */}
        <div className="w-full border-t border-light-border dark:border-dark-border/60 my-2" />

        {/* Form WhatsApp Area */}
        <form onSubmit={handleSubmit} className="w-full max-w-md space-y-4 text-left">
          <div>
            <label htmlFor="contact-name" className="block text-xs font-semibold text-light-text dark:text-accent-cream uppercase tracking-wider mb-1.5">
              Nama
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              placeholder="Masukkan nama kamu"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg/60 text-light-text dark:text-accent-cream focus:outline-none focus:border-accent-amber transition-colors text-sm"
            />
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-xs font-semibold text-light-text dark:text-accent-cream uppercase tracking-wider mb-1.5">
              Pesan
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={3}
              placeholder="Tuliskan pesan kamu di sini..."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg/60 text-light-text dark:text-accent-cream focus:outline-none focus:border-accent-amber transition-colors text-sm resize-none"
            />
          </div>

          {/* Tombol Submit */}
          <motion.button
            type="submit"
            whileHover="hover"
            whileTap={{ scale: 0.98 }}
            initial="rest"
            animate="rest"
            className="group w-full inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-accent-amber text-dark-bg font-semibold text-sm hover:bg-accent-cream transition-colors duration-300 shadow-lg hover:shadow-glow hover:shadow-accent-amber/30 mt-2 cursor-pointer"
          >
            <MessageSquare className="w-4 h-4 fill-current" />
            <span>Kirim via WhatsApp</span>
            <motion.div
              variants={{
                rest: { x: 0, y: 0 },
                hover: { x: 3, y: -3 },
              }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <ArrowUpRight className="w-4 h-4" />
            </motion.div>
          </motion.button>
        </form>

      </motion.div>
    </section>
  );
}