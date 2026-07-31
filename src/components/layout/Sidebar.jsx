"use client";
import React from "react";
import { CrownIcon, ChevronRightIcon, SparklesIcon } from "../common/Icons";

export default function Sidebar({
  activeCategory = "keys_1",
  onSelectCategory = () => {},
}) {
  const sections = [
    {
      title: "Learn to Type",
      items: [
        {
          id: "keys_1",
          label: "Learn the Keys 1",
          subtitle: null,
          hasArrow: true,
          activeStyle: "bg-[#2eb5f0] text-white shadow-md font-bold",
          defaultStyle:
            "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700",
        },
        {
          id: "keys_2",
          label: "Learn the Keys 2",
          subtitle: null,
          hasArrow: true,
          defaultStyle:
            "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700",
        },
      ],
    },
    {
      title: "Classic Lessons",
      items: [
        {
          id: "classic_1",
          label: "Home Row",
          subtitle: "Lesson 1 - 5 & Reviews",
          crown: false,
          defaultStyle:
            "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700",
        },
        {
          id: "classic_2",
          label: "Top Row",
          subtitle: "Lesson 6 - 10 & Reviews",
          crown: false,
          defaultStyle:
            "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700",
        },
        {
          id: "classic_3",
          label: "Bottom Row",
          subtitle: "Lesson 11 - 15 & Reviews",
          crown: false,
          defaultStyle:
            "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700",
        },
        {
          id: "classic_6",
          label: "All Keys",
          subtitle: "Lesson 16 - 17 & 6 Reviews",
          crown: true,
          defaultStyle:
            "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700",
        },
      ],
    },
    {
      title: "Advanced Lessons",
      items: [
        {
          id: "advanced_1",
          label: "Home Row",
          subtitle: "Advanced Lesson 1 - 3 & Review",
          crown: true,
          defaultStyle:
            "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700",
        },
        {
          id: "advanced_2",
          label: "Top Row",
          subtitle: "Advanced Lesson 4 - 7 & Reviews",
          crown: true,
          defaultStyle:
            "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700",
        },
        {
          id: "advanced_3",
          label: "Bottom Row",
          subtitle: "Advanced Lesson 8 - 9 & Review",
          crown: true,
          defaultStyle:
            "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700",
        },
        {
          id: "advanced_4",
          label: "All Row",
          subtitle: "Advanced Lesson 10 - 11 & Review",
          crown: true,
          defaultStyle:
            "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700",
        },
      ],
    },
    {
      title: "Personalized Practice",
      items: [
        {
          id: "problem_keys",
          label: "Personalized Practice",
          subtitle: "Custom Keys (Error Keys)",
          sparkle: true,
          defaultStyle:
            "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700",
        },
      ],
    },
  ];

  return (
    <aside className="w-full lg:w-72 flex-shrink-0 space-y-5">
      {sections.map((section, idx) => (
        <div key={idx} className="space-y-2">
          {/* Section Header */}
          <h3 className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider px-2">
            {section.title}
          </h3>

          {/* Section Cards */}
          <div className="space-y-2.5">
            {section.items.map((item) => {
              const isActive = activeCategory === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectCategory(item.id)}
                  className={`
                    w-full text-left p-3.5 rounded-2xl border transition-all duration-200
                    flex items-center justify-between shadow-sm
                    ${
                      isActive
                        ? item.activeStyle ||
                          "bg-[#2eb5f0] text-white border-blue-400 font-bold shadow-md scale-[1.02]"
                        : `${item.defaultStyle} border-slate-200/80 dark:border-slate-700/80`
                    }
                  `}
                >
                  <div className="flex-1 min-w-0 pr-2">
                    <div
                      className={`text-sm font-bold truncate flex items-center gap-1.5 ${isActive ? "text-white" : "text-slate-800 dark:text-slate-100"}`}
                    >
                      <span>{item.label}</span>
                      {item.sparkle && (
                        <SparklesIcon className="w-4 h-4 inline text-amber-500" />
                      )}
                    </div>
                    {item.subtitle && (
                      <div
                        className={`text-[11px] truncate mt-0.5 ${isActive ? "text-sky-100" : "text-slate-400"}`}
                      >
                        {item.subtitle}
                      </div>
                    )}
                  </div>

                  {/* Right Icons: Arrow or Crown */}
                  <div className="flex-shrink-0 flex items-center">
                    {item.hasArrow && (
                      <div
                        className={`
                        w-6 h-6 rounded-md flex items-center justify-center transition-colors
                        ${isActive ? "bg-white/20 text-white" : "bg-slate-100 dark:bg-slate-700 text-slate-400"}
                      `}
                      >
                        <ChevronRightIcon className="w-4 h-4" />
                      </div>
                    )}
                    {item.crown && (
                      <div className="w-7 h-7 rounded-full bg-amber-100 dark:bg-amber-900/40 flex items-center justify-center">
                        <CrownIcon className="w-4 h-4 text-amber-500" />
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </aside>
  );
}
