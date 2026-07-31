// MongoDB Offline-First Cloud Sync Service with Smart Merging
// Prioritizes offline local storage for zero latency and merges with MongoDB cloud

import { getAuthProfile } from "./authService";

const SYNC_TIMESTAMP_KEY = "jaz_typing_last_sync_time";
const SYNC_QUEUE_KEY = "jaz_typing_sync_queue";

export function getSyncStatus() {
  if (typeof window === "undefined") {
    return {
      lastSynced: "Belum disinkronkan",
      unsyncedCount: 0,
      isOnline: true,
    };
  }

  try {
    const lastSync = localStorage.getItem(SYNC_TIMESTAMP_KEY);
    const queueRaw = localStorage.getItem(SYNC_QUEUE_KEY);
    const queue = queueRaw ? JSON.parse(queueRaw) : [];

    return {
      lastSynced: lastSync || "Belum disinkronkan",
      unsyncedCount: queue.length,
      isOnline: navigator.onLine,
    };
  } catch (e) {
    return {
      lastSynced: "Belum disinkronkan",
      unsyncedCount: 0,
      isOnline: true,
    };
  }
}

// Mark offline change in queue so UI shows pending unsynced count
export function markOfflineChange(itemType = "progress") {
  if (typeof window === "undefined") return;
  try {
    const queueRaw = localStorage.getItem(SYNC_QUEUE_KEY);
    const queue = queueRaw ? JSON.parse(queueRaw) : [];
    if (!queue.includes(itemType)) {
      queue.push(itemType);
      localStorage.setItem(SYNC_QUEUE_KEY, JSON.stringify(queue));
      window.dispatchEvent(new Event("jaz_typing_sync_updated"));
    }
  } catch (e) {
    console.error(e);
  }
}

export async function syncDataToMongoDB() {
  if (typeof window === "undefined")
    return { success: false, message: "Browser only" };

  const authProfile = getAuthProfile();
  if (!authProfile || !authProfile.isLoggedIn) {
    return {
      success: false,
      message: "Silakan login Google terlebih dahulu untuk sinkronisasi.",
    };
  }

  // Collect local state to push to MongoDB (Single Source of Truth)
  const allProgressRaw = localStorage.getItem("jaz_typing_progress") || "{}";
  const errorKeysRaw = localStorage.getItem("jaz_typing_error_keys") || "[]";
  const historyRaw = localStorage.getItem("jaz_typing_history") || "[]";
  const statsRaw = localStorage.getItem("jaz_typing_stats") || "{}";

  const payload = {
    email: authProfile.email,
    progress: JSON.parse(allProgressRaw),
    errorKeys: JSON.parse(errorKeysRaw),
    history: JSON.parse(historyRaw),
    stats: JSON.parse(statsRaw),
    syncedAt: new Date().toISOString(),
  };

  if (!navigator.onLine) {
    markOfflineChange("offline_push");
    return {
      success: true,
      message:
        "Tersimpan aman di Offline Storage (otomatis sinkron saat online)",
    };
  }

  try {
    const response = await fetch("/api/sync", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const resData = await response.json().catch(() => null);

    if (response.ok && resData && resData.success) {
      const formattedTime = new Date().toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
        day: "2-digit",
        month: "short",
      });

      localStorage.setItem(SYNC_TIMESTAMP_KEY, formattedTime);
      localStorage.removeItem(SYNC_QUEUE_KEY); // Clear offline queue
      window.dispatchEvent(new Event("jaz_typing_sync_updated"));

      return {
        success: true,
        message: "Data berhasil disinkronkan ke MongoDB!",
        timestamp: formattedTime,
      };
    } else {
      throw new Error(resData?.message || "Gagal dari server MongoDB");
    }
  } catch (err) {
    console.error("Sync failed:", err);
    markOfflineChange("sync_retry");
    return {
      success: false,
      message:
        "Offline Storage aman ✓ (Koneksi server terganggu, akan disinkronkan nanti)",
    };
  }
}

// Smart Merge: Merges cloud data from MongoDB with local offline data without data loss
export async function fetchFromMongoDB() {
  if (typeof window === "undefined" || !navigator.onLine) {
    return { success: false, offline: true };
  }

  const authProfile = getAuthProfile();
  if (!authProfile || !authProfile.isLoggedIn || !authProfile.email) {
    return { success: false };
  }

  try {
    const res = await fetch(
      `/api/sync?email=${encodeURIComponent(authProfile.email)}`,
      {
        method: "GET",
        cache: "no-store",
      }
    );

    const result = await res.json();
    if (result && result.success && result.exists && result.data) {
      // 1. Smart Merge Completed Lessons (Union of cloud and local)
      const localProgressRaw =
        localStorage.getItem("jaz_typing_progress") || "{}";
      const localProgress = JSON.parse(localProgressRaw);
      const cloudProgress = result.data.progress || {};
      const mergedProgress = { ...cloudProgress, ...localProgress };
      localStorage.setItem(
        "jaz_typing_progress",
        JSON.stringify(mergedProgress)
      );

      // 2. Smart Merge Error Keys (Deduplicated union)
      const localErrorsRaw =
        localStorage.getItem("jaz_typing_error_keys") || "[]";
      const localErrors = JSON.parse(localErrorsRaw);
      const cloudErrors = Array.isArray(result.data.errorKeys)
        ? result.data.errorKeys
        : [];
      const mergedErrors = Array.from(
        new Set([...cloudErrors, ...localErrors])
      );
      localStorage.setItem(
        "jaz_typing_error_keys",
        JSON.stringify(mergedErrors)
      );

      // 3. Smart Merge Stats (Preserve maximum XP and achievements)
      const localStatsRaw = localStorage.getItem("jaz_typing_stats") || "{}";
      const localStats = JSON.parse(localStatsRaw);
      const cloudStats = result.data.stats || {};
      const mergedStats = {
        ...cloudStats,
        ...localStats,
        totalXp: Math.max(
          Number(localStats.totalXp || 0),
          Number(cloudStats.totalXp || 0)
        ),
      };
      localStorage.setItem("jaz_typing_stats", JSON.stringify(mergedStats));

      if (result.data.syncedAt) {
        const formattedTime = new Date(
          result.data.syncedAt
        ).toLocaleTimeString("id-ID", {
          hour: "2-digit",
          minute: "2-digit",
          day: "2-digit",
          month: "short",
        });
        localStorage.setItem(SYNC_TIMESTAMP_KEY, formattedTime);
      }

      window.dispatchEvent(new Event("jaz_typing_progress_updated"));
      window.dispatchEvent(new Event("jaz_typing_sync_updated"));

      // If local had newer unsynced items, sync merged result back to cloud in background
      const queueRaw = localStorage.getItem(SYNC_QUEUE_KEY);
      const queue = queueRaw ? JSON.parse(queueRaw) : [];
      if (queue.length > 0) {
        syncDataToMongoDB();
      }

      return { success: true, data: result.data };
    }
  } catch (err) {
    console.error("Fetch from MongoDB error:", err);
  }
  return { success: false };
}
