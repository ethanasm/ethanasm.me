"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Magnetic from "./Magnetic";
import { SITE_LINKS } from "@/data/site";

const navLinks = [
  { label: "Apps", href: "#apps" },
  { label: "Workday", href: "#work" },
  { label: "Open Source", href: "#opensource" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? "bg-[#090a0e]/85 backdrop-blur-xl border-b border-white/[0.08]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5 group">
          <span className="w-2 h-2 rounded-full bg-white transition-transform duration-200 group-hover:scale-125" />
          <span className="text-sm font-semibold tracking-tight text-white">
            ethanasm.me
          </span>
        </a>

        {/* Desktop floating glass pill nav */}
        <div className="hidden md:flex items-center gap-1 bg-[#090a0e]/55 backdrop-blur-md border border-white/[0.12] rounded-full px-1.5 py-1 text-xs font-medium text-zinc-200">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3.5 py-1.5 rounded-full hover:text-white hover:bg-white/[0.1] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop Resume CTA + Mobile Menu Button */}
        <div className="flex items-center gap-2.5">
          <div className="hidden sm:block">
            <Magnetic>
              <a
                href={SITE_LINKS.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white text-[#07080a] text-xs font-semibold hover:bg-zinc-200 transition-colors shadow-lg"
              >
                <span>Resume</span>
                <span aria-hidden="true">↗</span>
              </a>
            </Magnetic>
          </div>

          <button
            type="button"
            className="md:hidden w-9 h-9 rounded-full bg-[#090a0e]/60 backdrop-blur-md border border-white/[0.15] text-white flex items-center justify-center"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              {menuOpen ? (
                <path d="M6 6l12 12M6 18L18 6" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden overflow-hidden border-t border-white/[0.08] bg-[#090a0e]/95 backdrop-blur-xl"
          >
            <div className="px-6 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-2.5 text-sm font-medium text-zinc-300 hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={SITE_LINKS.resume}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="sm:hidden mt-2 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-white text-[#07080a] text-sm font-semibold"
              >
                <span>Resume</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
