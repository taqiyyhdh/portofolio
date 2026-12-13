"use client";

import { projects } from "@/data/portofolioData";
import ProjectCard from "@/components/ProjectCard";
import SectionHeading from "@/components/SectionHeading";
import { motion } from "framer-motion";
import { staggerContainer } from "@/lib/animations";

// Grid Container, jeda 0.2 detik antar kartu
const containerVariants = staggerContainer(0.2);

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-6 max-w-6xl mx-auto">
      <SectionHeading title="Featured Projects" />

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