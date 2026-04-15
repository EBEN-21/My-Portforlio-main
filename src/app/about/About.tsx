"use client";
import React from "react";
import { motion } from "framer-motion";
import { FaReact, FaNodeJs, FaGitAlt } from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io";
import {
  SiNextdotjs,
  SiTailwindcss,
  SiMongodb,
  SiExpress,
} from "react-icons/si";

interface Skill {
  name: string;
  icon: React.ReactNode;
  color: string;
}

const skills: Skill[] = [
  { name: "React", icon: <FaReact />, color: "#61DAFB" },
  { name: "Next.js", icon: <SiNextdotjs />, color: "#ffffff" },
  { name: "Tailwind", icon: <SiTailwindcss />, color: "#38BDF8" },
  { name: "JavaScript", icon: <IoLogoJavascript />, color: "#F7DF1E" }, // fixed: was #c1121f
  { name: "Node.js", icon: <FaNodeJs />, color: "#68A063" },
  { name: "Express", icon: <SiExpress />, color: "#ffffff" },
  { name: "MongoDB", icon: <SiMongodb />, color: "#4DB33D" },
  { name: "Git", icon: <FaGitAlt />, color: "#F1502F" },
];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

const About = () => {
  return (
    <section
      id="about"
      className="mx-6 md:mx-16 mt-24 md:mt-32 flex flex-col items-center"
    >
      {/* Section label */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-xs tracking-widest uppercase text-[#27AE60] font-medium mb-3"
      >
        About me
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-3xl md:text-4xl font-bold text-white mb-6 text-center"
        style={{ fontFamily: "var(--font-syne, sans-serif)" }}
      >
        Who I am
      </motion.h2>

      {/* Bio */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="text-base md:text-lg text-[#888] text-center max-w-2xl leading-relaxed mb-4"
      >
        I&apos;m Ebenezer, a frontend developer based in Nigeria. I specialise
        in building fast, polished web apps with React and Next.js. I care about
        the details: clean code, smooth animations, and interfaces that feel
        good to use.
      </motion.p>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="text-sm text-[#555] text-center mb-16"
      >
        Currently open to freelance projects and full-time opportunities.
      </motion.p>

      {/* Skills */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-xs tracking-widest uppercase text-[#27AE60] font-medium mb-8"
      >
        Tech stack
      </motion.p>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid grid-cols-4 sm:grid-cols-4 md:grid-cols-8 gap-6 w-full max-w-3xl justify-items-center"
      >
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            variants={item}
            whileHover={{ scale: 1.12, y: -4 }}
            className="flex flex-col items-center gap-2 cursor-pointer"
          >
            <div
              className="bg-[#1a1a1a] border border-white/5 rounded-2xl p-4 text-2xl transition-all duration-300"
              style={{
                color: skill.color,
                boxShadow: `0 0 0px ${skill.color}`,
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.boxShadow = `0 0 18px ${skill.color}55`)
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.boxShadow = `0 0 0px ${skill.color}`)
              }
            >
              {skill.icon}
            </div>
            <p className="text-[#666] text-xs font-medium">{skill.name}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default About;
