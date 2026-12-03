"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { History, X, ChevronRight } from "lucide-react";
import {
  ACTIVE_BOARD,
  PAST_BOARDS,
  type ActiveBoardMember,
  type PastBoardArchive,
} from "@/data/kociData";
import { EditorialPortrait } from "@/components/EditorialVisual";

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

function OrgNodeCard({
  member,
  isSelected,
  isDimmed,
  onSelect,
  compact = false,
}: {
  member: ActiveBoardMember;
  isSelected: boolean;
  isDimmed: boolean;
  onSelect: () => void;
  compact?: boolean;
}) {
  const accentColor = member.gender === "koko" ? "#8B1E24" : "#C59B27";

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      animate={{
        opacity: isDimmed ? 0.5 : 1,
        scale: isSelected ? 1.04 : 1,
        filter: isDimmed
          ? "grayscale(90%) blur(2px)"
          : "grayscale(0%) blur(0px)",
      }}
      whileHover={{ y: -3, scale: isSelected ? 1.04 : 1.02 }}
      transition={{ duration: 0.4, ease: SMOOTH_EASE }}
      className={`group flex flex-col items-center rounded-2xl border p-3 text-center transition-colors focus:outline-none ${
        compact ? "w-32 sm:w-36" : "w-40 sm:w-44"
      } ${
        isSelected
          ? "glass-surface-strong border-[#8B1E24] ring-2 ring-[#C59B27]/40"
          : "glass-surface hover:border-[#C59B27]/60"
      }`}
    >
      <EditorialPortrait
        initials={member.initials}
        gender={member.gender}
        accentColor={accentColor}
        className={compact ? "h-24 w-full" : "h-28 w-full"}
      />
      <p className="mt-2.5 line-clamp-1 font-serif text-xs font-bold text-[#1C1917] sm:text-sm">
        {member.name}
      </p>
      <p className="mt-0.5 line-clamp-2 text-[10px] leading-tight font-semibold text-[#8B1E24]">
        {member.role}
      </p>
    </motion.button>
  );
}

