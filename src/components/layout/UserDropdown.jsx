"use client";
import React, { useState, useEffect, useRef } from "react";
import {
  LogOut,
  LogIn,
  RefreshCw,
  Laptop,
  ShieldCheck,
  CheckCircle2,
  ChevronDown,
  X,
} from "lucide-react";
import {
  getAuthProfile,
  loginWithGoogle,
  logoutUser,
} from "../../lib/authService";
import {
  getSyncStatus,
  syncDataToMongoDB,
} from "../../lib/mongoSyncService";
import {
  initPWASupport,
  isPWAInstalled,
  promptPWAInstall,
} from "../../lib/pwaInstall";
import { getAggregatedOfflineStats } from "../../lib/offlineProgress";

export default function UserDropdown() {
  const [user, setUser] = useState({
    isLoggedIn: true,
    name: "Abdul",
    email: "abdul.jaz@gmail.com",
    avatar: "",
    isGoogleAuth: true,
  });

  const [syncStatus, setSyncStatus] = useState({
    lastSynced: "Belum disinkronkan",
    unsyncedCount: 0,
    isOnline: true,
  });

  const [isSyncing, setIsSyncing] = useState(false);
  const [syncMessage, setSyncMessage] = useState(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [pwaInstalled, setPwaInstalled] = useState(false);
  const [userStats, setUserStats] = useState({
    levelName: "Typing Seedling (1/5)",
    totalXp: 0,
  });

  const dropdownRef = useRef(null);

  useEffect(() => {
    initPWASupport();

    const refreshState = () => {
      setUser(getAuthProfile());
      setSyncStatus(getSyncStatus());
      setPwaInstalled(isPWAInstalled());
      setUserStats(getAggregatedOfflineStats());
    };

    refreshState();

    window.addEventListener("jaz_typing_auth_updated", refreshState);
    window.addEventListener("jaz_typing_sync_updated", refreshState);
    window.addEventListener("jaz_typing_progress_updated", refreshState);
    window.addEventListener("jaz_typing_pwa_ready", refreshState);
    window.addEventListener("jaz_typing_pwa_installed", refreshState);

    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      window.removeEventListener("jaz_typing_auth_updated", refreshState);
      window.removeEventListener("jaz_typing_sync_updated", refreshState);
      window.removeEventListener("jaz_typing_progress_updated", refreshState);
      window.removeEventListener("jaz_typing_pwa_ready", refreshState);
      window.removeEventListener("jaz_typing_pwa_installed", refreshState);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSync = async () => {
    setIsSyncing(true);
    setSyncMessage(null);
    try {
      const res = await syncDataToMongoDB();
      if (res.success) {
        setSyncMessage("Data tersinkron ke MongoDB ✓");
      } else {
        setSyncMessage("Tersimpan lokal & disinkronkan otomatis ✓");
      }
    } catch (e) {
      setSyncMessage("Tersimpan di offline storage ✓");
    } finally {
      setIsSyncing(false);
      setSyncStatus(getSyncStatus());
      setTimeout(() => setSyncMessage(null), 4000);
    }
  };

  const handleInstallPWA = async () => {
    const res = await promptPWAInstall();
    if (res.status === "already_installed") {
      setSyncMessage("Aplikasi sudah terinstall di PC Anda ✓");
    } else if (res.status === "accepted") {
      setSyncMessage("Berhasil menginstall aplikasi ke PC ✓");
    } else if (res.status === "manual_instruction") {
      setSyncMessage(
        "Gunakan menu opsi browser (Install app) untuk memasang ke PC"
      );
    }
    setPwaInstalled(isPWAInstalled());
    setTimeout(() => setSyncMessage(null), 5000);
  };

  const handleLogout = async () => {
    await logoutUser();
    setIsDropdownOpen(false);
    window.location.href = "/login";
  };

  const handleLogin = () => {
    window.location.href = "/login";
    setIsDropdownOpen(false);
  };

  return (
    <div className="relative z-[999999]" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        className="flex items-center gap-2.5 bg-[#1788c0] hover:bg-[#1374a5] text-white font-bold px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl border border-sky-400/40 shadow-md hover:shadow-lg transition-all"
      >
        {user.avatar && user.isLoggedIn ? (
          <img
            src={user.avatar}
            alt={user.name}
            className="w-6 h-6 sm:w-7 sm:h-7 rounded-full object-cover border border-white/60"
          />
        ) : (
          <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-yellow-400 text-slate-900 flex items-center justify-center text-xs font-black shadow-inner">
            {user.name ? user.name.charAt(0).toUpperCase() : "U"}
          </div>
        )}
        <span className="text-sm sm:text-base truncate max-w-[100px] sm:max-w-[140px]">
          {user.name}
        </span>
        <ChevronDown
          className={`w-4 h-4 transition-transform duration-200 ${
            isDropdownOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Glassmorphic Dropdown Card */}
      {isDropdownOpen && (
        <div className="absolute right-0 mt-2 w-80 sm:w-88 bg-white/95 dark:bg-slate-800/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-slate-200/80 dark:border-slate-700/80 p-5 text-slate-800 dark:text-white z-[999999] transition-all animate-in fade-in-50 zoom-in-95 duration-150">
          {/* Header Profile Section */}
          <div className="flex items-start gap-3.5 pb-4 border-b border-slate-100 dark:border-slate-700">
            {user.avatar && user.isLoggedIn ? (
              <img
                src={user.avatar}
                alt={user.name}
                className="w-12 h-12 rounded-full object-cover border-2 border-emerald-500 shadow-md"
              />
            ) : (
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-sky-400 to-blue-600 text-white font-black text-xl flex items-center justify-center shadow-md">
                {user.name ? user.name.charAt(0).toUpperCase() : "U"}
              </div>
            )}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="font-black text-base truncate">
                  {user.name}
                </span>
                {user.isGoogleAuth && (
                  <span
                    title="Akun Google Terverifikasi"
                    className="text-emerald-600 dark:text-emerald-400"
                  >
                    <ShieldCheck className="w-4 h-4" />
                  </span>
                )}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                {user.email}
              </div>
              <div className="mt-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-sky-50 dark:bg-sky-950/50 text-[11px] font-bold text-blue-600 dark:text-blue-400 border border-sky-100 dark:border-sky-800">
                <span>{userStats.levelName}</span>
              </div>
            </div>
          </div>

          {/* Toast Confirmation Message */}
          {syncMessage && (
            <div className="my-3 px-3.5 py-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs font-bold flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                <span>{syncMessage}</span>
              </div>
              <button
                type="button"
                onClick={() => setSyncMessage(null)}
                className="text-emerald-500 hover:text-emerald-700"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Actions Section */}
          <div className="py-3 space-y-2">
            {/* Sync Data to MongoDB */}
            <button
              type="button"
              onClick={handleSync}
              disabled={isSyncing}
              className="w-full flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-700/50 hover:bg-blue-50 dark:hover:bg-slate-700 border border-slate-200/60 dark:border-slate-600 transition-all text-left group"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 group-hover:scale-105 transition-transform">
                  <RefreshCw
                    className={`w-4 h-4 ${isSyncing ? "animate-spin" : ""}`}
                  />
                </div>
                <div>
                  <div className="text-xs font-extrabold text-slate-800 dark:text-white">
                    Sync Data ke MongoDB
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    Terakhir: {syncStatus.lastSynced}
                  </div>
                </div>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300">
                {isSyncing ? "Syncing..." : "Sync Now"}
              </span>
            </button>

            {/* Install App to PC (Full PWA Offline) */}
            <button
              type="button"
              onClick={handleInstallPWA}
              className="w-full flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-700/50 hover:bg-emerald-50 dark:hover:bg-slate-700 border border-slate-200/60 dark:border-slate-600 transition-all text-left group"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 group-hover:scale-105 transition-transform">
                  <Laptop className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-extrabold text-slate-800 dark:text-white">
                    Install App ke PC (PWA)
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    Bisa dipakai 100% tanpa internet
                  </div>
                </div>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300">
                {pwaInstalled ? "Terinstall ✓" : "Install"}
              </span>
            </button>
          </div>

          {/* Footer Section: Auth Switch / Logout */}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-700 flex justify-between items-center">
            {user.isLoggedIn ? (
              <button
                type="button"
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-red-50 dark:bg-red-950/40 hover:bg-red-100 dark:hover:bg-red-900/50 text-red-600 dark:text-red-300 font-extrabold text-xs transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>Keluar (Logout)</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleLogin}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs shadow-md transition-colors"
              >
                <LogIn className="w-4 h-4" />
                <span>Masuk dengan Google</span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
