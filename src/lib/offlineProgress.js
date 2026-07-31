// Offline-first progress and session storage engine
// Stores data in localStorage (or IDB wrapper) and maintains a queue for MongoDB sync

const STORAGE_KEY_PROGRESS = "jaz_typing_user_progress";
const STORAGE_KEY_QUEUE = "jaz_typing_sync_queue";
const STORAGE_KEY_STATS = "jaz_typing_user_stats";

export function getOfflineStats() {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY_STATS);
    if (!raw) {
      return {
        totalXp: 0,
        level: 1,
        levelName: "Typing Seedling (1/5)",
        progressPercent: 0,
        totalTimeSeconds: 0,
        dailyProgressSeconds: 0,
        dailyGoalMinutes: 15,
      };
    }
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function getAllLessonProgress() {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY_PROGRESS);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function saveLessonProgress({
  lessonId,
  categoryId,
  wpm,
  accuracy,
  stars = 3,
  timeSpentSeconds = 45,
}) {
  if (typeof window === "undefined") return;

  try {
    const all = getAllLessonProgress();
    const existing = all[lessonId] || {};

    const updated = {
      lessonId,
      categoryId: categoryId || "keys_1",
      status: "COMPLETED",
      bestWpm: Math.max(existing.bestWpm || 0, wpm || 0),
      bestAccuracy: Math.max(existing.bestAccuracy || 0, accuracy || 0),
      stars: Math.max(existing.stars || 0, stars),
      clientUpdatedAt: new Date().toISOString(),
      syncStatus: "PENDING",
    };

    all[lessonId] = updated;
    localStorage.setItem(STORAGE_KEY_PROGRESS, JSON.stringify(all));

    // Queue for future MongoDB sync
    const queueRaw = localStorage.getItem(STORAGE_KEY_QUEUE);
    const queue = queueRaw ? JSON.parse(queueRaw) : [];
    queue.push({ ...updated, queuedAt: new Date().toISOString() });
    localStorage.setItem(STORAGE_KEY_QUEUE, JSON.stringify(queue));

    // Update overall XP & time stats
    const stats = getOfflineStats() || {
      totalXp: 0,
      level: 1,
      levelName: "Typing Seedling (1/5)",
      progressPercent: 0,
      totalTimeSeconds: 0,
      dailyProgressSeconds: 0,
      dailyGoalMinutes: 15,
    };

    stats.totalXp = (stats.totalXp || 0) + 75;
    stats.totalTimeSeconds = (stats.totalTimeSeconds || 0) + (timeSpentSeconds || 45);
    stats.dailyProgressSeconds = (stats.dailyProgressSeconds || 0) + (timeSpentSeconds || 45);

    // Recompute progress percentage towards next level
    const xp = stats.totalXp || 0;
    let nextLevelXp = 1000;
    if (xp >= 10000) {
      nextLevelXp = xp;
    } else if (xp >= 5000) {
      nextLevelXp = 10000;
    } else if (xp >= 2500) {
      nextLevelXp = 5000;
    } else if (xp >= 1000) {
      nextLevelXp = 2500;
    }

    stats.progressPercent =
      xp >= 10000 ? 100 : Math.min(100, Math.round((xp / nextLevelXp) * 100));

    localStorage.setItem(STORAGE_KEY_STATS, JSON.stringify(stats));

    // Notify listeners
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("jaz_typing_progress_updated"));
    }

    return updated;
  } catch (err) {
    console.error("Failed to save offline progress", err);
  }
}

/**
 * Compute aggregated real-time statistics from local progress & stats
 */
