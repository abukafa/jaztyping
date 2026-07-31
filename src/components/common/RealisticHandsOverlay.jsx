"use client";
import React from "react";

export const FINGERS_INFO = {
  L_PINKY: { name: "Kelingking Kiri", color: "#fb7185", label: "Pinky", keys: "Q, A, Z, 1, SHIFT, TAB" },
  L_RING: { name: "Jari Manis Kiri", color: "#fbbf24", label: "Ring", keys: "W, S, X, 2" },
  L_MIDDLE: { name: "Jari Tengah Kiri", color: "#34d399", label: "Middle", keys: "E, D, C, 3" },
  L_INDEX: { name: "Telunjuk Kiri", color: "#38bdf8", label: "Index", keys: "R, T, F, G, V, B, 4, 5" },
  L_THUMB: { name: "Ibu Jari Kiri", color: "#c084fc", label: "Thumb", keys: "SPACE" },
  R_THUMB: { name: "Ibu Jari Kanan", color: "#c084fc", label: "Thumb", keys: "SPACE" },
  R_INDEX: { name: "Telunjuk Kanan", color: "#38bdf8", label: "Index", keys: "Y, U, H, J, N, M, 6, 7" },
  R_MIDDLE: { name: "Jari Tengah Kanan", color: "#34d399", label: "Middle", keys: "I, K, ,, 8" },
  R_RING: { name: "Jari Manis Kanan", color: "#fbbf24", label: "Ring", keys: "O, L, ., 9" },
  R_PINKY: { name: "Kelingking Kanan", color: "#fb7185", label: "Pinky", keys: "P, ;, ', ENTER, BACKSPACE, 0" },
  BOTH_THUMBS: { name: "Ibu Jari Kiri / Kanan", color: "#c084fc", label: "Thumbs", keys: "SPACE" }
};

export function getActiveFinger(key) {
  if (!key) return null;
  const k = String(key).toUpperCase();

  // Left Pinky
  if (["`", "1", "Q", "A", "Z", "TAB", "CAPSLOCK", "SHIFT", "CONTROL"].includes(k)) return "L_PINKY";
  // Left Ring
  if (["2", "W", "S", "X"].includes(k)) return "L_RING";
  // Left Middle
  if (["3", "E", "D", "C"].includes(k)) return "L_MIDDLE";
  // Left Index
  if (["4", "5", "R", "T", "F", "G", "V", "B"].includes(k)) return "L_INDEX";
  // Thumbs
  if ([" ", "SPACE"].includes(k)) return "BOTH_THUMBS";
  // Right Index
  if (["6", "7", "Y", "U", "H", "J", "N", "M"].includes(k)) return "R_INDEX";
  // Right Middle
  if (["8", "I", "K", ","].includes(k)) return "R_MIDDLE";
  // Right Ring
  if (["9", "O", "L", "."].includes(k)) return "R_RING";
  // Right Pinky
  if (["0", "-", "=", "P", "[", "]", "\\", ";", "'", "/", "BACKSPACE", "ENTER", "ALT", "META"].includes(k)) return "R_PINKY";

  return null;
}

