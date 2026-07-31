// Google Auth & User Session Manager for Offline-First Next.js PWA
// Persists Google Auth profile safely in localStorage and syncs with MongoDB backend session

const AUTH_STORAGE_KEY = "jaz_typing_auth_profile";

const DEFAULT_GUEST_PROFILE = {
  isLoggedIn: false,
  name: "Tamu (Belum Login)",
  email: "Silakan login dengan Google",
  avatar: "",
  isGoogleAuth: false,
};

export function getAuthProfile() {
  if (typeof window === "undefined") {
    return DEFAULT_GUEST_PROFILE;
  }

  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(
        AUTH_STORAGE_KEY,
        JSON.stringify(DEFAULT_GUEST_PROFILE)
      );
      return DEFAULT_GUEST_PROFILE;
    }
    return JSON.parse(raw);
  } catch (e) {
    return DEFAULT_GUEST_PROFILE;
  }
}

export function loginWithGoogleOAuth() {
  if (typeof window === "undefined") return;
  // Redirect browser to our server-side Google OAuth endpoint
  window.location.href = "/api/auth/google";
}

export function loginWithGoogle(customProfile = null) {
  if (typeof window === "undefined") return;

  if (!customProfile) {
    // If called without customProfile, trigger OAuth redirect
    return loginWithGoogleOAuth();
  }

  const profileToSave = {
    ...customProfile,
    isLoggedIn: true,
    isGoogleAuth: true,
    signedInAt: new Date().toISOString(),
  };

  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(profileToSave));
  window.dispatchEvent(new Event("jaz_typing_auth_updated"));
  return profileToSave;
}

export async function checkServerSession() {
  if (typeof window === "undefined") return null;

  try {
    const res = await fetch("/api/auth/session", {
      method: "GET",
      cache: "no-store",
    });
    const data = await res.json();
    if (data && data.authenticated && data.user) {
      const activeProfile = {
        ...data.user,
        signedInAt: new Date().toISOString(),
      };
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(activeProfile));
      window.dispatchEvent(new Event("jaz_typing_auth_updated"));
      return activeProfile;
    } else {
      // Not authenticated on server
      return null;
    }
  } catch (err) {
    console.error("Failed checking server session:", err);
    return null;
  }
}

export async function logoutUser() {
  if (typeof window === "undefined") return DEFAULT_GUEST_PROFILE;

  try {
    await fetch("/api/auth/logout", { method: "POST" });
  } catch (e) {
    console.error("Logout API failed:", e);
  }

  localStorage.setItem(
    AUTH_STORAGE_KEY,
    JSON.stringify(DEFAULT_GUEST_PROFILE)
  );
  window.dispatchEvent(new Event("jaz_typing_auth_updated"));
  return DEFAULT_GUEST_PROFILE;
}
