"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  X,
  CheckCircle2,
  SlidersHorizontal,
  ShieldCheck,
  Sparkles,
  MapPin,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/siteConfig";
import {
  VOTING_FINALISTS,
  VOTE_PACKAGES,
  type VotingFinalist,
} from "@/data/kociData";
import { EditorialPortrait } from "@/components/EditorialVisual";

export default function VotingPage() {
  const [isVotingActive, setIsVotingActive] = useState(
    SITE_CONFIG.isVotingActive
  );
  const [finalists, setFinalists] =
    useState<VotingFinalist[]>(VOTING_FINALISTS);
  const [selectedFinalist, setSelectedFinalist] =
    useState<VotingFinalist | null>(null);
  const [selectedPackageId, setSelectedPackageId] = useState(
    VOTE_PACKAGES[1].id
  );
  const [voterName, setVoterName] = useState("");
  const [voterEmail, setVoterEmail] = useState("");
  const [voteSuccess, setVoteSuccess] = useState(false);

  const selectedPkg =
    VOTE_PACKAGES.find((p) => p.id === selectedPackageId) ?? VOTE_PACKAGES[0];

  const handleOpenVote = (finalist: VotingFinalist) => {
    setSelectedFinalist(finalist);
    setVoteSuccess(false);
  };

  const handleConfirmVote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFinalist || !voterName.trim() || !voterEmail.trim()) return;

    setFinalists((prev) =>
      prev.map((f) =>
        f.id === selectedFinalist.id
          ? { ...f, voteCount: f.voteCount + selectedPkg.votes }
          : f
      )
    );
    setVoteSuccess(true);
  };

  return (
    <div className="px-4 py-12 sm:px-6 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-bold backdrop-blur-md ${
              isVotingActive
                ? "border-[#8B1E24]/30 bg-[#8B1E24]/10 text-[#8B1E24]"
                : "border-[#57534E]/30 bg-white/70 text-[#57534E]"
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                isVotingActive ? "animate-pulse bg-[#8B1E24]" : "bg-[#57534E]"
              }`}
            />
            <span>
              {isVotingActive ? "Voting Aktif" : "Voting Belum Dibuka"}
            </span>
          </div>

          <div className="glass-surface inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#8B1E24]" />
            <button
              type="button"
              onClick={() => setIsVotingActive(true)}
              className={`rounded-full px-3 py-1 font-semibold ${
                isVotingActive ? "bg-[#8B1E24] text-white" : "text-[#57534E]"
              }`}
            >
              Voting Aktif
            </button>
            <button
              type="button"
              onClick={() => setIsVotingActive(false)}
              className={`rounded-full px-3 py-1 font-semibold ${
                !isVotingActive ? "bg-[#1C1917] text-white" : "text-[#57534E]"
              }`}
            >
              Voting Belum Dibuka
            </button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="text-xs font-bold tracking-[0.2em] text-[#8B1E24] uppercase">
            Pemilihan Favorit Publik
          </span>
          <h1 className="mt-3 font-serif text-4xl font-bold text-[#1C1917] sm:text-5xl">
            E-Voting Finalis Koko Cici Jakarta
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#57534E] sm:text-base">
            Berikan dukungan resmi Anda secara langsung kepada finalis favorit
            untuk meraih gelar Koko Jakarta Favorit dan Cici Jakarta Favorit
            pilihan publik.
          </p>
        </motion.div>

        {/* All Individual Finalists Displayed Directly */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {finalists.map((finalist, idx) => {
            const isKoko = finalist.category === "Koko";
            const initials = finalist.name
              .replace(/^(Koko|Cici)\s+/, "")
              .split(" ")
              .map((w) => w[0])
              .slice(0, 2)
              .join("");

            return (
              <motion.div
                key={finalist.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.03,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="glass-surface-interactive flex flex-col overflow-hidden rounded-3xl p-4"
              >
                <EditorialPortrait
                  initials={initials}
                  gender={isKoko ? "koko" : "cici"}
                  accentColor={isKoko ? "#8B1E24" : "#C59B27"}
                  className="h-56 w-full"
                  badge={`${finalist.category} ${finalist.number}`}
                />

                <div className="mt-4 flex flex-1 flex-col justify-between px-1">
                  <div>
                    <div className="flex items-center justify-between text-xs text-[#57534E]">
                      <span className="inline-flex items-center gap-1 font-semibold text-[#9A7616]">
                        <MapPin className="h-3 w-3" />
                        {finalist.domicile}
                      </span>
                      <span className="font-bold text-[#8B1E24]">
                        {finalist.voteCount.toLocaleString("id-ID")} Votes
                      </span>
                    </div>

                    <h3 className="mt-2 font-serif text-xl font-bold text-[#1C1917]">
                      {finalist.category} {finalist.number} —{" "}
                      {finalist.name.replace(/^(Koko|Cici)\s+/, "")}
                    </h3>

                    <p className="mt-1 text-[11px] font-medium text-[#57534E]">
                      Usia {finalist.age} tahun
                    </p>

                    <p className="mt-2 text-xs leading-relaxed text-[#57534E]">
                      {finalist.tagline}
                    </p>
                  </div>

                  <button
                    type="button"
                    disabled={!isVotingActive}
                    onClick={() => handleOpenVote(finalist)}
                    className={`mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-all ${
                      isVotingActive
                        ? "bg-[#8B1E24] text-white shadow-sm hover:bg-[#75171C]"
                        : "cursor-not-allowed bg-[#1C1917]/10 text-[#57534E]"
                    }`}
                  >
                    <Heart className="h-3.5 w-3.5" />
                    <span>
                      {isVotingActive ? "Dukung / Vote" : "Voting Belum Dibuka"}
                    </span>
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Individual Vote Modal */}
      <AnimatePresence>
        {selectedFinalist && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedFinalist(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/40 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-surface-strong relative w-full max-w-lg rounded-3xl p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedFinalist(null)}
                aria-label="Tutup"
                className="absolute top-5 right-5 flex h-8 w-8 items-center justify-center rounded-full border border-white/80 bg-white/80 text-[#1C1917]"
              >
                <X className="h-4 w-4" />
              </button>

              {voteSuccess ? (
                <div className="py-6 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#8B1E24]/10 text-[#8B1E24]">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-serif text-2xl font-bold text-[#1C1917]">
                    Terima Kasih atas Dukungan Anda!
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#57534E]">
                    Sebanyak <strong>{selectedPkg.votes} Vote</strong> telah
                    ditambahkan untuk{" "}
                    <strong>
                      {selectedFinalist.category} {selectedFinalist.number} —{" "}
                      {selectedFinalist.name}
                    </strong>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedFinalist(null)}
                    className="mt-6 rounded-full bg-[#1C1917] px-6 py-2.5 text-xs font-semibold text-white"
                  >
                    Tutup
                  </button>
                </div>
              ) : (
                <form onSubmit={handleConfirmVote}>
                  <div className="flex items-center gap-4">
                    <EditorialPortrait
                      initials={selectedFinalist.number}
                      gender={
                        selectedFinalist.category === "Koko" ? "koko" : "cici"
                      }
                      accentColor={
                        selectedFinalist.category === "Koko"
                          ? "#8B1E24"
                          : "#C59B27"
                      }
                      className="h-20 w-16 shrink-0"
                    />
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#8B1E24]/10 px-3 py-0.5 text-xs font-bold text-[#8B1E24]">
                        <Sparkles className="h-3 w-3" />
                        {selectedFinalist.category} {selectedFinalist.number}
                      </span>
                      <h2 className="mt-1.5 font-serif text-2xl font-bold text-[#1C1917]">
                        {selectedFinalist.name}
                      </h2>
                      <p className="text-xs text-[#57534E]">
                        {selectedFinalist.domicile} • Usia{" "}
                        {selectedFinalist.age} tahun
                      </p>
                    </div>
                  </div>

                  <div className="mt-5">
                    <label className="mb-2 block text-xs font-bold tracking-wider text-[#1C1917] uppercase">
                      Pilih Paket Dukungan
                    </label>
                    <div className="grid grid-cols-2 gap-2.5">
                      {VOTE_PACKAGES.map((pkg) => {
                        const active = pkg.id === selectedPackageId;
                        return (
                          <button
                            key={pkg.id}
                            type="button"
                            onClick={() => setSelectedPackageId(pkg.id)}
                            className={`rounded-2xl border p-3 text-left transition-all ${
                              active
                                ? "border-[#8B1E24] bg-white/90 ring-1 ring-[#8B1E24]/30"
                                : "border-white/80 bg-white/55 hover:bg-white/80"
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-serif text-base font-bold text-[#1C1917]">
                                {pkg.label}
                              </span>
                              <span className="rounded-full bg-[#C59B27]/15 px-2 py-0.5 text-[10px] font-semibold text-[#9A7616]">
                                {pkg.badge}
                              </span>
                            </div>
                            <p className="mt-1 text-xs font-semibold text-[#8B1E24]">
                              {pkg.priceLabel}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-5 space-y-3">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#1C1917]">
                        Nama Pemilih *
                      </label>
                      <input
                        type="text"
                        required
                        value={voterName}
                        onChange={(e) => setVoterName(e.target.value)}
                        placeholder="Nama lengkap Anda"
                        className="w-full rounded-2xl border border-white/80 bg-white/80 px-4 py-2.5 text-sm outline-none focus:border-[#C59B27]"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#1C1917]">
                        Email (untuk Bukti Vote) *
                      </label>
                      <input
                        type="email"
                        required
                        value={voterEmail}
                        onChange={(e) => setVoterEmail(e.target.value)}
                        placeholder="email@anda.com"
                        className="w-full rounded-2xl border border-white/80 bg-white/80 px-4 py-2.5 text-sm outline-none focus:border-[#C59B27]"
                      />
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-2 text-[11px] text-[#57534E]">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-[#C59B27]" />
                    <span>
                      Simulasi pembayaran siap dihubungkan dengan payment
                      gateway &amp; database real-time.
                    </span>
                  </div>

                  <button
                    type="submit"
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#8B1E24] to-[#A62930] px-6 py-3 text-xs font-semibold text-white shadow-md ring-1 ring-[#C59B27]/40"
                  >
                    <Heart className="h-4 w-4" />
                    Konfirmasi {selectedPkg.label} ({selectedPkg.priceLabel})
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