export default function RealisticHandsOverlay({ activeKey = null, pressedKey = null }) {
  const targetFinger = getActiveFinger(pressedKey || activeKey);

  const isFingerActive = (fingerId) => {
    if (targetFinger === "BOTH_THUMBS" && (fingerId === "L_THUMB" || fingerId === "R_THUMB")) {
      return true;
    }
    return targetFinger === fingerId;
  };

  const getFingerStyle = (fingerId) => {
    const active = isFingerActive(fingerId);
    const info = FINGERS_INFO[fingerId];
    return {
      fill: active ? info.color : "url(#skinTone)",
      stroke: active ? "#ffffff" : "#bd7f58",
      strokeWidth: active ? "2.5" : "1.8",
      // Semi-transparent so keyboard keys underneath are clearly visible!
      opacity: active ? "0.85" : "0.48",
      filter: active ? `drop-shadow(0px 0px 10px ${info.color})` : "none",
      transform: active ? "translateY(-6px) scale(1.05)" : "translateY(0px) scale(1)",
      transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
    };
  };

  const getNailStyle = (fingerId) => {
    const active = isFingerActive(fingerId);
    return {
      fill: active ? "#ffffff" : "#fff6f0",
      stroke: active ? "#ffffff" : "#d99d75",
      strokeWidth: "1.5",
      opacity: active ? "0.95" : "0.75"
    };
  };

  return (
    <div className="absolute inset-x-0 bottom-1 pointer-events-none flex justify-center items-end z-20 select-none overflow-visible">
      {/* Container holding both realistic cartoon hands */}
      <div className="w-full max-w-4xl px-2 sm:px-8 flex justify-between items-end">
        
        {/* LEFT HAND CARTOON SVG - Realistic human hand silhouette with transparency */}
        <div className="relative w-44 sm:w-56 h-40 sm:h-48">
          <svg
            viewBox="0 0 260 230"
            className="w-full h-full overflow-visible"
          >
            <defs>
              <linearGradient id="skinTone" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#fad0b4" />
                <stop offset="50%" stopColor="#f3ba94" />
                <stop offset="100%" stopColor="#e49e75" />
              </linearGradient>
              <linearGradient id="palmTone" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#f3ba94" />
                <stop offset="100%" stopColor="#d68f63" />
              </linearGradient>
            </defs>

            {/* Left Palm & Wrist Base (Transparent 45% so keys show through) */}
            <g opacity="0.45">
              <path
                d="M 32,145 C 26,185 20,230 40,230 L 195,230 C 215,230 215,190 190,165 C 175,150 145,145 125,145 Z"
                fill="url(#palmTone)"
                stroke="#bd7f58"
                strokeWidth="2.5"
              />
              {/* Wrist & Palm Anatomical Creases */}
              <path d="M 52,210 Q 115,215 178,210" stroke="#d68f63" strokeWidth="2" fill="none" strokeDasharray="5 4" />
              <path d="M 62,180 Q 120,185 168,175" stroke="#d68f63" strokeWidth="1.5" fill="none" opacity="0.6" />
              <path d="M 70,160 Q 105,165 150,158" stroke="#d68f63" strokeWidth="1.2" fill="none" opacity="0.4" />
            </g>

            {/* LEFT PINKY (L_PINKY) */}
            <g style={getFingerStyle("L_PINKY")}>
              {/* Realistic curved finger capsule */}
              <path d="M 28,145 C 22,110 21,78 33,65 C 44,55 50,68 53,145 Z" />
              {/* Fingernail */}
              <path d="M 33,67 C 33,60 44,60 44,67 L 45,78 C 45,82 32,82 33,78 Z" style={getNailStyle("L_PINKY")} />
              {/* Anatomical Knuckle Folds */}
              <path d="M 35,98 Q 40,96 44,98" stroke="#c98257" strokeWidth="1.2" fill="none" />
              <path d="M 36,103 Q 40,101 43,103" stroke="#c98257" strokeWidth="1.2" fill="none" />
            </g>

            {/* LEFT RING (L_RING) */}
            <g style={getFingerStyle("L_RING")}>
              {/* Realistic curved finger capsule */}
              <path d="M 58,142 C 57,95 61,45 74,38 C 87,32 89,48 88,142 Z" />
              {/* Fingernail */}
              <path d="M 69,40 C 69,31 82,31 82,40 L 82,53 C 82,57 69,57 69,53 Z" style={getNailStyle("L_RING")} />
              {/* Anatomical Knuckle Folds */}
              <path d="M 71,85 Q 76,83 80,85" stroke="#c98257" strokeWidth="1.2" fill="none" />
              <path d="M 72,90 Q 76,88 79,90" stroke="#c98257" strokeWidth="1.2" fill="none" />
            </g>

            {/* LEFT MIDDLE (L_MIDDLE) */}
            <g style={getFingerStyle("L_MIDDLE")}>
              {/* Realistic curved finger capsule - Tallest */}
              <path d="M 94,140 C 94,80 97,22 111,18 C 125,14 127,28 126,140 Z" />
              {/* Fingernail */}
              <path d="M 106,20 C 106,10 119,10 119,20 L 120,35 C 120,40 106,40 106,35 Z" style={getNailStyle("L_MIDDLE")} />
              {/* Anatomical Knuckle Folds */}
              <path d="M 108,74 Q 113,72 118,74" stroke="#c98257" strokeWidth="1.2" fill="none" />
              <path d="M 109,79 Q 113,77 117,79" stroke="#c98257" strokeWidth="1.2" fill="none" />
            </g>

            {/* LEFT INDEX (L_INDEX) */}
            <g style={getFingerStyle("L_INDEX")}>
              {/* Realistic curved finger capsule */}
              <path d="M 132,142 C 134,90 137,38 150,33 C 163,28 166,42 165,145 Z" />
              {/* Fingernail */}
              <path d="M 145,36 C 145,26 158,26 158,36 L 158,49 C 158,54 145,54 145,49 Z" style={getNailStyle("L_INDEX")} />
              {/* Anatomical Knuckle Folds */}
              <path d="M 147,84 Q 152,82 156,84" stroke="#c98257" strokeWidth="1.2" fill="none" />
              <path d="M 148,89 Q 152,87 155,89" stroke="#c98257" strokeWidth="1.2" fill="none" />
            </g>

            {/* LEFT THUMB (L_THUMB) */}
            <g style={getFingerStyle("L_THUMB")}>
              {/* Thumb angled inward towards spacebar */}
              <path d="M 166,155 C 185,130 225,145 205,185 L 180,185 Z" />
              {/* Fingernail */}
              <path d="M 194,146 C 200,140 210,150 205,158 L 198,165 C 193,168 188,155 194,146 Z" style={getNailStyle("L_THUMB")} />
            </g>
          </svg>
        </div>

        {/* RIGHT HAND CARTOON SVG - Realistic human hand silhouette with transparency */}
        <div className="relative w-44 sm:w-56 h-40 sm:h-48">
          <svg
            viewBox="0 0 260 230"
            className="w-full h-full overflow-visible"
          >
            <defs>
              <linearGradient id="skinToneR" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#fad0b4" />
                <stop offset="50%" stopColor="#f3ba94" />
                <stop offset="100%" stopColor="#e49e75" />
              </linearGradient>
              <linearGradient id="palmToneR" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#f3ba94" />
                <stop offset="100%" stopColor="#d68f63" />
              </linearGradient>
            </defs>

            {/* Right Palm & Wrist Base (Transparent 45% so keys show through) */}
            <g opacity="0.45">
              <path
                d="M 65,145 C 115,145 85,150 70,165 C 45,190 45,230 65,230 L 220,230 C 240,230 235,185 230,145 Z"
                fill="url(#palmToneR)"
                stroke="#bd7f58"
                strokeWidth="2.5"
              />
              {/* Wrist & Palm Anatomical Creases */}
              <path d="M 82,210 Q 145,215 208,210" stroke="#d68f63" strokeWidth="2" fill="none" strokeDasharray="5 4" />
              <path d="M 92,180 Q 140,185 198,175" stroke="#d68f63" strokeWidth="1.5" fill="none" opacity="0.6" />
              <path d="M 110,158 Q 155,165 190,160" stroke="#d68f63" strokeWidth="1.2" fill="none" opacity="0.4" />
            </g>

            {/* RIGHT THUMB (R_THUMB) */}
            <g style={getFingerStyle("R_THUMB")}>
              {/* Thumb angled inward to left */}
              <path d="M 94,155 C 75,130 35,145 55,185 L 80,185 Z" />
              {/* Fingernail */}
              <path d="M 66,146 C 60,140 50,150 55,158 L 62,165 C 67,168 72,155 66,146 Z" style={getNailStyle("R_THUMB")} />
            </g>

            {/* RIGHT INDEX (R_INDEX) */}
            <g style={getFingerStyle("R_INDEX")}>
              {/* Realistic curved finger capsule */}
              <path d="M 95,145 C 94,42 97,28 110,33 C 123,38 126,90 128,142 Z" />
              {/* Fingernail */}
              <path d="M 102,36 C 102,26 115,26 115,36 L 115,49 C 115,54 102,54 102,49 Z" style={getNailStyle("R_INDEX")} />
              {/* Anatomical Knuckle Folds */}
              <path d="M 104,84 Q 108,82 113,84" stroke="#c98257" strokeWidth="1.2" fill="none" />
              <path d="M 105,89 Q 109,87 112,89" stroke="#c98257" strokeWidth="1.2" fill="none" />
            </g>

            {/* RIGHT MIDDLE (R_MIDDLE) */}
            <g style={getFingerStyle("R_MIDDLE")}>
              {/* Realistic curved finger capsule - Tallest */}
              <path d="M 134,140 C 133,28 135,14 149,18 C 163,22 166,80 166,140 Z" />
              {/* Fingernail */}
              <path d="M 141,20 C 141,10 154,10 154,20 L 155,35 C 155,40 141,40 141,35 Z" style={getNailStyle("R_MIDDLE")} />
              {/* Anatomical Knuckle Folds */}
              <path d="M 143,74 Q 147,72 152,74" stroke="#c98257" strokeWidth="1.2" fill="none" />
              <path d="M 144,79 Q 148,77 151,79" stroke="#c98257" strokeWidth="1.2" fill="none" />
            </g>

            {/* RIGHT RING (R_RING) */}
            <g style={getFingerStyle("R_RING")}>
              {/* Realistic curved finger capsule */}
              <path d="M 172,142 C 171,48 173,32 186,38 C 199,45 203,95 202,142 Z" />
              {/* Fingernail */}
              <path d="M 178,40 C 178,31 191,31 191,40 L 191,53 C 191,57 178,57 178,53 Z" style={getNailStyle("R_RING")} />
              {/* Anatomical Knuckle Folds */}
              <path d="M 180,85 Q 184,83 189,85" stroke="#c98257" strokeWidth="1.2" fill="none" />
              <path d="M 181,90 Q 185,88 188,90" stroke="#c98257" strokeWidth="1.2" fill="none" />
            </g>

            {/* RIGHT PINKY (R_PINKY) */}
            <g style={getFingerStyle("R_PINKY")}>
              {/* Realistic curved finger capsule */}
              <path d="M 207,145 C 210,68 216,55 227,65 C 239,78 238,110 232,145 Z" />
              {/* Fingernail */}
              <path d="M 216,67 C 216,60 227,60 227,67 L 227,78 C 227,82 216,82 216,78 Z" style={getNailStyle("R_PINKY")} />
              {/* Anatomical Knuckle Folds */}
              <path d="M 217,98 Q 220,96 225,98" stroke="#c98257" strokeWidth="1.2" fill="none" />
              <path d="M 218,103 Q 221,101 224,103" stroke="#c98257" strokeWidth="1.2" fill="none" />
            </g>
          </svg>
        </div>

      </div>
    </div>
  );
}
