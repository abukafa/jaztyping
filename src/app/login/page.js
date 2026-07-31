"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  GoogleIcon,
  SparklesIcon,
  CheckCircleIcon,
} from "../../components/common/Icons";

export default function LoginPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("student"); // "student" | "teacher"
  const [isLoading, setIsLoading] = useState(false);
  const [loginSuccess, setLoginSuccess] = useState(false);

  const handleGoogleLogin = () => {
    setIsLoading(true);
    window.location.href = "/api/auth/google";
  };

  const handleDemoLogin = async () => {
    const { loginWithGoogle } = await import("../../lib/authService");
    loginWithGoogle({
      name: "Abdul Jaz",
      email: "abdul.jaz@gmail.com",
      avatar:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250",
      isGoogleAuth: true,
      isLoggedIn: true,
    });
    setLoginSuccess(true);
    setTimeout(() => {
      router.push("/dashboard");
    }, 500);
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-gradient-to-b from-[#2eb5f0] via-[#1a9cdf] to-[#1279ad] p-4 sm:p-6 font-sans">
      {/* Top logo */}
      <div className="max-w-7xl mx-auto w-full flex justify-between items-center py-4">
        <Link href="/" className="flex items-center gap-1 group">
          <span className="text-2xl sm:text-3xl font-extrabold text-white drop-shadow">
            jaz-typing
          </span>
          <span className="text-sm text-sky-100 font-normal">.com</span>
        </Link>
        <Link
          href="/"
          className="text-xs font-bold text-white bg-white/20 hover:bg-white/30 px-3 py-1.5 rounded-lg transition-all"
        >
          ← Kembali ke Beranda
        </Link>
      </div>

      {/* Main Login Card */}
      <div className="max-w-md w-full mx-auto my-auto">
        <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-2xl p-6 sm:p-8 border border-white/40 space-y-6 relative overflow-hidden">
          {/* Decorative Top Accent Bar */}
          <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-yellow-400 via-emerald-400 to-blue-500" />

          {/* Header */}
          <div className="text-center space-y-1 pt-2">
            <div className="inline-flex items-center gap-1.5 bg-blue-50 dark:bg-slate-700 px-3 py-1 rounded-full text-xs font-bold text-blue-600 dark:text-blue-300">
              <SparklesIcon className="w-3.5 h-3.5 text-yellow-500 inline" />
              <span>Akses Penuh Kurikulum</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-800 dark:text-white">
              Login ke jaz-typing
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Masuk untuk menyimpan progres belajar mengetikmu
            </p>
          </div>

          {/* Student vs Teacher Tabs */}
          <div className="bg-slate-100 dark:bg-slate-700 p-1 rounded-2xl flex">
            <button
              type="button"
              onClick={() => setActiveTab("student")}
              className={`flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all ${
                activeTab === "student"
                  ? "bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-300 shadow-sm"
                  : "text-slate-500 hover:text-slate-700 dark:text-slate-300"
              }`}
            >
              Siswa (Student)
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("teacher")}
              className={`flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all ${
                activeTab === "teacher"
                  ? "bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-300 shadow-sm"
                  : "text-slate-500 hover:text-slate-700 dark:text-slate-300"
              }`}
            >
              Guru (Teacher)
            </button>
          </div>

          {/* Login Actions */}
          <div className="space-y-4">
            {/* Login with Google Button */}
            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={isLoading || loginSuccess}
              className={`
                w-full bg-white dark:bg-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600 text-slate-800 dark:text-white
                font-extrabold text-sm sm:text-base py-4 px-6 rounded-2xl border-2 border-slate-200 dark:border-slate-600
                shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-3
                ${isLoading || loginSuccess ? "opacity-70 cursor-not-allowed" : "active:scale-95"}
              `}
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
              ) : loginSuccess ? (
                <CheckCircleIcon className="w-5 h-5 text-emerald-500" />
              ) : (
                <GoogleIcon className="w-5 h-5" />
              )}
              <span>
                {isLoading
                  ? "Menghubungkan ke Google..."
                  : loginSuccess
                    ? "Berhasil! Mengalihkan..."
                    : `Login with Google (${activeTab === "student" ? "Siswa" : "Guru"})`}
              </span>
            </button>
          </div>

          {/* Footer note inside card */}
          <div className="text-center text-xs text-slate-400 leading-relaxed pt-2">
            Dengan login, kamu menyetujui Ketentuan Layanan dan Kebijakan
            Privasi dari jaz-typing.
          </div>
        </div>
      </div>

      {/* Bottom copyright */}
      <footer className="text-center text-xs text-sky-100 py-4 opacity-90">
        © 2026 jaz-typing.com • Aplikasi Belajar Mengetik
      </footer>
    </div>
  );
}
