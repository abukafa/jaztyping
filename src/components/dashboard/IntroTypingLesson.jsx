"use client";
import React, { useState } from "react";
import { ArrowLeftIcon, CheckCircleIcon } from "../common/Icons";
import VirtualKeyboard from "../common/VirtualKeyboard";

export default function IntroTypingLesson({ onBack = () => {} }) {
  const [activePracticeGroup, setActivePracticeGroup] = useState("SDCV");
  const [clickedKeys, setClickedKeys] = useState([]);

  React.useEffect(() => {
    const preventSpaceScroll = (e) => {
      if (e.key === " " || e.code === "Space") {
        e.preventDefault();
      }
    };
    window.addEventListener("keydown", preventSpaceScroll, { passive: false });
    return () => window.removeEventListener("keydown", preventSpaceScroll);
  }, []);

  const handleKeyClick = (key) => {
    if (!clickedKeys.includes(key)) {
      setClickedKeys([...clickedKeys, key]);
    }
  };

  const practiceGroups = [
    { id: "4R", keys: ["4", "R"] },
    { id: "SDCV", keys: ["S", "D", "C", "V"] },
    { id: "ARROWS", keys: ["<", ">"] },
    { id: "UIOP", keys: ["U", "I", "O", "P"] },
  ];

  return (
    <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl overflow-hidden border border-slate-200 dark:border-slate-700">
      {/* Top Header Bar */}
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
          Introduction to Typing
        </h2>

        <div className="text-xs sm:text-sm font-semibold bg-sky-900/40 px-3.5 py-1 rounded-full">
          Keyboard Basics
        </div>
      </div>

      {/* Main Interactive Screen */}
      <div className="p-6 sm:p-8 bg-[#f5f8fc] dark:bg-slate-900/50 space-y-8">
        {/* Instruction badge */}
        <div className="max-w-xl mx-auto text-center space-y-2">
          <h3 className="text-lg font-bold text-slate-800 dark:text-white">
            Practice locating and typing keys on your keyboard!
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Click any key below or press keys on your physical keyboard. Notice
            how keys light up when pressed.
          </p>
        </div>

        {/* Keyboard Illustration */}
        <div className="flex justify-center">
          <VirtualKeyboard
            activeKey={null}
            showHandsOverlay={true}
            showTooltip={false}
            onKeyPress={handleKeyClick}
            customizable={true}
          />
        </div>

        {/* Success Feedback bar if user clicked keys */}
        {clickedKeys.length > 0 && (
          <div className="max-w-md mx-auto bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-200 p-4 rounded-xl flex items-center justify-between">
            <div className="flex items-center gap-3">
              <CheckCircleIcon className="w-6 h-6 text-emerald-500 flex-shrink-0" />
              <div>
                <div className="text-sm font-bold">
                  Great Keyboard Exploration!
                </div>
                <div className="text-xs">
                  You explored {clickedKeys.length} different keys.
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setClickedKeys([])}
              className="text-xs font-semibold underline text-emerald-700 dark:text-emerald-300"
            >
              Reset
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
