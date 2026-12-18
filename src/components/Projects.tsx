"use client";

import { projects } from "@/data/portofolioData";
import ProjectCarousel from "@/components/ProjectCarousel";
import TypedHeading from "@/components/TypedHeading";

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-6 max-w-6xl mx-auto">
      <TypedHeading
        file="projects.tsx"
        parts={[{ text: "Featured " }, { text: "Projects", accent: true }]}
        count={projects.length}
      />

      {/* Satu project per slide; pindah lewat panah, nama project, tombol ← →, atau geser di HP */}
      <ProjectCarousel />
    </section>
  );
}
