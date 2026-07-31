"use client";
import React, { useState, useEffect } from "react";
import {
  TrophyIcon,
  ClockIcon,
  PlayIcon,
  CheckCircleIcon,
} from "../common/Icons";
import TypingTestView from "./TypingTestView";

export default function TestsView({ onStartTest = () => {} }) {
  const [activeTestDuration, setActiveTestDuration] = useState(null);
  const [bestStats, setBestStats] = useState({
    wpm: 0,
    accuracy: 0,
  });
  const [testRecords, setTestRecords] = useState({
    "1min": null,
    "3min": null,
    "5min": null,
  });

  const loadBestStats = () => {
    try {
      // First check official test records per duration
      const recordsRaw = localStorage.getItem("jaz_typing_test_records");
      let topWpm = 0;
      let topAcc = 0;
      const bestByDuration = { "1min": null, "3min": null, "5min": null };

      if (recordsRaw) {
        const records = JSON.parse(recordsRaw);
        records.forEach((r) => {
          const dur = r.duration || "1min";
          if (!bestByDuration[dur] || r.wpm > (bestByDuration[dur]?.wpm || 0)) {
            bestByDuration[dur] = r;
          }
          if (r.wpm > topWpm) {
            topWpm = r.wpm;
            topAcc = r.accuracy || 0;
          }
        });
      }

      // Also check global general stats if test records don't have higher
      const statsRaw = localStorage.getItem("jaz_typing_stats");
      if (statsRaw) {
        const globalStats = JSON.parse(statsRaw);
        const wpmNum = parseInt(globalStats.wpm || "0", 10) || 0;
        const accNum = parseInt(globalStats.accuracy || "0", 10) || 0;
        if (wpmNum > topWpm) {
          topWpm = wpmNum;
          topAcc = accNum;
        }
      }

      setTestRecords(bestByDuration);
      setBestStats({ wpm: topWpm, accuracy: topAcc });
    } catch (e) {
      console.error("Error loading best test stats:", e);
    }
  };

  useEffect(() => {
    loadBestStats();
    const handleUpdate = () => loadBestStats();
    window.addEventListener("jaz_typing_progress_updated", handleUpdate);
    return () => {
      window.removeEventListener("jaz_typing_progress_updated", handleUpdate);
    };
  }, []);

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

  const getCertificateInfo = (dur, label) => {
    const rec = testRecords[dur];
    let earned = false;
    let grade = null;
    let wpmVal = 0;
    let accVal = 0;

    if (rec && rec.wpm >= 25 && rec.accuracy >= 90) {
      earned = true;
      wpmVal = rec.wpm;
      accVal = rec.accuracy;
      grade = rec.certificate || "Sertifikat Pemula (Bronze)";
    } else if (
      dur === "1min" &&
      bestStats.wpm >= 25 &&
      bestStats.accuracy >= 90
    ) {
      // Fallback for 1-minute if user has high score from general practice
      earned = true;
      wpmVal = bestStats.wpm;
      accVal = bestStats.accuracy;
      if (wpmVal >= 60 && accVal >= 98) {
        grade = "Sertifikat Master (Gold)";
      } else if (wpmVal >= 40 && accVal >= 95) {
        grade = "Sertifikat Mahir (Silver)";
      } else {
        grade = "Sertifikat Pemula (Bronze)";
      }
    }

    return {
      id: dur,
      name: `Sertifikat Kompetensi ${label}`,
      grade: earned ? grade : "Belum Bersertifikat",
      req: earned
        ? `${grade} • ${wpmVal} WPM (${accVal}%)`
        : `Minimal 25 WPM • 90% Akurasi pada Tes ${label}`,
      icon: TrophyIcon,
      earned,
      wpmVal,
      accVal,
    };
  };

  const certificates = [
    getCertificateInfo("1min", "1 Menit"),
    getCertificateInfo("3min", "3 Menit"),
    getCertificateInfo("5min", "5 Menit"),
  ];

  // Render interactive test sub-page if a test mode is selected
  if (activeTestDuration) {
    return (
      <TypingTestView
        duration={activeTestDuration}
        onBack={() => {
          setActiveTestDuration(null);
          loadBestStats();
        }}
      />
    );
  }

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
          <div className="text-3xl font-black text-yellow-300">
            {bestStats.wpm} WPM
          </div>
          <div className="text-xs text-sky-100">
            {bestStats.accuracy}% Accuracy
          </div>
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
              onClick={() => setActiveTestDuration(t.id)}
              className="mt-6 w-full bg-[#ffc83b] hover:bg-[#e8ab1a] text-slate-900 font-extrabold py-3 px-4 rounded-2xl shadow-md transition-all flex items-center justify-center gap-2"
            >
              <PlayIcon className="w-4 h-4" />
              <span>Mulai Tes {t.duration}</span>
            </button>
          </div>
        ))}
      </div>

      {/* Synchronized Certification Section per Test Duration */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 shadow-md border border-slate-200 dark:border-slate-700 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-xl font-extrabold text-slate-800 dark:text-white">
              🏅 Sertifikat Kompetensi jaz-typing
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Setiap durasi ujian mengetik (1 Menit, 3 Menit, 5 Menit) memiliki sertifikat kompetensi mandiri.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {certificates.map((cert) => (
            <div
              key={cert.id}
              onClick={() => !cert.earned && setActiveTestDuration(cert.id)}
              className={`p-4 sm:p-5 rounded-2xl border flex flex-col justify-between gap-4 transition-all ${
                cert.earned
                  ? "bg-gradient-to-br from-emerald-50/70 to-yellow-50/30 dark:from-emerald-950/20 dark:to-slate-800 border-emerald-300 dark:border-emerald-700 shadow-sm"
                  : "bg-slate-50 dark:bg-slate-700/40 border-slate-200 dark:border-slate-600 opacity-80 hover:opacity-100 hover:border-blue-300 cursor-pointer"
              }`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`p-3 rounded-xl flex-shrink-0 ${
                    cert.earned
                      ? "bg-amber-400 text-slate-900 shadow-sm"
                      : "bg-slate-200 dark:bg-slate-600 text-slate-400"
                  }`}
                >
                  <cert.icon className="w-6 h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-extrabold text-sm text-slate-800 dark:text-white">
                    {cert.name}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                    {cert.req}
                  </div>

                  {cert.earned && (
                    <div className="mt-2.5">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-700">
                        🏆 {cert.grade}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200 dark:border-slate-700/60 flex items-center justify-between">
                {cert.earned ? (
                  <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    <CheckCircleIcon className="w-4 h-4 text-emerald-500" />
                    <span>Tersertifikasi</span>
                  </div>
                ) : (
                  <div className="flex items-center justify-between w-full text-xs font-semibold text-blue-600 dark:text-blue-400">
                    <span>Terkunci</span>
                    <span className="underline font-bold">Mulai Tes →</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