export function getAggregatedOfflineStats() {
  if (typeof window === "undefined") {
    return {
      wpm: "0 wpm",
      accuracy: "0%",
      typingTime: "0m 00s",
      xpToGo: "1,000 xp to go",
      levelName: "Typing Seedling (1/5)",
      progressPercent: 0,
      dailyGoal: "00:00",
      dailyGoalMinutes: 15,
      totalLessonsCompleted: 0,
      totalXp: 0,
    };
  }

  try {
    const allLessons = getAllLessonProgress();
    const completedList = Object.values(allLessons).filter(
      (l) => l.status === "COMPLETED" || (l.bestWpm > 0)
    );

    let avgWpm = 0;
    let avgAcc = 0;

    if (completedList.length > 0) {
      const sumWpm = completedList.reduce((acc, l) => acc + (l.bestWpm || 0), 0);
      const sumAcc = completedList.reduce((acc, l) => acc + (l.bestAccuracy || 0), 0);
      avgWpm = Math.round(sumWpm / completedList.length);
      avgAcc = Math.round(sumAcc / completedList.length);
    }

    const stats = getOfflineStats() || {
      totalXp: 0,
      level: 1,
      levelName: "Typing Seedling (1/5)",
      progressPercent: 0,
      totalTimeSeconds: 0,
      dailyProgressSeconds: 0,
      dailyGoalMinutes: 15,
    };

    const xp = stats.totalXp || 0;
    let levelName = "Typing Seedling (1/5)";
    let nextLevelXp = 1000;

    if (xp >= 10000) {
      levelName = "Typing Master (5/5)";
      nextLevelXp = xp;
    } else if (xp >= 5000) {
      levelName = "Typing Tree (4/5)";
      nextLevelXp = 10000;
    } else if (xp >= 2500) {
      levelName = "Typing Plant (3/5)";
      nextLevelXp = 5000;
    } else if (xp >= 1000) {
      levelName = "Typing Sprout (2/5)";
      nextLevelXp = 2500;
    }

    const xpToGoVal = Math.max(0, nextLevelXp - xp);
    const xpToGoStr = xp >= 10000 ? "Max Level!" : `${xpToGoVal.toLocaleString()} xp to go`;

    // Format typing time (e.g. 12m 45s)
    const totalSecs = stats.totalTimeSeconds || 0;
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    const typingTimeStr = `${mins}m ${secs.toString().padStart(2, "0")}s`;

    // Format daily progress (e.g. 05:20)
    const dailySecs = stats.dailyProgressSeconds || 0;
    const dMins = Math.floor(dailySecs / 60);
    const dSecs = dailySecs % 60;
    const dailyStr = `${dMins.toString().padStart(2, "0")}:${dSecs.toString().padStart(2, "0")}`;

    const goalMins = stats.dailyGoalMinutes || 15;

    // Calculate progress percentage towards level
    const progressPercent =
      xp >= 10000 ? 100 : Math.min(100, Math.round((xp / nextLevelXp) * 100));

    return {
      wpm: `${avgWpm} wpm`,
      accuracy: `${avgAcc}%`,
      typingTime: typingTimeStr,
      xpToGo: xpToGoStr,
      levelName,
      progressPercent,
      dailyGoal: dailyStr,
      dailyGoalMinutes: goalMins,
      totalLessonsCompleted: completedList.length,
      totalXp: xp,
    };
  } catch (err) {
    console.error("Error aggregating offline stats", err);
    return {
      wpm: "0 wpm",
      accuracy: "0%",
      typingTime: "0m 00s",
      xpToGo: "1,000 xp to go",
      levelName: "Typing Seedling (1/5)",
      progressPercent: 0,
      dailyGoal: "00:00",
      dailyGoalMinutes: 15,
      totalLessonsCompleted: 0,
      totalXp: 0,
    };
  }
}

export function setDailyGoalMinutes(minutes = 15) {
  if (typeof window === "undefined") return;
  try {
    const stats = getOfflineStats() || {
      totalXp: 0,
      level: 1,
      levelName: "Typing Seedling (1/5)",
      progressPercent: 0,
      totalTimeSeconds: 0,
      dailyProgressSeconds: 0,
      dailyGoalMinutes: 15,
    };
    stats.dailyGoalMinutes = minutes;
    localStorage.setItem(STORAGE_KEY_STATS, JSON.stringify(stats));

    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("jaz_typing_progress_updated"));
    }
  } catch (err) {
    console.error("Error setting daily goal", err);
  }
}

export function getPendingSyncQueue() {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY_QUEUE);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function clearSyncQueue() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY_QUEUE);
}
