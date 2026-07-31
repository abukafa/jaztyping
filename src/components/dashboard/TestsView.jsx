"use client";
import React, { useState } from "react";
import {
  TrophyIcon,
  ClockIcon,
  PlayIcon,
  CheckCircleIcon,
} from "../common/Icons";

export default function TestsView({ onStartTest = () => {} }) {
  const [selectedDuration, setSelectedDuration] = useState("1min");

  const tests = [
    {
      id: "1min",
      title: "1-Minute Typing Test",
      duration: "1 Menit",
      description:
        "Tes cepat untuk menilai kecepatan (WPM) dan akurasi ketikanmu dalam waktu singkat.",
      badge: "Best for Beginners",
      color: "from-blue-500 to-sky-600",
    },
    {
      id: "3min",
      title: "3-Minute Typing Test",
      duration: "3 Menit",
      description:
        "Tes standar yang digunakan sekolah dan perusahaan untuk mengukur stabilitas mengetik.",
      badge: "Most Popular",
      color: "from-emerald-500 to-green-600",
    },
    {
      id: "5min",
      title: "5-Minute Typing Test",
      duration: "5 Menit",
      description:
        "Tes daya tahan ketikan untuk evaluasi ketahanan jangka panjang dan akurasi puncak.",
      badge: "Advanced",
      color: "from-purple-500 to-indigo-600",
    },
  ];

  const certificates = [
    {
      name: "Sertifikat Pemula (Bronze)",
      req: "25 WPM • 90% Accuracy",
      icon: TrophyIcon,
      earned: true,
    },
    {
      name: "Sertifikat Mahir (Silver)",
      req: "40 WPM • 95% Accuracy",
      icon: TrophyIcon,
      earned: true,
    },
    {
      name: "Sertifikat Master (Gold)",
      req: "60 WPM • 98% Accuracy",
      icon: TrophyIcon,
      earned: false,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Banner */}
      <div className="bg-gradient-to-r from-[#1a9cdf] to-[#1279ad] text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-black">
            Timed Typing Tests
          </h2>
          <p className="text-sky-100 max-w-xl text-sm sm:text-base">
            Uji kemampuan mengetikmu dengan tes standar bersertifikat
            jaz-typing. Dapatkan WPM dan akurasi terbaikmu sekarang!
          </p>
        </div>
        <div className="bg-white/10 backdrop-blur p-4 rounded-2xl border border-white/20 text-center min-w-[160px]">
          <div className="text-xs font-bold text-sky-100 uppercase">
            Rekor Terbaik
          </div>
          <div className="text-3xl font-black text-yellow-300">42 WPM</div>
          <div className="text-xs text-sky-100">97% Accuracy</div>
        </div>
      </div>

      {/* Test Durations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {tests.map((t) => (
          <div
            key={t.id}
            className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-md border border-slate-200 dark:border-slate-700 flex flex-col justify-between hover:shadow-xl transition-all"
          >
            <div>
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs font-black bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-300 px-2.5 py-1 rounded-full">
                  {t.badge}
                </span>
                <span className="text-xs text-slate-400 flex items-center gap-1 font-semibold">
                  <ClockIcon className="w-4 h-4 text-slate-400 inline" />{" "}
                  {t.duration}
                </span>
              </div>

              <h3 className="text-xl font-extrabold text-slate-800 dark:text-white mb-2">
                {t.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {t.description}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onStartTest(t.id)}
              className="mt-6 w-full bg-[#ffc83b] hover:bg-[#e8ab1a] text-slate-900 font-extrabold py-3 px-4 rounded-2xl shadow-md transition-all flex items-center justify-center gap-2"
            >
              <PlayIcon className="w-4 h-4" />
              <span>Mulai Tes {t.duration}</span>
            </button>
          </div>
        ))}
      </div>

      {/* Certification Section */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 shadow-md border border-slate-200 dark:border-slate-700 space-y-6">
        <h3 className="text-xl font-extrabold text-slate-800 dark:text-white">
          🏅 Sertifikat Kompetensi jaz-typing
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {certificates.map((cert, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-2xl border flex items-center justify-between gap-4 ${
                cert.earned
                  ? "bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-800"
                  : "bg-slate-50 dark:bg-slate-700/40 border-slate-200 dark:border-slate-600 opacity-70"
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`p-3 rounded-xl ${cert.earned ? "bg-amber-100 text-amber-600" : "bg-slate-200 text-slate-400"}`}
                >
                  <cert.icon className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-bold text-sm text-slate-800 dark:text-white">
                    {cert.name}
                  </div>
                  <div className="text-xs text-slate-500">{cert.req}</div>
                </div>
              </div>

              {cert.earned ? (
                <CheckCircleIcon className="w-6 h-6 text-emerald-500 flex-shrink-0" />
              ) : (
                <span className="text-xs font-semibold text-slate-400">
                  Terkunci
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
