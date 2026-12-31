"use client";

import { useState, useEffect, useRef, useCallback, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Magnetic from "./Magnetic";
import { FEATURED_APPS } from "@/data/site";

const easeExpo = [0.16, 1, 0.3, 1] as const;
const emptySubscribe = () => () => {};

function HeroVideo({
  src,
  poster,
  className,
}: {
  src: string;
  poster: string;
  className: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = true;
    el.defaultMuted = true;
    el.playsInline = true;

    const syncPlaying = () => {
      if (!el.paused && el.readyState >= 2) {
        setPlaying(true);
      }
    };

    const attemptPlay = () => {
      const promise = el.play();
      if (promise && typeof promise.then === "function") {
        promise.then(syncPlaying).catch(() => {});
      } else {
        syncPlaying();
      }
    };

    syncPlaying();
    attemptPlay();

    const onVisibilityChange = () => {
      if (!document.hidden && el.paused) attemptPlay();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [src]);

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      autoPlay
      loop
      muted
      playsInline
      preload="auto"
      disablePictureInPicture
      disableRemotePlayback
      aria-hidden="true"
      onPlaying={() => setPlaying(true)}
      onTimeUpdate={() => {
        if (!playing) setPlaying(true);
      }}
      onLoadedData={() => {
        const el = videoRef.current;
        if (!el) return;
        if (!el.paused) {
          setPlaying(true);
        } else {
          el.muted = true;
          el.play().catch(() => {});
        }
      }}
      className={`${className} transition-opacity duration-200 ${
        playing ? "opacity-100" : "opacity-0"
      }`}
    />
  );
}

export default function AppsShowcase() {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const prefersReducedMotion = useReducedMotion();
  const canAnimateVideo = isClient && prefersReducedMotion === false;
  const [activeIdx, setActiveIdx] = useState(0);
  const [shotByApp, setShotByApp] = useState<Record<string, number>>({});
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [viewportWidth, setViewportWidth] = useState(1280);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50, hovering: false });
  const dragStartX = useRef<number | null>(null);
  const centerCardRef = useRef<HTMLDivElement>(null);

  const activeApp = FEATURED_APPS[activeIdx];
  const activeShotIdx = shotByApp[activeApp.id] ?? 0;
  const activeShot = activeApp.shots[activeShotIdx] ?? activeApp.shots[0];

  const stepApp = useCallback((delta: number) => {
    setActiveIdx((prev) => (prev + delta + FEATURED_APPS.length) % FEATURED_APPS.length);
  }, []);

  useEffect(() => {
    const updateWidth = () => setViewportWidth(window.innerWidth);
    updateWidth();
    window.addEventListener("resize", updateWidth, { passive: true });
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  // Sync stage ambient accent CSS variable so scroll progress & contact underline match
  useEffect(() => {
    document.documentElement.style.setProperty("--stage-glow", activeApp.glow);
    document.documentElement.style.setProperty("--stage-accent", activeApp.accent);
  }, [activeApp]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (lightboxOpen) {
        if (e.key === "Escape") {
          setLightboxOpen(false);
          return;
        }
        if (e.key === "ArrowRight") {
          setShotByApp((prev) => ({
            ...prev,
            [activeApp.id]:
              ((prev[activeApp.id] ?? 0) + 1) % activeApp.shots.length,
          }));
        }
        if (e.key === "ArrowLeft") {
          setShotByApp((prev) => ({
            ...prev,
            [activeApp.id]:
              ((prev[activeApp.id] ?? 0) - 1 + activeApp.shots.length) %
              activeApp.shots.length,
          }));
        }
        return;
      }
      if (e.key === "ArrowRight") stepApp(1);
      if (e.key === "ArrowLeft") stepApp(-1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen, stepApp, activeApp]);

  const spreadX =
    viewportWidth < 640 ? 150 : viewportWidth < 1024 ? 255 : 345;

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (viewportWidth < 1024) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const rx = (e.clientX - rect.left) / rect.width;
    const ry = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - ry) * 6,
      ry: (rx - 0.5) * 8,
      mx: rx * 100,
      my: ry * 100,
      hovering: true,
    });
  };

  const handleCardMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, mx: 50, my: 50, hovering: false });
  };

  const setShotForApp = (appId: string, idx: number) => {
    setShotByApp((prev) => ({ ...prev, [appId]: idx }));
  };

  return (
    <section id="apps" className="relative scroll-mt-20 py-20 sm:py-28 lg:py-32 overflow-hidden">
      {/* Morphing Ambient Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[44%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(920px,95vw)] h-[420px] rounded-full blur-[95px] transition-colors duration-700 z-0"
        style={{ background: activeApp.glow }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: easeExpo }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-10"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/[0.1] border border-amber-300/25 text-amber-200 text-xs font-medium mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-300 shrink-0" />
              <span>All 4 websites coming soon for public use · Private beta today</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.035em] text-white leading-tight">
              Built for everyday use.
            </h2>
          </div>

          <div className="flex items-center gap-2.5 self-start md:self-end">
            <span className="hidden sm:inline text-xs text-zinc-500 mr-1">
              ← → keys or drag
            </span>
            <Magnetic>
              <button
                type="button"
                onClick={() => stepApp(-1)}
                aria-label="Previous app"
                className="w-10 h-10 rounded-full bg-white/[0.06] border border-white/[0.12] hover:bg-white/[0.14] hover:border-white/25 text-white text-sm flex items-center justify-center transition-colors cursor-pointer"
              >
                ←
              </button>
            </Magnetic>
            <Magnetic>
              <button
                type="button"
                onClick={() => stepApp(1)}
                aria-label="Next app"
                className="w-10 h-10 rounded-full bg-white/[0.06] border border-white/[0.12] hover:bg-white/[0.14] hover:border-white/25 text-white text-sm flex items-center justify-center transition-colors cursor-pointer"
              >
                →
              </button>
            </Magnetic>
          </div>
        </motion.div>
      </div>

      {/* 3D Perspective Cover-Flow Viewport */}
      <div
        className="coverflow-viewport relative z-10 w-full max-w-[1440px] mx-auto h-[285px] sm:h-[465px] lg:h-[560px]"
        onPointerDown={(e) => {
          if ((e.target as HTMLElement).closest("button")) return;
          dragStartX.current = e.clientX;
        }}
        onPointerUp={(e) => {
          if (dragStartX.current === null) return;
          const dx = e.clientX - dragStartX.current;
          dragStartX.current = null;
          if (Math.abs(dx) > 42) {
            stepApp(dx < 0 ? 1 : -1);
          }
        }}
      >
        {FEATURED_APPS.map((app, i) => {
          let offset = i - activeIdx;
          if (offset > 2) offset -= FEATURED_APPS.length;
          if (offset < -2) offset += FEATURED_APPS.length;

          const abs = Math.abs(offset);
          const sign = offset === 0 ? 0 : offset > 0 ? 1 : -1;
          const isCenter = offset === 0;

          const tx =
            offset === 0 ? 0 : sign * (spreadX * (abs === 1 ? 1 : 1.52));
          const tz = offset === 0 ? 90 : abs === 1 ? -110 : -260;
          const ry = offset === 0 ? 0 : -sign * (abs === 1 ? 25 : 35);
          const scale = offset === 0 ? 1 : abs === 1 ? 0.84 : 0.68;
          const opacity = offset === 0 ? 1 : abs === 1 ? 0.62 : 0.24;
          const brightness = offset === 0 ? 1 : abs === 1 ? 0.72 : 0.48;

          const shotIdx = shotByApp[app.id] ?? 0;
          const shot = app.shots[shotIdx] ?? app.shots[0];

          const transform =
            isCenter && tilt.hovering
              ? `translate(-50%, -50%) translateX(0px) translateZ(90px) rotateX(${tilt.rx.toFixed(
                  2
                )}deg) rotateY(${tilt.ry.toFixed(2)}deg) scale(1)`
              : `translate(-50%, -50%) translateX(${tx}px) translateZ(${tz}px) rotateY(${ry}deg) scale(${scale})`;

          return (
            <div
              key={app.id}
              ref={isCenter ? centerCardRef : undefined}
              onClick={() => {
                if (!isCenter) setActiveIdx(i);
              }}
              onMouseMove={isCenter ? handleCardMouseMove : undefined}
              onMouseLeave={isCenter ? handleCardMouseLeave : undefined}
              className={`cf-card w-[min(740px,88vw)] sm:w-[min(640px,80vw)] lg:w-[min(740px,76vw)] rounded-2xl sm:rounded-[18px] overflow-hidden bg-[#0d1016] border border-white/[0.14] ${
                isCenter ? "is-center cursor-default" : "cursor-pointer"
              }`}
              style={{
                zIndex: 30 - abs * 10,
                opacity,
                filter: `brightness(${brightness})`,
                transform,
                ["--mx" as string]: `${tilt.mx.toFixed(1)}%`,
                ["--my" as string]: `${tilt.my.toFixed(1)}%`,
              }}
            >
              <div className="specular-sheen" />
              {/* Top Window Header */}
              <div className="relative z-10 px-3.5 sm:px-4 py-2 sm:py-2.5 bg-[#0b0d13]/95 border-b border-white/[0.08] flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ background: app.accent }}
                  />
                  <span className="text-xs font-semibold text-white truncate">
                    {app.name}
                  </span>
                  <span className="hidden sm:inline text-[11px] text-zinc-500 truncate">
                    {app.domain}
                  </span>
                </div>
                <span
                  className="px-2.5 py-0.5 rounded-full text-[10px] font-medium shrink-0"
                  style={{
                    background: `${app.accent}22`,
                    color: app.accent,
                    border: `1px solid ${app.accent}44`,
                  }}
                >
                  Coming soon
                </span>
              </div>

              {/* Screenshot Container */}
              <div className="relative w-full aspect-[16/10] bg-[#06070a] overflow-hidden">
                <Image
                  src={shot.src}
                  alt={`${app.name}: ${shot.label}`}
                  fill
                  sizes="(max-width: 768px) 88vw, 740px"
                  className="object-cover object-top"
                  loading="eager"
                  priority
                />
                {isCenter && !lightboxOpen && canAnimateVideo && shot.videoSrc && (
                  <HeroVideo
                    key={`${app.id}-${shot.videoSrc}`}
                    src={shot.videoSrc}
                    poster={shot.src}
                    className="absolute inset-0 w-full h-full object-cover object-top pointer-events-none"
                  />
                )}
                {isCenter && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setLightboxOpen(true);
                    }}
                    className="absolute bottom-3 right-3 z-10 px-3 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/20 text-[11px] font-medium text-white hover:bg-white hover:text-black transition-all cursor-pointer"
                  >
                    Expand ⤢
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Gliding Scrubber Dock + Active App Details */}
      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 mt-6">
        <div className="flex justify-center">
          <div
            role="tablist"
            aria-label="Featured upcoming apps"
            className="grid grid-cols-2 sm:inline-flex items-center gap-1 sm:gap-0 p-1.5 rounded-2xl sm:rounded-full bg-white/[0.045] border border-white/[0.1] backdrop-blur-md w-full sm:w-auto max-w-md sm:max-w-full"
          >
            {FEATURED_APPS.map((app, i) => {
              const selected = i === activeIdx;
              return (
                <button
                  key={app.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveIdx(i)}
                  className={`relative px-3 sm:px-4 py-2 rounded-xl sm:rounded-full text-xs font-medium whitespace-nowrap transition-colors flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer ${
                    selected
                      ? "text-white"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="apps-dock-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-xl sm:rounded-full bg-white/[0.13] border border-white/[0.18] shadow-[0_4px_18px_rgba(0,0,0,0.4)]"
                    />
                  )}
                  <span className="relative z-10 tabular-nums text-[10px] opacity-65">
                    {app.num}
                  </span>
                  <span className="relative z-10">{app.shortName}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active App Detail Card */}
        <div className="mt-7 sm:mt-8 rounded-3xl bg-white/[0.03] backdrop-blur-xl border border-white/[0.09] p-6 sm:p-8 shadow-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeApp.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: easeExpo }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-start"
            >
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className="tabular-nums text-xs font-semibold"
                    style={{ color: activeApp.accent }}
                  >
                    {activeApp.num} / 04
                  </span>
                  <span
                    className="px-2.5 py-0.5 rounded-full text-[11px] font-medium"
                    style={{
                      background: `${activeApp.accent}1f`,
                      color: activeApp.accent,
                      border: `1px solid ${activeApp.accent}40`,
                    }}
                  >
                    Coming soon for public use
                  </span>
                  <span className="text-xs text-zinc-400">
                    {activeApp.platforms}
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-white">
                    {activeApp.name}
                  </h3>
                  <p
                    className="text-sm font-medium mt-1"
                    style={{ color: activeApp.accent }}
                  >
                    {activeApp.tagline}
                  </p>
                </div>

                <p className="text-sm text-zinc-300 leading-relaxed">
                  {activeApp.paragraphs[0]}
                </p>

                {/* Screenshot Switcher */}
                <div className="pt-1 flex flex-wrap items-center gap-2">
                  <span className="text-xs text-zinc-500 mr-1">
                    Preview screen:
                  </span>
                  {activeApp.shots.map((shot, si) => (
                    <button
                      key={shot.label}
                      type="button"
                      onClick={() => setShotForApp(activeApp.id, si)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                        activeShotIdx === si
                          ? "bg-white text-[#07080a] font-semibold"
                          : "bg-white/[0.05] text-zinc-300 border border-white/[0.1] hover:bg-white/[0.12]"
                      }`}
                    >
                      {shot.label}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    className="px-3 py-1.5 rounded-full text-xs font-medium bg-white/[0.05] text-zinc-300 border border-white/[0.1] hover:text-white hover:bg-white/[0.12] transition-colors cursor-pointer"
                  >
                    Full screen ⤢
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4 lg:border-l lg:border-white/[0.08] lg:pl-8">
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  {activeApp.paragraphs[1]}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {activeApp.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.07] text-xs text-zinc-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="pt-3 flex flex-wrap items-center gap-3">
                  <Magnetic>
                    <a
                      href={activeApp.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#07080a] text-xs font-semibold hover:bg-zinc-200 transition-colors"
                    >
                      <span>View source on GitHub</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  </Magnetic>
                  <Magnetic>
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.06] border border-white/[0.12] text-xs font-medium text-zinc-200 hover:text-white hover:bg-white/[0.12] transition-colors"
                    >
                      <span>Request early access</span>
                      <span aria-hidden="true">→</span>
                    </a>
                  </Magnetic>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Full-screen Screenshot Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-xl p-4 sm:p-8 flex items-center justify-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.28, ease: easeExpo }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-5xl w-full rounded-3xl bg-[#0e1016] border border-white/[0.14] overflow-hidden shadow-2xl"
            >
              <div className="px-5 py-3.5 border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-white truncate">
                    {activeApp.name} · {activeShot.label} (Coming soon for public use)
                  </p>
                  <p className="text-xs text-zinc-400 truncate">
                    {activeShot.caption} · {activeApp.domain}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                  {activeApp.shots.map((s, si) => (
                    <button
                      key={s.label}
                      type="button"
                      onClick={() => setShotForApp(activeApp.id, si)}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${
                        si === activeShotIdx
                          ? "bg-white text-[#07080a] font-semibold"
                          : "bg-white/[0.08] text-zinc-300 hover:bg-white/[0.16]"
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(false)}
                    aria-label="Close lightbox"
                    className="ml-1 px-3 py-1 rounded-full bg-white/[0.08] hover:bg-white/[0.16] text-xs font-medium text-white cursor-pointer"
                  >
                    ✕
                  </button>
                </div>
              </div>
              <div className="bg-[#050608] p-3 sm:p-5 flex items-center justify-center">
                <div className="relative w-full aspect-[16/10] max-h-[74vh]">
                  <Image
                    src={activeShot.src}
                    alt={`${activeApp.name}: ${activeShot.label}`}
                    fill
                    sizes="95vw"
                    className="object-contain rounded-xl"
                    loading="eager"
                    priority
                  />
                  {canAnimateVideo && activeShot.videoSrc && (
                    <HeroVideo
                      key={`lightbox-${activeApp.id}-${activeShot.videoSrc}`}
                      src={activeShot.videoSrc}
                      poster={activeShot.src}
                      className="absolute inset-0 w-full h-full object-contain rounded-xl pointer-events-none"
                    />
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
