/* FUTURA PWA — Service Worker registration + localized Install App button (Android/Desktop Chrome/Edge) */
(function () {
  "use strict";

  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js", { scope: "./" }).catch(() => {});
    });
  }

  let deferredPrompt = null;
  let installBtn = null;

  function getLang() {
    const l = (document.documentElement.lang || "he").slice(0, 2);
    return l === "ar" || l === "en" ? l : "he";
  }

  function labelFor(l) {
    return l === "ar" ? "📲 تثبيت التطبيق" : l === "en" ? "📲 Install App" : "📲 התקנת האפליקציה";
  }

  function ensureBtn() {
    if (installBtn) return installBtn;
    const target = document.querySelector(".top-right") || document.querySelector("header .nav") || document.querySelector(".foot");
    if (!target) return null;
    installBtn = document.createElement("button");
    installBtn.type = "button";
    installBtn.id = "futura-install-btn";
    installBtn.className = "mini";
    installBtn.hidden = true;
    installBtn.style.cssText = "border-color:#ebc78399;color:#ebc783;font-weight:700;";
    installBtn.textContent = labelFor(getLang());
    installBtn.addEventListener("click", async () => {
      if (!deferredPrompt) return;
      installBtn.hidden = true;
      try {
        deferredPrompt.prompt();
        await deferredPrompt.userChoice;
      } catch (_) {}
      deferredPrompt = null;
    });
    target.appendChild(installBtn);
    new MutationObserver(() => {
      if (installBtn) installBtn.textContent = labelFor(getLang());
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    return installBtn;
  }

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredPrompt = event;
    const btn = ensureBtn();
    if (btn) btn.hidden = false;
  });

  window.addEventListener("appinstalled", () => {
    deferredPrompt = null;
    if (installBtn) installBtn.hidden = true;
  });
})();
