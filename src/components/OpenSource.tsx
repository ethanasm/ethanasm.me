"use client";

import { motion } from "framer-motion";
import Magnetic from "./Magnetic";
import { OPEN_SOURCE_LIBS, SITE_LINKS } from "@/data/site";

const easeExpo = [0.16, 1, 0.3, 1] as const;

export default function OpenSource() {
  const handleSpotlightMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--sx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--sy", `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="opensource"
      className="relative scroll-mt-20 py-20 sm:py-28 border-t border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: easeExpo }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10"
        >
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-zinc-400 mb-3">
              Open Source &amp; Writing
            </p>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.035em] text-white">
              Published tooling &amp; notes.
            </h2>
          </div>
          <Magnetic className="self-start sm:self-end">
            <a
              href={SITE_LINKS.garden}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white/[0.07] border border-white/[0.14] hover:bg-white hover:text-[#07080a] text-xs font-semibold text-white transition-colors"
            >
              <span>Digital Garden: Design Write-Ups</span>
              <span aria-hidden="true">↗</span>
            </a>
          </Magnetic>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.08, ease: easeExpo }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {OPEN_SOURCE_LIBS.map((lib) => (
            <a
              key={lib.pkg}
              href={lib.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              onMouseMove={handleSpotlightMove}
              className="spotlight-card rounded-2xl p-6 flex flex-col justify-between gap-4 group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-base font-semibold text-white group-hover:text-zinc-100">
                    {lib.pkg}
                  </span>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {lib.registries.map((r) => (
                      <span
                        key={r}
                        className="px-2.5 py-0.5 rounded-full bg-white/[0.07] border border-white/[0.1] text-[11px] font-medium text-zinc-200"
                      >
                        {r}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {lib.summary}
                </p>
              </div>
              <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs text-zinc-500">
                <span>{lib.tech.join(" · ")}</span>
                <span className="text-zinc-300 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  GitHub ↗
                </span>
              </div>
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
