"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  Calendar,
  Sparkles,
  Upload,
  Bell,
  ArrowRight,
  ArrowLeft,
  SlidersHorizontal,
  ShieldCheck,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/siteConfig";

const SELECTION_STAGES = [
  {
    step: "01",
    title: "Pendaftaran Online",
    date: "1 April – 15 Juni",
    desc: "Pengisian formulir daring, pengumpulan portofolio prestasi, serta dokumen persyaratan.",
  },
  {
    step: "02",
    title: "Audisi & Wawancara",
    date: "Minggu ke-3 Juni",
    desc: "Seleksi wawasan pariwisata Jakarta, budaya Tionghoa, kepribadian, dan kemampuan komunikasi.",
  },
  {
    step: "03",
    title: "Karantina Finalis",
    date: "Juli",
    desc: "Pembekalan intensif public speaking, etiket, sejarah Pecinan, bakat, dan aksi sosial.",
  },
  {
    step: "04",
    title: "Malam Grand Final",
    date: "Akhir Juli",
    desc: "Penobatan Koko & Cici Jakarta terpilih sebagai duta resmi DKI Jakarta.",
  },
];

const REQUIREMENTS = [
  "Warga Negara Indonesia (WNI) & berdomisili di Jabodetabek",
  "Berusia 18 – 25 tahun pada saat pendaftaran",
  "Belum pernah menikah dan berpenampilan menarik serta berkepribadian baik",
  "Memiliki minat tinggi pada pariwisata, aksi sosial, dan budaya Tionghoa",
  "Mampu berkomunikasi dengan baik (menguasai Bahasa Indonesia, Inggris/Mandarin menjadi nilai tambah)",
  "Berkomitmen mengikuti seluruh rangkaian karantina hingga masa tugas duta",
];

function getCountdownToTarget(targetIso: string) {
  const now = new Date();
  const target = new Date(targetIso);
  const diff = Math.max(0, target.getTime() - now.getTime());

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, targetYear: target.getFullYear() };
}

