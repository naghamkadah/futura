/* ParallelMe AI — Branded A4 Printable PDF Career Report Exporter */
(function () {
  "use strict";

  const TXT = {
    he: {
      btn: "📄 הורד / הדפס דוח PDF",
      title: "ParallelMe AI — דוח הכוונה אקדמית אישי",
      subtitle: "השוואה מותאמת אישית ללימודים בישראל",
      profile: "פרופיל ונתונים שהוזנו",
      psycho: "פסיכומטרי",
      bagrut: "ממוצע בגרויות",
      budget: "תקציב שנתי",
      region: "אזור מועדף",
      majorsTitle: "המסלולים שנבחרו להשוואה",
      duration: "משך לימודים",
      years: "שנים",
      study: "מה לומדים בפועל",
      work: "אופק תעסוקתי",
      tuition: "אומדן שכר לימוד אוניברסיטאי מתוקצב",
      tuitionNote: "12,203 ₪ לשנה (בסיס מל״ג תשפ״ז, לפני נלווים ומכללות פרטיות)",
      disclaimer: "מסמך זה נועד להמחשה וחשיבה בלבד ואינו מהווה אישור קבלה רשמי או תחליף לבדיקת סכם ותנאים באתרי המוסדות.",
      printBtn: "הדפסה / שמירה כ-PDF"
    },
    ar: {
      btn: "📄 تصدير / طباعة تقرير PDF",
      title: "ParallelMe AI — تقرير التوجيه الأكاديمي الشخصي",
      subtitle: "مقارنة مخصّصة للدراسة الجامعية في إسرائيل",
      profile: "الملف الشخصي والمعطيات المدخلة",
      psycho: "البسيخومتري",
      bagrut: "معدل البجروت",
      budget: "الميزانية السنوية",
      region: "المنطقة المفضلة",
      majorsTitle: "المسارات المختارة للمقارنة",
      duration: "مدة الدراسة",
      years: "سنوات",
      study: "ماذا تدرس فعليًا",
      work: "الأفق المهني",
      tuition: "تقدير القسط الجامعي الحكومي المموّل",
      tuitionNote: "12,203 ₪ سنويًا (الأساس الرسمي قبل الإضافات والكليات الخاصة)",
      disclaimer: "هذا التقرير للتوضيح والتفكير فقط ولا يُعدّ قبولًا رسميًا أو بديلاً عن فحص الشروط في مواقع المؤسسات.",
      printBtn: "طباعة / حفظ كـ PDF"
    },
    en: {
      btn: "📄 Export / Print PDF Report",
      title: "ParallelMe AI — Personal Academic Guidance Report",
      subtitle: "Personalized Study & Career Comparison (Israel)",
      profile: "Student Profile & Inputs",
      psycho: "Psychometric",
      bagrut: "Bagrut Avg",
      budget: "Annual Budget",
      region: "Preferred Region",
      majorsTitle: "Selected Pathways",
      duration: "Duration",
      years: "years",
      study: "Core Curriculum",
      work: "Career Outlook",
      tuition: "Publicly Funded Base Tuition Reference",
      tuitionNote: "₪12,203 / year (CHE/MALAG base before extras & private colleges)",
      disclaimer: "This report is for exploration only and does not replace official admissions calculators on institution websites.",
      printBtn: "Print / Save as PDF"
    }
  };

  function esc(s) {
    return String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  window.pmExportPdfReport = function () {
    const lang = ["he", "ar", "en"].includes(document.documentElement.lang) ? document.documentElement.lang : "he";
    const t = TXT[lang];
    const dir = lang === "en" ? "ltr" : "rtl";
    const userState = typeof window.pmGetUserProfile === "function" ? window.pmGetUserProfile() : { profile: {} };
    const p = userState.profile || {};

    const sel = typeof window.pmGetSelection === "function" ? window.pmGetSelection() : {};
    const selectedIds = Array.isArray(sel.selected) && sel.selected.length
      ? sel.selected
      : (sel.activeMajor ? [sel.activeMajor.id] : []);
    const allMajors = Array.isArray(sel.majors) ? sel.majors : [];
    const chosen = selectedIds.map(id => allMajors.find(m => m.id === id)).filter(Boolean);
    const list = chosen.length ? chosen : allMajors.slice(0, 2);

    const cardsHtml = list.map(m => `
      <div class="card">
        <h3>${esc(m.icon)} ${esc(m.name?.[lang] || m.name?.he)}</h3>
        <div class="meta">⏳ ${esc(t.duration)}: <strong>${esc(m.years)} ${esc(t.years)}</strong></div>
        <p><strong>${esc(t.study)}:</strong> ${esc(m.study?.[lang] || m.study?.he)}</p>
        <p><strong>${esc(t.work)}:</strong> ${esc(m.work?.[lang] || m.work?.he)}</p>
        <p class="tuition"><strong>${esc(t.tuition)}:</strong> ${esc(t.tuitionNote)}</p>
      </div>
    `).join("");

    const html = `<!DOCTYPE html>
<html lang="${lang}" dir="${dir}">
<head>
  <meta charset="utf-8" />
  <title>${esc(t.title)}</title>
  <style>
    @page { size: A4; margin: 16mm; }
    body { font-family: "Segoe UI", Tahoma, Arial, sans-serif; color: #0f2924; margin: 0; padding: 24px; background: #fff; line-height: 1.6; }
    .hdr { border-bottom: 3px solid #144b3c; padding-bottom: 14px; margin-bottom: 18px; display: flex; justify-content: space-between; align-items: flex-end; }
    .brand { font-size: 24px; font-weight: 800; color: #144b3c; }
    .brand span { color: #b58a4b; }
    .sub { color: #476b62; font-size: 14px; }
    .sec { margin: 18px 0; }
    .sec h2 { font-size: 16px; color: #144b3c; border-bottom: 1px solid #d7e5df; padding-bottom: 6px; margin-bottom: 10px; }
    .profile-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px 16px; background: #f4f9f7; padding: 12px 14px; border-radius: 10px; font-size: 13px; }
    .cards { display: grid; grid-template-columns: repeat(${list.length > 1 ? 2 : 1}, 1fr); gap: 14px; }
    .card { border: 1px solid #bcd8ce; border-radius: 12px; padding: 14px; background: #fafdfb; }
    .card h3 { margin: 0 0 6px; color: #082923; font-size: 18px; }
    .meta { font-size: 13px; color: #144b3c; margin-bottom: 8px; }
    .tuition { font-size: 12px; color: #476b62; background: #eef6f2; padding: 8px; border-radius: 8px; }
    .disc { margin-top: 24px; font-size: 11px; color: #61746d; border-top: 1px solid #e2ece8; padding-top: 10px; }
    .no-print { margin-bottom: 16px; }
    .print-btn { background: #144b3c; color: #fff; border: 0; padding: 10px 18px; border-radius: 8px; font-weight: 700; cursor: pointer; }
    @media print { .no-print { display: none; } body { padding: 0; } }
  </style>
</head>
<body>
  <div class="no-print"><button class="print-btn" onclick="window.print()">${esc(t.printBtn)}</button></div>
  <div class="hdr">
    <div>
      <div class="brand">PARALLEL<span>ME</span> AI</div>
      <div class="sub">${esc(t.subtitle)}</div>
    </div>
    <div class="sub">${new Date().toLocaleDateString(lang === "he" ? "he-IL" : lang === "ar" ? "ar-EG" : "en-US")}</div>
  </div>
  <div class="sec">
    <h2>${esc(t.profile)}</h2>
    <div class="profile-grid">
      <div><strong>${esc(t.psycho)}:</strong> ${esc(p.psychometric || "—")}</div>
      <div><strong>${esc(t.bagrut)}:</strong> ${esc(p.bagrut || "—")}</div>
      <div><strong>${esc(t.budget)}:</strong> ${esc(p.yearlyBudget ? p.yearlyBudget + " ₪" : "—")}</div>
      <div><strong>${esc(t.region)}:</strong> ${esc(p.region || "—")}</div>
    </div>
  </div>
  <div class="sec">
    <h2>${esc(t.majorsTitle)}</h2>
    <div class="cards">${cardsHtml}</div>
  </div>
  <div class="disc">${esc(t.disclaimer)}</div>
</body>
</html>`;

    const win = window.open("", "_blank", "width=920,height=760");
    if (win) {
      win.document.open();
      win.document.write(html);
      win.document.close();
      setTimeout(() => { try { win.focus(); win.print(); } catch (_) {} }, 350);
    } else {
      const blob = new Blob([html], { type: "text/html;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "ParallelMe-Report.html";
      a.click();
      URL.revokeObjectURL(url);
    }
  };

  function injectPdfButtons() {
    const lang = ["he", "ar", "en"].includes(document.documentElement.lang) ? document.documentElement.lang : "he";
    const label = TXT[lang].btn;
    ["compare", "explore"].forEach(screenId => {
      const scr = document.getElementById(screenId);
      if (!scr) return;
      const actions = scr.querySelector(".actions");
      if (!actions) return;
      let btn = actions.querySelector(".pm-pdf-btn");
      if (!btn) {
        btn = document.createElement("button");
        btn.type = "button";
        btn.className = "button primary pm-pdf-btn";
        btn.textContent = label;
        btn.addEventListener("click", window.pmExportPdfReport);
        actions.appendChild(btn);
      } else if (btn.textContent !== label) {
        btn.textContent = label;
      }
    });
  }

  const obs = new MutationObserver(() => injectPdfButtons());
  obs.observe(document.body, { childList: true, subtree: true });
  setTimeout(injectPdfButtons, 500);
})();
