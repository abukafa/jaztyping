"use client";
import React, { useState, useEffect } from "react";
import {
  ArrowLeftIcon,
  CheckCircleIcon,
  TrophyIcon,
  StarIcon,
} from "../common/Icons";
import VirtualKeyboard from "../common/VirtualKeyboard";
import { getLessonData } from "../../data/curriculumData";
import { saveLessonProgress } from "../../lib/offlineProgress";
import { getEnhancedLessonData } from "../../lib/aiTextGenerator";

export default function TypingLesson({
  lessonId = "typing_cgn",
  onBack = () => {},
  onComplete = () => {},
}) {
  const lesson = React.useMemo(() => {
    const base = getLessonData(lessonId);
    return getEnhancedLessonData(base);
  }, [lessonId]);
  const [screenIndex, setScreenIndex] = useState(0);
  const currentScreen = lesson.screens[screenIndex] || lesson.screens[0];
  const sequence = currentScreen.text.split("");

  const [currentIndex, setCurrentIndex] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [shakeIndex, setShakeIndex] = useState(null);
  const [pressedKey, setPressedKey] = useState(null);
  const [startTime, setStartTime] = useState(null);

  useEffect(() => {
    const preventSpaceScroll = (e) => {
      if (e.key === " " || e.code === "Space") {
        e.preventDefault();
      }
    };
    window.addEventListener("keydown", preventSpaceScroll, { passive: false });
    return () => window.removeEventListener("keydown", preventSpaceScroll);
  }, []);

  const activeChar = sequence[currentIndex] || "c";
  const accuracyPercent = Math.max(0, 100 - mistakes * 5);
  const totalScreens = lesson.screens.length;
  const isFinalScreen = screenIndex + 1 >= totalScreens;

  const handleKeyInput = (key) => {
    if (isCompleted) return;
    if (!startTime) {
      setStartTime(Date.now());
    }

    const inputChar = key.toLowerCase();
    const expectedChar = sequence[currentIndex]?.toLowerCase();

    setPressedKey(key);
    setTimeout(() => setPressedKey(null), 150);

    if (inputChar === expectedChar) {
      if (currentIndex + 1 >= sequence.length) {
        setCurrentIndex(sequence.length);
        setIsCompleted(true);

        if (isFinalScreen) {
          const elapsedSeconds = Math.max(5, Math.round((Date.now() - (startTime || Date.now() - 30000)) / 1000));
          const wordsTyped = sequence.length / 5;
          const calculatedWpm = Math.max(10, Math.round((wordsTyped / elapsedSeconds) * 60));

          saveLessonProgress({
            lessonId: lesson.id,
            categoryId: lesson.category,
            wpm: calculatedWpm,
            accuracy: accuracyPercent,
            stars: accuracyPercent >= 95 ? 3 : accuracyPercent >= 85 ? 2 : 1,
            timeSpentSeconds: elapsedSeconds,
          });
          if (onComplete) {
            onComplete({ accuracy: accuracyPercent, wpm: calculatedWpm });
          }
        }
      } else {
        setCurrentIndex(currentIndex + 1);
      }
    } else {
      setMistakes((m) => m + 1);
      setShakeIndex(currentIndex);
      setTimeout(() => setShakeIndex(null), 400);

      try {
        const raw = localStorage.getItem("jaz_typing_error_keys");
        const existing = raw ? JSON.parse(raw) : [];
        const errorChar = (sequence[currentIndex] || " ").toUpperCase();
        if (errorChar !== " " && !existing.includes(errorChar)) {
          existing.push(errorChar);
          localStorage.setItem("jaz_typing_error_keys", JSON.stringify(existing.slice(-12)));
        }
      } catch (e) {
        console.error("Failed storing error key", e);
      }
    }
  };

  const handleResetScreen = () => {
    setCurrentIndex(0);
    setMistakes(0);
    setIsCompleted(false);
    setStartTime(null);
  };

  const handleNextScreen = () => {
    if (!isFinalScreen) {
      setScreenIndex((prev) => prev + 1);
      setCurrentIndex(0);
      setMistakes(0);
      setIsCompleted(false);
      setStartTime(null);
    } else {
      onBack();
    }
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl overflow-hidden border border-slate-200 dark:border-slate-700">
      {/* Top Header Bar matching pic_4 */}
      <div className="bg-[#2eb5f0] text-white py-3 px-6 flex items-center justify-between shadow-md">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white font-bold px-3 py-1 rounded-lg text-xs sm:text-sm transition-all"
        >
          <ArrowLeftIcon className="w-4 h-4" />
          <span>Back to Lesson</span>
        </button>

        <h2 className="text-base sm:text-xl font-extrabold text-white tracking-wide text-center">
          {lesson.title} - Screen {screenIndex + 1} of {totalScreens}
        </h2>

        <div className="flex items-center gap-2">
          <div className="text-xs sm:text-sm font-semibold bg-sky-900/40 px-3 py-1 rounded-full uppercase">
            {lesson.category}
          </div>
          <div className="text-xs font-extrabold bg-amber-400 text-slate-900 px-2.5 py-1 rounded-full uppercase shadow-sm">
            AI Extended
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="p-6 sm:p-10 bg-[#f8fbfe] dark:bg-slate-900/60 space-y-8">
        {/* Instruction Banner for Current Screen */}
        {currentScreen.instruction && (
          <div className="text-center max-w-xl mx-auto">
            <p className="text-sm sm:text-base font-bold text-slate-700 dark:text-slate-300">
              {currentScreen.instruction}
            </p>
          </div>
        )}

        {/* Top Letter Prompt Boxes: 1 Horizontal Sliding Row with Current Letter in Center */}
        <div className="flex items-center justify-center w-full max-w-4xl mx-auto h-28 sm:h-32 overflow-hidden relative select-none px-2">
          {/* Left Side: Previously Typed Characters (Fading out to left) */}
          <div className="flex-1 flex justify-end items-center gap-2 sm:gap-3 pr-2 sm:pr-4 overflow-hidden">
            {sequence
              .slice(Math.max(0, currentIndex - 5), currentIndex)
              .map((char, idx) => {
                const isSpace = char === " ";
                return isSpace ? (
                  <div
                    key={`left-${idx}`}
                    className="w-8 sm:w-12 h-14 sm:h-20 flex-shrink-0"
                  />
                ) : (
                  <div
                    key={`left-${idx}`}
                    className="w-12 h-14 sm:w-16 sm:h-20 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-2 border-emerald-400 flex items-center justify-center text-xl sm:text-3xl font-black opacity-70 flex-shrink-0 transition-all duration-200"
                  >
                    {char}
                  </div>
                );
              })}
          </div>

          {/* Center: Current Target Character */}
          <div className="flex items-center justify-center z-20 flex-shrink-0 px-2 sm:px-4">
            {(() => {
              const char = sequence[currentIndex];
              if (char === undefined) return null;
              const isSpace = char === " ";
              const isShaking = shakeIndex === currentIndex;

              if (isSpace) {
                return (
                  <div
                    onClick={() => handleKeyInput(" ")}
                    className="w-16 sm:w-24 h-20 sm:h-28 flex flex-col items-center justify-center cursor-pointer relative select-none"
                  >
                    <span
                      className={`text-2xl sm:text-4xl font-black ${isShaking ? "text-red-600" : "text-[#2eb5f0]"} animate-pulse`}
                    >
                      ␣
                    </span>
                    <div
                      className={`w-12 sm:w-16 h-1.5 rounded-full mt-2 transition-all ${
                        isShaking
                          ? "bg-red-500 animate-bounce"
                          : "bg-[#2eb5f0] animate-pulse"
                      }`}
                    />
                  </div>
                );
              }

              return (
                <div
                  onClick={() => handleKeyInput(char.toUpperCase())}
                  className={`w-16 h-20 sm:w-24 sm:h-28 rounded-2xl border-2 flex items-center justify-center text-3xl sm:text-5xl font-black shadow-2xl scale-110 cursor-pointer transition-all duration-200 ${
                    isShaking
                      ? "animate-bounce border-red-500 bg-red-100 text-red-700"
                      : "border-[#1a9cdf] bg-[#2eb5f0] text-white"
                  }`}
                >
                  {char}
                </div>
              );
            })()}
          </div>

          {/* Right Side: Upcoming Characters */}
          <div className="flex-1 flex justify-start items-center gap-2 sm:gap-3 pl-2 sm:pl-4 overflow-hidden">
            {sequence
              .slice(currentIndex + 1, currentIndex + 7)
              .map((char, idx) => {
                const isSpace = char === " ";
                return isSpace ? (
                  <div
                    key={`right-${idx}`}
                    className="w-8 sm:w-12 h-14 sm:h-20 flex-shrink-0"
                  />
                ) : (
                  <div
                    key={`right-${idx}`}
                    className="w-12 h-14 sm:w-16 sm:h-20 rounded-2xl bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-2 border-slate-300 dark:border-slate-600 flex items-center justify-center text-xl sm:text-3xl font-black flex-shrink-0 transition-all duration-200"
                  >
                    {char}
                  </div>
                );
              })}
          </div>
        </div>

        {/* Live Feedback Stat Pill */}
        <div className="flex items-center justify-center gap-4 text-xs sm:text-sm font-bold text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-1 bg-white dark:bg-slate-800 px-3 py-1 rounded-full shadow-sm border">
            <span>Progress:</span>
            <span className="text-blue-600 font-black">
              {currentIndex} / {sequence.length}
            </span>
          </div>
          <div className="flex items-center gap-1 bg-white dark:bg-slate-800 px-3 py-1 rounded-full shadow-sm border">
            <span>Accuracy:</span>
            <span
              className={
                accuracyPercent >= 90
                  ? "text-emerald-600 font-black"
                  : "text-amber-600 font-black"
              }
            >
              {accuracyPercent}%
            </span>
          </div>
        </div>

        {/* Completion Modal / Banner when user finishes typing screen or lesson */}
        {isCompleted ? (
          <div className="max-w-xl mx-auto bg-gradient-to-r from-emerald-500 to-green-600 text-white p-6 rounded-3xl shadow-2xl space-y-4 text-center animate-pulse-subtle">
            <div className="flex justify-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                <TrophyIcon className="w-10 h-10 text-yellow-300" />
              </div>
            </div>

            <h3 className="text-2xl font-black">
              {isFinalScreen
                ? `Pelajaran ${lesson.title} Selesai!`
                : `Screen ${screenIndex + 1} of ${totalScreens} Selesai!`}
            </h3>

            <p className="text-sm opacity-95">
              {isFinalScreen
                ? `Luar biasa! Kamu menyelesaikan seluruh screen dengan akurasi ${accuracyPercent}%. Hasil latihan disimpan ke offline storage.`
                : `Bagus sekali! Kamu berhasil mengetik dengan akurasi ${accuracyPercent}%.`}
            </p>

            <div className="flex justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleResetScreen}
                className="bg-white/20 hover:bg-white/30 text-white font-bold px-5 py-2.5 rounded-xl transition-all"
              >
                Ulangi Screen Ini
              </button>
              <button
                type="button"
                onClick={handleNextScreen}
                className="bg-yellow-400 hover:bg-yellow-500 text-slate-900 font-extrabold px-6 py-2.5 rounded-xl shadow-lg transition-all"
              >
                {isFinalScreen
                  ? "Kembali ke Daftar Lesson"
                  : `Lanjut ke Screen ${screenIndex + 2} →`}
              </button>
            </div>
          </div>
        ) : (
          <div className="flex justify-center">
            <VirtualKeyboard
              activeKey={isCompleted ? null : activeChar.toUpperCase()}
              showHandsOverlay={true}
              showTooltip={currentIndex === 0 && !isCompleted}
              onKeyPress={handleKeyInput}
              pressedKey={pressedKey}
              customizable={true}
            />
          </div>
        )}

        {/* Typing instructions footer */}
        <div className="text-center text-xs text-slate-400">
          Gunakan keyboard fisik komputermu atau klik huruf di atas untuk
          latihan.
        </div>
      </div>
    </div>
  );
}