export default function PengurusPage() {
  const [selectedMember, setSelectedMember] =
    useState<ActiveBoardMember | null>(null);
  const [selectedArchive, setSelectedArchive] =
    useState<PastBoardArchive | null>(null);

  const byId = (id: string) => ACTIVE_BOARD.find((m) => m.id === id)!;

  const ketua = byId("ab-ketua");
  const sekretaris = byId("ab-sekretaris");
  const bendahara = byId("ab-bendahara");

  const wakilInternal = byId("ab-wakil-internal");
  const intKoors = [
    byId("ab-int-koor1"),
    byId("ab-int-koor2"),
    byId("ab-int-koor3"),
  ];

  const wakilIct = byId("ab-wakil-ict");
  const ictKoors = [byId("ab-ict-koor1"), byId("ab-ict-koor2")];

  const wakilExternal = byId("ab-wakil-external");
  const extKoors = [byId("ab-ext-koor1"), byId("ab-ext-koor2")];

  const renderNode = (member: ActiveBoardMember, compact = false) => {
    const isSelected = selectedMember?.id === member.id;
    const isDimmed = selectedMember !== null && !isSelected;
    return (
      <OrgNodeCard
        key={member.id}
        member={member}
        isSelected={isSelected}
        isDimmed={isDimmed}
        compact={compact}
        onSelect={() => setSelectedMember(isSelected ? null : member)}
      />
    );
  };

  return (
    <div className="px-4 py-12 sm:px-6 lg:py-20">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: SMOOTH_EASE }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="text-xs font-bold tracking-[0.2em] text-[#8B1E24] uppercase">
            Kepemimpinan Organisasi • Periode 2026–2028
          </span>
          <h1 className="mt-3 font-serif text-4xl font-bold text-[#1C1917] sm:text-5xl">
            Bagan Struktur Pengurus
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#57534E] sm:text-base">
            Susunan pengurus aktif Ikatan Koko Cici Jakarta masa bakti
            2026–2028. Klik kartu pengurus untuk melihat profil dan kutipan
            pribadinya.
          </p>
        </motion.div>

        {/* Organizational Chart (Cards + Inline 3 Internal Koors) */}
        <div className="mt-12 overflow-x-auto pb-4">
          <div className="glass-surface mx-auto flex min-w-[1080px] max-w-7xl flex-col items-center rounded-3xl px-6 py-10">
            {/* Level 1: Ketua Umum */}
            <div className="flex justify-center">{renderNode(ketua)}</div>

            {/* Vertical Connector */}
            <div className="h-8 w-px bg-[#C59B27]/60" />

            {/* Level 2: Sekretaris -- Spine -- Bendahara */}
            <div className="flex items-center justify-center gap-6">
              {renderNode(sekretaris, true)}
              <div className="flex items-center">
                <div className="h-px w-14 bg-[#C59B27]/60" />
                <div className="h-3 w-3 rounded-full border-2 border-[#8B1E24] bg-[#FAF8F5]" />
                <div className="h-px w-14 bg-[#C59B27]/60" />
              </div>
              {renderNode(bendahara, true)}
            </div>

            {/* Vertical Spine down to Wakil-Wakil */}
            <div className="h-10 w-px bg-[#C59B27]/60" />

            {/* Level 3: 3 Vice Chair Branches */}
            <div className="relative w-full">
              <div className="mx-auto h-px w-[68%] bg-[#C59B27]/60" />

              <div className="grid grid-cols-12 gap-4">
                {/* Branch 1: Wakil Internal + 3 Koordinator SEJAJAR */}
                <div className="col-span-5 flex flex-col items-center">
                  <div className="h-6 w-px bg-[#C59B27]/60" />
                  {renderNode(wakilInternal)}
                  <div className="h-6 w-px bg-[#C59B27]/60" />
                  <div className="w-[78%] border-t border-[#C59B27]/50" />
                  <div className="mt-4 flex flex-nowrap justify-center gap-2.5">
                    {intKoors.map((k) => renderNode(k, true))}
                  </div>
                </div>

                {/* Branch 2: Wakil ICT + 2 Koordinator */}
                <div className="col-span-3 flex flex-col items-center">
                  <div className="h-6 w-px bg-[#C59B27]/60" />
                  {renderNode(wakilIct)}
                  <div className="h-6 w-px bg-[#C59B27]/60" />
                  <div className="w-[62%] border-t border-[#C59B27]/50" />
                  <div className="mt-4 flex flex-nowrap justify-center gap-2.5">
                    {ictKoors.map((k) => renderNode(k, true))}
                  </div>
                </div>

                {/* Branch 3: Wakil External + 2 Koordinator */}
                <div className="col-span-4 flex flex-col items-center">
                  <div className="h-6 w-px bg-[#C59B27]/60" />
                  {renderNode(wakilExternal)}
                  <div className="h-6 w-px bg-[#C59B27]/60" />
                  <div className="w-[54%] border-t border-[#C59B27]/50" />
                  <div className="mt-4 flex flex-nowrap justify-center gap-2.5">
                    {extKoors.map((k) => renderNode(k, true))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Selected Member Clean Quote & Social Modal (Matching Reference Screenshot 2) */}
        <AnimatePresence>
          {selectedMember && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedMember(null)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/35 p-4 backdrop-blur-sm"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 16 }}
                transition={{ duration: 0.3, ease: SMOOTH_EASE }}
                onClick={(e) => e.stopPropagation()}
                className="glass-surface-strong relative w-full max-w-md rounded-3xl p-8 text-center sm:p-10"
              >
                <button
                  type="button"
                  onClick={() => setSelectedMember(null)}
                  aria-label="Tutup"
                  className="absolute top-5 right-5 flex h-8 w-8 items-center justify-center rounded-full text-[#57534E] transition-colors hover:bg-white/80 hover:text-[#1C1917]"
                >
                  <X className="h-5 w-5" />
                </button>

                {/* Circular Portrait */}
                <div className="mx-auto h-40 w-40 overflow-hidden rounded-full border-2 border-white shadow-md">
                  <EditorialPortrait
                    initials={selectedMember.initials}
                    gender={selectedMember.gender}
                    accentColor={
                      selectedMember.gender === "koko" ? "#8B1E24" : "#C59B27"
                    }
                    className="h-full w-full rounded-none border-none"
                  />
                </div>

                {/* Name & Role */}
                <h2 className="mt-6 font-serif text-2xl font-bold text-[#1C1917] sm:text-3xl">
                  {selectedMember.name}
                </h2>
                <p className="mt-1.5 text-sm font-medium text-[#57534E]">
                  {selectedMember.role} Ikatan Koko Cici Jakarta
                </p>

                {/* Hairline Divider */}
                <div className="mx-auto my-6 h-px w-full bg-[#1C1917]/10" />

                {/* Personal Quote */}
                <p className="text-sm leading-relaxed text-[#57534E] italic sm:text-base">
                  &ldquo;{selectedMember.quote}&rdquo;
                </p>

                {/* Social Links */}
                {(selectedMember.instagram || selectedMember.linkedin) && (
                  <div className="mt-6 flex items-center justify-center gap-3">
                    {selectedMember.instagram && (
                      <a
                        href={selectedMember.instagram}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Instagram"
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/80 bg-white/75 text-[#1C1917] shadow-xs transition-colors hover:border-[#C59B27] hover:text-[#8B1E24]"
                      >
                        <svg
                          className="h-4 w-4"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <rect
                            width="20"
                            height="20"
                            x="2"
                            y="2"
                            rx="5"
                            ry="5"
                          />
                          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                        </svg>
                      </a>
                    )}
                    {selectedMember.linkedin && (
                      <a
                        href={selectedMember.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="LinkedIn"
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/80 bg-white/75 text-[#1C1917] shadow-xs transition-colors hover:border-[#C59B27] hover:text-[#8B1E24]"
                      >
                        <svg
                          className="h-4 w-4"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                        </svg>
                      </a>
                    )}
                  </div>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Secondary Archive Strip: Show Ketua Umum only, click to reveal full board */}
        <section className="mt-20 border-t border-[#1C1917]/10 pt-12">
          <div className="flex items-center gap-2.5">
            <History className="h-5 w-5 text-[#8B1E24]" />
            <h2 className="font-serif text-2xl font-bold text-[#1C1917] sm:text-3xl">
              Arsip Kepengurusan Sebelumnya
            </h2>
          </div>
          <p className="mt-2 text-sm text-[#57534E]">
            Klik salah satu periode di bawah ini untuk melihat susunan
            kepengurusan lengkapnya.
          </p>

          <div className="mt-6 flex gap-5 overflow-x-auto pb-4">
            {PAST_BOARDS.map((archive) => (
              <button
                key={archive.period}
                type="button"
                onClick={() => setSelectedArchive(archive)}
                className="glass-surface-interactive group min-w-[260px] shrink-0 rounded-2xl p-5 text-left sm:min-w-[290px]"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-block rounded-full bg-[#8B1E24]/10 px-3 py-1 text-xs font-bold text-[#8B1E24]">
                    Periode {archive.period}
                  </span>
                  <ChevronRight className="h-4 w-4 text-[#57534E] transition-transform group-hover:translate-x-1 group-hover:text-[#8B1E24]" />
                </div>

                <div className="mt-4">
                  <p className="text-[11px] font-semibold tracking-wider text-[#57534E] uppercase">
                    Ketua Umum
                  </p>
                  <p className="mt-0.5 font-serif text-xl font-bold text-[#1C1917] group-hover:text-[#8B1E24]">
                    {archive.ketuaUmum}
                  </p>
                </div>

                <p className="mt-3 border-t border-[#1C1917]/10 pt-3 text-[11px] font-medium text-[#9A7616]">
                  Klik untuk lihat kepengurusan lengkap
                </p>
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* Past Board Full Roster Modal */}
      <AnimatePresence>
        {selectedArchive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedArchive(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/35 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.3, ease: SMOOTH_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="glass-surface-strong relative w-full max-w-lg rounded-3xl p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedArchive(null)}
                aria-label="Tutup"
                className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/80 bg-white/80 text-[#1C1917] hover:text-[#8B1E24]"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="inline-block rounded-full bg-[#8B1E24]/10 px-3 py-1 text-xs font-bold text-[#8B1E24]">
                Periode {selectedArchive.period}
              </span>
              <h2 className="mt-3 font-serif text-2xl font-bold text-[#1C1917] sm:text-3xl">
                Kepengurusan Lengkap
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#57534E]">
                {selectedArchive.highlight}
              </p>

              <div className="mt-6 space-y-2.5">
                {selectedArchive.fullBoard.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between rounded-2xl border border-white/80 bg-white/65 px-4 py-3 text-sm"
                  >
                    <span className="text-xs font-semibold text-[#8B1E24]">
                      {item.role}
                    </span>
                    <span className="font-serif text-base font-bold text-[#1C1917]">
                      {item.name}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
