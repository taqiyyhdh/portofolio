"use client";

import Image from "next/image";
import { Code2, ExternalLink } from "lucide-react";
import { Project } from "@/data/portofolioData";
import { motion } from "framer-motion";
import { fadeUp, popIn, staggerContainer } from "@/lib/animations";

interface ProjectCardProps {
  project: Project;
}

// Animasi masuk tiap kartu (di-trigger oleh parent di Projects.tsx)
const cardItemVariants = fadeUp({ y: 40, duration: 0.6 });

// Badges (tags), jeda 0.05 detik antar badge
const badgeContainerVariants = staggerContainer(0.05);
const badgeItemVariants = popIn();

export default function ProjectCard({ project }: ProjectCardProps) {
  const { title, subtitle } = project;
  const fullTitle = subtitle ? `${title} - ${subtitle}` : title;

  return (
    <motion.div
      variants={cardItemVariants}
      whileHover={{ scale: 1.025 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group rounded-2xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card/40 backdrop-blur-sm overflow-hidden flex flex-col transition-colors duration-300 hover:border-accent-amber/50 hover:shadow-glow hover:shadow-accent-amber/15"
    >
      {/* Thumbnail Container */}
      <div className="relative w-full h-52 sm:h-60 overflow-hidden bg-light-bg dark:bg-dark-bg/80 border-b border-light-border dark:border-dark-border/40 p-2">
        <Image
          src={project.image}
          alt={fullTitle}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-contain transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-light-bg/10 dark:bg-dark-bg/10 group-hover:bg-transparent transition-colors duration-300 pointer-events-none" />
      </div>

      {/* Detail Proyek */}
      <div className="p-6 flex flex-col flex-1 gap-4">
        <h3 className="text-2xl font-bold text-light-text dark:text-accent-cream group-hover:text-accent-amber-deep dark:group-hover:text-accent-amber transition-colors flex flex-col leading-snug">
          <span>{title}</span>
          {subtitle && (
            <span className="text-base font-medium text-light-text dark:text-accent-cream/80">
              {subtitle}
            </span>
          )}
        </h3>

        {/* Deskripsi: line-clamp-3 untuk mengunci maksimum 3 baris */}
        <p className="text-light-text dark:text-accent-muted text-sm leading-relaxed flex-1 line-clamp-3">
          {project.description}
        </p>

        {/* Tech Stack Badges dengan Staggered Animation */}
        <motion.div
          variants={badgeContainerVariants}
          className="flex flex-wrap gap-2 pt-2"
        >
          {project.tags.map((tag, idx) => (
            <motion.span
              key={idx}
              variants={badgeItemVariants}
              whileHover={{ scale: 1.05 }}
              className="px-2.5 py-1 rounded-md border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg/60 text-light-text dark:text-accent-cream text-xs font-medium cursor-default"
            >
              {tag}
            </motion.span>
          ))}
        </motion.div>

        {/* Action Links */}
        <div className="flex items-center gap-4 pt-4 border-t border-light-border dark:border-dark-border/60">
          {project.demoLink && (
            <motion.a
              href={project.demoLink}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, x: 2 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 py-3.5 -my-3.5 text-xs font-semibold text-light-text dark:text-accent-cream hover:text-accent-amber-deep dark:hover:text-accent-amber transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Live Demo</span>
            </motion.a>
          )}

          {project.githubLink && (
            <motion.a
              href={project.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, x: 2 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 py-3.5 -my-3.5 text-xs font-semibold text-light-text/70 dark:text-accent-muted hover:text-light-text dark:hover:text-accent-cream transition-colors"
            >
              <Code2 className="w-4 h-4" />
              <span>Source Code</span>
            </motion.a>
          )}
        </div>
      </div>
    </motion.div>
  );
}