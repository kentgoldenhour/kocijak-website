"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X } from "lucide-react";
import {
  getMembersByYear,
  MEMBERS_DATA,
  TITLE_RANK_ORDER,
} from "@/data/kociData";
import { RotaryYearDial } from "@/components/RotaryYearDial";
import { EditorialPortrait } from "@/components/EditorialVisual";

const YEARS_LIST = Array.from({ length: 2026 - 2002 + 1 }, (_, i) => 2002 + i);

export default function KeanggotaanPage() {
  const [selectedYear, setSelectedYear] = useState<number>(2026);
  const [searchQuery, setSearchQuery] = useState("");

  const isSearching = searchQuery.trim().length > 0;

  const searchResults = useMemo(() => {
    if (!isSearching) return [];
    const q = searchQuery.toLowerCase();
    return MEMBERS_DATA.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.title.toLowerCase().includes(q) ||
        String(m.year).includes(q)
    ).sort((a, b) => {
      if (b.year !== a.year) return b.year - a.year;
      return TITLE_RANK_ORDER[a.title] - TITLE_RANK_ORDER[b.title];
    });
  }, [isSearching, searchQuery]);

  const sortedYearMembers = useMemo(
    () => getMembersByYear(selectedYear),
    [selectedYear]
  );

  const tier1Winners = useMemo(
    () => sortedYearMembers.filter((m) => TITLE_RANK_ORDER[m.title] === 1),
    [sortedYearMembers]
  );

  const tier2Titled = useMemo(
    () =>
      sortedYearMembers.filter(
        (m) => TITLE_RANK_ORDER[m.title] >= 2 && TITLE_RANK_ORDER[m.title] <= 6
      ),
    [sortedYearMembers]
  );

  const tier3Finalists = useMemo(
    () => sortedYearMembers.filter((m) => TITLE_RANK_ORDER[m.title] === 7),
    [sortedYearMembers]
  );

  return (
    <div className="px-4 py-12 sm:px-6 lg:py-16">
      <div className="mx-auto max-w-7xl">
        {/* Header & Search */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-10 max-w-2xl text-center"
        >
          <span className="text-xs font-bold tracking-[0.2em] text-[#8B1E24] uppercase">
            Direktori Resmi •{" "}
            {isSearching
              ? `Hasil Pencarian (${searchResults.length})`
              : `Angkatan ${selectedYear}`}
          </span>
          <h1 className="mt-2 font-serif text-4xl font-bold text-[#1C1917] sm:text-5xl">
            Keanggotaan Koko Cici Jakarta
          </h1>

          {/* Search Bar */}
          <div className="relative mx-auto mt-6 max-w-md">
            <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#57534E]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama, gelar, atau tahun (2002–2026)..."
              className="glass-surface-strong w-full rounded-full py-2.5 pr-10 pl-11 text-sm text-[#1C1917] placeholder-[#57534E]/75 outline-none focus:border-[#C59B27]"
            />
            {isSearching && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Hapus pencarian"
                className="absolute top-1/2 right-3.5 -translate-y-1/2 rounded-full p-1 text-[#57534E] hover:text-[#8B1E24]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </motion.div>

        {/* Mobile Year Bar */}
        {!isSearching && (
          <div className="mb-8 flex gap-2 overflow-x-auto pb-2 lg:hidden">
            {YEARS_LIST.slice()
              .reverse()
              .map((y) => (
                <button
                  key={y}
                  type="button"
                  onClick={() => setSelectedYear(y)}
                  className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
                    y === selectedYear
                      ? "bg-[#8B1E24] text-white"
                      : "glass-surface text-[#57534E]"
                  }`}
                >
                  {y}
                </button>
              ))}
          </div>
        )}

        {/* Grid + Sticky Right-Edge Radial Anchor */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left: Search Results OR Tiered Member Grid */}
          <div className="lg:col-span-10">
            {isSearching ? (
              searchResults.length > 0 ? (
                <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-4">
                  {searchResults.map((member) => (
                    <div
                      key={member.id}
                      className="glass-surface flex flex-col items-center rounded-2xl px-4 pt-5 pb-4 text-center"
                    >
                      <EditorialPortrait
                        initials={member.initials}
                        gender={member.gender}
                        accentColor="#8B1E24"
                        cutoutOnly
                        className="h-48 w-full sm:h-52"
                      />
                      <p className="mt-3 text-xs font-bold tracking-wide text-[#1C1917] uppercase">
                        {member.name}
                      </p>
                      <p className="mt-1 text-[10px] font-medium tracking-wider text-[#57534E] uppercase">
                        {member.title} {member.year}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="glass-surface rounded-3xl p-10 text-center">
                  <p className="text-sm text-[#57534E]">
                    Tidak ada anggota yang cocok dengan pencarian &ldquo;
                    {searchQuery}&rdquo;.
                  </p>
                </div>
              )
            ) : (
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedYear}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-8"
                >
                  {/* Row 1: Koko Jakarta & Cici Jakarta (2 Columns, Largest Photo) */}
                  {tier1Winners.length > 0 && (
                    <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2">
                      {tier1Winners.map((member) => (
                        <div
                          key={member.id}
                          className="glass-surface-strong flex flex-col items-center rounded-2xl px-6 pt-6 pb-5 text-center"
                        >
                          <EditorialPortrait
                            initials={member.initials}
                            gender={member.gender}
                            accentColor="#8B1E24"
                            cutoutOnly
                            className="h-64 w-full sm:h-72"
                          />
                          <p className="mt-4 text-xs font-bold tracking-wider text-[#1C1917] uppercase sm:text-sm">
                            {member.name}
                          </p>
                          <p className="mt-1 text-[11px] font-medium tracking-wider text-[#57534E] uppercase">
                            {member.title} {member.year}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Row 2 & 3: Wakil, Harapan, Favorit (4 Columns, Medium Photo) */}
                  {tier2Titled.length > 0 && (
                    <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-4">
                      {tier2Titled.map((member) => (
                        <div
                          key={member.id}
                          className="glass-surface flex flex-col items-center rounded-2xl px-4 pt-5 pb-4 text-center"
                        >
                          <EditorialPortrait
                            initials={member.initials}
                            gender={member.gender}
                            accentColor="#8B1E24"
                            cutoutOnly
                            className="h-48 w-full sm:h-52"
                          />
                          <p className="mt-3 text-xs font-bold tracking-wide text-[#1C1917] uppercase">
                            {member.name}
                          </p>
                          <p className="mt-1 text-[10px] font-medium tracking-wider text-[#57534E] uppercase">
                            {member.title} {member.year}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Row 4: Finalis (6 Columns, Compact Photo) */}
                  {tier3Finalists.length > 0 && (
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
                      {tier3Finalists.map((member) => (
                        <div
                          key={member.id}
                          className="glass-surface flex flex-col items-center rounded-xl px-3 pt-4 pb-3.5 text-center"
                        >
                          <EditorialPortrait
                            initials={member.initials}
                            gender={member.gender}
                            accentColor="#8B1E24"
                            cutoutOnly
                            className="h-32 w-full sm:h-36"
                          />
                          <p className="mt-2.5 text-[11px] font-bold tracking-wide text-[#1C1917] uppercase">
                            {member.name}
                          </p>
                          <p className="mt-0.5 text-[9px] font-medium tracking-wider text-[#57534E] uppercase">
                            {member.title} {member.year}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            )}
          </div>

          {/* Right: Sticky Radial Spoke Year Anchor */}
          <div className="hidden lg:sticky lg:top-28 lg:col-span-2 lg:flex lg:justify-end">
            <RotaryYearDial
              years={YEARS_LIST}
              selectedYear={selectedYear}
              onSelectYear={(y) => {
                setSelectedYear(y);
                setSearchQuery("");
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
