/* ParallelMe AI — B2B Admin Analytics, CSV Export & White-Label Engine */
(function () {
  "use strict";

  const ANALYTICS_KEY = "parallelme_b2b_analytics_v1";

  function loadStats() {
    try {
      const raw = JSON.parse(localStorage.getItem(ANALYTICS_KEY) || "{}");
      return {
        sessions: Number(raw.sessions || 0),
        pdfExports: Number(raw.pdfExports || 0),
        videoPlays: Number(raw.videoPlays || 0),
        langs: raw.langs || { he: 0, ar: 0, en: 0 },
        majors: raw.majors || {}
      };
    } catch (_) {
      return { sessions: 0, pdfExports: 0, videoPlays: 0, langs: { he: 0, ar: 0, en: 0 }, majors: {} };
    }
  }

  function saveStats(st) {
    try { localStorage.setItem(ANALYTICS_KEY, JSON.stringify(st)); } catch (_) {}
  }

  // Record session & language on load
  const initSt = loadStats();
  initSt.sessions += 1;
  const curLang = ["he", "ar", "en"].includes(document.documentElement.lang) ? document.documentElement.lang : "he";
  initSt.langs[curLang] = (initSt.langs[curLang] || 0) + 1;
  saveStats(initSt);

  // Wrap PDF export & 3D video triggers to track real engagement
  const origPdf = window.pmExportPdfReport;
  if (typeof origPdf === "function") {
    window.pmExportPdfReport = function () {
      const s = loadStats();
      s.pdfExports += 1;
      saveStats(s);
      return origPdf.apply(this, arguments);
    };
  }

  const origVid = window.openAiVideoForField;
  if (typeof origVid === "function") {
    window.openAiVideoForField = function (fieldName) {
      const s = loadStats();
      s.videoPlays += 1;
      if (fieldName) s.majors[fieldName] = (s.majors[fieldName] || 0) + 1;
      saveStats(s);
      return origVid.apply(this, arguments);
    };
  }

  // Apply White-Label brand-config.json
  fetch("brand-config.json?v=1")
    .then(r => (r.ok ? r.json() : null))
    .then(cfg => {
      if (!cfg) return;
      window.__pmBrandConfig = cfg;
      if (cfg.colors) {
        const root = document.documentElement.style;
        if (cfg.colors.bg) root.setProperty("--bg", cfg.colors.bg);
        if (cfg.colors.mint) root.setProperty("--mint", cfg.colors.mint);
        if (cfg.colors.gold) root.setProperty("--gold", cfg.colors.gold);
      }
    })
    .catch(() => {});

  function exportCsv() {
    const s = loadStats();
    const lines = [
      "Metric,Value",
      `Total Sessions,${s.sessions}`,
      `PDF Reports Exported,${s.pdfExports}`,
      `3D Simulations Played,${s.videoPlays}`,
      `Hebrew Sessions,${s.langs.he || 0}`,
      `Arabic Sessions,${s.langs.ar || 0}`,
      `English Sessions,${s.langs.en || 0}`,
      "",
      "Major,Interactions"
    ];
    Object.entries(s.majors).forEach(([k, v]) => lines.push(`"${k.replace(/"/g, '""')}",${v}`));
    const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "parallelme-b2b-analytics.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  window.pmOpenB2bDashboard = function () {
    let modal = document.getElementById("pm-b2b-modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "pm-b2b-modal";
      modal.style.cssText = "position:fixed;inset:0;z-index:210000;background:rgba(3,15,13,0.84);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:16px;";
      document.body.appendChild(modal);
    }
    const s = loadStats();
    const totalMajors = Array.isArray(window.majors) ? window.majors.length : 14;
    const topMajors = Object.entries(s.majors).sort((a, b) => b[1] - a[1]).slice(0, 6);
    const maxVal = topMajors[0]?.[1] || 1;
    const cfg = window.__pmBrandConfig || { brandName: "PARALLELME AI" };

    modal.innerHTML = `
      <div style="width:min(760px,100%);max-height:92vh;overflow:auto;background:linear-gradient(160deg,#092620,#061b18);border:1px solid rgba(235,199,131,0.45);border-radius:20px;padding:22px;color:#e9f8ef;box-shadow:0 24px 80px rgba(0,0,0,0.65);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px;">
          <h3 style="margin:0;color:#ebc783;">📊 B2B Admin Analytics & White-Label</h3>
          <button type="button" id="pm-b2b-close" style="background:rgba(255,255,255,0.08);border:1px solid #6be7bd55;color:#fff;border-radius:10px;width:36px;height:36px;cursor:pointer;">✕</button>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px;margin-bottom:18px;">
          <div style="background:#0d332b;border:1px solid #6de3b333;border-radius:12px;padding:12px;text-align:center;">
            <div style="font-size:24px;font-weight:800;color:#6be7bd;">${s.sessions}</div>
            <div style="font-size:12px;color:#a8c7ba;">כניסות / جلسات</div>
          </div>
          <div style="background:#0d332b;border:1px solid #6de3b333;border-radius:12px;padding:12px;text-align:center;">
            <div style="font-size:24px;font-weight:800;color:#ebc783;">${s.pdfExports}</div>
            <div style="font-size:12px;color:#a8c7ba;">דוחות PDF / تقارير</div>
          </div>
          <div style="background:#0d332b;border:1px solid #6de3b333;border-radius:12px;padding:12px;text-align:center;">
            <div style="font-size:24px;font-weight:800;color:#6be7bd;">${s.videoPlays}</div>
            <div style="font-size:12px;color:#a8c7ba;">הדמיות 3D / محاكاة</div>
          </div>
          <div style="background:#0d332b;border:1px solid #6de3b333;border-radius:12px;padding:12px;text-align:center;">
            <div style="font-size:24px;font-weight:800;color:#ebc783;">${totalMajors}</div>
            <div style="font-size:12px;color:#a8c7ba;">מסלולים / تخصصات</div>
          </div>
        </div>

        <div style="background:#082923;border:1px solid #6de3b333;border-radius:14px;padding:14px;margin-bottom:14px;">
          <strong style="color:#ebc783;display:block;margin-bottom:8px;">🌐 התפלגות שפות / توزيع اللغات</strong>
          <div style="display:flex;gap:14px;flex-wrap:wrap;font-size:13px;">
            <span>עברית: <b>${s.langs.he || 0}</b></span>
            <span>العربية: <b>${s.langs.ar || 0}</b></span>
            <span>English: <b>${s.langs.en || 0}</b></span>
          </div>
        </div>

        <div style="background:#082923;border:1px solid #6de3b333;border-radius:14px;padding:14px;margin-bottom:14px;">
          <strong style="color:#ebc783;display:block;margin-bottom:8px;">🎓 תחומים מבוקשים / التخصصات الأكثر تفاعلاً</strong>
          ${topMajors.length ? topMajors.map(([name, val]) => `
            <div style="margin-bottom:8px;font-size:13px;">
              <div style="display:flex;justify-content:space-between;"><span>${name}</span><span>${val}</span></div>
              <div style="height:8px;background:#144b3c;border-radius:99px;overflow:hidden;margin-top:3px;">
                <div style="height:100%;width:${Math.round((val / maxVal) * 100)}%;background:linear-gradient(90deg,#6be7bd,#ebc783);"></div>
              </div>
            </div>
          `).join("") : `<div style="font-size:13px;color:#a8c7ba;">עדיין אין נתוני צפייה במסלולים — נסו לפתוח מסלול או וידאו 3D.</div>`}
        </div>

        <div style="background:#082923;border:1px solid #6de3b333;border-radius:14px;padding:14px;margin-bottom:14px;">
          <strong style="color:#ebc783;display:block;margin-bottom:8px;">🏷️ White-Label Live Demo (תצוגה ללקוח/מוסד)</strong>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <input id="pm-wl-name" type="text" value="${cfg.brandName || "PARALLELME AI"}" placeholder="שם המוסד / اسم الكلية" style="flex:1;min-width:180px;padding:8px 10px;border-radius:8px;border:1px solid #6de3b344;background:#061b18;color:#fff;" />
            <button type="button" id="pm-wl-apply" class="mini active">החל מיתוג / تطبيق</button>
          </div>
        </div>

        <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;">
          <button type="button" id="pm-b2b-csv" class="mini active">⬇️ ייצוא CSV / تصدير</button>
          <button type="button" id="pm-b2b-reset" class="mini">↺ איפוס סטטיסטיקה</button>
        </div>
      </div>
    `;
    modal.hidden = false;
    modal.querySelector("#pm-b2b-close").onclick = () => { modal.hidden = true; };
    modal.querySelector("#pm-b2b-csv").onclick = exportCsv;
    modal.querySelector("#pm-b2b-reset").onclick = () => {
      localStorage.removeItem(ANALYTICS_KEY);
      window.pmOpenB2bDashboard();
    };
    modal.querySelector("#pm-wl-apply").onclick = () => {
      const val = modal.querySelector("#pm-wl-name").value.trim() || "PARALLELME AI";
      const logo = document.querySelector(".logo");
      if (logo) logo.textContent = val;
      document.title = val;
    };
  };
})();
