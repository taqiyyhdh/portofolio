"use client";

import { projects } from "@/data/portofolioData";
import ProjectCard from "@/components/ProjectCard";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";

// Judul Header
const headerVariants = fadeUp();

// Grid Container, jeda 0.2 detik antar kartu
const containerVariants = staggerContainer(0.2);

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-6 max-w-6xl mx-auto">
      {/* Section Header */}
      <motion.div
        variants={headerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        className="flex items-center gap-2 mb-12"
      >
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-light-text dark:text-accent-cream uppercase">
          FEATURED PROJECTS
        </h2>
      </motion.div>

      {/* Grid Projects */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </motion.div>
    </section>
  );
}