export default function PendaftaranPage() {
  const [isRegistrationOpen, setIsRegistrationOpen] = useState(
    SITE_CONFIG.isRegistrationOpen
  );

  const [formStep, setFormStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    whatsapp: "",
    birthDate: "",
    domicile: "Jakarta Barat",
    education: "",
    institution: "",
    talent: "",
    achievements: "",
    motivation: "",
    photoName: "",
  });
  const [formError, setFormError] = useState("");
  const [submittedOpen, setSubmittedOpen] = useState(false);

  const [notifyContact, setNotifyContact] = useState("");
  const [notifySubmitted, setNotifySubmitted] = useState(false);
  const [countdown, setCountdown] = useState(() =>
    getCountdownToTarget(SITE_CONFIG.nextRegistrationOpenDate)
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(getCountdownToTarget(SITE_CONFIG.nextRegistrationOpenDate));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleNextStep = () => {
    setFormError("");
    if (formStep === 1) {
      if (
        !formData.fullName.trim() ||
        !formData.email.trim() ||
        !formData.whatsapp.trim()
      ) {
        setFormError(
          "Mohon lengkapi Nama Lengkap, Email, dan Nomor WhatsApp."
        );
        return;
      }
    } else if (formStep === 2) {
      if (!formData.education.trim() || !formData.institution.trim()) {
        setFormError(
          "Mohon lengkapi Pendidikan/Pekerjaan dan Institusi Anda."
        );
        return;
      }
    } else if (formStep === 3) {
      if (!formData.talent.trim() || !formData.motivation.trim()) {
        setFormError("Mohon isi Bakat Unggulan dan Motivasi Anda.");
        return;
      }
    }
    setFormStep((s) => Math.min(4, s + 1));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedOpen(true);
  };

  const handleNotifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!notifyContact.trim()) return;
    setNotifySubmitted(true);
  };

  return (
    <div className="px-4 py-12 sm:px-6 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex justify-end">
          <div className="glass-surface-strong inline-flex flex-wrap items-center gap-2 rounded-2xl px-4 py-2 text-xs">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#8B1E24]" />
            <span className="font-semibold text-[#57534E]">
              Pratinjau Status Musiman:
            </span>
            <div className="flex rounded-full bg-white/70 p-0.5">
              <button
                type="button"
                onClick={() => setIsRegistrationOpen(true)}
                className={`rounded-full px-3 py-1 font-semibold transition-all ${
                  isRegistrationOpen
                    ? "bg-[#8B1E24] text-white shadow-sm"
                    : "text-[#57534E]"
                }`}
              >
                Dibuka (Apr–Jun)
              </button>
              <button
                type="button"
                onClick={() => setIsRegistrationOpen(false)}
                className={`rounded-full px-3 py-1 font-semibold transition-all ${
                  !isRegistrationOpen
                    ? "bg-[#1C1917] text-white shadow-sm"
                    : "text-[#57534E]"
                }`}
              >
                Ditutup (Jul–Mar)
              </button>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="text-xs font-bold tracking-[0.2em] text-[#8B1E24] uppercase">
            Pemilihan Duta Daerah
          </span>
          <h1 className="mt-3 font-serif text-4xl font-bold text-[#1C1917] sm:text-5xl">
            Pendaftaran Koko Cici Jakarta
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#57534E] sm:text-base">
            Panggilan bagi generasi muda DKI Jakarta untuk menjadi representasi
            pariwisata, sosial, dan budaya Tionghoa.
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {isRegistrationOpen ? (
            <motion.div
              key="state-open"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.35 }}
              className="mt-12 space-y-12"
            >
              <div>
                <h2 className="text-center font-serif text-2xl font-bold text-[#1C1917] sm:text-3xl">
                  Alur &amp; Tahapan Seleksi
                </h2>
                <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {SELECTION_STAGES.map((stage) => (
                    <div
                      key={stage.step}
                      className="glass-surface-interactive rounded-3xl p-6"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-serif text-3xl font-bold text-[#8B1E24]">
                          {stage.step}
                        </span>
                        <span className="rounded-full bg-[#C59B27]/15 px-3 py-1 text-[11px] font-semibold text-[#9A7616]">
                          {stage.date}
                        </span>
                      </div>
                      <h3 className="mt-4 font-serif text-xl font-bold text-[#1C1917]">
                        {stage.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#57534E]">
                        {stage.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
                <div className="glass-surface rounded-3xl p-7 sm:p-8 lg:col-span-5">
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck className="h-5 w-5 text-[#8B1E24]" />
                    <h2 className="font-serif text-2xl font-bold text-[#1C1917]">
                      Persyaratan Umum
                    </h2>
                  </div>
                  <p className="mt-2 text-xs text-[#57534E]">
                    Pastikan seluruh kriteria berikut terpenuhi sebelum
                    mengirimkan formulir pendaftaran.
                  </p>
                  <ul className="mt-6 space-y-3.5">
                    {REQUIREMENTS.map((req, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 rounded-2xl border border-white/80 bg-white/55 p-3.5 text-xs leading-relaxed text-[#1C1917]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8B1E24]" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="glass-surface-strong rounded-3xl p-7 sm:p-9 lg:col-span-7">
                  {submittedOpen ? (
                    <div className="py-10 text-center">
                      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#8B1E24]/10 text-[#8B1E24]">
                        <Sparkles className="h-7 w-7" />
                      </div>
                      <h3 className="mt-4 font-serif text-3xl font-bold text-[#1C1917]">
                        Pendaftaran Berhasil Dikirim!
                      </h3>
                      <p className="mx-auto mt-3 max-w-md text-sm text-[#57534E]">
                        Terima kasih,{" "}
                        <strong className="text-[#1C1917]">
                          {formData.fullName}
                        </strong>
                        . Tim panitia akan memverifikasi berkas Anda dan
                        mengirimkan jadwal audisi melalui email &amp; WhatsApp.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmittedOpen(false);
                          setFormStep(1);
                        }}
                        className="mt-6 rounded-full bg-[#1C1917] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#8B1E24]"
                      >
                        Kirim Pendaftaran Lain
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleFormSubmit}>
                      <div className="flex items-center justify-between border-b border-[#1C1917]/10 pb-5">
                        <div>
                          <span className="text-xs font-bold tracking-wider text-[#8B1E24] uppercase">
                            Langkah {formStep} dari 4
                          </span>
                          <h2 className="mt-1 font-serif text-2xl font-bold text-[#1C1917]">
                            {formStep === 1 && "Data Diri Calon Peserta"}
                            {formStep === 2 && "Pendidikan & Pekerjaan"}
                            {formStep === 3 && "Prestasi & Bakat"}
                            {formStep === 4 && "Unggah Foto & Konfirmasi"}
                          </h2>
                        </div>
                        <div className="flex gap-1.5">
                          {[1, 2, 3, 4].map((s) => (
                            <span
                              key={s}
                              className={`h-2 w-6 rounded-full transition-all ${
                                s <= formStep
                                  ? "bg-[#8B1E24]"
                                  : "bg-[#1C1917]/15"
                              }`}
                            />
                          ))}
                        </div>
                      </div>

                      {formError && (
                        <div className="mt-4 rounded-xl border border-[#8B1E24]/30 bg-[#8B1E24]/10 px-4 py-2.5 text-xs font-medium text-[#8B1E24]">
                          {formError}
                        </div>
                      )}

                      <div className="mt-6 space-y-4">
                        {formStep === 1 && (
                          <>
                            <div>
                              <label className="mb-1.5 block text-xs font-semibold text-[#1C1917]">
                                Nama Lengkap *
                              </label>
                              <input
                                type="text"
                                value={formData.fullName}
                                onChange={(e) =>
                                  setFormData({
                                    ...formData,
                                    fullName: e.target.value,
                                  })
                                }
                                placeholder="Contoh: Clarissa Tanoto"
                                className="w-full rounded-2xl border border-white/80 bg-white/75 px-4 py-3 text-sm outline-none focus:border-[#C59B27]"
                              />
                            </div>
                            <div className="grid gap-4 sm:grid-cols-2">
                              <div>
                                <label className="mb-1.5 block text-xs font-semibold text-[#1C1917]">
                                  Email Aktif *
                                </label>
                                <input
                                  type="email"
                                  value={formData.email}
                                  onChange={(e) =>
                                    setFormData({
                                      ...formData,
                                      email: e.target.value,
                                    })
                                  }
                                  placeholder="nama@email.com"
                                  className="w-full rounded-2xl border border-white/80 bg-white/75 px-4 py-3 text-sm outline-none focus:border-[#C59B27]"
                                />
                              </div>
                              <div>
                                <label className="mb-1.5 block text-xs font-semibold text-[#1C1917]">
                                  Nomor WhatsApp *
                                </label>
                                <input
                                  type="tel"
                                  value={formData.whatsapp}
                                  onChange={(e) =>
                                    setFormData({
                                      ...formData,
                                      whatsapp: e.target.value,
                                    })
                                  }
                                  placeholder="0812xxxxxxxx"
                                  className="w-full rounded-2xl border border-white/80 bg-white/75 px-4 py-3 text-sm outline-none focus:border-[#C59B27]"
                                />
                              </div>
                            </div>
                            <div className="grid gap-4 sm:grid-cols-2">
                              <div>
                                <label className="mb-1.5 block text-xs font-semibold text-[#1C1917]">
                                  Tanggal Lahir
                                </label>
                                <input
                                  type="date"
                                  value={formData.birthDate}
                                  onChange={(e) =>
                                    setFormData({
                                      ...formData,
                                      birthDate: e.target.value,
                                    })
                                  }
                                  className="w-full rounded-2xl border border-white/80 bg-white/75 px-4 py-3 text-sm outline-none focus:border-[#C59B27]"
                                />
                              </div>
                              <div>
                                <label className="mb-1.5 block text-xs font-semibold text-[#1C1917]">
                                  Wilayah Domisili
                                </label>
                                <select
                                  value={formData.domicile}
                                  onChange={(e) =>
                                    setFormData({
                                      ...formData,
                                      domicile: e.target.value,
                                    })
                                  }
                                  className="w-full rounded-2xl border border-white/80 bg-white/75 px-4 py-3 text-sm outline-none focus:border-[#C59B27]"
                                >
                                  <option>Jakarta Barat</option>
                                  <option>Jakarta Pusat</option>
                                  <option>Jakarta Utara</option>
                                  <option>Jakarta Selatan</option>
                                  <option>Jakarta Timur</option>
                                  <option>Bodetabek</option>
                                </select>
                              </div>
                            </div>
                          </>
                        )}

                        {formStep === 2 && (
                          <>
                            <div>
                              <label className="mb-1.5 block text-xs font-semibold text-[#1C1917]">
                                Pendidikan Terakhir / Pekerjaan Saat Ini *
                              </label>
                              <input
                                type="text"
                                value={formData.education}
                                onChange={(e) =>
                                  setFormData({
                                    ...formData,
                                    education: e.target.value,
                                  })
                                }
                                placeholder="Contoh: S1 Ilmu Komunikasi / Brand Strategist"
                                className="w-full rounded-2xl border border-white/80 bg-white/75 px-4 py-3 text-sm outline-none focus:border-[#C59B27]"
                              />
                            </div>
                            <div>
                              <label className="mb-1.5 block text-xs font-semibold text-[#1C1917]">
                                Universitas / Perusahaan *
                              </label>
                              <input
                                type="text"
                                value={formData.institution}
                                onChange={(e) =>
                                  setFormData({
                                    ...formData,
                                    institution: e.target.value,
                                  })
                                }
                                placeholder="Contoh: Universitas Indonesia"
                                className="w-full rounded-2xl border border-white/80 bg-white/75 px-4 py-3 text-sm outline-none focus:border-[#C59B27]"
                              />
                            </div>
                          </>
                        )}

                        {formStep === 3 && (
                          <>
                            <div>
                              <label className="mb-1.5 block text-xs font-semibold text-[#1C1917]">
                                Bakat &amp; Keahlian Khusus *
                              </label>
                              <input
                                type="text"
                                value={formData.talent}
                                onChange={(e) =>
                                  setFormData({
                                    ...formData,
                                    talent: e.target.value,
                                  })
                                }
                                placeholder="Contoh: Tari Tradisional, Guzheng, Public Speaking"
                                className="w-full rounded-2xl border border-white/80 bg-white/75 px-4 py-3 text-sm outline-none focus:border-[#C59B27]"
                              />
                            </div>
                            <div>
                              <label className="mb-1.5 block text-xs font-semibold text-[#1C1917]">
                                Prestasi / Pengalaman Organisasi
                              </label>
                              <input
                                type="text"
                                value={formData.achievements}
                                onChange={(e) =>
                                  setFormData({
                                    ...formData,
                                    achievements: e.target.value,
                                  })
                                }
                                placeholder="Tuliskan pencapaian yang pernah diraih"
                                className="w-full rounded-2xl border border-white/80 bg-white/75 px-4 py-3 text-sm outline-none focus:border-[#C59B27]"
                              />
                            </div>
                            <div>
                              <label className="mb-1.5 block text-xs font-semibold text-[#1C1917]">
                                Motivasi Menjadi Koko / Cici Jakarta *
                              </label>
                              <textarea
                                rows={3}
                                value={formData.motivation}
                                onChange={(e) =>
                                  setFormData({
                                    ...formData,
                                    motivation: e.target.value,
                                  })
                                }
                                placeholder="Ceritakan kontribusi yang ingin Anda bawa..."
                                className="w-full rounded-2xl border border-white/80 bg-white/75 px-4 py-3 text-sm outline-none focus:border-[#C59B27]"
                              />
                            </div>
                          </>
                        )}

                        {formStep === 4 && (
                          <div className="space-y-4">
                            <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#C59B27]/45 bg-white/55 p-8 text-center transition-colors hover:bg-white/80">
                              <Upload className="h-8 w-8 text-[#8B1E24]" />
                              <span className="mt-3 text-sm font-semibold text-[#1C1917]">
                                {formData.photoName
                                  ? `Terpilih: ${formData.photoName}`
                                  : "Unggah Pas Foto Close-Up & Full Body (JPG/PDF)"}
                              </span>
                              <span className="mt-1 text-xs text-[#57534E]">
                                Maksimal 5MB • Latar belakang rapi
                              </span>
                              <input
                                type="file"
                                className="hidden"
                                onChange={(e) => {
                                  const file = e.target.files?.[0];
                                  if (file) {
                                    setFormData({
                                      ...formData,
                                      photoName: file.name,
                                    });
                                  }
                                }}
                              />
                            </label>

                            <div className="rounded-2xl border border-white/80 bg-white/60 p-4 text-xs text-[#57534E]">
                              <p className="font-semibold text-[#1C1917]">
                                Ringkasan Data:
                              </p>
                              <p className="mt-1">
                                {formData.fullName} • {formData.domicile} •{" "}
                                {formData.education}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="mt-8 flex items-center justify-between">
                        {formStep > 1 ? (
                          <button
                            type="button"
                            onClick={() => setFormStep((s) => s - 1)}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[#1C1917]/15 bg-white/75 px-5 py-2.5 text-xs font-semibold text-[#1C1917]"
                          >
                            <ArrowLeft className="h-3.5 w-3.5" />
                            Sebelumnya
                          </button>
                        ) : (
                          <div />
                        )}

                        {formStep < 4 ? (
                          <button
                            type="button"
                            onClick={handleNextStep}
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#8B1E24] px-6 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-[#75171C]"
                          >
                            Selanjutnya
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        ) : (
                          <button
                            type="submit"
                            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8B1E24] to-[#A62930] px-7 py-3 text-xs font-semibold text-white shadow-md ring-1 ring-[#C59B27]/40"
                          >
                            <Sparkles className="h-3.5 w-3.5 text-[#F6DFA0]" />
                            Kirim Pendaftaran
                          </button>
                        )}
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="state-closed"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.35 }}
              className="mx-auto mt-12 max-w-3xl"
            >
              <div className="glass-surface-strong relative overflow-hidden rounded-3xl p-8 text-center sm:p-12">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#8B1E24]/10 text-[#8B1E24]">
                  <Calendar className="h-6 w-6" />
                </div>

                <h2 className="mt-5 font-serif text-3xl font-bold text-[#1C1917] sm:text-4xl">
                  Pendaftaran Pemilihan Koko Cici Jakarta Saat Ini Ditutup
                </h2>
                <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#57534E]">
                  Periode pendaftaran resmi dibuka setiap tahun pada bulan{" "}
                  <strong className="text-[#8B1E24]">April hingga Juni</strong>.
                  Persiapkan dirimu untuk angkatan berikutnya!
                </p>

                <div className="mt-8">
                  <p className="text-xs font-bold tracking-widest text-[#9A7616] uppercase">
                    Menuju Pembukaan April {countdown.targetYear}
                  </p>
                  <div className="mt-4 grid grid-cols-4 gap-3 sm:mx-auto sm:max-w-md">
                    {[
                      { label: "Hari", value: countdown.days },
                      { label: "Jam", value: countdown.hours },
                      { label: "Menit", value: countdown.minutes },
                      { label: "Detik", value: countdown.seconds },
                    ].map((unit) => (
                      <div
                        key={unit.label}
                        className="rounded-2xl border border-white/80 bg-white/70 p-3 sm:p-4"
                      >
                        <div className="font-serif text-2xl font-bold text-[#8B1E24] sm:text-3xl">
                          {String(unit.value).padStart(2, "0")}
                        </div>
                        <div className="mt-1 text-[11px] font-medium text-[#57534E]">
                          {unit.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-10 border-t border-[#1C1917]/10 pt-8">
                  <h3 className="font-serif text-xl font-bold text-[#1C1917]">
                    Ingatkan Saya (Notify Me)
                  </h3>
                  <p className="mt-1 text-xs text-[#57534E]">
                    Daftarkan Email atau nomor WhatsApp Anda untuk mendapatkan
                    notifikasi saat pendaftaran dibuka.
                  </p>

                  {notifySubmitted ? (
                    <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#C59B27]/40 bg-white/80 px-5 py-2.5 text-xs font-semibold text-[#8B1E24]">
                      <CheckCircle2 className="h-4 w-4" />
                      <span>
                        Tercatat! Kami akan menghubungi {notifyContact} pada
                        April {countdown.targetYear}.
                      </span>
                    </div>
                  ) : (
                    <form
                      onSubmit={handleNotifySubmit}
                      className="mx-auto mt-5 flex max-w-md flex-col gap-3 sm:flex-row"
                    >
                      <input
                        type="text"
                        required
                        value={notifyContact}
                        onChange={(e) => setNotifyContact(e.target.value)}
                        placeholder="Email atau No. WhatsApp..."
                        className="flex-1 rounded-full border border-white/80 bg-white/80 px-5 py-3 text-sm text-[#1C1917] outline-none focus:border-[#C59B27]"
                      />
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#8B1E24] px-6 py-3 text-xs font-semibold text-white shadow-sm hover:bg-[#75171C]"
                      >
                        <Bell className="h-3.5 w-3.5" />
                        Ingatkan Saya
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
