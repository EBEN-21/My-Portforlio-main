"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import profilePic from "../../../public/profile.jpg";

const Hero = () => {
  return (
    <section className="relative flex flex-col md:flex-row items-center md:justify-between mx-6 md:mx-16 mt-8 md:mt-16 gap-12 md:gap-0 min-h-[80vh] md:min-h-[70vh]">
      {/* Left: Text */}
      <div className="w-full md:w-1/2 text-center md:text-left z-10">
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#27AE60]/30 bg-[#27AE60]/10 text-[#9fe0c3] text-xs font-medium mb-6"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#27AE60] animate-pulse" />
          Available for work
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
          className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-3 leading-tight"
          style={{ fontFamily: "var(--font-syne, sans-serif)" }}
        >
          Hi, I&apos;m{" "}
          <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-green-400 to-emerald-300 animate-gradient">
            Ebenezer Nwikina
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-base sm:text-lg text-[#888] mb-2"
        >
          FrontEnd Developer
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-sm sm:text-base text-[#666] max-w-md mx-auto md:mx-0 mb-8"
        >
          I build fast, polished web apps with React and Next.js — from sleek
          landing pages to full-stack products.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="flex flex-wrap justify-center md:justify-start gap-3"
        >
          <a
            href="#projects"
            className="inline-block px-6 py-3 rounded-lg bg-[#27AE60] hover:bg-[#219150] text-white font-medium transition-all shadow-lg hover:shadow-[#27AE60]/25 hover:shadow-xl text-sm"
          >
            View my work
          </a>
          <a
            href="/Ebenezer Nwikina CV.docx"
            download
            className="inline-block px-6 py-3 rounded-lg border border-white/10 hover:border-white/20 text-white font-medium transition-all text-sm hover:bg-white/5"
          >
            Download CV
          </a>
        </motion.div>
      </div>

      {/* Right: Profile image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 0.7 }}
        className="relative w-56 h-56 md:w-80 md:h-80 flex-shrink-0 mx-auto md:mx-0"
      >
        {/* Decorative ring */}
        <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#27AE60]/20 scale-110" />
        <div className="absolute inset-0 rounded-full border border-[#27AE60]/10 scale-125" />

        <Image
          src={profilePic}
          alt="Ebenezer Nwikina — Full-Stack Developer"
          width={320}
          height={320}
          className="rounded-full object-cover w-full h-full ring-2 ring-[#27AE60]/20"
          priority
        />

        {/* Floating badge */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.9, duration: 0.5 }}
          className="absolute -bottom-2 -right-2 md:bottom-2 md:-right-6 bg-[#1a1a1a] border border-white/10 rounded-xl px-3 py-2 text-xs"
        >
          <p className="text-[#9fe0c3] font-medium">1+ yrs experience</p>
          <p className="text-[#666]">React · Next.js · Node</p>
        </motion.div>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-1 text-[#444] text-xs"
      >
        <span>scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-[#444] to-transparent" />
      </motion.div>
    </section>
  );
};

export default Hero;
