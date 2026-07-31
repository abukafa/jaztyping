"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "../../components/layout/Navbar";
import DashboardStats from "../../components/layout/DashboardStats";
import Sidebar from "../../components/layout/Sidebar";
import LessonList from "../../components/dashboard/LessonList";
import IntroTypingLesson from "../../components/dashboard/IntroTypingLesson";
import MouseTrackpadLesson from "../../components/dashboard/MouseTrackpadLesson";
import ComputerPartsLesson from "../../components/dashboard/ComputerPartsLesson";
import TypingLesson from "../../components/dashboard/TypingLesson";
import TestsView from "../../components/dashboard/TestsView";
import GamesView from "../../components/dashboard/GamesView";
import ProgressView from "../../components/dashboard/ProgressView";
import ThemesView from "../../components/dashboard/ThemesView";
import { getAggregatedOfflineStats } from "../../lib/offlineProgress";
import { getAuthProfile, checkServerSession } from "../../lib/authService";
import { fetchFromMongoDB } from "../../lib/mongoSyncService";

export default function DashboardPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("Lessons");
  const [activeCategory, setActiveCategory] = useState("keys_1");
  const [currentLessonView, setCurrentLessonView] = useState("list"); // "list" | "mouse_trackpad" | "computer_parts" | "typing_cgn"
  const [theme, setTheme] = useState("default");
  const [isAuthChecking, setIsAuthChecking] = useState(true);

  // Stats State initialized with deterministic defaults for hydration safety
  const [userStats, setUserStats] = useState({
    wpm: "0 wpm",
    accuracy: "0%",
    typingTime: "0m 00s",
    xpToGo: "1,000 xp to go",
    levelName: "Typing Seedling (1/5)",
    progressPercent: 0,
    dailyGoal: "00:00",
    dailyGoalMinutes: 15,
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    const checkAuth = async () => {
      const localProfile = getAuthProfile();
      if (!localProfile || !localProfile.isLoggedIn) {
        // Also check if there is an active session on server before redirecting
        const serverProfile = await checkServerSession();
        if (!serverProfile || !serverProfile.isLoggedIn) {
          router.replace("/login");
          return;
        }
      }
      setIsAuthChecking(false);
      // Fetch user progress from MongoDB cloud
      await fetchFromMongoDB();
    };

    checkAuth();
  }, [router]);

  useEffect(() => {
    const refreshStats = () => {
      setUserStats(getAggregatedOfflineStats());
    };
    refreshStats();
    window.addEventListener("jaz_typing_progress_updated", refreshStats);
    window.addEventListener("storage", refreshStats);
    return () => {
      window.removeEventListener("jaz_typing_progress_updated", refreshStats);
      window.removeEventListener("storage", refreshStats);
    };
  }, []);

  const handleLessonSelect = (lessonId) => {
    setCurrentLessonView(lessonId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLessonComplete = () => {
    setUserStats(getAggregatedOfflineStats());
  };

  if (isAuthChecking) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[var(--background)] text-slate-700 dark:text-slate-200">
        <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-sm font-bold animate-pulse">
          Memeriksa Autentikasi Google...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)] transition-colors duration-300">
      {/* Top Header Navigation matching typing.com */}
      <div className="relative z-[999999]">
        <Navbar
          activeTab={activeTab}
          onTabChange={(tab) => {
            setActiveTab(tab);
            if (tab === "Lessons") setCurrentLessonView("list");
          }}
        />
      </div>

      {/* Main Dashboard Area */}
      <main className="flex-1 pb-16 relative z-0">
        {/* If Active Tab is Lessons, display DashboardStats only when in list view */}
        {activeTab === "Lessons" && currentLessonView === "list" && (
          <DashboardStats
            wpm={userStats.wpm}
            accuracy={userStats.accuracy}
            typingTime={userStats.typingTime}
            xpToGo="7,000 xp to go"
            levelName="Typing Seedling (1/5)"
            dailyGoal="00:00"
          />
        )}

        {/* Content Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          {activeTab === "Lessons" && (
            <>
              {currentLessonView === "list" ? (
                <div className="flex flex-col lg:flex-row gap-6 items-start">
                  {/* Left Sidebar Curriculum Navigation matching pic_1 */}
                  <Sidebar
                    activeCategory={activeCategory}
                    onSelectCategory={(cat) => setActiveCategory(cat)}
                  />

                  {/* Center Main Lesson List */}
                  <div className="flex-1 w-full min-w-0">
                    <LessonList
                      activeCategory={activeCategory}
                      progressPercent={userStats.progressPercent}
                      onSelectLesson={handleLessonSelect}
                    />
                  </div>
                </div>
              ) : (
                /* Full View Centered Layout when inside any Lesson (Sidebar is hidden) */
                <div className="max-w-5xl mx-auto w-full transition-all duration-300">
                  {currentLessonView === "intro" && (
                    <IntroTypingLesson
                      onBack={() => setCurrentLessonView("list")}
                    />
                  )}

                  {currentLessonView === "mouse_trackpad" && (
                    <MouseTrackpadLesson
                      onBack={() => setCurrentLessonView("list")}
                    />
                  )}

                  {currentLessonView === "computer_parts" && (
                    <ComputerPartsLesson
                      onBack={() => setCurrentLessonView("list")}
                    />
                  )}

                  {currentLessonView !== "list" &&
                    currentLessonView !== "intro" &&
                    currentLessonView !== "mouse_trackpad" &&
                    currentLessonView !== "computer_parts" && (
                      <TypingLesson
                        lessonId={currentLessonView}
                        onBack={() => setCurrentLessonView("list")}
                        onComplete={handleLessonComplete}
                      />
                    )}
                </div>
              )}
            </>
          )}

          {activeTab === "Tests" && (
            <TestsView
              onStartTest={(duration) => {
                setCurrentLessonView("typing_cgn");
                setActiveTab("Lessons");
              }}
            />
          )}

          {activeTab === "Games" && (
            <GamesView
              onPlayGame={(gameId) => {
                setCurrentLessonView("typing_cgn");
                setActiveTab("Lessons");
              }}
            />
          )}

          {activeTab === "Progress" && <ProgressView />}

          {activeTab === "Themes" && (
            <ThemesView
              currentTheme={theme}
              onSelectTheme={(newTheme) => setTheme(newTheme)}
            />
          )}
        </div>
      </main>
    </div>
  );
}
