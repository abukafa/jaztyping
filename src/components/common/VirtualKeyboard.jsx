"use client";
import React, { useState, useEffect } from "react";
import { GearIcon } from "./Icons";
import RealisticHandsOverlay, {
  FINGERS_INFO,
  getActiveFinger,
} from "./RealisticHandsOverlay";

export default function VirtualKeyboard({
  activeKey = null,
  showHandsOverlay = false,
  showTooltip = false,
  onKeyPress = () => {},
  pressedKey = null,
  customizable = true,
}) {
  const [internalPressed, setInternalPressed] = useState(null);
  const [isFingersVisible, setIsFingersVisible] = useState(true);

  useEffect(() => {
    if (showHandsOverlay !== undefined) {
      setIsFingersVisible(showHandsOverlay);
    }
  }, [showHandsOverlay]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (
        e.key === " " ||
        e.code === "Space" ||
        e.key === "ArrowUp" ||
        e.key === "ArrowDown" ||
        e.key === "PageUp" ||
        e.key === "PageDown"
      ) {
        e.preventDefault();
      }
      const key = e.key.toUpperCase();
      setInternalPressed(key);
      if (onKeyPress) onKeyPress(key);
    };
    const handleKeyUp = () => {
      setInternalPressed(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [onKeyPress]);

  const currentPressed = pressedKey || internalPressed;
  const activeFingerId = getActiveFinger(currentPressed || activeKey);
  const activeFingerData = activeFingerId ? FINGERS_INFO[activeFingerId] : null;

  const rows = [
    [
      { label: "`", code: "`" },
      { label: "1", code: "1" },
      { label: "2", code: "2" },
      { label: "3", code: "3" },
      { label: "4", code: "4" },
      { label: "5", code: "5" },
      { label: "6", code: "6" },
      { label: "7", code: "7" },
      { label: "8", code: "8" },
      { label: "9", code: "9" },
      { label: "0", code: "0" },
      { label: "-", code: "-" },
      { label: "=", code: "=" },
      { label: "delete ⌫", code: "BACKSPACE", width: "col-span-2" },
    ],
    [
      { label: "tab ⇥", code: "TAB", width: "col-span-2" },
      { label: "Q", code: "Q" },
      { label: "W", code: "W" },
      { label: "E", code: "E" },
      { label: "R", code: "R" },
      { label: "T", code: "T" },
      { label: "Y", code: "Y" },
      { label: "U", code: "U" },
      { label: "I", code: "I" },
      { label: "O", code: "O" },
      { label: "P", code: "P" },
      { label: "[", code: "[" },
      { label: "]", code: "]" },
      { label: "\\", code: "\\" },
    ],
    [
      { label: "caps lock ⇪", code: "CAPSLOCK", width: "col-span-2" },
      { label: "A", code: "A" },
      { label: "S", code: "S" },
      { label: "D", code: "D" },
      { label: "F", code: "F" },
      { label: "G", code: "G" },
      { label: "H", code: "H" },
      { label: "J", code: "J" },
      { label: "K", code: "K" },
      { label: "L", code: "L" },
      { label: ";", code: ";" },
      { label: "'", code: "'" },
      { label: "enter ⏎", code: "ENTER", width: "col-span-2" },
    ],
    [
      { label: "shift ⇧", code: "SHIFT", width: "col-span-3" },
      { label: "Z", code: "Z" },
      { label: "X", code: "X" },
      { label: "C", code: "C" },
      { label: "V", code: "V" },
      { label: "B", code: "B" },
      { label: "N", code: "N" },
      { label: "M", code: "M" },
      { label: ",", code: "," },
      { label: ".", code: "." },
      { label: "/", code: "/" },
      { label: "⇧ shift", code: "SHIFT", width: "col-span-2" },
    ],
    [
      { label: "ctrl", code: "CONTROL", width: "col-span-1" },
      { label: "alt", code: "ALT", width: "col-span-1" },
      { label: "cmd", code: "META", width: "col-span-1" },
      { label: "", code: " ", width: "col-span-9" },
      { label: "cmd", code: "META", width: "col-span-1" },
      { label: "alt", code: "ALT", width: "col-span-1" },
      { label: "ctrl", code: "CONTROL", width: "col-span-1" },
    ],
  ];

  return (
    <div className="relative w-full max-w-4xl mx-auto bg-[#d3deea] dark:bg-slate-800 p-6 rounded-2xl shadow-xl border-2 border-[#b5c7d8] dark:border-slate-700 select-none">
      {/* Top Controls Bar with Show-Hide Fingers Toggle above keyboard */}
      <div className="flex flex-wrap justify-between items-center mb-4 px-2 gap-3 relative z-40">
        <div className="text-xs font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider flex items-center gap-2">
          <span>Standard QWERTY Layout</span>
        </div>

        <div className="flex items-center gap-3">
          {customizable && (
            <button
              type="button"
              className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              <GearIcon className="w-3.5 h-3.5" />
              <span>Customize</span>
            </button>
          )}
          {/* Toggle Button for Show-Hide Fingers */}
          <button
            type="button"
            onClick={() => setIsFingersVisible(!isFingersVisible)}
            className={`
              flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition-all border
              ${
                isFingersVisible
                  ? "bg-blue-600 text-white border-blue-700 shadow-md scale-[1.02]"
                  : "bg-white dark:bg-slate-700 text-slate-600 dark:text-slate-300 border-slate-300 dark:border-slate-600 hover:bg-slate-100"
              }
            `}
          >
            <span>
              {isFingersVisible ? "Hands/Fingers: ON" : "Hands/Fingers: OFF"}
            </span>
            <span
              className={`w-2 h-2 rounded-full ${isFingersVisible ? "bg-yellow-300 animate-ping" : "bg-slate-400"}`}
            />
          </button>
        </div>
      </div>

      {/* Keyboard Grid */}
      <div className="flex flex-col gap-2 relative z-10">
        {rows.map((row, rowIndex) => (
          <div key={rowIndex} className="grid grid-cols-15 gap-1.5 w-full">
            {row.map((keyObj, keyIndex) => {
              const isTarget =
                activeKey &&
                (keyObj.code === activeKey || keyObj.label === activeKey);
              const isPressed =
                currentPressed === keyObj.code ||
                currentPressed === keyObj.label;

              return (
                <button
                  key={keyIndex}
                  type="button"
                  onClick={() => onKeyPress(keyObj.code)}
                  className={`
                    relative h-11 sm:h-12 flex flex-col justify-center items-center rounded-lg font-semibold text-xs sm:text-sm
                    transition-all duration-150 border-b-2
                    ${keyObj.width ? keyObj.width : "col-span-1"}
                    ${
                      isTarget
                        ? "bg-gradient-to-b from-blue-400 to-blue-500 text-white border-blue-600 shadow-md scale-105 z-30 animate-pulse"
                        : isPressed
                          ? "bg-yellow-400 text-slate-900 border-yellow-600 translate-y-0.5 shadow-inner z-20"
                          : "bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-600 shadow-sm"
                    }
                  `}
                >
                  <span>{keyObj.label}</span>

                  {/* Tooltip on Active Key like in pic_4 */}
                  {isTarget && showTooltip && (
                    <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs font-bold py-1.5 px-3 rounded-lg shadow-lg whitespace-nowrap z-50 flex items-center gap-1 animate-bounce">
                      <span>Start Typing!</span>
                      <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-slate-800 rotate-45" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {/* Realistic Cartoon Human Hands & Fingers Overlay (only when isFingersVisible is ON) */}
      {isFingersVisible && (
        <RealisticHandsOverlay
          activeKey={activeKey}
          pressedKey={currentPressed}
        />
      )}

      {/* Finger Name Text Displayed at the BOTTOM of the Keyboard */}
      {isFingersVisible && (
        <div className="mt-4 pt-3 border-t border-slate-300 dark:border-slate-700 flex flex-wrap justify-center items-center gap-2 min-h-[36px] relative z-40">
          {activeFingerData ? (
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                Jari yang Digunakan:
              </span>
              <span
                className="px-4 py-1.5 rounded-full text-xs sm:text-sm font-black text-white shadow-md flex items-center gap-2 transition-all duration-200"
                style={{ backgroundColor: activeFingerData.color }}
              >
                <span>{activeFingerData.name}</span>
                <span className="bg-black/20 px-2.5 py-0.5 rounded-full text-[11px]">
                  Tombol: {activeFingerData.keys}
                </span>
              </span>
            </div>
          ) : (
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Pilih atau ketik tombol untuk melihat panduan jari yang menyala
            </span>
          )}
        </div>
      )}
    </div>
  );
}
