"use client";

import React from "react";

interface EditorialPortraitProps {
  initials: string;
  gender?: "koko" | "cici";
  accentColor?: string;
  className?: string;
  badge?: string;
  cutoutOnly?: boolean;
}

/**
 * Clean editorial portrait placeholder.
 * When `cutoutOnly` is true, renders as a transparent PNG-style cutout
 * with no card border or background box.
 */
export function EditorialPortrait({
  initials,
  gender = "koko",
  accentColor = "#8B1E24",
  className = "",
  badge,
  cutoutOnly = false,
}: EditorialPortraitProps) {
  const isCrimson = accentColor === "#8B1E24";

  return (
    <div
      className={`relative flex items-end justify-center overflow-hidden ${
        cutoutOnly
          ? ""
          : "rounded-2xl border border-white/80 bg-gradient-to-b from-[#FAF8F5] via-[#F4EFE6] to-[#EAE2D3]"
      } ${className}`}
    >
      {!cutoutOnly && (
        <>
          <div
            className="absolute top-1/4 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full blur-2xl"
            style={{
              backgroundColor: isCrimson
                ? "rgba(139, 30, 36, 0.14)"
                : "rgba(197, 155, 39, 0.18)",
            }}
          />
          <div
            className="absolute top-6 left-1/2 h-28 w-28 -translate-x-1/2 rounded-full border border-dashed opacity-30"
            style={{ borderColor: accentColor }}
          />
        </>
      )}

      {/* Editorial Cutout Silhouette SVG (drop-in ready for transparent PNG) */}
      <svg
        viewBox="0 0 200 240"
        className={`relative z-10 w-auto drop-shadow-[0_10px_18px_rgba(28,25,23,0.12)] ${
          cutoutOnly ? "h-full" : "h-[88%]"
        }`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d={
            gender === "cici"
              ? "M32 240C34 188 60 162 100 162C140 162 166 188 168 240H32Z"
              : "M24 240C28 184 56 158 100 158C144 158 172 184 176 240H24Z"
          }
          fill="url(#bodyGrad)"
        />
        <path
          d="M84 156L100 176L116 156"
          stroke={accentColor}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.75"
        />
        <circle cx="100" cy="102" r="38" fill="url(#headGrad)" />
        {gender === "cici" ? (
          <path
            d="M62 100C62 72 80 56 100 56C120 56 138 72 138 100C138 86 126 74 100 74C74 74 62 86 62 100Z"
            fill="#1C1917"
            opacity="0.82"
          />
        ) : (
          <path
            d="M64 96C64 70 80 58 100 58C120 58 136 70 136 96C130 80 116 74 100 74C84 74 70 80 64 96Z"
            fill="#1C1917"
            opacity="0.82"
          />
        )}
        <defs>
          <linearGradient
            id="bodyGrad"
            x1="100"
            y1="158"
            x2="100"
            y2="240"
            gradientUnits="userSpaceOnUse"
          >
            <stop
              stopColor={isCrimson ? "#8B1E24" : "#292524"}
              stopOpacity="0.92"
            />
            <stop offset="1" stopColor="#1C1917" stopOpacity="0.96" />
          </linearGradient>
          <linearGradient
            id="headGrad"
            x1="100"
            y1="64"
            x2="100"
            y2="140"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#F5EBE0" />
            <stop offset="1" stopColor="#E3D2BE" />
          </linearGradient>
        </defs>
      </svg>

      {!cutoutOnly && (
        <div className="absolute top-3 left-3 z-20 flex h-8 w-8 items-center justify-center rounded-lg border border-white/80 bg-white/75 font-serif text-xs font-bold tracking-wider text-[#1C1917] backdrop-blur-md">
          {initials}
        </div>
      )}

      {!cutoutOnly && badge && (
        <div
          className="absolute top-3 right-3 z-20 rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-wide text-white shadow-sm"
          style={{ backgroundColor: accentColor }}
        >
          {badge}
        </div>
      )}
    </div>
  );
}

interface EditorialCoverProps {
  hanzi: string;
  label?: string;
  variant?: "crimson" | "gold" | "ink";
  className?: string;
}

export function EditorialCover({
  hanzi,
  label,
  variant = "crimson",
  className = "",
}: EditorialCoverProps) {
  const palette = {
    crimson: {
      bg: "from-[#FAF5F2] via-[#F2E6E2] to-[#EAD7D2]",
      orb: "rgba(139, 30, 36, 0.16)",
      ink: "#8B1E24",
    },
    gold: {
      bg: "from-[#FAF8F2] via-[#F4EEDF] to-[#EBE0C6]",
      orb: "rgba(197, 155, 39, 0.18)",
      ink: "#9A7616",
    },
    ink: {
      bg: "from-[#F7F6F4] via-[#ECEAE6] to-[#E2DFDA]",
      orb: "rgba(28, 25, 23, 0.10)",
      ink: "#1C1917",
    },
  }[variant];

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br ${palette.bg} ${className}`}
    >
      <div
        className="absolute h-48 w-48 rounded-full blur-2xl"
        style={{ backgroundColor: palette.orb }}
      />
      <div className="absolute inset-4 rounded-xl border border-white/60" />
      <div className="absolute inset-6 rounded-lg border border-[#1C1917]/5" />

      <span
        className="relative z-10 font-serif text-7xl font-bold opacity-15 select-none sm:text-8xl"
        style={{ color: palette.ink }}
      >
        {hanzi}
      </span>

      {label && (
        <span className="absolute bottom-3 left-4 z-10 rounded-full border border-white/80 bg-white/70 px-3 py-1 text-[11px] font-medium tracking-wide text-[#57534E] backdrop-blur-md">
          {label}
        </span>
      )}
    </div>
  );
}
