"use client";
import React, { useState, useEffect } from "react";
import {
  SeedlingIcon,
  TrophyIcon,
  LightningIcon,
  TargetIcon,
  ClockIcon,
} from "../common/Icons";
import {
  CheckCircle2,
  Star,
  BarChart3,
  Activity,
  AlertCircle,
  Award,
  TrendingUp,
} from "lucide-react";
import {
  getAggregatedOfflineStats,
  getAllLessonProgress,
} from "../../lib/offlineProgress";
import { getAuthProfile } from "../../lib/authService";

export default function ProgressView() {
  const [stats, setStats] = useState({
    wpm: "0 wpm",
    accuracy: "0%",
    typingTime: "0m 00s",
    xpToGo: "1,000 xp to go",
    levelName: "Typing Seedling (1/5)",
    progressPercent: 0,
    totalLessonsCompleted: 0,
    totalXp: 0,
  });

  const [allProgress, setAllProgress] = useState({});
  const [errorKeys, setErrorKeys] = useState([]);
  const [user, setUser] = useState({
    name: "Abdul",
    email: "abdul.jaz@gmail.com",
    avatar: "",
    isGoogleAuth: true,
  });

  useEffect(() => {
    const refreshData = () => {
      setStats(getAggregatedOfflineStats());
      setAllProgress(getAllLessonProgress());
      setUser(getAuthProfile());
      try {
        const rawErrors = localStorage.getItem("jaz_typing_error_keys");
        setErrorKeys(rawErrors ? JSON.parse(rawErrors) : []);
      } catch (e) {
        setErrorKeys([]);
      }
    };

    refreshData();
    window.addEventListener("jaz_typing_progress_updated", refreshData);
    window.addEventListener("jaz_typing_auth_updated", refreshData);
    window.addEventListener("storage", refreshData);
    return () => {
      window.removeEventListener("jaz_typing_progress_updated", refreshData);
      window.removeEventListener("jaz_typing_auth_updated", refreshData);
      window.removeEventListener("storage", refreshData);
    };
  }, []);

  // Compute lesson statistics
  const totalCurriculumLessons = 80;
  const completedList = Object.values(allProgress).filter(
    (l) => l.status === "COMPLETED" || l.bestWpm > 0,
  );
  const completedCount = completedList.length;

  // Compute Star Distribution
  const stars3Count = completedList.filter((l) => l.stars === 3).length;
  const stars2Count = completedList.filter((l) => l.stars === 2).length;
  const stars1Count = completedList.filter((l) => l.stars === 1).length;

  // Extract WPM numeric value
  const wpmNum = parseInt(stats.wpm, 10) || 0;
  const accNum = parseInt(stats.accuracy, 10) || 0;

  // Helper to compute group progress, WPM and accuracy for a specific array of lesson IDs
  const getGroupStats = (lessonIds) => {
    let completed = 0;
    let maxWpm = 0;
    let maxAcc = 0;
    lessonIds.forEach((id) => {
      const p = allProgress[id];
      if (p && (p.status === "COMPLETED" || (p.bestWpm && p.bestWpm > 0))) {
        completed++;
        if (p.bestWpm > maxWpm) maxWpm = p.bestWpm;
        if (p.bestAcc > maxAcc) maxAcc = p.bestAcc;
      }
    });
    const isDone = completed >= lessonIds.length && lessonIds.length > 0;
    return {
      total: lessonIds.length,
      completed,
      isDone,
      wpm: maxWpm,
      acc: maxAcc,
    };
  };

  const keys1Stats = getGroupStats([
    "intro",
    "mouse_trackpad",
    "computer_parts",
    "typing_jfs",
    "typing_urk",
    "typing_dei",
    "typing_cgn",
  ]);

  const keys2Stats = getGroupStats([
    "keys2_tsl",
    "keys2_oba",
    "keys2_vhm",
    "keys2_wxsemi",
    "keys2_qyp",
    "keys2_zenter",
    "keys2_period",
    "keys2_rhyme",
    "keys2_freq",
    "keys2_vocab",
    "keys2_rev2",
    "keys2_pers",
    "keys2_assess",
  ]);

  const classicStats = getGroupStats([
    "cls_home_fj",
    "cls_home_dk",
    "cls_home_sl",
    "cls_home_gh",
    "cls_home_all_rev",
    "cls_top_ru",
    "cls_top_ei",
    "cls_top_wo",
    "cls_top_qp",
    "cls_top_all_rev",
    "cls_bot_vm",
    "cls_bot_bn",
    "cls_bot_ccomma",
    "cls_bot_xz",
    "cls_bot_all_rev",
    "cls_all_shift",
    "cls_all_master_rev",
  ]);

  const advancedStats = getGroupStats([
    "adv_home_1",
    "adv_home_2",
    "adv_home_3",
    "adv_home_rev",
    "adv_top_1",
    "adv_top_2",
    "adv_top_3",
    "adv_top_4",
    "adv_top_rev",
    "adv_bot_1",
    "adv_bot_2",
    "adv_bot_rev",
    "adv_all_1",
    "adv_all_2",
    "adv_all_rev",
  ]);

  const persStats = getGroupStats(["keys2_pers", "keys2_assess"]);

  // Dynamic Badges evaluated strictly against real group lesson completion data & WPM/Accuracy
  const badges = [
    {
      title: "Basic Lessons Graduate",
      desc: "Menyelesaikan seluruh 7 pelajaran pengenalan & dasar tombol di The Keys - Part 1",
      earned: keys1Stats.isDone,
      statusText: keys1Stats.isDone ? "(7/7)" : `${keys1Stats.completed} / 7`,
      wpm: keys1Stats.wpm,
      acc: keys1Stats.acc,
    },
    {
      title: "Intermediate Keys Master",
      desc: "Menyelesaikan seluruh 13 pelajaran kombinasi kata & simbol di The Keys - Part 2",
      earned: keys2Stats.isDone,
      statusText: keys2Stats.isDone
        ? "(13/13)"
        : `${keys2Stats.completed} / 13`,
      wpm: keys2Stats.wpm,
      acc: keys2Stats.acc,
    },
    {
      title: "Classic Row Specialist",
      desc: "Menyelesaikan seluruh 17 pelajaran Home Row, Top Row, Bottom Row & All Keys",
      earned: classicStats.isDone,
      statusText: classicStats.isDone
        ? "(17/17)"
        : `${classicStats.completed} / 17`,
      wpm: classicStats.wpm,
      acc: classicStats.acc,
    },
    {
      title: "Advanced Pioneer",
      desc: "Menyelesaikan seluruh 15 tantangan kecepatan dan ketepatan Advanced Lessons",
      earned: advancedStats.isDone,
      statusText: advancedStats.isDone
        ? "(15/15)"
        : `${advancedStats.completed} / 15`,
      wpm: advancedStats.wpm,
      acc: advancedStats.acc,
    },
    {
      title: "Personalized Practice Master",
      desc: "Menyelesaikan latihan adaptif Personalized Practice & Assessment mengetik",
      earned: persStats.isDone,
      statusText: persStats.isDone ? "(2/2)" : `${persStats.completed} / 2`,
      wpm: persStats.wpm,
      acc: persStats.acc,
    },
    {
      title: "Speed Demon (50+ WPM Elite)",
      desc: "Mencapai rekor kecepatan rata-rata minimal 50 WPM dengan akurasi 95%",
      earned: wpmNum >= 50 && accNum >= 95,
      statusText: wpmNum >= 50 && accNum >= 95 ? "Selesai" : `Target: 50`,
      wpm: wpmNum,
      acc: accNum,
    },
  ];

  const earnedBadgesCount = badges.filter((b) => b.earned).length;

  // Recent completed lessons for the WPM/Accuracy Chart
  const chartLessons =
    completedList.length > 0
      ? completedList.slice(-7)
      : [
          { lessonId: "Belum Ada", bestWpm: 0, bestAccuracy: 0 },
          { lessonId: "-", bestWpm: 0, bestAccuracy: 0 },
          { lessonId: "-", bestWpm: 0, bestAccuracy: 0 },
        ];

  const maxChartWpm = Math.max(50, ...chartLessons.map((l) => l.bestWpm || 0));

  return (
    <div className="space-y-8">
      {/* Student Profile & Summary Header Card */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-200 dark:border-slate-700 flex flex-col lg:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4 flex-1">
          {user.avatar && user.isLoggedIn ? (
            <img
              src={user.avatar}
              alt={user.name}
              className="w-20 h-20 rounded-full object-cover border-4 border-emerald-400 shadow-lg flex-shrink-0"
            />
          ) : (
            <div className="w-20 h-20 rounded-full bg-gradient-to-b from-sky-100 to-emerald-100 dark:from-slate-700 dark:to-slate-700 border-4 border-emerald-400 flex items-center justify-center shadow-lg flex-shrink-0">
              <SeedlingIcon className="w-14 h-14" />
            </div>
          )}
          <div>
            <h2 className="text-2xl font-black text-slate-800 dark:text-white">
              {user.name}
            </h2>
            <div className="text-sm font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">
              {stats.levelName}
            </div>
            <div className="text-xs text-slate-400 mt-1">{stats.xpToGo}</div>
          </div>
        </div>

        {/* Top Metric Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full lg:w-auto">
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-700/60 border border-slate-200 dark:border-slate-600 text-center min-w-[110px]">
            <div className="text-xs text-slate-400 font-semibold">
              Total Selesai
            </div>
            <div className="text-xl sm:text-2xl font-black text-blue-600 dark:text-blue-400 mt-0.5">
              {completedCount} / {totalCurriculumLessons}
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-700/60 border border-slate-200 dark:border-slate-600 text-center min-w-[110px]">
            <div className="text-xs text-slate-400 font-semibold">
              Total Waktu
            </div>
            <div className="text-xl sm:text-2xl font-black text-green-600 dark:text-green-400 mt-0.5">
              {stats.typingTime}
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-700/60 border border-slate-200 dark:border-slate-600 text-center min-w-[110px]">
            <div className="text-xs text-slate-400 font-semibold">Total XP</div>
            <div className="text-xl sm:text-2xl font-black text-amber-500 mt-0.5">
              {stats.totalXp.toLocaleString()}
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-700/60 border border-slate-200 dark:border-slate-600 text-center min-w-[110px]">
            <div className="text-xs text-slate-400 font-semibold">Lencana</div>
            <div className="text-xl sm:text-2xl font-black text-purple-600 dark:text-purple-400 mt-0.5">
              {earnedBadgesCount} / {badges.length}
            </div>
          </div>
        </div>
      </div>

      {/* CHART 1: Speed (WPM) & Accuracy Across Completed Lessons */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 shadow-md border border-slate-200 dark:border-slate-700 space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl">
              <BarChart3 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-slate-800 dark:text-white">
                Grafik Kecepatan (WPM) & Akurasi
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Riwayat pencapaian kecepatan dan ketepatan pada pelajaran yang
                telah dikerjakan.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-xs font-bold">
            <span className="flex items-center gap-1.5 text-blue-600 dark:text-blue-400">
              <span className="w-3 h-3 rounded-full bg-blue-500 inline-block" />{" "}
              WPM ({stats.wpm})
            </span>
            <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
              <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" />{" "}
              Akurasi ({stats.accuracy})
            </span>
          </div>
        </div>

        {/* Dynamic Bar Chart Component */}
        <div className="h-56 flex items-end justify-between gap-2 sm:gap-6 pt-6 border-b border-slate-200 dark:border-slate-700 pb-3 overflow-x-auto">
          {completedCount === 0 ? (
            <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 text-sm font-semibold">
              <span>
                Belum ada data latihan. Mulai kerjakan lesson pertama untuk
                menampilkan grafik!
              </span>
            </div>
          ) : (
            chartLessons.map((item, idx) => {
              const wpmVal = item.bestWpm || 0;
              const accVal = item.bestAccuracy || 0;
              const barHeightPercent = Math.max(
                8,
                Math.round((wpmVal / maxChartWpm) * 100),
              );
              const accHeightPercent = Math.max(8, accVal);

              return (
                <div
                  key={idx}
                  className="flex-1 flex flex-col items-center gap-2 min-w-[50px]"
                >
                  <div className="w-full flex justify-center items-end h-40 gap-1.5">
                    {/* WPM Bar */}
                    <div
                      className="w-5 sm:w-8 bg-gradient-to-t from-blue-600 to-sky-400 rounded-t-lg transition-all relative group"
                      style={{ height: `${barHeightPercent}%` }}
                    >
                      <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] font-bold px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10">
                        {wpmVal} WPM
                      </div>
                    </div>

                    {/* Accuracy Bar */}
                    <div
                      className="w-5 sm:w-8 bg-gradient-to-t from-emerald-600 to-green-400 rounded-t-lg transition-all relative group"
                      style={{ height: `${accHeightPercent * 0.9}%` }}
                    >
                      <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] font-bold px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10">
                        {accVal}% Acc
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-300 truncate max-w-[65px]">
                    {item.lessonId || `Latihan ${idx + 1}`}
                  </span>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* NEW: 2-Column Analytics Section (Problem Keys & Star Distribution) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* CHART 2: Problem Keys Breakdown (Error Analysis) */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 shadow-md border border-slate-200 dark:border-slate-700 flex flex-col justify-between space-y-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2.5 bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 rounded-xl">
                <AlertCircle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-slate-800 dark:text-white">
                  Analisis Huruf yang Perlu Ditingkatkan
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Huruf yang paling sering mengalami kesalahan saat latihan
                  ketik.
                </p>
              </div>
            </div>

            {errorKeys.length === 0 ? (
              <div className="py-8 text-center text-sm font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/20 rounded-2xl border border-emerald-200 dark:border-emerald-800/50">
                Ketikanmu sangat akurat! Belum ada huruf yang dicatat sebagai
                kesalahan ketik.
              </div>
            ) : (
              <div className="flex flex-wrap gap-2 pt-2">
                {errorKeys.map((keyChar, idx) => (
                  <div
                    key={idx}
                    className="w-12 h-12 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 font-black text-xl flex items-center justify-center shadow-sm"
                  >
                    {keyChar}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="text-xs text-slate-400 dark:text-slate-500 border-t border-slate-100 dark:border-slate-700 pt-4">
            Tips: Gunakan menu{" "}
            <strong className="text-slate-700 dark:text-slate-300">
              Personalized Practice
            </strong>{" "}
            agar AI membuat paragraf khusus melatih huruf-huruf di atas.
          </div>
        </div>

        {/* CHART 3: Star Ratings & Completion Breakdown */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 shadow-md border border-slate-200 dark:border-slate-700 flex flex-col justify-between space-y-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2.5 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-xl">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-slate-800 dark:text-white">
                  Distribusi Bintang & Kualitas Latihan
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Rincian kualitas pencapaian dari pelajaran yang diselesaikan.
                </p>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              {/* 3 Stars */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
                  <span className="flex items-center gap-1 text-amber-500">
                    ★★★ 3 Bintang (Akurasi ≥ 95%)
                  </span>
                  <span>{stars3Count} Pelajaran</span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-amber-400 rounded-full transition-all"
                    style={{
                      width:
                        completedCount > 0
                          ? `${(stars3Count / completedCount) * 100}%`
                          : "0%",
                    }}
                  />
                </div>
              </div>

              {/* 2 Stars */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
                  <span className="flex items-center gap-1 text-amber-500">
                    ★★ 2 Bintang (Akurasi 85 - 94%)
                  </span>
                  <span>{stars2Count} Pelajaran</span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-amber-500 rounded-full transition-all"
                    style={{
                      width:
                        completedCount > 0
                          ? `${(stars2Count / completedCount) * 100}%`
                          : "0%",
                    }}
                  />
                </div>
              </div>

              {/* 1 Star */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
                  <span className="flex items-center gap-1 text-amber-500">
                    ★ 1 Bintang (Akurasi &lt; 85%)
                  </span>
                  <span>{stars1Count} Pelajaran</span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-orange-400 rounded-full transition-all"
                    style={{
                      width:
                        completedCount > 0
                          ? `${(stars1Count / completedCount) * 100}%`
                          : "0%",
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="text-xs text-slate-400 dark:text-slate-500 border-t border-slate-100 dark:border-slate-700 pt-4">
            Total Selesai:{" "}
            <strong className="text-slate-700 dark:text-slate-300">
              {completedCount} dari {totalCurriculumLessons} materi
            </strong>{" "}
            kurikulum.
          </div>
        </div>
      </div>

      {/* Wall of Badges (Lencana Prestasi) */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 shadow-md border border-slate-200 dark:border-slate-700 space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-amber-100 dark:bg-amber-900/30 text-amber-500 rounded-xl">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-extrabold text-slate-800 dark:text-white">
              Wall of Badges (Lencana Prestasi)
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Kumpulkan lencana spesial dari pencapaian belajarmu.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {badges.map((b, idx) => (
            <div
              key={idx}
              className={`
                p-4 sm:p-5 rounded-2xl border flex items-start gap-4 transition-all
                ${
                  b.earned
                    ? "bg-gradient-to-br from-amber-50/80 to-yellow-50/40 dark:from-amber-950/30 dark:to-slate-800 border-amber-300 dark:border-amber-700 shadow-sm"
                    : "bg-slate-50/80 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 opacity-90"
                }
              `}
            >
              <div
                className={`p-3.5 rounded-2xl flex-shrink-0 mt-0.5 ${
                  b.earned
                    ? "bg-amber-400 text-slate-900 shadow-md"
                    : "bg-slate-200 dark:bg-slate-700 text-slate-400 dark:text-slate-500"
                }`}
              >
                <TrophyIcon className="w-7 h-7" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-extrabold text-sm text-slate-800 dark:text-white">
                  {b.title}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                  {b.desc}
                </div>

                <div className="flex items-center gap-1.5 mt-3 flex-wrap">
                  {b.earned ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>{b.statusText}</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                      <span>{b.statusText}</span>
                    </span>
                  )}

                  {b.wpm > 0 && (
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                        b.earned
                          ? "bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-700"
                          : "bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800"
                      }`}
                    >
                      <span>
                        {b.wpm} WPM • {b.acc}% Akurasi
                      </span>
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
