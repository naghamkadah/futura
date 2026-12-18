// ParallelMe — Israeli Admission Chances & Scholarship Calculator (he / ar / en)
(function () {
  "use strict";

  const HIGH_DEMAND_IDS = new Set([
    "medicine", "cs", "data_ai", "cyber", "law", "biotech", "architecture", "aerospace"
  ]);
  const MEDIUM_DEMAND_IDS = new Set([
    "ee", "me", "industrial", "civil", "psychology", "economics", "business", "accounting", "nursing", "ot_physio"
  ]);

  function getLang() {
    return (document.documentElement.lang || "he").slice(0, 2);
  }

  function getSelectedMajors() {
    try {
      const sel = window.pmGetSelection ? window.pmGetSelection() : null;
      if (!sel) return [];
      const list = Array.isArray(sel.majors) ? sel.majors : [];
      const resolve = (item) => {
        if (!item) return null;
        if (typeof item === "string") return list.find((m) => m.id === item) || { id: item, name: { he: item, ar: item, en: item } };
        return item;
      };
      const arr = Array.isArray(sel.selected) ? sel.selected.map(resolve).filter(Boolean) : [];
      if (!arr.length && sel.activeMajor) arr.push(resolve(sel.activeMajor));
      return arr.slice(0, 2);
    } catch {
      return [];
    }
  }

  function getThresholds(majorId) {
    if (HIGH_DEMAND_IDS.has(majorId)) return { uni: 695, pubCollege: 575, privCollege: 500 };
    if (MEDIUM_DEMAND_IDS.has(majorId)) return { uni: 635, pubCollege: 535, privCollege: 470 };
    return { uni: 575, pubCollege: 495, privCollege: 440 };
  }

  function openAdmissionCalculator() {
    const existing = document.getElementById("pm-admission-modal");
    if (existing) existing.remove();

    try { window.pmTrackEvent?.("admission_calc"); } catch {}

    const lang = getLang();
    const copy = {
      he: {
        title: "🎯 מחשבון סיכויי קבלה ומלגות (ישראל)",
        sub: "הערכה אינדיקטיבית לפי ממוצע בגרות, פסיכומטרי, תקציב ומלגות זמינות",
        bagrut: "ממוצע בגרות (כולל בונוסים)",
        psycho: "ציון פסיכומטרי",
        noPsycho: "ללא פסיכומטרי (מסלול מכינה / מכללה)",
        budget: "תקציב שנתי פנוי לשכר לימוד (₪)",
        scholarships: "מלגות רלוונטיות להפחתת העלות:",
        perach: "פר\"ח — חונכות שבועית (עד ~₪6,800 בשנה)",
        mimadim: "ממדים ללימודים / שירות לאומי-צבאי (עד ~₪8,000 בשנה)",
        socio: "מלגת משרד החינוך / סיוע סוציו-אקונומי (עד ~₪6,000 בשנה)",
        merit: "מלגת הצטיינות אוטומטית (בגרות 105+ או פסיכומטרי 680+)",
        sekhem: "ציון התאמה / סכם משוער:",
        uni: "אוניברסיטאות",
        pubCol: "מכללות ציבוריות (~₪12,203 לשנה)",
        privCol: "מכללות פרטיות / מכינה קדם-אקדמית",
        high: "סיכוי גבוה",
        mid: "גבולי — כדאי לשפר מעט",
        low: "דורש שיפור / מכינה",
        netCost: "עלות שנתית משוערת נטו (מסלול ציבורי):",
        budgetOk: "בתוך התקציב שלך",
        budgetTight: "חורג מהתקציב — מומלץ לשלב מלגה או עבודה",
        note: "* הנתונים להערכה בלבד. תנאי הקבלה המדויקים נקבעים מדי שנה ע\"י כל מוסד.",
        close: "סגירה"
      },
      ar: {
        title: "🎯 حاسبة فرص القبول والمنح الدراسية (إسرائيل)",
        sub: "تقدير أولي بناءً على معدل البجروت، البسيخومتري، الميزانية والمنح المتاحة",
        bagrut: "معدل البجروت (مع البونوس)",
        psycho: "علامة البسيخومتري",
        noPsycho: "بدون بسيخومتري (مسار ميخينا / كلية)",
        budget: "الميزانية السنوية المتاحة للقسط (₪)",
        scholarships: "منح يمكنك دمجها لتقليل التكلفة:",
        perach: "منحة براح (פר\"ח) — تطوع أسبوعي (حتى ~₪6,800 سنوياً)",
        mimadim: "مميمديم / خدمة مدنية أو عسكرية (حتى ~₪8,000 سنوياً)",
        socio: "منحة وزارة المعارف / دعم اجتماعي-اقتصادي (حتى ~₪6,000 سنوياً)",
        merit: "منحة تفوق أكاديمي (بجروت 105+ أو بسيخومتري 680+)",
        sekhem: "مؤشر القبول التقديري (סכם):",
        uni: "الجامعات",
        pubCol: "الكليات الحكومية (~₪12,203 سنوياً)",
        privCol: "الكليات الخاصة / سنة تحضيرية (מכינה)",
        high: "فرصة قبول عالية",
        mid: "حدّي — يُنصح بتحسين بسيط",
        low: "يحتاج تحسيناً أو ميخينا",
        netCost: "التكلفة السنوية الصافية التقديرية (مسار حكومي):",
        budgetOk: "ضمن ميزانيتك",
        budgetTight: "أعلى من الميزانية — يُنصح بدمج منحة إضافية",
        note: "* هذه الأرقام تقديرية للتوجيه فقط؛ شروط القبول الرسمية تتحدد سنوياً في كل مؤسسة.",
        close: "إغلاق"
      },
      en: {
        title: "🎯 Admission & Scholarship Calculator (Israel)",
        sub: "Indicative estimate based on Bagrut, Psychometric, tuition budget, and Israeli scholarships",
        bagrut: "Bagrut Average (with bonuses)",
        psycho: "Psychometric Score",
        noPsycho: "No Psychometric (Mechina / College track)",
        budget: "Annual Tuition Budget (₪)",
        scholarships: "Scholarships to offset tuition:",
        perach: "Perach Mentoring (~₪6,800/yr)",
        mimadim: "Mimadim / National-Military Service (~₪8,000/yr)",
        socio: "Ministry of Education / Socio-Economic Grant (~₪6,000/yr)",
        merit: "Merit Scholarship (Bagrut 105+ or Psychometric 680+)",
        sekhem: "Estimated Composite Score:",
        uni: "Universities",
        pubCol: "Public Colleges (~₪12,203/yr)",
        privCol: "Private Colleges / Mechina",
        high: "High Chance",
        mid: "Borderline",
        low: "Needs Boost / Mechina",
        netCost: "Estimated Net Annual Tuition (Public):",
        budgetOk: "Within your budget",
        budgetTight: "Above budget — combine scholarships",
        note: "* Indicative estimates only. Always verify official admission cutoffs with each institution.",
        close: "Close"
      }
    }[lang] || {};

    const overlay = document.createElement("div");
    overlay.id = "pm-admission-modal";
    overlay.style.cssText = "position:fixed;inset:0;z-index:99999;background:rgba(3,12,10,0.88);backdrop-filter:blur(10px);display:flex;align-items:center;justify-content:center;padding:16px;overflow-y:auto;";
    overlay.innerHTML = `
      <div style="width:100%;max-width:760px;max-height:92vh;overflow-y:auto;background:#071f1b;border:1px solid rgba(107,231,189,0.35);border-radius:20px;padding:22px;color:#ecfdf5;box-shadow:0 24px 80px rgba(0,0,0,0.6);">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;border-bottom:1px solid rgba(107,231,189,0.18);padding-bottom:12px;">
          <div>
            <h2 style="margin:0;color:#ebc783;font-size:1.25rem;">${copy.title}</h2>
            <p style="margin:4px 0 0;font-size:0.86rem;color:#99f6e4;">${copy.sub}</p>
          </div>
          <button id="pm-adm-close" type="button" style="padding:7px 13px;border-radius:10px;border:1px solid rgba(255,255,255,0.2);background:transparent;color:#fff;cursor:pointer;">✕ ${copy.close}</button>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px;margin-top:16px;">
          <label style="background:#051512;padding:12px;border-radius:12px;border:1px solid rgba(107,231,189,0.18);font-size:0.86rem;">
            ${copy.bagrut}: <strong id="pm-adm-bagrut-val" style="color:#6be7bd;">98</strong>
            <input id="pm-adm-bagrut" type="range" min="70" max="120" value="98" style="width:100%;margin-top:8px;accent-color:#6be7bd;" />
          </label>
          <div style="background:#051512;padding:12px;border-radius:12px;border:1px solid rgba(107,231,189,0.18);font-size:0.86rem;">
            <label style="display:block;">
              ${copy.psycho}: <strong id="pm-adm-psycho-val" style="color:#6be7bd;">610</strong>
              <input id="pm-adm-psycho" type="range" min="400" max="800" step="5" value="610" style="width:100%;margin-top:8px;accent-color:#6be7bd;" />
            </label>
            <label style="display:flex;align-items:center;gap:6px;margin-top:6px;font-size:0.78rem;color:#fde68a;cursor:pointer;">
              <input id="pm-adm-nopsycho" type="checkbox" /> ${copy.noPsycho}
            </label>
          </div>
          <label style="background:#051512;padding:12px;border-radius:12px;border:1px solid rgba(107,231,189,0.18);font-size:0.86rem;">
            ${copy.budget}: <strong id="pm-adm-budget-val" style="color:#ebc783;">₪15,000</strong>
            <input id="pm-adm-budget" type="range" min="4000" max="45000" step="1000" value="15000" style="width:100%;margin-top:8px;accent-color:#ebc783;" />
          </label>
        </div>

        <div style="margin-top:14px;background:#051512;padding:14px;border-radius:12px;border:1px solid rgba(235,199,131,0.22);font-size:0.85rem;">
          <div style="color:#ebc783;font-weight:700;margin-bottom:8px;">${copy.scholarships}</div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:8px;">
            <label style="display:flex;align-items:center;gap:8px;cursor:pointer;"><input type="checkbox" class="pm-sch" value="6800" /> ${copy.perach}</label>
            <label style="display:flex;align-items:center;gap:8px;cursor:pointer;"><input type="checkbox" class="pm-sch" value="8000" /> ${copy.mimadim}</label>
            <label style="display:flex;align-items:center;gap:8px;cursor:pointer;"><input type="checkbox" class="pm-sch" value="6000" /> ${copy.socio}</label>
            <div id="pm-adm-merit-status" style="color:#99f6e4;font-size:0.82rem;">🏅 ${copy.merit}</div>
          </div>
        </div>

        <div id="pm-adm-results" style="margin-top:16px;"></div>
        <p style="margin:12px 0 0;font-size:0.78rem;color:#99f6e4;opacity:0.85;">${copy.note}</p>
      </div>
    `;
    document.body.appendChild(overlay);
    overlay.querySelector("#pm-adm-close").onclick = () => overlay.remove();
    overlay.onclick = (e) => { if (e.target === overlay) overlay.remove(); };

    const bagrutEl = overlay.querySelector("#pm-adm-bagrut");
    const psychoEl = overlay.querySelector("#pm-adm-psycho");
    const noPsychoEl = overlay.querySelector("#pm-adm-nopsycho");
    const budgetEl = overlay.querySelector("#pm-adm-budget");
    const schBoxes = [...overlay.querySelectorAll(".pm-sch")];

    function badge(score, target) {
      if (score >= target) return `<span style="color:#6be7bd;font-weight:700;">🟢 ${copy.high}</span>`;
      if (score >= target - 35) return `<span style="color:#fde68a;font-weight:700;">🟡 ${copy.mid}</span>`;
      return `<span style="color:#fca5a5;font-weight:700;">🔴 ${copy.low}</span>`;
    }

    function updateCalc() {
      const bagrut = Number(bagrutEl.value);
      const noPsycho = noPsychoEl.checked;
      const psycho = noPsycho ? 450 : Number(psychoEl.value);
      const budget = Number(budgetEl.value);

      overlay.querySelector("#pm-adm-bagrut-val").textContent = bagrut;
      overlay.querySelector("#pm-adm-psycho-val").textContent = noPsycho ? "—" : psycho;
      overlay.querySelector("#pm-adm-budget-val").textContent = `₪${budget.toLocaleString()}`;
      psychoEl.disabled = noPsycho;

      const meritBonus = (!noPsycho && psycho >= 680) || bagrut >= 105 ? 4500 : 0;
      const meritEl = overlay.querySelector("#pm-adm-merit-status");
      meritEl.style.color = meritBonus ? "#6be7bd" : "#99f6e4";
      meritEl.textContent = meritBonus ? `🏅 +₪${meritBonus.toLocaleString()} (${copy.merit})` : `🏅 ${copy.merit}`;

      const grantTotal = schBoxes.reduce((sum, cb) => sum + (cb.checked ? Number(cb.value) : 0), 0) + meritBonus;
      const publicBase = 12203;
      const netPublic = Math.max(0, publicBase - grantTotal);
      const sekhem = Math.round(bagrut * 4.1 + psycho * 0.45);

      const selected = getSelectedMajors();
      const majorsHtml = (selected.length ? selected : [{ id: "cs", name: { he: "המסלול הנבחר", ar: "التخصص المختار", en: "Selected Track" } }])
        .map((m) => {
          const title = (m.name && (m.name[lang] || m.name.he)) || m.id;
          const th = getThresholds(m.id);
          return `
            <div style="background:#051512;border:1px solid rgba(107,231,189,0.2);border-radius:14px;padding:14px;">
              <div style="font-weight:800;color:#ebc783;margin-bottom:8px;">🎓 ${title}</div>
              <div style="display:grid;gap:6px;font-size:0.86rem;">
                <div style="display:flex;justify-content:space-between;"><span>${copy.uni}:</span>${noPsycho ? `<span style="color:#fca5a5;">🔴 ${copy.low}</span>` : badge(sekhem, th.uni)}</div>
                <div style="display:flex;justify-content:space-between;"><span>${copy.pubCol}:</span>${badge(sekhem, th.pubCollege)}</div>
                <div style="display:flex;justify-content:space-between;"><span>${copy.privCol}:</span>${badge(sekhem, th.privCollege)}</div>
              </div>
            </div>
          `;
        }).join("");

      overlay.querySelector("#pm-adm-results").innerHTML = `
        <div style="display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;background:rgba(107,231,189,0.09);border:1px solid rgba(107,231,189,0.28);border-radius:14px;padding:14px;margin-bottom:12px;">
          <div>
            <div style="font-size:0.8rem;color:#99f6e4;">${copy.sekhem}</div>
            <div style="font-size:1.5rem;font-weight:800;color:#6be7bd;">${sekhem}</div>
          </div>
          <div>
            <div style="font-size:0.8rem;color:#99f6e4;">${copy.netCost}</div>
            <div style="font-size:1.5rem;font-weight:800;color:#ebc783;">₪${netPublic.toLocaleString()}</div>
            <div style="font-size:0.78rem;color:${netPublic <= budget ? "#6be7bd" : "#fde68a"};">
              ${netPublic <= budget ? `✅ ${copy.budgetOk}` : `⚠️ ${copy.budgetTight}`}
            </div>
          </div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px;">${majorsHtml}</div>
      `;
    }

    [bagrutEl, psychoEl, noPsychoEl, budgetEl, ...schBoxes].forEach((el) => el.addEventListener("input", updateCalc));
    updateCalc();
  }

  function injectCalculatorButtons() {
    const lang = getLang();
    const label = lang === "ar"
      ? "🎯 حاسبة القبول والمنح"
      : lang === "en"
        ? "🎯 Admission & Scholarships"
        : "🎯 סיכויי קבלה ומלגות";

    ["explore", "compare"].forEach((id) => {
      const sec = document.getElementById(id);
      if (!sec || sec.querySelector(".pm-adm-cta-btn")) return;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pm-adm-cta-btn";
      btn.style.cssText = "margin:10px 6px 4px;display:inline-flex;align-items:center;gap:6px;padding:10px 16px;border-radius:999px;border:1px solid rgba(107,231,189,0.55);background:rgba(107,231,189,0.14);color:#6be7bd;font-weight:700;font-size:0.9rem;cursor:pointer;";
      btn.textContent = label;
      btn.onclick = openAdmissionCalculator;
      const actions = sec.querySelector(".actions, .cta-row, footer") || sec;
      actions.appendChild(btn);
    });
  }

  window.pmOpenAdmissionCalculator = openAdmissionCalculator;
  window.addEventListener("DOMContentLoaded", injectCalculatorButtons);
  window.addEventListener("hashchange", () => setTimeout(injectCalculatorButtons, 250));
})();
