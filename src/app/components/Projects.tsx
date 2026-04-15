"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { FiExternalLink, FiGithub } from "react-icons/fi";

interface Project {
  title: string;
  description: string;
  tech: string[];
  image: string;
  liveUrl?: string;
  githubUrl?: string;
}

const projects: Project[] = [
  {
    title: "RentCars Web App",
    description:
      "A web platform that allows users to browse and rent vehicles in their area, with real-time availability and booking.",
    tech: ["NextJs", "Tailwind", "Framer Motion"],
    image: "/rentcars.png",
    liveUrl: "https://rentcars-iota.vercel.app/",
  },
  {
    title: "FarmX",
    description:
      "A web platform that allows users to browse and purchase fresh eggs online, with a simple and user-friendly ordering experience.  ",
    tech: ["React", "Tailwind", "Node.js"],
    image: "/farmx.png",
    liveUrl: "https://farm-x.vercel.app/",
  },
  {
    title: "Learny",
    description:
      "An interactive e-learning platform where students can access structured courses, track progress, and take quizzes.",
    tech: ["NextJs", "Tailwind"],
    image: "/Learny.png",
    liveUrl: "https://learny-eight.vercel.app/",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="mx-4 sm:mx-6 md:mx-16 mt-24 md:mt-32">
      {/* Header */}
      <div className="text-center mb-12">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-xs tracking-widest uppercase text-[#27AE60] font-medium mb-3"
        >
          My work
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl font-bold text-white"
          style={{ fontFamily: "var(--font-syne, sans-serif)" }}
        >
          Selected Projects
        </motion.h2>
      </div>

      {/* Grid */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={{
          hidden: { opacity: 0 },
          show: { opacity: 1, transition: { staggerChildren: 0.15 } },
        }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
      >
        {projects.map((project, i) => (
          <motion.div
            key={i}
            variants={{
              hidden: { opacity: 0, y: 30 },
              show: { opacity: 1, y: 0 },
            }}
            whileHover={{ y: -6 }}
            className="group rounded-2xl overflow-hidden border border-white/5 bg-[#1a1a1a] hover:border-[#27AE60]/20 transition-all duration-300 flex flex-col shadow-lg hover:shadow-2xl hover:shadow-[#27AE60]/5"
          >
            {/* Image */}
            <div className="relative w-full h-48 sm:h-52 overflow-hidden">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-transparent to-transparent" />

              {/* Hover overlay with links */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#27AE60] text-white text-sm font-medium hover:bg-[#219150] transition-colors"
                  >
                    <FiExternalLink size={14} />
                    Live demo
                  </a>
                )}
              </div>
            </div>

            {/* Content */}
            <div className="p-5 flex flex-col flex-grow">
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-base font-semibold text-white">
                  {project.title}
                </h3>
                <div className="flex gap-2 text-[#555]">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors"
                    >
                      <FiGithub size={16} />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors"
                    >
                      <FiExternalLink size={16} />
                    </a>
                  )}
                </div>
              </div>

              <p className="text-sm text-[#666] mb-4 flex-grow leading-relaxed">
                {project.description}
              </p>

              {/* Tech tags */}
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tech.map((t, idx) => (
                  <span
                    key={idx}
                    className="text-xs px-2.5 py-1 rounded-full bg-[#27AE60]/10 text-[#9fe0c3] border border-[#27AE60]/15"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* GitHub CTA */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
        className="text-center mt-12"
      >
        <a
          href="https://github.com/EBEN-21"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm text-[#666] hover:text-white transition-colors"
        >
          <FiGithub size={16} />
          See more on GitHub
          <FiExternalLink size={12} />
        </a>
      </motion.div>
    </section>
  );
};

export default Projects;
