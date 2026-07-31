"use client";
import React, { useState, useEffect, useRef } from "react";
import {
  ClockIcon,
  TrophyIcon,
  CheckCircleIcon,
} from "../common/Icons";
import {
  RotateCcw,
  ArrowLeft,
  Award,
  Zap,
  Target,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";

const TEST_PASSAGES = [
  "Teknologi komputer dan internet telah mengubah cara kita bekerja, belajar, dan berkomunikasi. Kemampuan mengetik dengan sepuluh jari tanpa melihat papan ketik adalah keterampilan penting yang meningkatkan produktivitas dan menghemat waktu berharga setiap hari. Kecepatan dan ketepatan mengetik sangat menentukan efisiensi dalam penulisan laporan maupun pesan profesional.",
  "Dalam dunia kerja modern, kecepatan dan ketepatan mengetik sangat menentukan efisiensi komunikasi. Latihan rutin dengan postur tubuh yang benar akan mengurangi kelelahan pada jari, pergelangan tangan, serta menjaga fokus mental lebih lama. Menguasai posisi dasar pada baris tengah keyboard adalah fondasi utama untuk mengetik cepat tanpa kesalahan.",
  "Typing speed and accuracy are fundamental digital literacy skills. Developing muscle memory through consistent practice allows your fingers to hit the correct keys automatically, leaving your mind free to focus entirely on ideas and creative solutions. Always maintain a steady rhythm and prioritize accuracy before speed.",
  "Komputer modern terdiri dari berbagai komponen keras dan perangkat lunak yang bekerja sama secara harmonis. Dengan menguasai kombinasi tombol pintas dan mengetik cepat, kita dapat menyelesaikan tugas akademis maupun profesional dengan lebih efisien, akurat, dan mengesankan.",
];

export default function TypingTestView({ duration = "1min", onBack }) {
  const [selectedDuration, setSelectedDuration] = useState(duration);
  const [passageIndex, setPassageIndex] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [isStarted, setIsStarted] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);
  const [totalSeconds, setTotalSeconds] = useState(60);
  const [errorsCount, setErrorsCount] = useState(0);
  const [testResult, setTestResult] = useState(null);

  const inputRef = useRef(null);

  const currentPassage = TEST_PASSAGES[passageIndex];

  // Configure timer seconds based on duration option
  useEffect(() => {
    let secs = 60;
    if (selectedDuration === "3min") secs = 180;
    if (selectedDuration === "5min") secs = 300;
    setTotalSeconds(secs);
    setTimeLeft(secs);
    resetTest(secs);
  }, [selectedDuration]);

  // Timer countdown hook
  useEffect(() => {
    let timer = null;
    if (isStarted && !isFinished && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isStarted, isFinished, timeLeft]);

  // Handle test completion when timer hits zero safely after render cycle
  useEffect(() => {
    if (isStarted && !isFinished && timeLeft === 0) {
      finishTest();
    }
  }, [timeLeft, isStarted, isFinished]);

  const resetTest = (customSeconds = totalSeconds) => {
    setIsStarted(false);
    setIsFinished(false);
    setTypedText("");
    setErrorsCount(0);
    setTimeLeft(customSeconds);
    setTestResult(null);
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const handleTextChange = (e) => {
    if (isFinished) return;
    const val = e.target.value;

    if (!isStarted && val.length > 0) {
      setIsStarted(true);
    }

    // Count errors on new typed character
    if (val.length > typedText.length) {
      const lastCharIdx = val.length - 1;
      if (val[lastCharIdx] !== currentPassage[lastCharIdx]) {
        setErrorsCount((prev) => prev + 1);
      }
    }

    setTypedText(val);

    // If passage completed before time runs out
    if (val.length >= currentPassage.length) {
      finishTest(val);
    }
  };

  const calculateStats = (text = typedText) => {
    const elapsedSeconds = Math.max(1, totalSeconds - timeLeft);
    const elapsedMinutes = elapsedSeconds / 60;
    const wordsTyped = text.length / 5;
    const rawWpm = Math.round(wordsTyped / elapsedMinutes) || 0;

    let correctChars = 0;
    for (let i = 0; i < text.length; i++) {
      if (text[i] === currentPassage[i]) {
        correctChars++;
      }
    }

    const accuracy =
      text.length > 0 ? Math.round((correctChars / text.length) * 100) : 100;
    const netWpm = Math.max(0, Math.round((correctChars / 5) / elapsedMinutes));

    let certificate = null;
    let badgeColor = "bg-slate-100 text-slate-700 border-slate-300";
    if (netWpm >= 60 && accuracy >= 98) {
      certificate = "Sertifikat Master (Gold)";
      badgeColor = "bg-amber-100 text-amber-800 border-amber-300";
    } else if (netWpm >= 40 && accuracy >= 95) {
      certificate = "Sertifikat Mahir (Silver)";
      badgeColor = "bg-slate-200 text-slate-800 border-slate-400";
    } else if (netWpm >= 25 && accuracy >= 90) {
      certificate = "Sertifikat Pemula (Bronze)";
      badgeColor = "bg-orange-100 text-orange-800 border-orange-300";
    }

    return { rawWpm, netWpm, accuracy, correctChars, certificate, badgeColor };
  };

  const finishTest = (finalText = typedText) => {
    setIsFinished(true);
    setIsStarted(false);

    const stats = calculateStats(finalText);
    setTestResult(stats);

    // Save test record to localStorage and update high score
    try {
      const recordsRaw =
        localStorage.getItem("jaz_typing_test_records") || "[]";
      const records = JSON.parse(recordsRaw);
      records.unshift({
        id: Date.now(),
        duration: selectedDuration,
        wpm: stats.netWpm,
        accuracy: stats.accuracy,
        certificate: stats.certificate,
        date: new Date().toLocaleDateString("id-ID", {
          day: "numeric",
          month: "short",
          year: "numeric",
        }),
      });
      localStorage.setItem(
        "jaz_typing_test_records",
        JSON.stringify(records.slice(0, 20))
      );

      // Update global user stats if best WPM achieved
      const statsRaw = localStorage.getItem("jaz_typing_stats") || "{}";
      const globalStats = JSON.parse(statsRaw);
      const currentBestWpm = parseInt(globalStats.wpm || "0", 10);
      if (stats.netWpm > currentBestWpm) {
        globalStats.wpm = `${stats.netWpm} wpm`;
        globalStats.accuracy = `${stats.accuracy}%`;
        localStorage.setItem("jaz_typing_stats", JSON.stringify(globalStats));
        setTimeout(() => {
          window.dispatchEvent(new Event("jaz_typing_progress_updated"));
        }, 0);
      }
    } catch (e) {
      console.error("Failed saving test record:", e);
    }
  };

  const formatTimer = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  const liveStats = calculateStats();

  return (
    <div className="space-y-6">
      {/* Top Header & Navigation Back */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-md border border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onBack}
            className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-800 dark:text-white flex items-center gap-2">
              <span>Ujian Mengetik Resmi (Timed Test)</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Ketik teks di bawah seakurat dan secepat mungkin untuk meraih sertifikat
            </p>
          </div>
        </div>

        {/* Duration selector pills */}
        <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-700/60 p-1.5 rounded-2xl">
          {[
            { id: "1min", label: "1 Menit" },
            { id: "3min", label: "3 Menit" },
            { id: "5min", label: "5 Menit" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedDuration(item.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                selectedDuration === item.id
                  ? "bg-blue-600 text-white shadow-md"
                  : "text-slate-600 dark:text-slate-300 hover:bg-white/50 dark:hover:bg-slate-600"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Live Stats Bar */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-200 dark:border-slate-700 text-center">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wide">
            Sisa Waktu
          </div>
          <div
            className={`text-2xl sm:text-3xl font-black mt-1 font-mono ${
              timeLeft <= 10
                ? "text-red-600 animate-pulse"
                : timeLeft <= 20
                ? "text-amber-500"
                : "text-slate-800 dark:text-white"
            }`}
          >
            ⏱️ {formatTimer(timeLeft)}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-200 dark:border-slate-700 text-center">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wide">
            Kecepatan (WPM)
          </div>
          <div className="text-2xl sm:text-3xl font-black mt-1 text-blue-600 dark:text-blue-400">
            ⚡ {liveStats.netWpm}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-200 dark:border-slate-700 text-center">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wide">
            Akurasi
          </div>
          <div className="text-2xl sm:text-3xl font-black mt-1 text-emerald-600 dark:text-emerald-400">
            🎯 {liveStats.accuracy}%
          </div>
        </div>
      </div>

      {/* Typing Test Interactive Area */}
      <div
        onClick={() => inputRef.current && inputRef.current.focus()}
        className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-10 shadow-xl border-2 border-blue-500/30 cursor-text relative transition-all"
      >
        {!isStarted && !isFinished && (
          <div className="absolute top-4 right-6 text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 px-3 py-1 rounded-full animate-bounce">
            💡 Ketik huruf pertama untuk memulai waktu!
          </div>
        )}

        {/* Passage Text Display */}
        <div className="text-lg sm:text-xl md:text-2xl font-mono leading-relaxed select-none tracking-wide text-slate-700 dark:text-slate-300 min-h-[140px]">
          {currentPassage.split("").map((char, idx) => {
            let charClass = "text-slate-400 dark:text-slate-500";
            if (idx < typedText.length) {
              charClass =
                typedText[idx] === char
                  ? "text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 font-bold"
                  : "text-red-600 bg-red-100 dark:bg-red-950/60 font-bold underline decoration-red-500";
            } else if (idx === typedText.length) {
              charClass =
                "bg-blue-600 text-white dark:bg-blue-500 rounded-sm animate-pulse";
            }
            return (
              <span key={idx} className={charClass}>
                {char}
              </span>
            );
          })}
        </div>

        {/* Hidden Input field handling live text typing */}
        <input
          ref={inputRef}
          type="text"
          value={typedText}
          onChange={handleTextChange}
          disabled={isFinished}
          autoFocus
          className="opacity-0 absolute inset-0 w-full h-full cursor-text pointer-events-none"
        />

        {/* Action Toolbar */}
        <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setPassageIndex(
                  (prev) => (prev + 1) % TEST_PASSAGES.length
                );
                resetTest();
              }}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 transition-all"
            >
              🔄 Ganti Teks
            </button>
            <span className="text-xs text-slate-400">
              Teks #{passageIndex + 1} dari {TEST_PASSAGES.length}
            </span>
          </div>

          <button
            type="button"
            onClick={() => resetTest()}
            className="px-5 py-2.5 rounded-xl text-sm font-extrabold bg-[#ffc83b] hover:bg-[#e8ab1a] text-slate-900 shadow-md transition-all flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Mulai Ulang Tes</span>
          </button>
        </div>
      </div>

      {/* Test Certificate Modal / Score Report */}
      {isFinished && testResult && (
        <div className="fixed inset-0 z-[9999999] bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border border-slate-200 dark:border-slate-700 text-center space-y-6 animate-in fade-in zoom-in duration-300">
            <div className="mx-auto w-16 h-16 rounded-3xl bg-amber-100 dark:bg-amber-950/60 text-amber-500 flex items-center justify-center shadow-md">
              <Award className="w-10 h-10" />
            </div>

            <div>
              <h3 className="text-2xl font-black text-slate-800 dark:text-white">
                🎉 Tes Mengetik Selesai!
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                Berikut adalah hasil resmi pengujian {selectedDuration === "1min" ? "1 Menit" : selectedDuration === "3min" ? "3 Menit" : "5 Menit"} Anda:
              </p>
            </div>

            {/* Certificate Badge */}
            {testResult.certificate ? (
              <div className={`p-4 rounded-2xl border font-bold text-sm sm:text-base ${testResult.badgeColor} flex items-center justify-center gap-2 shadow-sm`}>
                <TrophyIcon className="w-6 h-6 inline" />
                <span>Selamat! Anda meraih {testResult.certificate}</span>
              </div>
            ) : (
              <div className="p-4 rounded-2xl border bg-slate-100 dark:bg-slate-700/60 text-slate-700 dark:text-slate-300 text-sm font-semibold">
                💪 Latihan sedikit lagi! Butuh minimal 25 WPM & 90% akurasi untuk sertifikat perunggu.
              </div>
            )}

            {/* Score Cards */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-50 dark:bg-slate-700/40 p-4 rounded-2xl border border-slate-200 dark:border-slate-600">
                <div className="text-xs text-slate-400 font-bold uppercase">
                  Kecepatan Bersih
                </div>
                <div className="text-3xl font-black text-blue-600 dark:text-blue-400 mt-1">
                  {testResult.netWpm} WPM
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">
                  Raw: {testResult.rawWpm} WPM
                </div>
              </div>

              <div className="bg-slate-50 dark:bg-slate-700/40 p-4 rounded-2xl border border-slate-200 dark:border-slate-600">
                <div className="text-xs text-slate-400 font-bold uppercase">
                  Akurasi
                </div>
                <div className="text-3xl font-black text-emerald-600 dark:text-emerald-400 mt-1">
                  {testResult.accuracy}%
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">
                  {testResult.correctChars} karakter benar
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={() => resetTest()}
                className="flex-1 bg-[#ffc83b] hover:bg-[#e8ab1a] text-slate-900 font-extrabold py-3 px-6 rounded-2xl shadow-lg transition-all"
              >
                🔄 Ulangi Tes Ini
              </button>
              <button
                type="button"
                onClick={onBack}
                className="flex-1 bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 font-extrabold py-3 px-6 rounded-2xl transition-all"
              >
                ← Kembali ke Daftar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
