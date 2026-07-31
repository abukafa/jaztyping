"use client";
import React, { useState } from "react";
import { PlayIcon, TrophyIcon, StarIcon } from "../common/Icons";

export default function GamesView({ onPlayGame = () => {} }) {
  const [activeFilter, setActiveFilter] = useState("All");

  const categories = ["All", "Action", "Adventure", "Puzzle", "Racing"];

  const games = [
    {
      id: "ninja",
      title: "Keyboard Ninja",
      category: "Action",
      difficulty: "Sedang",
      description:
        "Iris buah yang melayang dengan mengetik huruf pada kecepatannya! Hindari mengetik bom.",
      bgGradient: "from-red-500 to-orange-600",
      emoji: "🥷🍉",
      stars: 5,
    },
    {
      id: "ztype",
      title: "Z-Type Defender",
      category: "Action",
      difficulty: "Sulit",
      description:
        "Pertahankan roket dari serangan asteroid asing dengan mengetik kata-kata sasaran di ruang angkasa.",
      bgGradient: "from-indigo-600 to-purple-700",
      emoji: "🚀☄️",
      stars: 5,
    },
    {
      id: "tommy",
      title: "Tommy's Trek",
      category: "Adventure",
      difficulty: "Mudah",
      description:
        "Bantu Tommy menjelajahi hutan ajaib dengan mengetik suku kata dan kalimat sederhana dengan lancar.",
      bgGradient: "from-emerald-500 to-teal-600",
      emoji: "🦁🌲",
      stars: 4,
    },
    {
      id: "racer",
      title: "Nitro Typing Racer",
      category: "Racing",
      difficulty: "Sedang",
      description:
        "Balapan mobil tercepat melawan komputer atau teman sekelas dengan kecepatan ketikan kata wpm tinggi.",
      bgGradient: "from-blue-600 to-sky-500",
      emoji: "🏎️🏁",
      stars: 5,
    },
    {
      id: "blocks",
      title: "Word Blocks Puzzle",
      category: "Puzzle",
      difficulty: "Mudah",
      description:
        "Susun blok teka-teki huruf yang jatuh sebelum memenuhi layar dalam waktu yang ditentukan.",
      bgGradient: "from-amber-500 to-yellow-500",
      emoji: "🧩🔠",
      stars: 4,
    },
    {
      id: "balloon",
      title: "Balloon Word Pop",
      category: "Adventure",
      difficulty: "Mudah",
      description:
        "Pecahkan balon terbang tinggi dengan mengetik huruf di permukaan balon sebelum hilang.",
      bgGradient: "from-pink-500 to-rose-600",
      emoji: "🎈💥",
      stars: 4,
    },
  ];

  const filteredGames =
    activeFilter === "All"
      ? games
      : games.filter((g) => g.category === activeFilter);

  return (
    <div className="space-y-8">
      {/* Banner */}
      <div className="bg-gradient-to-r from-[#2eb5f0] to-[#1a9cdf] text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-black">
            Typing Games Arcade
          </h2>
          <p className="text-sky-100 max-w-xl text-sm sm:text-base">
            Belajar mengetik jadi lebih seru dengan permainan interaktif!
            Tingkatkan refleks jari tanpa terasa sedang belajar.
          </p>
        </div>
        <div className="bg-white/10 backdrop-blur px-5 py-3 rounded-2xl border border-white/20 text-center">
          <div className="text-xs font-bold text-sky-100 uppercase">
            Games Terbuka
          </div>
          <div className="text-3xl font-black text-yellow-300">6 / 6</div>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveFilter(cat)}
            className={`
              px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all
              ${
                activeFilter === cat
                  ? "bg-[#1a9cdf] text-white shadow-md scale-105"
                  : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700"
              }
            `}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Games Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredGames.map((game) => (
          <div
            key={game.id}
            className="bg-white dark:bg-slate-800 rounded-3xl overflow-hidden shadow-md border border-slate-200 dark:border-slate-700 hover:shadow-2xl transition-all flex flex-col justify-between group"
          >
            <div>
              {/* Game Hero Thumbnail */}
              <div
                className={`h-36 bg-gradient-to-tr ${game.bgGradient} flex items-center justify-center relative`}
              >
                <div className="text-6xl drop-shadow-lg group-hover:scale-110 transition-transform">
                  {game.emoji}
                </div>
                <div className="absolute top-3 right-3 bg-black/30 backdrop-blur px-2.5 py-1 rounded-lg text-white text-[11px] font-bold">
                  {game.category}
                </div>
              </div>

              <div className="p-6 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 px-2.5 py-0.5 rounded-full">
                    {game.difficulty}
                  </span>
                  <div className="flex text-amber-400 text-xs">
                    {[...Array(game.stars)].map((_, idx) => (
                      <span key={idx}>★</span>
                    ))}
                  </div>
                </div>

                <h3 className="text-xl font-black text-slate-800 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {game.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {game.description}
                </p>
              </div>
            </div>

            <div className="p-6 pt-0">
              <button
                type="button"
                onClick={() => {
                  alert(
                    `Memulai game ${game.title}! Selamat bermain & berlatih ketik!`,
                  );
                  onPlayGame(game.id);
                }}
                className="w-full bg-[#ffc83b] hover:bg-[#e8ab1a] text-slate-900 font-extrabold py-3 px-4 rounded-2xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <PlayIcon className="w-4 h-4" />
                <span>Play Now</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
