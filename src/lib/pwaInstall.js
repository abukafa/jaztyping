// PWA Service Worker Registration and PC Install Prompt Manager

let deferredInstallPrompt = null;
let isPWAInitialized = false;

export function initPWASupport() {
  if (typeof window === "undefined" || isPWAInitialized) return;
  isPWAInitialized = true;

  // 1. Service Worker Registration (Safe for Next.js 16 / Turbopack)
  if ("serviceWorker" in navigator) {
    // In development mode (localhost), unregister any old conflicting Service Worker to prevent Turbopack ChunkLoadError
    if (
      process.env.NODE_ENV === "development" ||
      window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1"
    ) {
      navigator.serviceWorker.getRegistrations().then((registrations) => {
        for (const reg of registrations) {
          reg.unregister();
          console.log("Unregistered dev Service Worker to protect Turbopack HMR:", reg.scope);
        }
      });
    } else {
      // In production mode, register offline Service Worker
      navigator.serviceWorker
        .register("/sw.js")
        .then((reg) => {
          console.log("PWA Service Worker registered:", reg.scope);
        })
        .catch((err) => {
          console.warn("PWA SW registration failed:", err);
        });
    }
  }

  // 2. Capture beforeinstallprompt event for PC/Desktop installation
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    window.dispatchEvent(new Event("jaz_typing_pwa_ready"));
  });

  // 3. Listen for appinstalled
  window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    window.dispatchEvent(new Event("jaz_typing_pwa_installed"));
  });
}

export function isPWAInstalled() {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true
  );
}

export async function promptPWAInstall() {
  if (typeof window === "undefined") return { status: "unsupported" };

  if (isPWAInstalled()) {
    return { status: "already_installed" };
  }

  if (deferredInstallPrompt) {
    deferredInstallPrompt.prompt();
    const { outcome } = await deferredInstallPrompt.userChoice;
    if (outcome === "accepted") {
      deferredInstallPrompt = null;
    }
    return { status: outcome };
  }

  return { status: "manual_instruction" };
}
