"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Magnetic from "./Magnetic";
import {
  LATELY_SEASONS,
  OFFLINE_INTERESTS,
  SITE_LINKS,
  type PlayingGraphicKind,
  type ReadingGraphicKind,
} from "@/data/site";

const easeExpo = [0.16, 1, 0.3, 1] as const;

function PlayingGraphic({ kind }: { kind: PlayingGraphicKind }) {
  if (kind === "gta6") {
    return (
      <svg
        viewBox="0 0 132 112"
        className="w-36 h-[112px]"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="viceSun"
            x1="66"
            y1="16"
            x2="66"
            y2="74"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#fde047" />
            <stop offset="48%" stopColor="#fb7185" />
            <stop offset="100%" stopColor="#c026d3" />
          </linearGradient>
          <linearGradient
            id="viceSky"
            x1="66"
            y1="0"
            x2="66"
            y2="112"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#3b0764" stopOpacity="0.65" />
            <stop offset="65%" stopColor="#831843" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0.1" />
          </linearGradient>
          <clipPath id="sunClip">
            <rect x="0" y="0" width="132" height="72" />
          </clipPath>
        </defs>
        <rect
          x="6"
          y="6"
          width="120"
          height="100"
          rx="14"
          fill="url(#viceSky)"
          stroke="rgba(244,114,182,0.22)"
          strokeWidth="1"
        />
        <g clipPath="url(#sunClip)" className="gta-sun">
          <circle cx="66" cy="56" r="26" fill="url(#viceSun)" />
          <rect x="36" y="54" width="60" height="2.2" fill="#18091f" opacity="0.65" />
          <rect x="36" y="60" width="60" height="2.8" fill="#18091f" opacity="0.72" />
          <rect x="36" y="67" width="60" height="3.5" fill="#18091f" opacity="0.82" />
        </g>
        <line x1="14" y1="73" x2="118" y2="73" stroke="rgba(244,114,182,0.55)" strokeWidth="1" />
        <line x1="34" y1="79" x2="98" y2="79" stroke="rgba(251,113,133,0.45)" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="46" y1="85" x2="86" y2="85" stroke="rgba(56,189,248,0.45)" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="54" y1="91" x2="78" y2="91" stroke="rgba(192,132,252,0.4)" strokeWidth="1.2" strokeLinecap="round" />
        <g className="gta-palm-left">
          <path d="M24 94 Q 26 70, 32 48" stroke="#090a0f" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M32 48 Q 18 42, 12 49" stroke="#090a0f" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M32 48 Q 22 36, 17 34" stroke="#090a0f" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M32 48 Q 42 36, 51 42" stroke="#090a0f" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M32 48 Q 44 45, 50 54" stroke="#090a0f" strokeWidth="2.1" strokeLinecap="round" />
        </g>
        <g className="gta-palm-right">
          <path d="M108 94 Q 105 74, 100 56" stroke="#090a0f" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M100 56 Q 89 48, 82 54" stroke="#090a0f" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M100 56 Q 110 46, 118 51" stroke="#090a0f" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M100 56 Q 112 56, 116 64" stroke="#090a0f" strokeWidth="2" strokeLinecap="round" />
        </g>
      </svg>
    );
  }

  if (kind === "civ7") {
    return (
      <svg
        viewBox="0 0 132 112"
        className="w-36 h-[112px]"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="civGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fde047" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#ca8a04" stopOpacity="0.16" />
          </linearGradient>
          <linearGradient id="civSea" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#0369a1" stopOpacity="0.12" />
          </linearGradient>
          <linearGradient id="civLand" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#34d399" stopOpacity="0.26" />
            <stop offset="100%" stopColor="#065f46" stopOpacity="0.12" />
          </linearGradient>
        </defs>
        <g className="civ-hex civ-hex-1">
          <polygon
            points="36,36 52,45 52,64 36,73 20,64 20,45"
            fill="url(#civSea)"
            stroke="rgba(56,189,248,0.45)"
            strokeWidth="1.2"
          />
          <path
            d="M29 56 Q 36 51, 43 56"
            stroke="rgba(125,211,252,0.7)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </g>
        <g className="civ-hex civ-hex-3">
          <polygon
            points="96,36 112,45 112,64 96,73 80,64 80,45"
            fill="url(#civLand)"
            stroke="rgba(52,211,153,0.45)"
            strokeWidth="1.2"
          />
          <path
            d="M88 61 L96 47 L104 61 Z"
            stroke="rgba(110,231,183,0.75)"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
        </g>
        <g className="civ-hex civ-hex-1">
          <polygon
            points="66,64 82,73 82,92 66,101 50,92 50,73"
            fill="rgba(255,255,255,0.04)"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="1.1"
          />
        </g>
        <g className="civ-hex civ-hex-2 civ-hex-glow">
          <polygon
            points="66,16 84,26 84,48 66,58 48,48 48,26"
            fill="url(#civGold)"
            stroke="#facc15"
            strokeWidth="1.5"
          />
          <circle cx="66" cy="37" r="6" stroke="#fde047" strokeWidth="1.4" />
          <circle cx="66" cy="37" r="2" fill="#fef08a" />
        </g>
      </svg>
    );
  }

  if (kind === "timberborn") {
    return (
      <svg
        viewBox="0 0 132 112"
        className="w-36 h-[112px]"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="timberSky"
            x1="66"
            y1="6"
            x2="66"
            y2="106"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#062920" stopOpacity="0.72" />
            <stop offset="58%" stopColor="#0c2838" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#09111a" stopOpacity="0.14" />
          </linearGradient>
          <linearGradient
            id="timberWater"
            x1="66"
            y1="60"
            x2="66"
            y2="106"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#7dd3fc" stopOpacity="0.82" />
            <stop offset="38%" stopColor="#0ea5e9" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#0369a1" stopOpacity="0.4" />
          </linearGradient>
          <clipPath id="timberClip">
            <rect x="6.5" y="6.5" width="119" height="99" rx="13.5" />
          </clipPath>
        </defs>
        <rect
          x="6"
          y="6"
          width="120"
          height="100"
          rx="14"
          fill="url(#timberSky)"
          stroke="rgba(52,211,153,0.24)"
          strokeWidth="1"
        />
        <g clipPath="url(#timberClip)">
          {/* Distant pine ridges */}
          <path
            d="M6 58 Q 26 42, 48 54 T 94 46 Q 112 40, 126 52 L126 106 L6 106 Z"
            fill="rgba(6, 78, 59, 0.34)"
          />

          {/* Upper reservoir behind dam */}
          <rect x="44" y="56" width="44" height="9" fill="rgba(56, 189, 248, 0.44)" />
          <line
            x1="50"
            y1="59"
            x2="62"
            y2="59"
            stroke="rgba(186,230,253,0.55)"
            strokeWidth="1"
            strokeLinecap="round"
          />
          <line
            x1="70"
            y1="60.5"
            x2="80"
            y2="60.5"
            stroke="rgba(186,230,253,0.4)"
            strokeWidth="1"
            strokeLinecap="round"
          />

          {/* Left terraced riverbank */}
          <path
            d="M6 62 L44 62 L48 76 L38 106 L6 106 Z"
            fill="#0d261f"
            stroke="rgba(52,211,153,0.26)"
            strokeWidth="1"
          />
          <path d="M6 62 L44 62 L46 66 L6 66 Z" fill="rgba(16, 185, 129, 0.34)" />

          {/* Right terraced riverbank */}
          <path
            d="M88 62 L126 62 L126 106 L94 106 L84 76 Z"
            fill="#0d261f"
            stroke="rgba(52,211,153,0.26)"
            strokeWidth="1"
          />
          <path d="M88 62 L126 62 L126 66 L86 66 Z" fill="rgba(16, 185, 129, 0.34)" />

          {/* Left forest pines */}
          <path
            d="M16 42 L22 54 L19 54 L23 62 L9 62 L13 54 L10 54 Z"
            fill="#059669"
            opacity="0.88"
          />
          <path
            d="M24 48 L28.5 57 L26.5 57 L29.5 62 L18.5 62 L21.5 57 L19.5 57 Z"
            fill="#10b981"
            opacity="0.85"
          />

          {/* Folktails wooden windmill on left bank */}
          <path
            d="M31.5 62 L33.2 38 L36.8 38 L38.5 62 Z"
            fill="#92400e"
            stroke="#d97706"
            strokeWidth="0.9"
            strokeLinejoin="round"
          />
          <rect x="34" y="48" width="2" height="3" rx="0.5" fill="#fde68a" />
          <g className="timber-windmill">
            <line x1="35" y1="23.5" x2="35" y2="48.5" stroke="#f59e0b" strokeWidth="1.2" strokeLinecap="round" />
            <line x1="22.5" y1="36" x2="47.5" y2="36" stroke="#f59e0b" strokeWidth="1.2" strokeLinecap="round" />
            <rect x="35.6" y="24.5" width="3.4" height="8.5" rx="0.6" fill="rgba(253,224,71,0.34)" stroke="#fbbf24" strokeWidth="0.7" />
            <rect x="31" y="39" width="3.4" height="8.5" rx="0.6" fill="rgba(253,224,71,0.34)" stroke="#fbbf24" strokeWidth="0.7" />
            <rect x="38" y="36.6" width="8.5" height="3.4" rx="0.6" fill="rgba(253,224,71,0.34)" stroke="#fbbf24" strokeWidth="0.7" />
            <rect x="23.5" y="32" width="8.5" height="3.4" rx="0.6" fill="rgba(253,224,71,0.34)" stroke="#fbbf24" strokeWidth="0.7" />
            <circle cx="35" cy="36" r="1.8" fill="#fef3c7" stroke="#92400e" strokeWidth="0.8" />
          </g>

          {/* Vertical lumberpunk beaver lodge on right bank */}
          <rect
            x="93"
            y="48"
            width="23"
            height="14"
            rx="1.5"
            fill="#78350f"
            stroke="#d97706"
            strokeWidth="1"
          />
          <line x1="94" y1="53" x2="115" y2="53" stroke="rgba(251,191,36,0.22)" strokeWidth="0.8" />
          <line x1="94" y1="58" x2="115" y2="58" stroke="rgba(251,191,36,0.22)" strokeWidth="0.8" />
          <rect x="97" y="51" width="3.2" height="3.6" rx="0.6" fill="#fde68a" />
          <rect x="103.5" y="51" width="3.2" height="3.6" rx="0.6" fill="#fbbf24" />
          <rect
            x="98"
            y="35"
            width="15"
            height="13"
            rx="1.2"
            fill="#92400e"
            stroke="#f59e0b"
            strokeWidth="1"
          />
          <path
            d="M95.5 36 L105.5 28.5 L115.5 36 Z"
            fill="#b45309"
            stroke="#fbbf24"
            strokeWidth="1"
            strokeLinejoin="round"
          />
          <rect x="103.5" y="39" width="3.5" height="3.8" rx="0.6" fill="#fef08a" className="timber-window" />
          <path
            d="M119 45 L124 55 L121.5 55 L125 62 L113 62 L116.5 55 L114 55 Z"
            fill="#059669"
            opacity="0.9"
          />

          {/* Wooden dam wings & top bridge */}
          <rect x="42" y="60" width="16" height="12" rx="1" fill="#78350f" stroke="#d97706" strokeWidth="1" />
          <line x1="43" y1="64" x2="57" y2="64" stroke="rgba(251,191,36,0.25)" strokeWidth="0.8" />
          <line x1="43" y1="68" x2="57" y2="68" stroke="rgba(251,191,36,0.25)" strokeWidth="0.8" />
          <rect x="74" y="60" width="16" height="12" rx="1" fill="#78350f" stroke="#d97706" strokeWidth="1" />
          <line x1="75" y1="64" x2="89" y2="64" stroke="rgba(251,191,36,0.25)" strokeWidth="0.8" />
          <line x1="75" y1="68" x2="89" y2="68" stroke="rgba(251,191,36,0.25)" strokeWidth="0.8" />
          <rect x="41" y="58.5" width="50" height="3" rx="1" fill="#b45309" stroke="#f59e0b" strokeWidth="0.8" />

          {/* Rushing river & spillway cascade */}
          <path
            d="M58 61.5 L74 61.5 L84 76 L94 106 L38 106 L48 76 Z"
            fill="url(#timberWater)"
          />
          <line
            x1="61.5"
            y1="62"
            x2="60.5"
            y2="78"
            stroke="rgba(224,242,254,0.78)"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeDasharray="3.5 3.5"
            className="timber-cascade"
          />
          <line
            x1="66"
            y1="62"
            x2="66"
            y2="80"
            stroke="rgba(224,242,254,0.88)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray="4 3"
            className="timber-cascade timber-cascade-fast"
          />
          <line
            x1="70.5"
            y1="62"
            x2="71.5"
            y2="78"
            stroke="rgba(224,242,254,0.78)"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeDasharray="3.5 3.5"
            className="timber-cascade"
          />

          {/* Spinning lumberpunk wooden waterwheel */}
          <circle cx="66" cy="80" r="15" fill="rgba(7, 15, 22, 0.34)" />
          <g className="timber-wheel">
            <line x1="66" y1="63" x2="66" y2="97" stroke="#fbbf24" strokeWidth="2.1" strokeLinecap="round" />
            <line x1="49" y1="80" x2="83" y2="80" stroke="#fbbf24" strokeWidth="2.1" strokeLinecap="round" />
            <line x1="54" y1="68" x2="78" y2="92" stroke="#fbbf24" strokeWidth="2.1" strokeLinecap="round" />
            <line x1="78" y1="68" x2="54" y2="92" stroke="#fbbf24" strokeWidth="2.1" strokeLinecap="round" />
            <circle cx="66" cy="80" r="13.2" stroke="#d97706" strokeWidth="2.3" />
            <circle cx="66" cy="80" r="7.4" stroke="rgba(253,224,71,0.55)" strokeWidth="1.1" />
            <circle cx="66" cy="80" r="3.4" fill="#fde68a" stroke="#78350f" strokeWidth="1.2" />
          </g>

          {/* Animated river foam & ripples at wheel base */}
          <path
            d="M51 94 Q 58.5 90.5, 66 93.5 T 81 94"
            stroke="#e0f2fe"
            strokeWidth="1.6"
            strokeLinecap="round"
            className="timber-ripple"
          />
          <line
            x1="46"
            y1="99"
            x2="64"
            y2="99"
            stroke="rgba(186,230,253,0.62)"
            strokeWidth="1.4"
            strokeLinecap="round"
            className="timber-ripple timber-ripple-delayed"
          />
          <line
            x1="70"
            y1="101.5"
            x2="86"
            y2="101.5"
            stroke="rgba(125,211,252,0.55)"
            strokeWidth="1.3"
            strokeLinecap="round"
            className="timber-ripple"
          />
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 128 112"
      className="w-32 h-[112px]"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="64"
        cy="56"
        r="44"
        stroke="rgba(255,255,255,0.09)"
        strokeWidth="1"
        strokeDasharray="3 4"
      />
      <circle
        cx="64"
        cy="56"
        r="28"
        stroke="rgba(251,191,36,0.24)"
        strokeWidth="1"
      />
      <circle cx="64" cy="56" r="11" fill="url(#hubGrad)" />
      <circle
        cx="64"
        cy="56"
        r="15"
        stroke="rgba(251,191,36,0.3)"
        strokeWidth="1"
      />
      <g className="orbit-ring-1">
        <circle cx="108" cy="56" r="4.5" fill="#fbbf24" />
        <circle cx="108" cy="56" r="8" fill="rgba(251,191,36,0.22)" />
        <circle cx="20" cy="56" r="2.5" fill="#94a3b8" />
      </g>
      <g className="orbit-ring-2">
        <circle cx="64" cy="28" r="3.5" fill="#38bdf8" />
        <circle cx="64" cy="28" r="7" fill="rgba(56,189,248,0.24)" />
      </g>
      <defs>
        <radialGradient id="hubGrad" cx="35%" cy="35%" r="65%">
          <stop stopColor="#fde68a" />
          <stop offset="0.55" stopColor="#f59e0b" />
          <stop offset="1" stopColor="#78350f" />
        </radialGradient>
      </defs>
    </svg>
  );
}

function ReadingGraphic({ kind }: { kind: ReadingGraphicKind }) {
  if (kind === "empire_ai") {
    return (
      <div
        className="book-cover flex flex-col items-center justify-center"
        style={{
          background:
            "linear-gradient(90deg, rgba(255,255,255,0.14) 0 3px, rgba(0,0,0,0.45) 3px 9px, transparent 9px), linear-gradient(155deg, #0f1d33 0%, #09101d 60%, #060911 100%)",
          border: "1px solid rgba(56, 189, 248, 0.32)",
        }}
      >
        <div
          className="book-ribbon"
          style={{ background: "linear-gradient(180deg, #38bdf8, #0284c7)" }}
        />
        <svg viewBox="0 0 56 56" className="w-12 h-12" fill="none" aria-hidden="true">
          <polygon
            points="28,8 46,20 46,38 28,50 10,38 10,20"
            stroke="rgba(125,211,252,0.55)"
            strokeWidth="1.2"
          />
          <line x1="28" y1="8" x2="28" y2="50" stroke="rgba(125,211,252,0.28)" strokeWidth="1" />
          <line x1="10" y1="20" x2="46" y2="38" stroke="rgba(125,211,252,0.28)" strokeWidth="1" />
          <line x1="46" y1="20" x2="10" y2="38" stroke="rgba(125,211,252,0.28)" strokeWidth="1" />
          <circle cx="28" cy="29" r="4" fill="#38bdf8" className="ai-node" />
          <circle cx="28" cy="8" r="2.2" fill="#bae6fd" />
          <circle cx="46" cy="20" r="2" fill="#7dd3fc" />
          <circle cx="10" cy="38" r="2" fill="#7dd3fc" />
        </svg>
      </div>
    );
  }

  if (kind === "got") {
    return (
      <div
        className="book-cover flex flex-col items-center justify-center"
        style={{
          background:
            "linear-gradient(90deg, rgba(255,255,255,0.14) 0 3px, rgba(0,0,0,0.45) 3px 9px, transparent 9px), linear-gradient(155deg, #272219 0%, #15120e 60%, #0d0b09 100%)",
          border: "1px solid rgba(251, 191, 36, 0.3)",
        }}
      >
        <div
          className="book-ribbon"
          style={{ background: "linear-gradient(180deg, #dc2626, #7f1d1d)" }}
        />
        <svg viewBox="0 0 56 56" className="w-12 h-12" fill="none" aria-hidden="true">
          <path
            d="M14 34 L17 21 L24 27 L28 17 L32 27 L39 21 L42 34 Z"
            stroke="#fbbf24"
            strokeWidth="1.5"
            strokeLinejoin="round"
            fill="rgba(251,191,36,0.12)"
          />
          <line
            x1="15"
            y1="39"
            x2="41"
            y2="39"
            stroke="rgba(251,191,36,0.5)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <circle cx="28" cy="13" r="1.8" fill="#fde68a" />
        </svg>
      </div>
    );
  }

  if (kind === "sunrise_reaping") {
    return (
      <div
        className="book-cover flex flex-col items-center justify-center"
        style={{
          background:
            "linear-gradient(90deg, rgba(255,255,255,0.14) 0 3px, rgba(0,0,0,0.45) 3px 9px, transparent 9px), linear-gradient(155deg, #321552 0%, #1b0a30 60%, #10061d 100%)",
          border: "1px solid rgba(192, 132, 252, 0.34)",
        }}
      >
        <div
          className="book-ribbon"
          style={{ background: "linear-gradient(180deg, #fde047, #ca8a04)" }}
        />
        <svg viewBox="0 0 56 56" className="w-14 h-14 ml-1.5" fill="none" aria-hidden="true">
          <defs>
            <linearGradient
              id="sotrGold"
              x1="28"
              y1="10"
              x2="28"
              y2="46"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="52%" stopColor="#facc15" />
              <stop offset="100%" stopColor="#b45309" />
            </linearGradient>
            <linearGradient
              id="sotrSun"
              x1="28"
              y1="22"
              x2="28"
              y2="42"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#fef9c3" />
              <stop offset="55%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#d97706" />
            </linearGradient>
          </defs>
          {/* Segmented Quarter Quell arena ring */}
          <circle
            cx="28"
            cy="28"
            r="22.5"
            stroke="rgba(192,132,252,0.26)"
            strokeWidth="2.6"
            strokeDasharray="12.5 5.2"
          />
          {/* Rising golden sunrise spikes */}
          <g className="sunrise-rays">
            <polygon points="28,23.5 29.7,41.5 26.3,41.5" fill="url(#sotrSun)" />
            <polygon points="23.4,26.5 26.1,41.5 23.6,41.2" fill="url(#sotrSun)" opacity="0.92" />
            <polygon points="32.6,26.5 32.4,41.2 29.9,41.5" fill="url(#sotrSun)" opacity="0.92" />
            <polygon points="19.4,30.5 23.4,41.0 21.1,40.4" fill="url(#sotrSun)" opacity="0.82" />
            <polygon points="36.6,30.5 34.9,40.4 32.6,41.0" fill="url(#sotrSun)" opacity="0.82" />
            <polygon points="16.4,34.5 20.8,40.0 18.8,38.9" fill="url(#sotrSun)" opacity="0.68" />
            <polygon points="39.6,34.5 37.2,38.9 35.2,40.0" fill="url(#sotrSun)" opacity="0.68" />
          </g>
          {/* Intertwined snake & songbird crescent */}
          <path
            d="M14.5 24 C 10.5 33, 15.5 43.5, 28 43.5 C 40.5 43.5, 45.5 33, 41.5 24"
            stroke="url(#sotrGold)"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          {/* Serpent neck & open jaw (left) */}
          <path
            d="M14.5 24 C 16.8 20.5, 19.5 18.5, 18.5 15 C 18 13.2, 20.2 12.2, 22.8 12.8"
            stroke="url(#sotrGold)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M21.2 12.6 L25.6 12.4 L23.5 14.3"
            stroke="#fef08a"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M21.5 14.5 L25.2 15.6"
            stroke="#facc15"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          {/* Songbird chest, crest & open beak (right) */}
          <path
            d="M41.5 24 C 42.5 20.5, 39.2 18.5, 36.8 17.2 C 35 16.2, 34.5 14.2, 36 12.8"
            stroke="url(#sotrGold)"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="M37.5 19.5 C 41.2 21.5, 42.8 26.2, 41.2 31"
            stroke="#fde047"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.85"
          />
          <path d="M34.5 13.2 Q 37.5 11.4, 41.6 11.4 L37.6 14.2 Z" fill="#facc15" />
          <path
            d="M34.8 13.0 L29.6 12.4"
            stroke="#fef08a"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          <path
            d="M34.8 14.4 L30.2 15.4"
            stroke="#facc15"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          {/* Flint striker spark */}
          <circle cx="27.6" cy="13.8" r="1.3" fill="#fef08a" className="sunrise-spark" />
        </svg>
      </div>
    );
  }

  return (
    <div
      className="book-cover flex flex-col items-center justify-center"
      style={{
        background:
          "linear-gradient(90deg, rgba(255,255,255,0.14) 0 3px, rgba(0,0,0,0.42) 3px 9px, transparent 9px), linear-gradient(155deg, #2b141c 0%, #160c11 60%, #10090d 100%)",
        border: "1px solid rgba(251, 113, 133, 0.28)",
      }}
    >
      <div
        className="book-ribbon"
        style={{ background: "linear-gradient(180deg, #f43f5e, #be123c)" }}
      />
      <span className="tabular-nums text-2xl font-bold tracking-tight text-rose-200/95">
        7½
      </span>
      <span className="w-7 h-px bg-rose-300/35 mt-2" />
      <span className="w-4 h-px bg-rose-300/20 mt-1" />
    </div>
  );
}

export default function About() {
  const [seasonIdx, setSeasonIdx] = useState(0);
  const [vinylSpinning, setVinylSpinning] = useState(false);

  const season = LATELY_SEASONS[seasonIdx];

  const selectSeason = (idx: number) => {
    setSeasonIdx((idx + LATELY_SEASONS.length) % LATELY_SEASONS.length);
    setVinylSpinning(false);
  };

  const handleCardSpotlight = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--sx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--sy", `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="about"
      className="relative scroll-mt-20 py-20 sm:py-28 border-t border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 space-y-8">
        {/* Spacious Editorial About Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: easeExpo }}
          className="rounded-3xl bg-white/[0.026] border border-white/[0.08] p-6 sm:p-9 flex flex-col md:flex-row gap-7 md:gap-10 items-start md:items-center"
        >
          <div className="w-40 h-40 sm:w-44 sm:h-44 md:w-48 md:h-48 shrink-0">
            <div className="relative w-full h-full rounded-2xl overflow-hidden border border-white/[0.14] shadow-2xl bg-[#101217]">
              <Image
                src="/images/profile.jpg"
                alt="Ethan Smith"
                fill
                sizes="(max-width: 640px) 160px, (max-width: 768px) 176px, 192px"
                className="object-cover object-center hover:scale-[1.03] transition-transform duration-500"
              />
            </div>
          </div>

          <div className="flex-1 space-y-4">
            <div className="flex flex-wrap items-center gap-2.5 text-xs text-zinc-400">
              <span className="font-medium uppercase tracking-[0.14em]">
                About
              </span>
              <span className="text-white/20">·</span>
              <span>San Francisco, CA</span>
              <span className="text-white/20">·</span>
              <span>USC CS &amp; Business Admin</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-white leading-snug max-w-2xl">
              AI platform engineer by day, consumer app builder by night.
            </h2>

            <p className="text-sm sm:text-[15px] text-zinc-300 leading-relaxed max-w-3xl">
              Senior software engineer in Workday&apos;s{" "}
              <strong className="text-white font-medium">Agent Factory</strong>,
              working on{" "}
              <a
                href={SITE_LINKS.decisionIntelligence}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white font-medium underline decoration-white/30 underline-offset-4 hover:decoration-white transition-colors"
              >
                Decision Intelligence ↗
              </a>
              , an AI analytical workspace where finance, HR, and operations
              teams investigate variances, run what-if scenarios and
              simulations, weigh workforce and financial tradeoffs, and commit
              decisions directly back into Workday.
            </p>

            <div className="pt-1 flex flex-wrap items-center gap-2">
              <span className="text-xs text-zinc-500 mr-1">Offline:</span>
              {OFFLINE_INTERESTS.map((interest) => (
                <span
                  key={interest}
                  className="px-3 py-1 rounded-full bg-white/[0.045] border border-white/[0.08] text-xs text-zinc-300"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Seasonal Lately Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.08, ease: easeExpo }}
          className="pt-2"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-zinc-400">
                Lately
              </p>
              <h3 className="text-xl sm:text-2xl font-bold tracking-[-0.025em] text-white mt-1">
                In rotation across the seasons.
              </h3>
            </div>

            {/* Season Carousel Switcher */}
            <div className="flex items-center gap-2 self-start sm:self-end max-w-full">
              <div className="hidden sm:block">
                <Magnetic>
                  <button
                    type="button"
                    onClick={() => selectSeason(seasonIdx - 1)}
                    aria-label="Previous season"
                    className="w-8 h-8 rounded-full bg-white/[0.05] border border-white/[0.1] hover:bg-white/[0.12] text-zinc-200 text-xs flex items-center justify-center transition-colors cursor-pointer shrink-0"
                  >
                    ←
                  </button>
                </Magnetic>
              </div>

              <div
                role="tablist"
                aria-label="Lately seasons"
                className="lately-tablist inline-flex items-center p-1 rounded-full bg-white/[0.045] border border-white/[0.1] max-w-full overflow-x-auto"
              >
                {LATELY_SEASONS.map((s, idx) => {
                  const selected = idx === seasonIdx;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => selectSeason(idx)}
                      className={`relative px-2 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-medium whitespace-nowrap shrink-0 transition-colors flex items-center gap-1.5 cursor-pointer ${
                        selected
                          ? "text-white"
                          : "text-zinc-400 hover:text-zinc-200"
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId="lately-season-pill"
                          transition={{
                            type: "spring",
                            stiffness: 360,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-full bg-white/[0.14] border border-white/[0.18]"
                        />
                      )}
                      {s.current && (
                        <span className="relative z-10 w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                      )}
                      <span className="relative z-10">{s.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="hidden sm:block">
                <Magnetic>
                  <button
                    type="button"
                    onClick={() => selectSeason(seasonIdx + 1)}
                    aria-label="Next season"
                    className="w-8 h-8 rounded-full bg-white/[0.05] border border-white/[0.1] hover:bg-white/[0.12] text-zinc-200 text-xs flex items-center justify-center transition-colors cursor-pointer shrink-0"
                  >
                    →
                  </button>
                </Magnetic>
              </div>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={season.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: easeExpo }}
              className="grid grid-cols-1 md:grid-cols-3 gap-4"
            >
              {/* 1 · Listening: Real Album Cover + Sliding 33 RPM Vinyl */}
              <div
                onClick={() => setVinylSpinning((v) => !v)}
                onMouseMove={handleCardSpotlight}
                className={`lately-card rounded-3xl p-6 flex flex-col justify-between gap-6 cursor-pointer ${
                  vinylSpinning ? "is-playing" : ""
                }`}
                style={{
                  ["--lately-glow" as string]: season.listening.glow,
                  ["--vinyl-label" as string]: season.listening.labelColor,
                  ["--eq-color" as string]: season.listening.eqColor,
                }}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex items-center gap-2 text-xs font-medium ${season.listening.textClass}`}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ background: season.listening.dot }}
                    />
                    <span>Listening</span>
                  </span>
                  <div className="flex items-center gap-2">
                    <div
                      className={`flex items-end gap-[2.5px] h-3 transition-opacity ${
                        vinylSpinning ? "opacity-100" : "opacity-55"
                      }`}
                    >
                      <span
                        className="eq-bar h-full"
                        style={{ animationDelay: "0s" }}
                      />
                      <span
                        className="eq-bar h-full"
                        style={{ animationDelay: "0.22s" }}
                      />
                      <span
                        className="eq-bar h-full"
                        style={{ animationDelay: "0.44s" }}
                      />
                    </div>
                    <span className="tabular-nums text-[11px] text-zinc-400">
                      {vinylSpinning ? "Spinning · 33 RPM" : "33 RPM"}
                    </span>
                  </div>
                </div>

                <div className="py-2 flex items-center justify-center">
                  <div className="vinyl-object">
                    <div className="vinyl-disc">
                      <div className="vinyl-spin-inner" />
                    </div>
                    <div className="vinyl-sleeve">
                      <Image
                        src={season.listening.coverSrc}
                        alt={`${season.listening.title} album cover`}
                        fill
                        sizes="114px"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  {season.listening.url ? (
                    <a
                      href={season.listening.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="text-lg font-semibold tracking-[-0.015em] text-white hover:underline leading-snug inline-flex items-baseline gap-1.5"
                    >
                      <span>{season.listening.title}</span>
                      <span className="text-xs text-zinc-400">↗</span>
                    </a>
                  ) : (
                    <p className="text-lg font-semibold tracking-[-0.015em] text-white leading-snug">
                      {season.listening.title}
                    </p>
                  )}
                  <p className="text-sm text-zinc-400 mt-0.5">
                    {season.listening.subtitle}
                  </p>
                </div>
              </div>

              {/* 2 · Playing: Bespoke Animated Graphic */}
              <div
                onMouseMove={handleCardSpotlight}
                className="lately-card rounded-3xl p-6 flex flex-col justify-between gap-6"
                style={{
                  ["--lately-glow" as string]: season.playing.glow,
                }}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex items-center gap-2 text-xs font-medium ${season.playing.textClass}`}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ background: season.playing.dot }}
                    />
                    <span>Playing</span>
                  </span>
                  <span className="text-[11px] text-zinc-400">
                    {season.playing.tag}
                  </span>
                </div>

                <div className="py-2 flex items-center justify-center">
                  <PlayingGraphic kind={season.playing.graphic} />
                </div>

                <div>
                  <p className="text-lg font-semibold tracking-[-0.015em] text-white leading-snug">
                    {season.playing.title}
                  </p>
                  <p className="text-sm text-zinc-400 mt-0.5">
                    {season.playing.subtitle}
                  </p>
                </div>
              </div>

              {/* 3 · Reading: Bespoke Hardcover + Bookmark */}
              <div
                onMouseMove={handleCardSpotlight}
                className="lately-card rounded-3xl p-6 flex flex-col justify-between gap-6"
                style={{
                  ["--lately-glow" as string]: season.reading.glow,
                }}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex items-center gap-2 text-xs font-medium ${season.reading.textClass}`}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ background: season.reading.dot }}
                    />
                    <span>Reading</span>
                  </span>
                  <span className="text-[11px] text-zinc-400">
                    {season.reading.tag}
                  </span>
                </div>

                <div className="py-2 flex items-center justify-center">
                  <ReadingGraphic kind={season.reading.graphic} />
                </div>

                <div>
                  <p className="text-lg font-semibold tracking-[-0.015em] text-white leading-snug">
                    {season.reading.title}
                  </p>
                  <p className="text-sm text-zinc-400 mt-0.5">
                    {season.reading.subtitle}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
