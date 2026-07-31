"use client";
import React, { useState } from "react";
import {
  ArrowLeftIcon,
  HddIcon,
  CpuIcon,
  CaseIcon,
  MonitorIcon,
  KeyboardIcon,
  MouseIcon,
  SpeakersIcon,
  PrinterIcon,
  CheckCircleIcon,
} from "../common/Icons";

export default function ComputerPartsLesson({ onBack = () => {} }) {
  const [selectedPart, setSelectedPart] = useState("CPU");
  const [completedParts, setCompletedParts] = useState(["CPU"]);

  const parts = [
    {
      id: "HDD",
      name: "HDD",
      fullName: "Hard Disk Drive / SSD (Storage)",
      description:
        "Menyimpan data, sistem operasi, foto, dan file pelajaran secara permanen di komputer.",
      icon: HddIcon,
      highlightBox: "left-[14%] top-[25%] w-[15%] h-[28%]",
    },
    {
      id: "CPU",
      name: "CPU",
      fullName: "Central Processing Unit (Prosesor)",
      description:
        "Otak komputer yang memproses semua perintah, perhitungan, dan instruksi program typing.com.",
      icon: CpuIcon,
      highlightBox: "left-[28%] top-[25%] w-[12%] h-[28%]",
    },
    {
      id: "Case",
      name: "Case",
      fullName: "PC Tower Case (Casing Komputer)",
      description:
        "Wadah pelindung yang melindungi motherboard, CPU, RAM, dan hard drive dari debu dan benturan.",
      icon: CaseIcon,
      highlightBox: "left-[37%] top-[22%] w-[11%] h-[42%]",
    },
    {
      id: "Monitor",
      name: "Monitor",
      fullName: "Display Monitor (Layar Komputer)",
      description:
        "Menampilkan antarmuka visual, teks pelajaran mengetik, video, dan grafik kepada pengguna.",
      icon: MonitorIcon,
      highlightBox: "left-[50%] top-[22%] w-[18%] h-[42%]",
    },
    {
      id: "Keyboard",
      name: "Keyboard",
      fullName: "Keyboard (Papan Ketik)",
      description:
        "Perangkat input utama untuk mengetik huruf, angka, simbol, dan perintah ke dalam komputer.",
      icon: KeyboardIcon,
      highlightBox: "left-[48%] top-[70%] w-[20%] h-[18%]",
    },
    {
      id: "Mouse",
      name: "Mouse",
      fullName: "Computer Mouse / Trackpad",
      description:
        "Perangkat penunjuk untuk menggerakkan kursor, mengklik tombol, dan memilih menu di layar.",
      icon: MouseIcon,
      highlightBox: "left-[71%] top-[71%] w-[6%] h-[16%]",
    },
    {
      id: "Speakers",
      name: "Speakers",
      fullName: "Audio Speakers (Pengeras Suara)",
      description:
        "Menghasilkan suara, musik latar, dan efek suara ketikan saat kamu latihan mengetik.",
      icon: SpeakersIcon,
      highlightBox: "left-[80%] top-[65%] w-[12%] h-[25%]",
    },
  ];

  const handleSelect = (id) => {
    setSelectedPart(id);
    if (!completedParts.includes(id)) {
      setCompletedParts([...completedParts, id]);
    }
  };

  const currentPartObj = parts.find((p) => p.id === selectedPart) || parts[0];

  return (
    <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl overflow-hidden border border-slate-200 dark:border-slate-700">
      {/* Top Header Bar matching pic_3 */}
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
          Parts of a Computer
        </h2>

        <div className="text-xs sm:text-sm font-semibold bg-sky-900/40 px-3 py-1 rounded-full">
          Pre-Keyboarding
        </div>
      </div>

      {/* Main Container */}
      <div className="p-4 sm:p-8 space-y-6 bg-[#f0f7fd] dark:bg-slate-900/50">
        {/* Selected Hardware Explanation Card */}
        <div className="max-w-4xl mx-auto bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-md border-l-8 border-[#2eb5f0] flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-sky-50 dark:bg-slate-700 rounded-2xl flex-shrink-0">
              <currentPartObj.icon className="w-12 h-12" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-800 dark:text-white">
                  {currentPartObj.fullName}
                </h3>
                {completedParts.includes(selectedPart) && (
                  <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                    <CheckCircleIcon className="w-3.5 h-3.5 inline" />{" "}
                    Dipelajari
                  </span>
                )}
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                {currentPartObj.description}
              </p>
            </div>
          </div>

          <div className="text-right flex-shrink-0 hidden sm:block">
            <div className="text-xs font-semibold text-slate-400">
              Progres Eksplorasi
            </div>
            <div className="text-base font-black text-blue-600 dark:text-blue-400">
              {completedParts.length} / {parts.length} Bagian
            </div>
          </div>
        </div>

        {/* Bottom Hardware Icon Shelf matching pic_3 */}
        <div className="bg-slate-200/90 dark:bg-slate-800 p-4 sm:p-6 rounded-2xl max-w-4xl mx-auto border border-slate-300 dark:border-slate-700 shadow-inner">
          <div className="grid grid-cols-4 sm:grid-cols-7 gap-3">
            {parts.map((part) => {
              const isSelected = selectedPart === part.id;
              const IconComponent = part.icon;
              return (
                <button
                  key={part.id}
                  type="button"
                  onClick={() => handleSelect(part.id)}
                  className={`
                    flex flex-col items-center justify-center p-3 rounded-2xl transition-all duration-150
                    ${
                      isSelected
                        ? "bg-white dark:bg-slate-700 shadow-lg scale-105 ring-2 ring-blue-500 font-extrabold text-blue-600 dark:text-blue-300"
                        : "bg-white/70 dark:bg-slate-700/60 hover:bg-white dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold"
                    }
                  `}
                >
                  <IconComponent className="w-10 h-10 sm:w-12 sm:h-12 mb-1.5" />
                  <span className="text-xs sm:text-sm">{part.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
