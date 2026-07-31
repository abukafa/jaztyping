"use client";
import React, { useState } from "react";
import Link from "next/link";
import UserDropdown from "../components/layout/UserDropdown";
import {
  PlayIcon,
  TrophyIcon,
  StarIcon,
  CheckCircleIcon,
  SparklesIcon,
  GoogleIcon,
} from "../components/common/Icons";

export default function WelcomePage() {
  const [demoInput, setDemoInput] = useState("");
  const targetWord = "JAZ TYPING";

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-900 font-sans">
      {/* Sky Blue Hero Header */}
      <header className="sky-header-bg text-white relative z-[999999] pb-16 sm:pb-24 pt-6 px-4 sm:px-6 lg:px-8">
        {/* Floating clouds */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-25">
          <div className="absolute top-4 left-10 w-32 h-16 bg-white rounded-full blur-xs animate-float" />
          <div
            className="absolute top-12 right-20 w-40 h-20 bg-white rounded-full blur-xs animate-float"
            style={{ animationDelay: "3s" }}
          />
        </div>

        {/* Top Navbar Bar */}
        <div className="max-w-7xl mx-auto flex items-center justify-between mb-12 relative z-[999999]">
          <Link href="/" className="flex items-center gap-1.5 group">
            <div className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white drop-shadow flex items-center">
              <span>jaz-typing</span>
              <span className="text-sm sm:text-lg font-normal text-sky-100 ml-0.5 opacity-90">
                .com
              </span>
            </div>
          </Link>
        </div>

        {/* Hero Title & Subtitle */}
        <div className="max-w-4xl mx-auto text-center space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur px-4 py-1.5 rounded-full text-xs sm:text-sm font-extrabold text-white shadow-sm border border-white/30">
            <SparklesIcon className="w-4 h-4 text-yellow-300 inline" />
            <span>Aplikasi Belajar Mengetik Terlengkap & Interaktif</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white drop-shadow-md leading-tight">
            Learn to Type for Free with <br />
            <span className="text-yellow-300">jaz-typing</span>
          </h1>

          <p className="text-base sm:text-xl text-sky-100 max-w-2xl mx-auto font-medium">
            Platform belajar mengetik 10 jari interaktif dengan kurikulum
            berjenjang, pengenalan hardware, tes kecepatan, dan permainan
            edukatif.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link
              href="/dashboard"
              className="bg-[#ffc83b] hover:bg-[#e8ab1a] text-slate-900 font-black text-base sm:text-lg px-8 py-4 rounded-2xl shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-0.5 flex items-center gap-2"
            >
              <PlayIcon className="w-5 h-5" />
              <span>Mulai Belajar Sekarang</span>
            </Link>
            <Link
              href="/login"
              className="bg-white hover:bg-slate-100 text-slate-800 font-extrabold text-base sm:text-lg px-7 py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all flex items-center gap-2.5"
            >
              <GoogleIcon className="w-5 h-5" />
              <span>Login with Google</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Interactive Mini Demo Card right below hero */}
      <section className="max-w-4xl mx-auto px-4 -mt-10 sm:-mt-12 relative z-20 w-full">
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl border-2 border-slate-200 dark:border-slate-700 text-center space-y-5">
          <div className="text-xs font-black uppercase tracking-wider text-blue-600 dark:text-blue-400">
            ⚡ Mini Typing Preview
          </div>
          <h3 className="text-lg sm:text-2xl font-black text-slate-800 dark:text-white">
            Coba ketik kata di bawah ini !
          </h3>

          <div className="flex justify-center items-center gap-2 sm:gap-3 py-3">
            {targetWord.split("").map((char, idx) => {
              const isTyped =
                demoInput[idx] && demoInput[idx].toUpperCase() === char;
              const isCurrent = demoInput.length === idx;
              return (
                <div
                  key={idx}
                  className={`
                    w-8 h-10 sm:w-12 sm:h-14 rounded-xl border-2 font-black text-base sm:text-2xl flex items-center justify-center transition-all
                    ${
                      isTyped
                        ? "bg-emerald-500 text-white border-emerald-600 shadow"
                        : isCurrent
                          ? "bg-blue-500 text-white border-blue-600 scale-110 shadow-md animate-pulse"
                          : "bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-600"
                    }
                  `}
                >
                  {char}
                </div>
              );
            })}
          </div>

          <div className="max-w-xs mx-auto">
            <input
              type="text"
              value={demoInput}
              onChange={(e) =>
                setDemoInput(
                  e.target.value.toUpperCase().slice(0, targetWord.length),
                )
              }
              placeholder="Ketik JAZ TYPING di sini..."
              className="w-full text-center px-4 py-2.5 rounded-xl border-2 border-blue-400 focus:outline-none focus:ring-4 focus:ring-blue-200 font-extrabold text-slate-800 dark:text-white dark:bg-slate-700 uppercase"
            />
          </div>

          {demoInput === targetWord && (
            <div className="text-sm font-extrabold text-emerald-600 dark:text-emerald-400 animate-bounce">
              🎉 Sempurna! Kamu siap untuk memulai pelajaran di Dashboard.
            </div>
          )}
        </div>
      </section>

      {/* Feature Highlights Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center space-y-3 mb-12">
          <h2 className="text-2xl sm:text-4xl font-black text-slate-800 dark:text-white">
            Fitur Unggulan Kurikulum jaz-typing
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
            Disusun dengan metode pembelajaran terbukti agar belajar mengetik
            cepat, mudah, dan menyenangkan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-md hover:shadow-xl transition-all space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-blue-100 dark:bg-blue-900/40 text-blue-600 flex items-center justify-center text-2xl font-black">
              🖱️
            </div>
            <h3 className="text-lg font-extrabold text-slate-800 dark:text-white">
              Pre-Keyboarding
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Latihan interaktif menggunakan mouse, trackpad, dan pemahaman
              tombol kontrol komputer (pic_2).
            </p>
          </div>

          <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-md hover:shadow-xl transition-all space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 flex items-center justify-center text-2xl font-black">
              🖥️
            </div>
            <h3 className="text-lg font-extrabold text-slate-800 dark:text-white">
              Parts of a Computer
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Eksplorasi komponen keras komputer: CPU, HDD, Monitor, Keyboard,
              Mouse, dan Speakers (pic_3).
            </p>
          </div>

          <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-md hover:shadow-xl transition-all space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-900/40 text-amber-600 flex items-center justify-center text-2xl font-black">
              ⌨️
            </div>
            <h3 className="text-lg font-extrabold text-slate-800 dark:text-white">
              Latihan 10 Jari C, G, and N
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Pemandu posisi jari statis visual dengan akurasi & kecepatan WPM
              real-time (pic_4).
            </p>
          </div>

          <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-md hover:shadow-xl transition-all space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-900/40 text-purple-600 flex items-center justify-center text-2xl font-black">
              🎮
            </div>
            <h3 className="text-lg font-extrabold text-slate-800 dark:text-white">
              Games, Tes & Tema
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Permainan arcade seru, tes kecepatan bersertifikat, dan tema
              kustom yang bisa diganti sesuka hati.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto bg-slate-900 text-slate-400 py-10 px-4 sm:px-6 lg:px-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="text-xl font-extrabold text-white">
              jaz-typing.com
            </div>
            <span className="text-xs font-medium text-slate-500">
              © 2026 • Jaz Academy
            </span>
          </div>

          <div className="flex items-center gap-6 text-sm font-semibold">
            <Link
              href="/dashboard"
              className="hover:text-white transition-colors"
            >
              Dashboard
            </Link>
            <Link href="/login" className="hover:text-white transition-colors">
              Login Google
            </Link>
            <a
              href="https://typing.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors"
            >
              Inspirasi Typing.com
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
