"use client";
import React, { useState, useEffect } from "react";
import { PlayIcon } from "../common/Icons";
import { CheckCircle2, Star } from "lucide-react";
import { getAllLessonProgress } from "../../lib/offlineProgress";

export default function LessonList({
  activeCategory = "keys_1",
  onSelectLesson = () => {},
  progressPercent = 0,
}) {
  const [completedLessons, setCompletedLessons] = useState({});

  useEffect(() => {
    const refreshCompleted = () => {
      setCompletedLessons(getAllLessonProgress());
    };
    refreshCompleted();
    window.addEventListener("jaz_typing_progress_updated", refreshCompleted);
    window.addEventListener("storage", refreshCompleted);
    return () => {
      window.removeEventListener("jaz_typing_progress_updated", refreshCompleted);
      window.removeEventListener("storage", refreshCompleted);
    };
  }, []);
  // Curriculum data definition matching user requirements
  const curricula = {
    keys_1: {
      title: "The Keys - Part 1",
      sections: [
        {
          title: "Pre Keyboard Skills",
          lessons: [
            {
              id: "intro",
              number: 1,
              title: "Introduction to Typing",
              screens: 4,
              buttonStyle: "bg-[#ffc83b] hover:bg-[#e8ab1a] text-slate-900",
            },
            {
              id: "mouse_trackpad",
              number: 2,
              title: "Using a Mouse or Trackpad",
              screens: 6,
              buttonStyle:
                "bg-[#bce6fa] hover:bg-[#97d8f7] text-[#1374a5] dark:bg-sky-700 dark:text-white",
            },
            {
              id: "computer_parts",
              number: 3,
              title: "Parts of a Computer",
              screens: 5,
              buttonStyle:
                "bg-[#bce6fa] hover:bg-[#97d8f7] text-[#1374a5] dark:bg-sky-700 dark:text-white",
            },
          ],
        },
        {
          title: "Starting Up",
          lessons: [
            {
              id: "typing_jfs",
              number: 4,
              title: "J, F, Space",
              screens: 9,
              buttonStyle:
                "bg-[#bce6fa] hover:bg-[#97d8f7] text-[#1374a5] dark:bg-sky-700 dark:text-white",
            },
            {
              id: "typing_urk",
              number: 5,
              title: "U, R, K",
              screens: 8,
              buttonStyle:
                "bg-[#bce6fa] hover:bg-[#97d8f7] text-[#1374a5] dark:bg-sky-700 dark:text-white",
            },
            {
              id: "typing_dei",
              number: 6,
              title: "D, E, I",
              screens: 8,
              buttonStyle:
                "bg-[#bce6fa] hover:bg-[#97d8f7] text-[#1374a5] dark:bg-sky-700 dark:text-white",
            },
            {
              id: "typing_cgn",
              number: 7,
              title: "C, G, N",
              screens: 10,
              buttonStyle:
                "bg-[#bce6fa] hover:bg-[#97d8f7] text-[#1374a5] dark:bg-sky-700 dark:text-white",
            },
          ],
        },
      ],
    },
    keys_2: {
      title: "The Keys - Part 2",
      sections: [
        {
          title: "Reaching out",
          lessons: [
            {
              id: "keys2_tsl",
              number: 1,
              title: "T, S, and L Keys",
              screens: 8,
              buttonStyle: "bg-[#ffc83b] hover:bg-[#e8ab1a] text-slate-900",
            },
            {
              id: "keys2_oba",
              number: 2,
              title: "O, B, and A Keys",
              screens: 8,
              buttonStyle:
                "bg-[#bce6fa] hover:bg-[#97d8f7] text-[#1374a5] dark:bg-sky-700 dark:text-white",
            },
            {
              id: "keys2_vhm",
              number: 3,
              title: "V, H, and M Keys",
              screens: 8,
              buttonStyle:
                "bg-[#bce6fa] hover:bg-[#97d8f7] text-[#1374a5] dark:bg-sky-700 dark:text-white",
            },
          ],
        },
        {
          title: "The home Stretch",
          lessons: [
            {
              id: "keys2_wxsemi",
              number: 4,
              title: "W, X, and ; Keys",
              screens: 8,
              buttonStyle:
                "bg-[#bce6fa] hover:bg-[#97d8f7] text-[#1374a5] dark:bg-sky-700 dark:text-white",
            },
            {
              id: "keys2_qyp",
              number: 5,
              title: "Q, Y, and P Keys",
              screens: 8,
              buttonStyle:
                "bg-[#bce6fa] hover:bg-[#97d8f7] text-[#1374a5] dark:bg-sky-700 dark:text-white",
            },
            {
              id: "keys2_zenter",
              number: 6,
              title: "Z and Enter Keys",
              screens: 7,
              buttonStyle:
                "bg-[#bce6fa] hover:bg-[#97d8f7] text-[#1374a5] dark:bg-sky-700 dark:text-white",
            },
            {
              id: "keys2_period",
              number: 7,
              title: "Period and Comma",
              screens: 7,
              buttonStyle:
                "bg-[#bce6fa] hover:bg-[#97d8f7] text-[#1374a5] dark:bg-sky-700 dark:text-white",
            },
          ],
        },
        {
          title: "Word Practice",
          lessons: [
            {
              id: "keys2_rhyme",
              number: 8,
              title: "Rhyming Words",
              screens: 10,
              buttonStyle:
                "bg-[#bce6fa] hover:bg-[#97d8f7] text-[#1374a5] dark:bg-sky-700 dark:text-white",
            },
            {
              id: "keys2_freq",
              number: 9,
              title: "High Frequency Words",
              screens: 10,
              buttonStyle:
                "bg-[#bce6fa] hover:bg-[#97d8f7] text-[#1374a5] dark:bg-sky-700 dark:text-white",
            },
            {
              id: "keys2_vocab",
              number: 10,
              title: "Vocabulary Practice",
              screens: 10,
              buttonStyle:
                "bg-[#bce6fa] hover:bg-[#97d8f7] text-[#1374a5] dark:bg-sky-700 dark:text-white",
            },
          ],
        },
        {
          title: "Wrapping Up",
          lessons: [
            {
              id: "keys2_rev2",
              number: 11,
              title: "Beginner Review 2",
              screens: 8,
              buttonStyle:
                "bg-[#bce6fa] hover:bg-[#97d8f7] text-[#1374a5] dark:bg-sky-700 dark:text-white",
            },
            {
              id: "keys2_pers",
              number: 12,
              title: "Personalized Practice",
              screens: 6,
              buttonStyle:
                "bg-[#bce6fa] hover:bg-[#97d8f7] text-[#1374a5] dark:bg-sky-700 dark:text-white",
            },
            {
              id: "keys2_assess",
              number: 13,
              title: "Assessment 1",
              screens: 5,
              buttonStyle: "bg-emerald-500 hover:bg-emerald-600 text-white",
            },
          ],
        },
      ],
    },

    // ==========================================
    // CLASSIC LESSONS
    // ==========================================
    classic_1: {
      title: "Classic Lessons: Home Row",
      sections: [
        {
          title: "Home Row",
          lessons: [
            { id: "cls_home_fj", number: 1, title: "Lesson 1 : F J", screens: 2, buttonStyle: "bg-[#bce6fa] hover:bg-[#97d8f7] text-[#1374a5] dark:bg-sky-700 dark:text-white" },
            { id: "cls_home_dk", number: 2, title: "Lesson 2 : D K", screens: 2, buttonStyle: "bg-[#bce6fa] hover:bg-[#97d8f7] text-[#1374a5] dark:bg-sky-700 dark:text-white" },
            { id: "cls_home_fjdk_rev", number: 3, title: "Review 1 : F J D K", screens: 1, buttonStyle: "bg-emerald-500 hover:bg-emerald-600 text-white" },
            { id: "cls_home_sl", number: 4, title: "Lesson 3 : S L", screens: 2, buttonStyle: "bg-[#bce6fa] hover:bg-[#97d8f7] text-[#1374a5] dark:bg-sky-700 dark:text-white" },
            { id: "cls_home_asemi", number: 5, title: "Lesson 4 : A ;", screens: 2, buttonStyle: "bg-[#bce6fa] hover:bg-[#97d8f7] text-[#1374a5] dark:bg-sky-700 dark:text-white" },
            { id: "cls_home_slasemi_rev", number: 6, title: "Review 2 : S L A ;", screens: 1, buttonStyle: "bg-emerald-500 hover:bg-emerald-600 text-white" },
            { id: "cls_home_gh", number: 7, title: "Lesson 5 : G H", screens: 2, buttonStyle: "bg-[#bce6fa] hover:bg-[#97d8f7] text-[#1374a5] dark:bg-sky-700 dark:text-white" },
            { id: "cls_home_all_rev", number: 8, title: "Review 3 : Home Row", screens: 2, buttonStyle: "bg-emerald-500 hover:bg-emerald-600 text-white" },
          ],
        },
      ],
    },
    classic_2: {
      title: "Classic Lessons: Top Row",
      sections: [
        {
          title: "Top Row",
          lessons: [
            { id: "cls_top_ru", number: 6, title: "Lesson 6 : R U", screens: 2, buttonStyle: "bg-[#bce6fa] hover:bg-[#97d8f7] text-[#1374a5] dark:bg-sky-700 dark:text-white" },
            { id: "cls_top_ei", number: 7, title: "Lesson 7 : E I", screens: 2, buttonStyle: "bg-[#bce6fa] hover:bg-[#97d8f7] text-[#1374a5] dark:bg-sky-700 dark:text-white" },
            { id: "cls_top_ruei_rev", number: 8, title: "Review 4 : R U E I", screens: 1, buttonStyle: "bg-emerald-500 hover:bg-emerald-600 text-white" },
            { id: "cls_top_wo", number: 9, title: "Lesson 8 : W O", screens: 2, buttonStyle: "bg-[#bce6fa] hover:bg-[#97d8f7] text-[#1374a5] dark:bg-sky-700 dark:text-white" },
            { id: "cls_top_qp", number: 10, title: "Lesson 9 : Q P", screens: 2, buttonStyle: "bg-[#bce6fa] hover:bg-[#97d8f7] text-[#1374a5] dark:bg-sky-700 dark:text-white" },
            { id: "cls_top_woqp_rev", number: 11, title: "Review 5 : W O Q P", screens: 1, buttonStyle: "bg-emerald-500 hover:bg-emerald-600 text-white" },
            { id: "cls_top_ty", number: 12, title: "Lesson 10 : T Y", screens: 2, buttonStyle: "bg-[#bce6fa] hover:bg-[#97d8f7] text-[#1374a5] dark:bg-sky-700 dark:text-white" },
            { id: "cls_top_all_rev", number: 13, title: "Review 6 : Top Row", screens: 1, buttonStyle: "bg-emerald-500 hover:bg-emerald-600 text-white" },
          ],
        },
      ],
    },
    classic_3: {
      title: "Classic Lessons: Bottom Row",
      sections: [
        {
          title: "Bottom Row",
          lessons: [
            { id: "cls_bot_vm", number: 11, title: "Lesson 11 : V M", screens: 2, buttonStyle: "bg-[#bce6fa] hover:bg-[#97d8f7] text-[#1374a5] dark:bg-sky-700 dark:text-white" },
            { id: "cls_bot_ccomma", number: 12, title: "Lesson 12 : C ,", screens: 2, buttonStyle: "bg-[#bce6fa] hover:bg-[#97d8f7] text-[#1374a5] dark:bg-sky-700 dark:text-white" },
            { id: "cls_bot_vmccomma_rev", number: 13, title: "Review 7 : V M C ,", screens: 1, buttonStyle: "bg-emerald-500 hover:bg-emerald-600 text-white" },
            { id: "cls_bot_xdot", number: 14, title: "Lesson 13 : X .", screens: 2, buttonStyle: "bg-[#bce6fa] hover:bg-[#97d8f7] text-[#1374a5] dark:bg-sky-700 dark:text-white" },
            { id: "cls_bot_zapos", number: 15, title: "Lesson 14 : Z '", screens: 2, buttonStyle: "bg-[#bce6fa] hover:bg-[#97d8f7] text-[#1374a5] dark:bg-sky-700 dark:text-white" },
            { id: "cls_bot_xdotzapos_rev", number: 16, title: "Review 8 : X . Z '", screens: 1, buttonStyle: "bg-emerald-500 hover:bg-emerald-600 text-white" },
            { id: "cls_bot_bn", number: 17, title: "Lesson 15 : B N", screens: 2, buttonStyle: "bg-[#bce6fa] hover:bg-[#97d8f7] text-[#1374a5] dark:bg-sky-700 dark:text-white" },
            { id: "cls_bot_all_rev", number: 18, title: "Review 9 : Bottom Row", screens: 1, buttonStyle: "bg-emerald-500 hover:bg-emerald-600 text-white" },
          ],
        },
      ],
    },
    classic_6: {
      title: "Classic Lessons: All Keys",
      sections: [
        {
          title: "All Keys & Reviews",
          lessons: [
            { id: "cls_all_shift", number: 16, title: "Lesson 16 : Shift", screens: 1, buttonStyle: "bg-[#bce6fa] hover:bg-[#97d8f7] text-[#1374a5] dark:bg-sky-700 dark:text-white" },
            { id: "cls_all_punc", number: 17, title: 'Lesson 17 : " ! ?', screens: 1, buttonStyle: "bg-[#bce6fa] hover:bg-[#97d8f7] text-[#1374a5] dark:bg-sky-700 dark:text-white" },
            { id: "cls_all_shift_rev", number: 18, title: "Review 10 : Shift", screens: 1, buttonStyle: "bg-emerald-500 hover:bg-emerald-600 text-white" },
            { id: "cls_all_idx_rev", number: 19, title: "Review 11 : Index Finger", screens: 1, buttonStyle: "bg-emerald-500 hover:bg-emerald-600 text-white" },
            { id: "cls_all_mid_rev", number: 20, title: "Review 12 : Middle Finger", screens: 1, buttonStyle: "bg-emerald-500 hover:bg-emerald-600 text-white" },
            { id: "cls_all_ring_rev", number: 21, title: "Review 13 : Ring Finger", screens: 1, buttonStyle: "bg-emerald-500 hover:bg-emerald-600 text-white" },
            { id: "cls_all_pinky_rev", number: 22, title: "Review 14 : Pinky Finger", screens: 1, buttonStyle: "bg-emerald-500 hover:bg-emerald-600 text-white" },
            { id: "cls_all_master_rev", number: 23, title: "Review 15 : All", screens: 1, buttonStyle: "bg-emerald-500 hover:bg-emerald-600 text-white" },
          ],
        },
      ],
    },

    // ==========================================
    // ADVANCED LESSONS
    // ==========================================
    advanced_1: {
      title: "Advanced Lessons: Home Row",
      sections: [
        {
          title: "Home Row",
          lessons: [
            { id: "adv_home_1", number: 1, title: "Advanced Lesson 1 : A J K L", screens: 1, buttonStyle: "bg-[#bce6fa] hover:bg-[#97d8f7] text-[#1374a5] dark:bg-sky-700 dark:text-white" },
            { id: "adv_home_2", number: 2, title: "Advanced Lesson 2 : S D F", screens: 1, buttonStyle: "bg-[#bce6fa] hover:bg-[#97d8f7] text-[#1374a5] dark:bg-sky-700 dark:text-white" },
            { id: "adv_home_3", number: 3, title: "Advanced Lesson 3 : G H", screens: 1, buttonStyle: "bg-[#bce6fa] hover:bg-[#97d8f7] text-[#1374a5] dark:bg-sky-700 dark:text-white" },
            { id: "adv_home_rev", number: 4, title: "Advanced Review 1 : Home Row", screens: 1, buttonStyle: "bg-emerald-500 hover:bg-emerald-600 text-white" },
          ],
        },
      ],
    },
    advanced_2: {
      title: "Advanced Lessons: Top Row",
      sections: [
        {
          title: "Top Row",
          lessons: [
            { id: "adv_top_1", number: 4, title: "Advanced Lesson 4 : E I", screens: 1, buttonStyle: "bg-[#bce6fa] hover:bg-[#97d8f7] text-[#1374a5] dark:bg-sky-700 dark:text-white" },
            { id: "adv_top_2", number: 5, title: "Advanced Lesson 5 : O U", screens: 1, buttonStyle: "bg-[#bce6fa] hover:bg-[#97d8f7] text-[#1374a5] dark:bg-sky-700 dark:text-white" },
            { id: "adv_top_rev1", number: 6, title: "Advanced Review 2 : E I O U", screens: 1, buttonStyle: "bg-emerald-500 hover:bg-emerald-600 text-white" },
            { id: "adv_top_3", number: 6, title: "Advanced Lesson 6 : R T Y", screens: 1, buttonStyle: "bg-[#bce6fa] hover:bg-[#97d8f7] text-[#1374a5] dark:bg-sky-700 dark:text-white" },
            { id: "adv_top_4", number: 7, title: "Advanced Lesson 7 : Q W P", screens: 1, buttonStyle: "bg-[#bce6fa] hover:bg-[#97d8f7] text-[#1374a5] dark:bg-sky-700 dark:text-white" },
            { id: "adv_top_rev2", number: 8, title: "Advanced Review 3 : Top Row", screens: 1, buttonStyle: "bg-emerald-500 hover:bg-emerald-600 text-white" },
          ],
        },
      ],
    },
    advanced_3: {
      title: "Advanced Lessons: Bottom Row",
      sections: [
        {
          title: "Bottom Row",
          lessons: [
            { id: "adv_bot_1", number: 8, title: "Advanced Lesson 8 : C V N M", screens: 1, buttonStyle: "bg-[#bce6fa] hover:bg-[#97d8f7] text-[#1374a5] dark:bg-sky-700 dark:text-white" },
            { id: "adv_bot_2", number: 9, title: "Advanced Lesson 9 : Z X B", screens: 1, buttonStyle: "bg-[#bce6fa] hover:bg-[#97d8f7] text-[#1374a5] dark:bg-sky-700 dark:text-white" },
            { id: "adv_bot_rev", number: 10, title: "Advanced Review 4 : Bottom Row", screens: 1, buttonStyle: "bg-emerald-500 hover:bg-emerald-600 text-white" },
          ],
        },
      ],
    },
    advanced_4: {
      title: "Advanced Lessons: All Row",
      sections: [
        {
          title: "All Row",
          lessons: [
            { id: "adv_all_1", number: 10, title: "Advanced Lesson 10 : Shift", screens: 1, buttonStyle: "bg-[#bce6fa] hover:bg-[#97d8f7] text-[#1374a5] dark:bg-sky-700 dark:text-white" },
            { id: "adv_all_2", number: 11, title: "Advanced Lesson 11 : Punctuation", screens: 1, buttonStyle: "bg-[#bce6fa] hover:bg-[#97d8f7] text-[#1374a5] dark:bg-sky-700 dark:text-white" },
            { id: "adv_all_rev", number: 12, title: "Advanced Review 5 : All", screens: 1, buttonStyle: "bg-emerald-500 hover:bg-emerald-600 text-white" },
          ],
        },
      ],
    },

    // ==========================================
    // PERSONALIZED PRACTICE
    // ==========================================
    problem_keys: {
      title: "Personalized Practice",
      sections: [
        {
          title: "Your Error Keys Practice",
          lessons: [
            { id: "problem_keys", number: 1, title: "Custom Error Keys Drill", screens: 1, buttonStyle: "bg-amber-400 hover:bg-amber-500 text-slate-900 font-extrabold" },
          ],
        },
      ],
    },
  };

  // Default fallback to keys_1 if selected category is not defined in curricula
  const currentCurriculum = curricula[activeCategory] || curricula.keys_1;

  return (
    <div className="bg-[#1a9cdf] dark:bg-sky-900/40 rounded-3xl p-4 sm:p-6 shadow-xl border border-sky-400/30 space-y-6">
      {/* Category Header Banner */}
      <div className="flex items-center justify-between border-b border-white/20 pb-4">
        <h2 className="text-xl sm:text-2xl font-black text-white tracking-wide">
          {currentCurriculum.title}
        </h2>
        <span className="text-xs sm:text-sm font-bold text-sky-100 bg-white/10 px-3 py-1 rounded-full">
          Typing.com Curriculum
        </span>
      </div>

      {/* Sections and Lessons */}
      {currentCurriculum.sections.map((section, secIdx) => (
        <div key={secIdx} className="space-y-3">
          <h3 className="text-lg sm:text-xl font-black text-white px-1">
            {section.title}
          </h3>

          <div className="space-y-3">
            {section.lessons.map((lesson) => {
              const lessonProgress = completedLessons[lesson.id];
              const isCompleted = lessonProgress?.status === "COMPLETED";
              const starsCount = lessonProgress?.stars || 3;
              const bestWpm = lessonProgress?.bestWpm || 0;
              const bestAccuracy = lessonProgress?.bestAccuracy || 100;

              return (
                <div
                  key={lesson.id}
                  onClick={() => onSelectLesson(lesson.id)}
                  className={`rounded-2xl p-4 sm:p-5 shadow-md flex items-center justify-between gap-4 hover:shadow-lg cursor-pointer transition-all group ${
                    isCompleted
                      ? "bg-emerald-50/95 dark:bg-emerald-950/45 border-2 border-emerald-400/80 dark:border-emerald-600/70"
                      : "bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700"
                  }`}
                >
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div
                      className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 flex items-center justify-center font-bold text-sm sm:text-base flex-shrink-0 transition-colors ${
                        isCompleted
                          ? "bg-emerald-500 border-emerald-500 text-white shadow-sm"
                          : "border-slate-200 dark:border-slate-600 text-slate-500 dark:text-slate-300 group-hover:border-blue-500 group-hover:text-blue-600 dark:group-hover:text-blue-400"
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle2 className="w-5 h-5 text-white" />
                      ) : (
                        lesson.number
                      )}
                    </div>
                    <div>
                      <h4
                        className={`text-base sm:text-xl font-extrabold transition-colors ${
                          isCompleted
                            ? "text-emerald-900 dark:text-emerald-100 group-hover:text-emerald-700 dark:group-hover:text-emerald-300"
                            : "text-slate-800 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400"
                        }`}
                      >
                        {lesson.title}
                      </h4>

                      {/* Completed Badge Info */}
                      {isCompleted && (
                        <div className="flex items-center gap-2 sm:gap-3 mt-1 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                          <div className="flex items-center gap-0.5 text-amber-500">
                            {Array.from({ length: starsCount }).map((_, idx) => (
                              <Star
                                key={idx}
                                className="w-3.5 h-3.5 fill-current"
                              />
                            ))}
                          </div>
                          {bestWpm > 0 && <span>{bestWpm} WPM</span>}
                          {bestAccuracy > 0 && (
                            <span>• {bestAccuracy}% Acc</span>
                          )}
                        </div>
                      )}

                      {/* Screen indicator pills */}
                      <div className="flex gap-1 mt-2">
                        {Array.from({ length: lesson.screens }).map(
                          (_, idx) => (
                            <div
                              key={idx}
                              className={`w-5 sm:w-6 h-1.5 rounded-full transition-colors ${
                                isCompleted
                                  ? "bg-emerald-400 dark:bg-emerald-600 group-hover:bg-emerald-500"
                                  : "bg-slate-100 dark:bg-slate-700 group-hover:bg-blue-100 dark:group-hover:bg-blue-900/60"
                              }`}
                            />
                          )
                        )}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectLesson(lesson.id);
                    }}
                    className={`${
                      isCompleted
                        ? "bg-emerald-600 hover:bg-emerald-500 text-white"
                        : lesson.buttonStyle
                    } font-extrabold text-sm px-5 py-2.5 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center gap-1.5 flex-shrink-0 group-hover:scale-105`}
                  >
                    <PlayIcon className="w-3.5 h-3.5" />
                    <span>{isCompleted ? "Review" : "Start"}</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      ))}

      {/* Curriculum completion progress summary */}
      <div className="bg-white/10 rounded-2xl p-4 text-center text-xs sm:text-sm text-sky-100 font-medium">
        Pilih salah satu lesson di atas untuk memulai latihan. Kemajuan
        belajarmu disimpan secara otomatis.
      </div>
    </div>
  );
}
