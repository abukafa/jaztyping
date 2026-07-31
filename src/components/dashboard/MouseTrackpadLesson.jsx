"use client";
import React, { useState } from "react";
import {
  ArrowLeftIcon,
  CheckCircleIcon,
  TrophyIcon,
  MouseIcon,
  KeyboardIcon,
  MonitorIcon,
  LaptopIcon,
  TargetIcon,
  PlayIcon,
} from "../common/Icons";

export default function MouseTrackpadLesson({ onBack = () => {} }) {
  const [activeTab, setActiveTab] = useState("intro");

  // Click Tester State for Intro Tab
  const [leftClicks, setLeftClicks] = useState(0);
  const [rightClicks, setRightClicks] = useState(0);
  const [doubleClicks, setDoubleClicks] = useState(0);
  const [clickMessage, setClickMessage] = useState(
    "Coba lakukan Klik Kiri, Klik Kanan, atau Klik Ganda di area ini!",
  );
  const [clickEffectColor, setClickEffectColor] = useState(
    "border-slate-300 dark:border-slate-600",
  );

  // Dragging Practice State for Dragging Tab
  const initialItems = [
    {
      id: "mouse",
      name: "Mouse USB",
      type: "mouse",
      target: "zone_mouse",
      color: "from-blue-500 to-sky-600",
    },
    {
      id: "keyboard",
      name: "Keyboard QWERTY",
      type: "keyboard",
      target: "zone_keyboard",
      color: "from-emerald-500 to-green-600",
    },
    {
      id: "monitor",
      name: "Monitor Layar",
      type: "monitor",
      target: "zone_monitor",
      color: "from-purple-500 to-indigo-600",
    },
    {
      id: "laptop",
      name: "Laptop Portabel",
      type: "laptop",
      target: "zone_laptop",
      color: "from-amber-500 to-orange-600",
    },
  ];

  const zones = [
    {
      id: "zone_mouse",
      title: "Kotak Mouse",
      accept: "mouse",
      colorBg: "bg-blue-50 dark:bg-blue-950/30",
      colorBorder: "border-blue-400",
    },
    {
      id: "zone_keyboard",
      title: "Kotak Keyboard",
      accept: "keyboard",
      colorBg: "bg-emerald-50 dark:bg-emerald-950/30",
      colorBorder: "border-emerald-400",
    },
    {
      id: "zone_monitor",
      title: "Kotak Monitor",
      accept: "monitor",
      colorBg: "bg-purple-50 dark:bg-purple-950/30",
      colorBorder: "border-purple-400",
    },
    {
      id: "zone_laptop",
      title: "Kotak Laptop",
      accept: "laptop",
      colorBg: "bg-amber-50 dark:bg-amber-950/30",
      colorBorder: "border-amber-400",
    },
  ];

  const [poolItems, setPoolItems] = useState(initialItems);
  const [placedItems, setPlacedItems] = useState({});
  const [draggedItem, setDraggedItem] = useState(null);
  const [dragOverZone, setDragOverZone] = useState(null);

  const renderIcon = (type, className = "w-6 h-6") => {
    switch (type) {
      case "mouse":
        return <MouseIcon className={className} />;
      case "keyboard":
        return <KeyboardIcon className={className} />;
      case "monitor":
        return <MonitorIcon className={className} />;
      case "laptop":
        return <LaptopIcon className={className} />;
      default:
        return <MouseIcon className={className} />;
    }
  };

  // Click Tester Handlers
  const handleLeftClick = () => {
    setLeftClicks((prev) => prev + 1);
    setClickMessage("Klik Kiri (Left Click) Berhasil terdeteksi!");
    setClickEffectColor("border-blue-500 bg-blue-50/50 dark:bg-blue-950/30");
  };

  const handleRightClick = (e) => {
    e.preventDefault();
    setRightClicks((prev) => prev + 1);
    setClickMessage(
      "Klik Kanan (Right Click / Context Menu) Berhasil terdeteksi!",
    );
    setClickEffectColor(
      "border-purple-500 bg-purple-50/50 dark:bg-purple-950/30",
    );
  };

  const handleDoubleClick = () => {
    setDoubleClicks((prev) => prev + 1);
    setClickMessage(
      "Klik Ganda (Double Click / Buka Item) Berhasil terdeteksi!",
    );
    setClickEffectColor(
      "border-yellow-500 bg-yellow-50/50 dark:bg-yellow-950/30",
    );
  };

  // Drag & Drop Handlers
  const handleDragStart = (item) => {
    setDraggedItem(item);
  };

  const handleDragOver = (e, zoneId) => {
    e.preventDefault();
    setDragOverZone(zoneId);
  };

  const handleDragLeave = () => {
    setDragOverZone(null);
  };

  const handleDrop = (e, zone) => {
    e.preventDefault();
    setDragOverZone(null);
    if (!draggedItem) return;

    if (draggedItem.target === zone.id) {
      setPlacedItems((prev) => ({ ...prev, [zone.id]: draggedItem }));
      setPoolItems((prev) => prev.filter((item) => item.id !== draggedItem.id));
      setDraggedItem(null);
    }
  };

  const resetDraggingLesson = () => {
    setPoolItems(initialItems);
    setPlacedItems({});
    setDraggedItem(null);
    setDragOverZone(null);
  };

  const isDraggingComplete = poolItems.length === 0;

  return (
    <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl overflow-hidden border border-slate-200 dark:border-slate-700">
      {/* Top Header Bar */}
      <div className="bg-[#2eb5f0] text-white py-3.5 px-6 flex items-center justify-between shadow-md">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white font-bold px-3 py-1.5 rounded-xl text-xs sm:text-sm transition-all shadow"
        >
          <ArrowLeftIcon className="w-4 h-4" />
          <span>Back to Lesson</span>
        </button>

        <h2 className="text-base sm:text-xl font-extrabold text-white tracking-wide text-center">
          Using a Mouse or Trackpad
        </h2>

        <div className="text-xs sm:text-sm font-semibold bg-sky-900/40 px-3.5 py-1 rounded-full">
          Pre-Keyboarding
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="bg-sky-50 dark:bg-slate-900/80 border-b border-sky-100 dark:border-slate-700 px-6 pt-3 flex gap-4">
        <button
          type="button"
          onClick={() => setActiveTab("intro")}
          className={`pb-3 px-4 font-extrabold text-sm sm:text-base border-b-4 transition-all flex items-center gap-2 ${
            activeTab === "intro"
              ? "border-blue-500 text-blue-600 dark:text-blue-400"
              : "border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400"
          }`}
        >
          <MouseIcon className="w-4 h-4" />
          <span>Pengenalan Fungsi</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("dragging")}
          className={`pb-3 px-4 font-extrabold text-sm sm:text-base border-b-4 transition-all flex items-center gap-2 ${
            activeTab === "dragging"
              ? "border-blue-500 text-blue-600 dark:text-blue-400"
              : "border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400"
          }`}
        >
          <TargetIcon className="w-4 h-4" />
          <span>Latihan Dragging</span>
          {isDraggingComplete && (
            <span className="bg-emerald-500 text-white text-[10px] px-2 py-0.5 rounded-full">
              Selesai!
            </span>
          )}
        </button>
      </div>

      {/* MAIN CONTENT AREA */}
      <div className="p-6 sm:p-8 bg-[#f5f8fc] dark:bg-slate-900/50 min-h-[520px]">
        {/* ========================================================
           TAB 1: PENGENALAN FUNGSI MOUSE & TRACKPAD
           ======================================================== */}
        {activeTab === "intro" && (
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Header Description */}
            <div className="text-center space-y-2">
              <h3 className="text-xl sm:text-2xl font-black text-slate-800 dark:text-white">
                Mengenal Tombol Mouse &amp; Fungsi Trackpad
              </h3>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                Mouse dan Trackpad adalah perangkat utama untuk mengarahkan
                kursor di layar komputer. Pelajari fungsi setiap bagian di bawah
                ini!
              </p>
            </div>

            {/* Mouse & Trackpad Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Card 1: Mouse Anatomy */}
              <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-md border border-slate-200 dark:border-slate-700 flex flex-col justify-between space-y-4">
                <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-700 pb-3">
                  <div className="w-12 h-12 rounded-2xl bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center">
                    <MouseIcon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <h4 className="text-lg font-extrabold text-slate-800 dark:text-white">
                      Mouse Komputer
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Perangkat eksternal yang dikendalikan tangan
                    </p>
                  </div>
                </div>

                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-sky-50 dark:bg-sky-950/40 border border-sky-100 dark:border-sky-900">
                    <span className="font-bold text-sky-600 dark:text-sky-400 min-w-[90px]">
                      Klik Kiri:
                    </span>
                    <span className="text-slate-600 dark:text-slate-300">
                      Tombol utama untuk memilih ikon, menekan tombol, dan
                      mengklik tautan.
                    </span>
                  </div>

                  <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-purple-50 dark:bg-purple-950/40 border border-purple-100 dark:border-purple-900">
                    <span className="font-bold text-purple-600 dark:text-purple-400 min-w-[90px]">
                      Klik Kanan:
                    </span>
                    <span className="text-slate-600 dark:text-slate-300">
                      Tombol untuk membuka menu opsi tambahan (context menu).
                    </span>
                  </div>

                  <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-100 dark:border-amber-900">
                    <span className="font-bold text-amber-600 dark:text-amber-400 min-w-[90px]">
                      Roda Gulir:
                    </span>
                    <span className="text-slate-600 dark:text-slate-300">
                      Roda di tengah (Scroll Wheel) untuk menggulir halaman ke
                      atas dan ke bawah.
                    </span>
                  </div>
                </div>
              </div>

              {/* Card 2: Trackpad Anatomy */}
              <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-md border border-slate-200 dark:border-slate-700 flex flex-col justify-between space-y-4">
                <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-700 pb-3">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center">
                    <LaptopIcon className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <div>
                    <h4 className="text-lg font-extrabold text-slate-800 dark:text-white">
                      Trackpad Laptop
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Area sentuh datar pada laptop
                    </p>
                  </div>
                </div>

                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900">
                    <span className="font-bold text-indigo-600 dark:text-indigo-400 min-w-[90px]">
                      Tap 1 Jari:
                    </span>
                    <span className="text-slate-600 dark:text-slate-300">
                      Ketuk lembut dengan satu jari untuk melakukan Klik Kiri.
                    </span>
                  </div>

                  <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900">
                    <span className="font-bold text-emerald-600 dark:text-emerald-400 min-w-[90px]">
                      Tap 2 Jari:
                    </span>
                    <span className="text-slate-600 dark:text-slate-300">
                      Ketuk dengan dua jari secara bersamaan untuk melakukan
                      Klik Kanan.
                    </span>
                  </div>

                  <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-100 dark:border-rose-900">
                    <span className="font-bold text-rose-600 dark:text-rose-400 min-w-[90px]">
                      Geser 2 Jari:
                    </span>
                    <span className="text-slate-600 dark:text-slate-300">
                      Geser dua jari ke atas atau ke bawah untuk menggulir
                      halaman.
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Click Tester Box */}
            <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-lg border border-slate-200 dark:border-slate-700 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h4 className="text-base sm:text-lg font-black text-slate-800 dark:text-white">
                    Uji Coba Tombol Mouse (Click Tester)
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                    Cobalah fungsi klik kiri, klik kanan, atau klik ganda pada
                    kotak pengujian di bawah:
                  </p>
                </div>

                <div className="flex gap-4 text-xs font-bold">
                  <span className="bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 px-3 py-1.5 rounded-xl">
                    Klik Kiri: {leftClicks}
                  </span>
                  <span className="bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300 px-3 py-1.5 rounded-xl">
                    Klik Kanan: {rightClicks}
                  </span>
                  <span className="bg-yellow-100 dark:bg-yellow-900/50 text-yellow-700 dark:text-yellow-300 px-3 py-1.5 rounded-xl">
                    Klik Ganda: {doubleClicks}
                  </span>
                </div>
              </div>

              {/* The clickable test zone */}
              <div
                onClick={handleLeftClick}
                onContextMenu={handleRightClick}
                onDoubleClick={handleDoubleClick}
                className={`
                  h-44 rounded-2xl border-2 border-dashed transition-all duration-300
                  flex flex-col items-center justify-center p-6 text-center cursor-pointer select-none
                  ${clickEffectColor}
                `}
              >
                <MouseIcon className="w-10 h-10 text-slate-600 dark:text-slate-300 mx-auto mb-2" />
                <div className="text-sm sm:text-base font-extrabold text-slate-800 dark:text-white">
                  {clickMessage}
                </div>
                <div className="text-xs text-slate-400 dark:text-slate-500 mt-2">
                  (Klik Kiri, Klik Kanan, atau Klik Ganda mouse kamu di sini)
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("dragging");
                  }}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-extrabold px-6 py-2.5 rounded-xl shadow-md transition-all flex items-center gap-2"
                >
                  <span>Lanjut ke Latihan Dragging</span>
                  <span className="font-bold">→</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================
           TAB 2: LATIHAN DRAGGING (DRAG & DROP PRACTICE ARENA)
           ======================================================== */}
        {activeTab === "dragging" && (
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Instruction Banner */}
            <div className="text-center space-y-2">
              <h3 className="text-xl sm:text-2xl font-black text-slate-800 dark:text-white">
                Latihan Drag &amp; Drop (Klik, Tahan &amp; Seret)
              </h3>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                Tekan dan tahan tombol kiri mouse pada ikon perangkat di bawah,
                lalu seret (drag) dan lepaskan (drop) ke dalam kotak tujuannya
                yang cocok!
              </p>
            </div>

            {/* Draggable Items Pool */}
            <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-md border border-slate-200 dark:border-slate-700 space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-sm sm:text-base font-bold text-slate-700 dark:text-slate-300">
                  Item yang Harus Dipindahkan ({poolItems.length} tersisa)
                </h4>
                <button
                  type="button"
                  onClick={resetDraggingLesson}
                  className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                >
                  Ulangi Latihan
                </button>
              </div>

              {poolItems.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 py-2">
                  {poolItems.map((item) => (
                    <div
                      key={item.id}
                      draggable={true}
                      onDragStart={() => handleDragStart(item)}
                      className="h-44 rounded-3xl border-2 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 hover:border-blue-400 dark:hover:border-blue-500 flex flex-col items-center justify-center p-4 text-center cursor-grab active:cursor-grabbing hover:scale-105 active:scale-95 transition-all shadow-md hover:shadow-xl select-none group"
                    >
                      <div
                        className={`w-20 h-20 bg-gradient-to-br ${item.color} text-white rounded-2xl flex items-center justify-center mx-auto shadow-md mb-3 group-hover:scale-110 transition-transform`}
                      >
                        {renderIcon(item.type, "w-12 h-12 text-white")}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-6 text-center text-emerald-600 dark:text-emerald-400 font-extrabold flex items-center justify-center gap-2">
                  <CheckCircleIcon className="w-5 h-5 text-emerald-500" />
                  <span>Semua item berhasil dipindahkan! Bagus sekali!</span>
                </div>
              )}
            </div>

            {/* Target Drop Zones Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {zones.map((zone) => {
                const isOver = dragOverZone === zone.id;
                const itemPlaced = placedItems[zone.id];

                return (
                  <div
                    key={zone.id}
                    onDragOver={(e) => handleDragOver(e, zone.id)}
                    onDragLeave={handleDragLeave}
                    onDrop={(e) => handleDrop(e, zone)}
                    className={`
                      h-44 rounded-3xl border-2 flex flex-col items-center justify-center p-4 text-center transition-all duration-200
                      ${isOver ? "border-blue-500 bg-blue-100/70 dark:bg-blue-900/40 scale-105 shadow-xl" : `${zone.colorBorder} ${zone.colorBg}`}
                      ${itemPlaced ? "border-solid border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/40" : "border-dashed"}
                    `}
                  >
                    {itemPlaced ? (
                      <div className="space-y-2 animate-bounce-subtle">
                        <div className="w-14 h-14 bg-emerald-500 text-white rounded-2xl flex items-center justify-center mx-auto shadow-md">
                          {renderIcon(itemPlaced.type, "w-8 h-8 text-white")}
                        </div>
                        <div className="text-sm font-black text-emerald-800 dark:text-emerald-200">
                          {itemPlaced.name}
                        </div>
                        <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center justify-center gap-1">
                          <CheckCircleIcon className="w-4 h-4" />
                          <span>Tepat Sasaran!</span>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-2 text-slate-500 dark:text-slate-400">
                        <div className="flex justify-center opacity-60">
                          {renderIcon(
                            zone.accept,
                            "w-8 h-8 text-slate-500 dark:text-slate-400",
                          )}
                        </div>
                        <div className="text-sm font-extrabold text-slate-700 dark:text-slate-200">
                          {zone.title}
                        </div>
                        <div className="text-xs opacity-75">
                          (Seret <strong>{zone.accept.toUpperCase()}</strong> ke
                          sini)
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Celebration Card when all items are dragged correctly */}
            {isDraggingComplete && (
              <div className="bg-gradient-to-r from-emerald-500 to-green-600 text-white p-6 sm:p-8 rounded-3xl shadow-2xl text-center space-y-4 animate-pulse-subtle">
                <div className="flex justify-center">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                    <TrophyIcon className="w-10 h-10 text-yellow-300" />
                  </div>
                </div>

                <h3 className="text-2xl sm:text-3xl font-black">
                  Luar Biasa! Kamu Menguasai Drag &amp; Drop!
                </h3>
                <p className="text-sm sm:text-base opacity-95 max-w-xl mx-auto">
                  Kamu telah memahami cara menggunakan tombol klik dan menyeret
                  kursor mouse dengan lancar. Sekarang kamu siap untuk belajar
                  mengetik!
                </p>

                <div className="flex flex-wrap justify-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={resetDraggingLesson}
                    className="bg-white/20 hover:bg-white/30 text-white font-bold px-6 py-3 rounded-xl transition-all"
                  >
                    Ulangi Latihan Dragging
                  </button>
                  <button
                    type="button"
                    onClick={onBack}
                    className="bg-yellow-400 hover:bg-yellow-500 text-slate-900 font-extrabold px-8 py-3 rounded-xl shadow-lg transition-all"
                  >
                    Kembali ke Daftar Lesson →
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
