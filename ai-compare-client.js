// FUTURA — Step D Client UI for Server-Side AI Comparison (loading, button lock, clear error)
(function () {
  "use strict";

  function getLang() {
    return (document.documentElement.lang || "he").slice(0, 2);
  }

  function comparison(lang) {
    const sel = window.pmGetSelection();
    const tracks = sel.selected.map(id => sel.majors.find(m => m.id === id)?.name?.[lang]);
    if (tracks.length !== 2 || !tracks.every(Boolean)) throw Error("Invalid selection");
    const {profile, choices} = window.pmGetUserProfile();
    const fields = ["yearlyBudget","region","psychometric","bagrut","mathUnits","mathGrade","engUnits","engGrade"];
    const values = fields.filter(k => profile[k] && !["unknown","all"].includes(profile[k]));
    const structured = Object.fromEntries(values.map(k => [k,profile[k]]));
    return {tracks, lang, consent:true, profile:{choices, ...structured}};
  }

  const messages = {
    ar: ["هل توافق على إرسال التخصصين وإجابات الاختيار والدرجات والميزانية والمنطقة إلى Gemini عبر خادم FUTURA إن كان مفعّلًا؟ لن نرسل اسمك أو ملاحظاتك الحرة.",
      "المقارنة المحلية فقط. Gemini غير مفعّل. راجع الجدول أعلاه.", "تعذّر إنشاء ملخص موثوق. استخدم المقارنة أعلاه أو حاول لاحقًا.", "المزايا", "التحديات", "المعلومات غير كافية لترجيح مسار نهائي.", "ملخص شخصي"],
    he: ["האם לשלוח את המסלולים, הבחירות, הציונים, התקציב והאזור דרך שרת FUTURA אל Gemini אם הוא פעיל? שם והערות חופשיות לא יישלחו.",
      "השוואה מקומית בלבד. Gemini אינו פעיל. ראו את הטבלה למעלה.", "לא ניתן להפיק סיכום אמין. נסו שוב מאוחר יותר.", "יתרונות", "אתגרים", "חסרים פרטים להכרעה.", "סיכום אישי"],
    en: ["Send both fields, selected answers, grades, budget and region via FUTURA to Gemini if enabled? Your name and free-text notes are excluded.",
      "Local comparison only. Gemini is disabled. See the table above.", "No reliable summary available. Use the comparison above or retry later.", "Advantages", "Challenges", "More information is needed to recommend a path.", "Personal summary"]
  };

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
    const msg = messages[lang];
    const idleLabel = "✨ " + msg[6] + " · Gemini";
    const busyLabel = "…";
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
      if (inFlight || !window.confirm(msg[0])) return;
      inFlight = true;
      btn.disabled = true;
      btn.textContent = busyLabel;
      resultBox.style.display = "block";
      resultBox.style.borderColor = "rgba(107,231,189,0.28)";
      resultBox.innerHTML = `<span style="color:#99f6e4;">⏳ ${busyLabel}</span>`;

      try {
        const input = comparison(lang);
        const endpoint = window.futuraCompareUrl;
        if (!endpoint) {
          resultBox.textContent = msg[1];
          return;
        }
        const headers = {"Content-Type":"application/json"};
        if (!["localhost","127.0.0.1"].includes(location.hostname)) {
          const user = window.__pmFirebase?.getAuth()?.currentUser;
          if (!user) throw Error("Sign in required");
          headers.Authorization = "Bearer " + await user.getIdToken();
        }
        const res = await fetch(endpoint, {
          method: "POST", headers, credentials:"omit", redirect:"error",
          body: JSON.stringify(input), signal: AbortSignal.timeout(60000)
        });
        if (!res.ok) throw Error("Service unavailable");
        const payload = await res.json();
        resultBox.style.whiteSpace = "pre-line";
        if (payload.source === "local") {
          resultBox.textContent = input.tracks.join(" ↔ ") + "\n" + msg[1];
          return;
        }
        const d = payload.data;
        if (payload.source !== "gemini" || d.tracks.length !== 2 ||
            d.tracks.some((t,i) => t.name !== input.tracks[i])) throw Error("Unexpected tracks");
        resultBox.style.whiteSpace = "normal";
        resultBox.replaceChildren();
        const hdr = document.createElement("div");
        hdr.style.cssText = "padding-bottom:10px;margin-bottom:12px;border-bottom:1px solid rgba(107,231,189,.25);";
        const badge = document.createElement("span");
        badge.style.cssText = "display:inline-block;padding:3px 10px;border-radius:999px;background:rgba(235,199,131,.15);border:1px solid rgba(235,199,131,.55);color:#ebc783;font-size:11.5px;font-weight:750;margin-bottom:6px;";
        badge.textContent = "✨ Gemini · " + msg[6];
        const goal = document.createElement("p");
        goal.style.cssText = "margin:0;color:#e9f8ef;line-height:1.65;font-size:14px;";
        goal.textContent = d.student_goal;
        hdr.append(badge, goal);
        resultBox.appendChild(hdr);

        const grid = document.createElement("div");
        grid.style.cssText = "display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px;";
        for (const track of d.tracks) {
          const card = document.createElement("div");
          card.style.cssText = "background:rgba(12,50,42,.8);border:1px solid rgba(107,231,189,.3);border-radius:14px;padding:13px 15px;";
          const top = document.createElement("div");
          top.style.cssText = "display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;";
          const nameEl = document.createElement("strong");
          nameEl.style.cssText = "color:#f4d594;font-size:15.5px;";
          nameEl.textContent = track.name;
          const scoreEl = document.createElement("span");
          scoreEl.style.cssText = "padding:3px 10px;border-radius:999px;background:#1a5a48;border:1px solid #6be7bd;color:#93f7d2;font-size:12px;font-weight:800;direction:ltr;white-space:nowrap;";
          scoreEl.textContent = track.fit_score + " / 100";
          top.append(nameEl, scoreEl);
          card.appendChild(top);

          const addList = (label, items, color) => {
            const lbl = document.createElement("div");
            lbl.style.cssText = `font-size:12px;font-weight:800;color:${color};margin:8px 0 4px;`;
            lbl.textContent = label;
            const ul = document.createElement("ul");
            ul.style.cssText = "margin:0;padding-inline-start:18px;color:#dff3e9;font-size:13px;line-height:1.6;";
            for (const item of items) {
              const li = document.createElement("li");
              li.textContent = item;
              ul.appendChild(li);
            }
            card.append(lbl, ul);
          };
          addList("✓ " + msg[3], track.pros, "#6be7bd");
          addList("⚠ " + msg[4], track.challenges, "#ebc783");
          grid.appendChild(card);
        }
        resultBox.appendChild(grid);
        if (d.needs_clarification) {
          const note = document.createElement("p");
          note.style.cssText = "margin:10px 0 0;color:#ebc783;font-size:12.5px;";
          note.textContent = "ℹ " + msg[5];
          resultBox.appendChild(note);
        }
      } catch {
        resultBox.style.borderColor = "rgba(252,165,165,0.55)";
        resultBox.textContent = msg[2];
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
