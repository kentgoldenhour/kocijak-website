"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  CheckCircle2,
  Camera,
} from "lucide-react";
import { PEMILIHAN_STAGES } from "@/data/kociData";
import { EditorialCover } from "@/components/EditorialVisual";

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

export function PemilihanTimelineSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState(1);

  const selectStage = (idx: number) => {
    setDirection(idx >= activeIdx ? 1 : -1);
    setActiveIdx(idx);
  };

  const handlePrev = () => {
    setDirection(-1);
    setActiveIdx((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIdx((prev) => Math.min(PEMILIHAN_STAGES.length - 1, prev + 1));
  };

  const stage = PEMILIHAN_STAGES[activeIdx];

  return (
    <section
      id="timeline-pemilihan"
      className="relative px-4 py-16 sm:px-6 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-bold tracking-[0.2em] text-[#8B1E24] uppercase">
              Rangkaian Pemilihan Tahunan
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#1C1917] sm:text-4xl">
              Tahapan &amp; Dokumentasi Pemilihan
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#57534E]">
              Mengenal lebih dekat enam tahapan resmi Pemilihan Koko Cici
              Jakarta—dari Audisi hingga Malam Grand Final.
            </p>
          </div>

          {/* Horizontal Prev / Next Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              disabled={activeIdx === 0}
              aria-label="Tahap sebelumnya"
              className="glass-surface flex h-10 w-10 items-center justify-center rounded-full text-[#1C1917] transition-colors hover:border-[#C59B27] hover:text-[#8B1E24] disabled:opacity-35"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <span className="min-w-[54px] text-center text-xs font-bold text-[#57534E]">
              {activeIdx + 1} / {PEMILIHAN_STAGES.length}
            </span>
            <button
              type="button"
              onClick={handleNext}
              disabled={activeIdx === PEMILIHAN_STAGES.length - 1}
              aria-label="Tahap berikutnya"
              className="glass-surface flex h-10 w-10 items-center justify-center rounded-full text-[#1C1917] transition-colors hover:border-[#C59B27] hover:text-[#8B1E24] disabled:opacity-35"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Clickable Stage Stepper Pills */}
        <div className="mt-8 flex gap-2 overflow-x-auto pb-2">
          <div className="glass-surface relative z-0 inline-flex gap-1.5 rounded-full p-1.5">
            {PEMILIHAN_STAGES.map((item, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectStage(idx)}
                  className={`relative z-10 flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    isActive
                      ? "text-[#FAF8F5]"
                      : "text-[#57534E] hover:text-[#1C1917]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="pemilihan-stage-pill"
                      transition={{
                        type: "spring",
                        stiffness: 360,
                        damping: 30,
                      }}
                      className="absolute inset-0 -z-10 rounded-full bg-[#8B1E24] shadow-sm"
                    />
                  )}
                  <span
                    className={`text-[10px] font-bold ${
                      isActive ? "text-[#F6DFA0]" : "text-[#C59B27]"
                    }`}
                  >
                    {item.step}
                  </span>
                  <span>{item.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Horizontal Sliding Showcase Card */}
        <div className="mt-6 overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={stage.id}
              custom={direction}
              initial={{ opacity: 0, x: direction * 48 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -48 }}
              transition={{ duration: 0.35, ease: SMOOTH_EASE }}
              className="glass-surface-strong grid overflow-hidden rounded-3xl lg:grid-cols-12"
            >
              {/* Documentation Visual Frame */}
              <div className="relative h-64 overflow-hidden lg:col-span-6 lg:h-auto lg:min-h-[360px]">
                <EditorialCover
                  hanzi={stage.hanzi}
                  label={`Dokumentasi • ${stage.title}`}
                  variant={activeIdx % 2 === 0 ? "crimson" : "gold"}
                  className="h-full w-full"
                />
                <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1 text-[11px] font-semibold text-[#1C1917] backdrop-blur-md">
                  <Camera className="h-3.5 w-3.5 text-[#8B1E24]" />
                  <span>Tahap {stage.step}</span>
                </div>
                <div className="glass-surface absolute right-4 bottom-4 left-4 rounded-2xl px-4 py-2.5 text-xs text-[#1C1917] sm:left-auto sm:max-w-sm">
                  {stage.documentationCaption}
                </div>
              </div>

              {/* Explanation & Highlights */}
              <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-6">
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-xs">
                    <span className="rounded-full bg-[#8B1E24]/10 px-3 py-1 font-bold text-[#8B1E24]">
                      {stage.phase}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#57534E]">
                      <MapPin className="h-3.5 w-3.5 text-[#C59B27]" />
                      {stage.location}
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-3xl font-bold text-[#1C1917] sm:text-4xl">
                    {stage.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#57534E] sm:text-base">
                    {stage.description}
                  </p>

                  <div className="mt-6 border-t border-[#1C1917]/10 pt-5">
                    <p className="text-xs font-bold tracking-wider text-[#1C1917] uppercase">
                      Fokus Penilaian &amp; Kegiatan
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {stage.highlights.map((hl, hIdx) => (
                        <li
                          key={hIdx}
                          className="flex items-start gap-2.5 text-sm text-[#57534E]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8B1E24]" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
