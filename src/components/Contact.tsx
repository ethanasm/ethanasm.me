"use client";

import { useState, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SITE_LINKS } from "@/data/site";

const easeExpo = [0.16, 1, 0.3, 1] as const;

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleCopy = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(SITE_LINKS.email).catch(() => {});
    }
    setCopied(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-20 py-20 sm:py-28 border-t border-white/[0.08] bg-gradient-to-b from-[#07080a] to-[#040507]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: easeExpo }}
        >
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-zinc-400 mb-4">
            Early access · AI agents · Factorio ratios
          </p>

          <button
            type="button"
            onClick={handleCopy}
            className="contact-mega text-left text-2xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.04em] text-white cursor-pointer bg-transparent border-0 p-0 leading-tight max-w-full break-words"
          >
            <span>
              Get in touch:{" "}
              <span className="text-zinc-300">{SITE_LINKS.email}</span>
              <span className="mega-arrow font-light text-zinc-400 ml-2.5 sm:ml-4">
                ↗
              </span>
            </span>
          </button>

          <p className="text-sm text-zinc-400 mt-5 max-w-xl leading-relaxed">
            Click to copy my email if you want early access to Vacation Price
            Tracker, Showbook, Tiny Transit, or Pinpoints, or just want to talk
            engineering.
          </p>
        </motion.div>
      </div>

      {/* Floating Copy Toast */}
      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.25, ease: easeExpo }}
            className="fixed bottom-6 right-6 z-[90] px-4 py-2.5 rounded-full bg-white text-[#07080a] text-xs font-semibold shadow-2xl flex items-center gap-2"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Copied {SITE_LINKS.email}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
