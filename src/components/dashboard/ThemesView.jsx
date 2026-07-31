"use client";
import React from 'react';
import { CheckCircleIcon, SparklesIcon } from '../common/Icons';

export default function ThemesView({ currentTheme = "default", onSelectTheme = () => {} }) {
  const themes = [
    {
      id: "default",
      name: "Typing.com Sky Blue",
      category: "Default Theme",
      description: "Tema biru langit khas typing.com yang segar, bersahabat, dan nyaman untuk belajar.",
      previewBg: "bg-gradient-to-br from-[#2eb5f0] to-[#1a9cdf]",
      accentColor: "#ffc83b",
      textColor: "text-white"
    },
    {
      id: "dark",
      name: "Cyberpunk Dark Mode",
      category: "Dark Theme",
      description: "Tema gelap modern yang mengurangi kelelahan mata saat latihan mengetik di malam hari.",
      previewBg: "bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900",
      accentColor: "#38bdf8",
      textColor: "text-sky-200"
    },
    {
      id: "emerald",
      name: "Forest Emerald",
      category: "Nature Theme",
      description: "Tema hijau zamrud alami yang menenangkan pikiran dan meningkatkan konsentrasi siswa.",
      previewBg: "bg-gradient-to-br from-emerald-500 to-teal-700",
      accentColor: "#34d399",
      textColor: "text-emerald-100"
    },
    {
      id: "sunset",
      name: "Sunset Orange Gold",
      category: "Warm Theme",
      description: "Tema hangat dengan sentuhan jingga senja dan kuning emas yang membangkitkan semangat.",
      previewBg: "bg-gradient-to-br from-amber-500 via-orange-600 to-red-600",
      accentColor: "#fde047",
      textColor: "text-amber-100"
    }
  ];

  return (
    <div className="space-y-8">
      {/* Banner */}
      <div className="bg-gradient-to-r from-[#1a9cdf] to-[#1279ad] text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-black flex items-center gap-2">
            <span>Theme Customizer</span>
            <SparklesIcon className="w-6 h-6 text-yellow-300 inline" />
          </h2>
          <p className="text-sky-100 max-w-xl text-sm sm:text-base">
            Sesuaikan tampilan jaz-typing sesuai gaya favoritmu! Klik salah satu tema di bawah untuk langsung mengubah warna aplikasi.
          </p>
        </div>
        <div className="bg-white/10 backdrop-blur px-5 py-3 rounded-2xl border border-white/20 text-center">
          <div className="text-xs font-bold text-sky-100 uppercase">Tema Aktif</div>
          <div className="text-xl font-black text-yellow-300 capitalize">
            {currentTheme === "default" ? "Sky Blue" : currentTheme}
          </div>
        </div>
      </div>

      {/* Themes Selector Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {themes.map((theme) => {
          const isSelected = currentTheme === theme.id;
          return (
            <div
              key={theme.id}
              onClick={() => onSelectTheme(theme.id)}
              className={`
                bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-md border-2 cursor-pointer transition-all duration-200
                flex flex-col justify-between hover:shadow-2xl group
                ${
                  isSelected
                    ? 'border-blue-500 dark:border-sky-400 ring-4 ring-blue-500/20 scale-[1.02]'
                    : 'border-slate-200 dark:border-slate-700 hover:border-blue-300'
                }
              `}
            >
              <div className="space-y-4">
                {/* Visual Color Preview Box */}
                <div className={`h-36 rounded-2xl ${theme.previewBg} p-4 flex flex-col justify-between relative overflow-hidden shadow-inner`}>
                  <div className="flex justify-between items-center z-10">
                    <span className="bg-black/30 backdrop-blur px-2.5 py-1 rounded-lg text-white text-xs font-bold">
                      {theme.category}
                    </span>
                    {isSelected && (
                      <span className="bg-white text-slate-900 text-xs font-extrabold px-3 py-1 rounded-full shadow flex items-center gap-1">
                        ✓ Dipakai
                      </span>
                    )}
                  </div>

                  {/* Mini UI mockup simulation inside preview */}
                  <div className="z-10 flex gap-2">
                    <div className="w-12 h-6 rounded-lg bg-white/20" />
                    <div className="w-8 h-6 rounded-lg" style={{ backgroundColor: theme.accentColor }} />
                    <div className="w-16 h-6 rounded-lg bg-black/20" />
                  </div>

                  {/* Decorative circle */}
                  <div className="absolute -bottom-8 -right-8 w-32 h-32 rounded-full bg-white/10 pointer-events-none" />
                </div>

                <div>
                  <h3 className="text-xl font-extrabold text-slate-800 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {theme.name}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                    {theme.description}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex justify-between items-center pt-4 border-t border-slate-100 dark:border-slate-700">
                <span className="text-xs font-bold text-slate-400">
                  {isSelected ? "Tema Saat Ini" : "Klik untuk menerapkan"}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectTheme(theme.id);
                  }}
                  className={`
                    px-5 py-2 rounded-xl text-sm font-extrabold transition-all
                    ${
                      isSelected
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'bg-slate-100 dark:bg-slate-700 hover:bg-blue-500 hover:text-white text-slate-700 dark:text-slate-200'
                    }
                  `}
                >
                  {isSelected ? "Aktif ✓" : "Pilih Tema"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
