"use client";
import React, { useState, useEffect } from "react";
import {
  SeedlingIcon,
  LightningIcon,
  TargetIcon,
  ClockIcon,
  GearIcon,
} from "../common/Icons";
import { ChevronDown } from "lucide-react";
import {
  getAggregatedOfflineStats,
  setDailyGoalMinutes,
} from "../../lib/offlineProgress";

export default function DashboardStats({
  wpm: propWpm,
  accuracy: propAccuracy,
  typingTime: propTypingTime,
  xpToGo: propXpToGo,
  levelName: propLevelName,
  dailyGoal: propDailyGoal,
}) {
  const [stats, setStats] = useState({
    wpm: propWpm || "0 wpm",
    accuracy: propAccuracy || "0%",
    typingTime: propTypingTime || "0m 00s",
    xpToGo: propXpToGo || "1,000 xp to go",
    levelName: propLevelName || "Typing Seedling (1/5)",
    progressPercent: 0,
    dailyGoal: propDailyGoal || "00:00",
    dailyGoalMinutes: 15,
  });
  const [showGoalMenu, setShowGoalMenu] = useState(false);

  useEffect(() => {
    const updateStats = () => {
      setStats(getAggregatedOfflineStats());
    };

    updateStats();

    window.addEventListener("jaz_typing_progress_updated", updateStats);
    window.addEventListener("storage", updateStats);

    return () => {
      window.removeEventListener("jaz_typing_progress_updated", updateStats);
      window.removeEventListener("storage", updateStats);
    };
  }, []);

  const handleGoalChange = (minutes) => {
    setDailyGoalMinutes(minutes);
    setStats(getAggregatedOfflineStats());
    setShowGoalMenu(false);
  };

  const displayWpm = stats?.wpm || propWpm || "35 wpm";
  const displayAccuracy = stats?.accuracy || propAccuracy || "96%";
  const displayTypingTime = stats?.typingTime || propTypingTime || "12m 45s";
  const displayXpToGo = stats?.xpToGo || propXpToGo || "550 xp to go";
  const displayLevelName = stats?.levelName || propLevelName || "Typing Seedling (1/5)";
  const displayDailyGoal = stats?.dailyGoal || propDailyGoal || "05:20";
  const displayGoalMinutes = (stats?.dailyGoalMinutes || 15).toString().padStart(2, "0");
  const progressPercent = stats?.progressPercent || 15;

  return (
    <div className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 shadow-sm relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          {/* Left: Seedling Level Badge & XP Progress */}
          <div className="flex items-center gap-3 flex-1">
            <div className="relative flex-shrink-0">
              <div className="w-16 h-16 rounded-full bg-gradient-to-b from-sky-50 to-emerald-50 dark:from-slate-700 dark:to-slate-700 border-2 border-emerald-200 dark:border-slate-600 flex items-center justify-center shadow-md overflow-hidden">
                <SeedlingIcon className="w-12 h-12" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 rounded-full border-2 border-white dark:border-slate-800 flex items-center justify-center text-[10px] font-bold text-white">
                1
              </div>
            </div>

            <div className="flex flex-col min-w-[200px] sm:min-w-[260px]">
              <div className="flex justify-between items-center text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200 mb-1">
                <span>{displayLevelName}</span>
                <span className="text-slate-400 font-normal text-xs">
                  {displayXpToGo}
                </span>
              </div>
              {/* XP Progress Bar */}
              <div className="w-full h-3 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden border border-slate-200 dark:border-slate-600">
                <div
                  className="h-full bg-gradient-to-r from-emerald-400 to-green-500 rounded-full transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </div>

          {/* Middle: Stats For Selector & Stat Metrics */}
          <div className="flex flex-wrap items-center justify-between sm:justify-end gap-3 sm:gap-6">
            {/* Stats For Selector */}
            <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 font-semibold">
              <span>Stats For:</span>
              <button
                type="button"
                className="bg-slate-700 hover:bg-slate-600 text-white font-bold px-2.5 py-1 rounded-md text-xs flex items-center gap-1 shadow-sm transition-colors"
              >
                <span>All Time</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Stat Pill: Avg Speed */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-700/60 border border-slate-200/80 dark:border-slate-700">
              <div className="p-1.5 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg">
                <LightningIcon className="w-5 h-5 text-yellow-500" />
              </div>
              <div>
                <div className="text-[11px] font-semibold text-slate-400 uppercase leading-none">
                  Avg. Speed
                </div>
                <div className="text-sm font-black text-slate-700 dark:text-slate-200 mt-0.5">
                  {displayWpm}
                </div>
              </div>
            </div>

            {/* Stat Pill: Avg Acc */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-700/60 border border-slate-200/80 dark:border-slate-700">
              <div className="p-1.5 bg-red-100 dark:bg-red-900/30 rounded-lg">
                <TargetIcon className="w-5 h-5 text-red-500" />
              </div>
              <div>
                <div className="text-[11px] font-semibold text-slate-400 uppercase leading-none">
                  Avg. Acc.
                </div>
                <div className="text-sm font-black text-slate-700 dark:text-slate-200 mt-0.5">
                  {displayAccuracy}
                </div>
              </div>
            </div>

            {/* Stat Pill: Typing Time */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-700/60 border border-slate-200/80 dark:border-slate-700">
              <div className="p-1.5 bg-green-100 dark:bg-green-900/30 rounded-lg">
                <ClockIcon className="w-5 h-5 text-green-500" />
              </div>
              <div>
                <div className="text-[11px] font-semibold text-slate-400 uppercase leading-none">
                  Typing Time
                </div>
                <div className="text-sm font-black text-slate-700 dark:text-slate-200 mt-0.5">
                  {displayTypingTime}
                </div>
              </div>
            </div>

            {/* Right: Daily Goal Circle Widget & Dropdown Menu */}
            <div className="relative flex-shrink-0 flex items-center justify-center">
              <div className="w-20 h-20 rounded-full bg-white dark:bg-slate-800 border-4 border-slate-200 dark:border-slate-700 shadow-lg flex flex-col items-center justify-center relative">
                <div className="text-lg font-black text-slate-800 dark:text-white leading-none mt-2">
                  {displayDailyGoal}
                </div>
                <div className="text-[10px] font-semibold text-slate-400 mt-0.5 flex items-center gap-1">
                  <span>/{displayGoalMinutes}:00</span>
                  <button
                    type="button"
                    onClick={() => setShowGoalMenu(!showGoalMenu)}
                    className="p-0.5 rounded hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                  >
                    <GearIcon className="w-3.5 h-3.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer" />
                  </button>
                </div>
              </div>

              {/* Goal Setting Dropdown Modal */}
              {showGoalMenu && (
                <div className="absolute top-22 right-0 w-44 bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 p-2 z-50">
                  <div className="text-xs font-bold text-slate-500 dark:text-slate-400 px-2 py-1 border-b border-slate-100 dark:border-slate-700 mb-1">
                    Set Daily Goal
                  </div>
                  {[5, 10, 15, 20, 30].map((mins) => (
                    <button
                      key={mins}
                      type="button"
                      onClick={() => handleGoalChange(mins)}
                      className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-bold flex items-center justify-between transition-colors ${
                        stats?.dailyGoalMinutes === mins
                          ? "bg-sky-50 dark:bg-sky-900/40 text-sky-600 dark:text-sky-400"
                          : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700"
                      }`}
                    >
                      <span>{mins} Minutes</span>
                      {stats?.dailyGoalMinutes === mins && <span>✓</span>}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
