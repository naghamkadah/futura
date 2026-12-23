// FUTURA — Step D Client UI for Server-Side AI Comparison (loading, button lock, clear error)
(function () {
  "use strict";

  function getLang() {
    return (document.documentElement.lang || "he").slice(0, 2);
  }

  function buildPromptFromSelection() {
    try {
      const sel = window.pmGetSelection ? window.pmGetSelection() : null;
      const list = sel && Array.isArray(sel.majors) ? sel.majors : [];
      const arr = sel && Array.isArray(sel.selected) ? sel.selected : [];
      const names = arr.map((item) => {
        if (typeof item === "string") {
          const found = list.find((m) => m.id === item);
          return found ? (found.name?.he || item) : item;
        }
        return item?.name?.he || "";
      }).filter(Boolean);
      if (names.length === 2) {
        return `סטודנט/ית מתלבט/ת בין ${names[0]} לבין ${names[1]}. סכם התאמה, יתרונות ואתגרים לפי חוזה ה-AI.`;
      }
    } catch {}
    return "סטודנטית מתלבטת בין חשבונאות לפסיכולוגיה. אוהבת לעבוד עם אנשים, טובה בניתוח נתונים, מעדיפה יציבות כלכלית, ותקציב שכר הלימוד שלה הוא עד 15,000 ש״ח בשנה.";
  }

  function mountAiButton() {
    const compareSec = document.getElementById("compare");
    if (!compareSec) return;
    const actions = compareSec.querySelector(".actions");
    if (!actions || actions.querySelector(".pm-ai-server-btn")) return;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "button pm-ai-server-btn";
    btn.style.cssText = "border-color:rgba(107,231,189,0.6);color:#6be7bd;";
    const lang = getLang();
    const idleLabel = lang === "ar"
      ? "✨ تلخيص AI (السيرفر)"
      : lang === "en"
        ? "✨ AI Summary (Server)"
        : "✨ סיכום AI (שרת)";
    const busyLabel = lang === "ar" ? "جارٍ المعالجة…" : lang === "en" ? "Processing…" : "מעבד…";
    btn.textContent = idleLabel;

    let resultBox = compareSec.querySelector("#pm-ai-server-result");
    if (!resultBox) {
      resultBox = document.createElement("div");
      resultBox.id = "pm-ai-server-result";
      resultBox.style.cssText = "margin-top:14px;padding:14px 16px;border-radius:14px;background:#07221d;border:1px solid rgba(107,231,189,0.28);font-size:0.9rem;display:none;";
      actions.after(resultBox);
    }

    let inFlight = false;
    btn.addEventListener("click", async () => {
      if (inFlight) return;
      inFlight = true;
      btn.disabled = true;
      btn.textContent = busyLabel;
      resultBox.style.display = "block";
      resultBox.style.borderColor = "rgba(107,231,189,0.28)";
      resultBox.innerHTML = `<span style="color:#99f6e4;">⏳ ${busyLabel}</span>`;

      try {
        const res = await fetch("/api/compare", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ prompt: buildPromptFromSelection() })
        });
        const payload = await res.json().catch(() => null);
        if (!res.ok || !payload || payload.ok === false || !payload.data) {
          const errMsg = (payload && payload.error) || "שירות ה-AI אינו זמין כרגע. נסו שוב מאוחר יותר.";
          resultBox.style.borderColor = "rgba(252,165,165,0.55)";
          resultBox.innerHTML = `<strong style="color:#fca5a5;">⚠️ ${errMsg}</strong>`;
          return;
        }
        const d = payload.data;
        const badge = payload.label
          ? `<span style="display:inline-block;margin-bottom:8px;padding:3px 10px;border-radius:999px;background:rgba(235,199,131,0.16);color:#ebc783;font-size:0.78rem;font-weight:700;">${payload.label}</span>`
          : `<span style="display:inline-block;margin-bottom:8px;padding:3px 10px;border-radius:999px;background:rgba(107,231,189,0.16);color:#6be7bd;font-size:0.78rem;font-weight:700;">✓ ${payload.model || "Gemini"}</span>`;
        resultBox.innerHTML = `
          ${badge}
          <div style="color:#ecfdf5;margin-bottom:8px;"><strong>${d.student_goal}</strong></div>
          <div style="display:grid;gap:6px;color:#d1fae5;">
            ${(d.tracks || []).map((t) => `<div>• <strong>${t.name}</strong> (${t.fit_score}/100): ${(t.pros || []).join(" · ")}</div>`).join("")}
          </div>
          ${d.needs_clarification ? `<div style="margin-top:8px;color:#fde68a;">ℹ️ חסרים פרטים להכרעה סופית (תקציב/העדפות).</div>` : ""}
        `;
      } catch {
        resultBox.style.borderColor = "rgba(252,165,165,0.55)";
        resultBox.innerHTML = `<strong style="color:#fca5a5;">⚠️ לא ניתן להתחבר לשרת ה-AI המקומי (server.py).</strong>`;
      } finally {
        inFlight = false;
        btn.disabled = false;
        btn.textContent = idleLabel;
      }
    });

    actions.appendChild(btn);
  }

  window.addEventListener("DOMContentLoaded", mountAiButton);
  window.addEventListener("parallelme:compare-rendered", mountAiButton);
  window.addEventListener("hashchange", () => setTimeout(mountAiButton, 250));
})();
