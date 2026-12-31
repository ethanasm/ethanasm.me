"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import ParticleNetwork from "./ParticleNetwork";
import Magnetic from "./Magnetic";
import { SITE_LINKS } from "@/data/site";

const easeExpo = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[#07080a] min-h-[100svh] lg:min-h-[700px] lg:h-[92vh] lg:max-h-[960px] flex flex-col justify-end lg:flex-row lg:items-center"
    >
      {/* Background photo layer: upper scenic frame on mobile/iPad portrait, full-bleed right-balanced on desktop */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-x-0 top-0 h-[62svh] sm:h-[66svh] lg:inset-0 lg:h-full scale-[1.03] will-change-transform"
      >
        <Image
          src="/images/hero-bg.jpg"
          alt="Ethan overlooking Lake Como, Italy"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[68%_24%] sm:object-[64%_28%] lg:object-[60%_center] xl:object-center"
        />
      </motion.div>

      {/* Soft seamless top vignette so transparent navbar stays legible over Lake Como sky */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-36 pointer-events-none z-[2]"
        style={{
          background:
            "linear-gradient(180deg, rgba(7,8,10,0.52) 0%, rgba(7,8,10,0.18) 50%, rgba(7,8,10,0) 100%)",
        }}
      />

      {/* Mobile & iPad Portrait (< 1024px) smooth bottom-up transition into solid #07080a */}
      <div
        aria-hidden="true"
        className="lg:hidden absolute inset-x-0 top-0 h-[63svh] sm:h-[67svh] pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(7,8,10,0.45) 0%, rgba(7,8,10,0.08) 28%, rgba(7,8,10,0.22) 60%, rgba(7,8,10,0.82) 84%, #07080a 100%)",
        }}
      />

      {/* Desktop & iPad Landscape (1024px–1279px) generous left-to-right obsidian scrim */}
      <div
        aria-hidden="true"
        className="hidden lg:block xl:hidden absolute inset-0 pointer-events-none z-[1]"
        style={{
          background:
            "linear-gradient(90deg, #07080a 0%, #07080a 44%, rgba(7,8,10,0.96) 54%, rgba(7,8,10,0.74) 63%, rgba(7,8,10,0.24) 74%, transparent 86%)",
        }}
      />

      {/* Wide Desktop (>= 1280px) obsidian scrim covering text container even on ultrawide */}
      <div
        aria-hidden="true"
        className="hidden xl:block absolute inset-0 pointer-events-none z-[1]"
        style={{
          background:
            "linear-gradient(90deg, #07080a 0%, #07080a 39%, rgba(7,8,10,0.96) 49%, rgba(7,8,10,0.74) 57%, rgba(7,8,10,0.2) 69%, transparent 81%)",
        }}
      />

      {/* Bottom seamless blend into page canvas on desktop */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-x-0 bottom-0 h-40 pointer-events-none z-[2]"
        style={{
          background:
            "linear-gradient(to top, #07080a 14%, rgba(7,8,10,0.62) 55%, transparent 100%)",
        }}
      />

      {/* Subtle constellation mesh over desktop dark left side */}
      <ParticleNetwork />

      {/* Content block: guaranteed solid #07080a backing on < 1024px, strictly inside left dark scrim on >= 1024px */}
      <div className="relative z-10 w-full bg-[#07080a] lg:bg-transparent pt-6 pb-14 sm:pt-8 sm:pb-16 lg:py-24">
        {/* Soft feathered lip above the solid mobile/iPad-portrait text backing */}
        <div
          aria-hidden="true"
          className="lg:hidden absolute -top-16 h-16 sm:-top-24 sm:h-24 inset-x-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(to top, #07080a 10%, rgba(7,8,10,0.72) 55%, transparent 100%)",
          }}
        />

        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 w-full">
          <div className="relative max-w-2xl lg:max-w-[465px] xl:max-w-[500px]">
            {/* Localized soft dark aura on desktop so white text stays high-contrast even on ultrawide screens */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute -inset-x-16 -inset-y-14 -z-10 pointer-events-none rounded-full"
              style={{
                background:
                  "radial-gradient(ellipse at 42% 50%, rgba(7,8,10,0.92) 0%, rgba(7,8,10,0.65) 55%, transparent 80%)",
              }}
            />

            {/* Status Chip */}
            <motion.div
              initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.75, delay: 0.06, ease: easeExpo }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.07] backdrop-blur-md border border-white/[0.12] text-xs text-zinc-200 mb-5 sm:mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span className="font-medium">Decision Intelligence @ Workday</span>
              <span className="text-white/30">·</span>
              <span className="text-zinc-400">San Francisco</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.8, delay: 0.16, ease: easeExpo }}
              className="text-5xl sm:text-6xl xl:text-7xl font-bold tracking-[-0.04em] leading-[0.98] text-white"
            >
              Ethan Smith
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.8, delay: 0.28, ease: easeExpo }}
              className="text-base sm:text-lg xl:text-xl text-zinc-200 font-normal tracking-[-0.015em] mt-4 sm:mt-5 leading-snug"
            >
              Full-Stack Software Engineer building AI agents at Workday, plus
              four side projects for travel, transit, and live shows.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.8, delay: 0.38, ease: easeExpo }}
              className="flex flex-wrap items-center gap-2.5 sm:gap-3 mt-7 sm:mt-8"
            >
              <Magnetic>
                <a
                  href="#apps"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 sm:py-3 rounded-full bg-white text-[#07080a] text-sm font-semibold hover:bg-zinc-200 transition-colors shadow-[0_10px_30px_rgba(255,255,255,0.12)]"
                >
                  <span>See the 4 Apps</span>
                  <span aria-hidden="true">↓</span>
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href={SITE_LINKS.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2.5 sm:py-3 rounded-full bg-white/[0.08] backdrop-blur-md border border-white/[0.15] text-white text-sm font-medium hover:bg-white/[0.14] hover:border-white/30 transition-colors"
                >
                  <span>Resume</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href={SITE_LINKS.garden}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-4 py-2.5 sm:py-3 rounded-full bg-white/[0.06] backdrop-blur-md border border-white/[0.12] text-zinc-200 text-sm font-medium hover:text-white hover:bg-white/[0.12] transition-colors"
                >
                  Digital Garden
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href={SITE_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-4 py-2.5 sm:py-3 rounded-full bg-white/[0.06] backdrop-blur-md border border-white/[0.12] text-zinc-200 text-sm font-medium hover:text-white hover:bg-white/[0.12] transition-colors"
                >
                  GitHub
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href={SITE_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-4 py-2.5 sm:py-3 rounded-full bg-white/[0.06] backdrop-blur-md border border-white/[0.12] text-zinc-200 text-sm font-medium hover:text-white hover:bg-white/[0.12] transition-colors"
                >
                  LinkedIn
                </a>
              </Magnetic>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
