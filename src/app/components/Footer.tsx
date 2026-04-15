"use client";
import React from "react";

const Footer = () => {
  return (
    <footer role="contentinfo" className="border-t border-white/5 py-8 mt-16">
      <div className="mx-6 md:mx-16 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-[#444]">
          &copy; {new Date().getFullYear()} Ebenezer Nwikina. All rights
          reserved.
        </p>
        <p className="text-xs text-[#333]">
          Built with Next.js &amp; Tailwind CSS
        </p>
      </div>
    </footer>
  );
};

export default Footer;
