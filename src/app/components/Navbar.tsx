"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenu, HiX } from "react-icons/hi";

const MenuLinks = [
  { id: 1, name: "About", link: "#about" },
  { id: 2, name: "Projects", link: "#projects" },
  { id: 3, name: "Contact", link: "#contact" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`sticky top-0 z-50 flex items-center justify-between px-6 md:px-16 py-4 transition-all duration-300 ${
        scrolled
          ? "bg-[#0e0e0e]/90 backdrop-blur-md border-b border-white/5 shadow-lg"
          : "bg-transparent"
      }`}
    >
      {/* Logo */}
      <motion.h1
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="text-2xl font-bold tracking-widest text-white"
        style={{ fontFamily: "var(--font-syne, sans-serif)" }}
      >
        EBEN
        <span className="text-[#27AE60]">.</span>
      </motion.h1>

      {/* Desktop Menu */}
      <motion.ul
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="hidden md:flex items-center gap-8"
      >
        {MenuLinks.map((item) => (
          <li key={item.id}>
            <a
              href={item.link}
              className="text-sm font-medium text-[#888] hover:text-white transition-colors duration-300 relative group"
            >
              {item.name}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#27AE60] transition-all duration-300 group-hover:w-full" />
            </a>
          </li>
        ))}
        <li>
          <a
            href="#contact"
            className="text-sm font-medium px-4 py-2 rounded-lg border border-[#27AE60]/40 text-[#27AE60] hover:bg-[#27AE60] hover:text-white transition-all duration-300"
          >
            Hire me
          </a>
        </li>
      </motion.ul>

      {/* Mobile Menu Button */}
      <div className="md:hidden">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="text-white p-1"
        >
          {menuOpen ? <HiX size={26} /> : <HiMenu size={26} />}
        </button>
      </div>

      {/* Mobile Fullscreen Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed top-0 right-0 w-full h-full bg-[#0e0e0e] z-50 flex flex-col justify-center items-center gap-10 md:hidden"
          >
            <button
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="absolute top-6 right-6 text-white"
            >
              <HiX size={28} />
            </button>

            {MenuLinks.map((item, i) => (
              <motion.a
                key={item.id}
                href={item.link}
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="text-3xl font-bold text-white hover:text-[#27AE60] transition-colors duration-300"
                style={{ fontFamily: "var(--font-syne, sans-serif)" }}
              >
                {item.name}
              </motion.a>
            ))}

            <motion.a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="mt-4 px-8 py-3 rounded-lg bg-[#27AE60] text-white font-medium text-base"
            >
              Hire me
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
