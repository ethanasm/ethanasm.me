"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CAREER_STATIONS } from "@/data/site";

const easeExpo = [0.16, 1, 0.3, 1] as const;
const BEAM_PCTS = [0, 28, 56, 84];

export default function Experience() {
  const [activeIdx, setActiveIdx] = useState(CAREER_STATIONS.length - 1);
  const station = CAREER_STATIONS[activeIdx];

  return (
    <section
      id="work"
      className="relative scroll-mt-20 py-20 sm:py-28 border-t border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: easeExpo }}
          className="mb-10 sm:mb-12"
        >
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-zinc-400 mb-3">
            Career Track
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.035em] text-white">
            Five years at Workday.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.08, ease: easeExpo }}
          className="rounded-3xl bg-white/[0.025] border border-white/[0.08] p-5 sm:p-8 lg:p-9"
        >
          {/* Illuminated Transit Line */}
          <div className="relative pt-1 pb-7 sm:pb-8">
            {/* Base horizontal rail on tablet/desktop */}
            <div className="hidden sm:block absolute left-[8%] right-[8%] top-[18px] h-[2px] bg-white/[0.12] rounded-full" />
            {/* Animated lit beam */}
            <motion.div
              aria-hidden="true"
              className="hidden sm:block absolute left-[8%] top-[18px] h-[2px] rounded-full bg-gradient-to-r from-white/40 via-white to-white shadow-[0_0_16px_rgba(255,255,255,0.65)]"
              animate={{ width: `${BEAM_PCTS[activeIdx]}%` }}
              transition={{ duration: 0.55, ease: easeExpo }}
            />

            <div
              role="tablist"
              aria-label="Career stations"
              className="relative grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4"
            >
              {CAREER_STATIONS.map((st, idx) => {
                const active = idx === activeIdx;
                const passed = idx <= activeIdx;
                return (
                  <button
                    key={st.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveIdx(idx)}
                    className={`group text-left sm:text-center flex flex-col sm:items-center gap-1.5 sm:gap-2 p-3 sm:p-0 rounded-2xl sm:rounded-none border sm:border-0 transition-colors cursor-pointer ${
                      active
                        ? "bg-white/[0.06] sm:bg-transparent border-white/[0.16]"
                        : "bg-white/[0.02] sm:bg-transparent border-white/[0.06] hover:bg-white/[0.04] sm:hover:bg-transparent"
                    }`}
                  >
                    <div className="relative flex items-center justify-center w-6 h-6">
                      <span
                        className={`relative z-10 w-3.5 h-3.5 rounded-full transition-all duration-300 ${
                          active
                            ? "bg-white scale-110 shadow-[0_0_20px_rgba(255,255,255,0.9)] station-pulse"
                            : passed
                            ? "bg-zinc-200 group-hover:scale-110"
                            : "bg-[#191d26] border-2 border-zinc-600 group-hover:border-zinc-300"
                        }`}
                      />
                    </div>
                    <div className="sm:mt-1">
                      <p
                        className={`tabular-nums text-[11px] ${
                          active ? "text-white" : "text-zinc-500"
                        }`}
                      >
                        {st.year}
                      </p>
                      <p
                        className={`text-sm font-semibold mt-0.5 transition-colors ${
                          active
                            ? "text-white"
                            : "text-zinc-400 group-hover:text-zinc-200"
                        }`}
                      >
                        {st.short}
                      </p>
                      <p className="text-xs text-zinc-500 mt-0.5">{st.sub}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Station Detail Panel */}
          <div className="pt-6 border-t border-white/[0.08]">
            <AnimatePresence mode="wait">
              <motion.div
                key={station.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: easeExpo }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-start"
              >
                <div className="lg:col-span-5 space-y-3">
                  <span className="inline-block px-3 py-1 rounded-full bg-white/[0.07] border border-white/[0.12] text-xs font-medium text-zinc-200">
                    {station.badge}
                  </span>
                  <h3 className="text-2xl font-bold tracking-[-0.025em] text-white">
                    {station.title}
                  </h3>
                  <p className="tabular-nums text-xs text-zinc-400">
                    {station.org} · {station.year}
                  </p>
                  <p className="text-sm text-zinc-300 leading-relaxed pt-1">
                    {station.summary}
                  </p>
                </div>

                <div className="lg:col-span-7 space-y-3">
                  {station.items.map((item) => (
                    <div
                      key={item.lead}
                      className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.07]"
                    >
                      <p className="text-sm font-semibold text-white">
                        {item.lead}
                      </p>
                      <p className="text-xs sm:text-sm text-zinc-400 mt-1 leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
