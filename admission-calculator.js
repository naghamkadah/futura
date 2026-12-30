// Official admissions referrals and a user-entered annual budget scenario.
(function () {
  "use strict";
  const labels = {
    he: ["קבלה ומלגות","נתוני השאלון לעיון בלבד. אין כאן תחזית קבלה. בחרו מוסד ומסלול במחשבון הרשמי והזינו מחדש את הציונים. בדקו גם דרישות נוספות, במיוחד ברפואה.","ממוצע בגרות","פסיכומטרי","יחידות מתמטיקה","ציון מתמטיקה","יחידות אנגלית","ציון אנגלית","מחשבוני קבלה רשמיים","אוניברסיטת תל אביב","האוניברסיטה העברית","תכנון תקציב שנתי בש״ח","תקציב מהשאלון","שכר לימוד והוצאות","סכום מלגות משוער","עלות לאחר מלגות","יתרה בתקציב","סכום חסר","החישוב אינו קובע זכאות למלגה. הסכומים לעריכה כאן בלבד.","סגירה","מדריך המוסדות"],
    ar: ["القبول والمنح","علامات الاستبيان للمراجعة فقط. لا نقدّر فرص القبول. اختَر المؤسسة والتخصص في الحاسبة الرسمية وأدخِل العلامات هناك. راجع الشروط الإضافية خصوصًا للطب.","معدل البجروت","البسيخومتري","وحدات الرياضيات","علامة الرياضيات","وحدات الإنجليزية","علامة الإنجليزية","حاسبات القبول الرسمية","جامعة تل أبيب","الجامعة العبرية","تخطيط الميزانية السنوية بالشيكل","الميزانية من الاستبيان","القسط والمصاريف","مجموع المنح المتوقع","التكلفة بعد المنح","المتبقي من الميزانية","العجز","الحساب لا يحدد استحقاق المنح. التعديلات هنا لا تغيّر إجاباتك.","إغلاق","دليل المؤسسات"],
    en: ["Admissions & scholarships","Review your questionnaire grades here. We do not predict admission. Select the institution and program in an official calculator and re-enter your grades. Check additional requirements, especially for medicine.","Bagrut average","Psychometric","Math units","Math grade","English units","English grade","Official admission calculators","Tel Aviv University","Hebrew University","Annual budget in NIS","Questionnaire budget","Tuition and expenses","Expected scholarship total","Cost after scholarships","Remaining budget","Shortfall","This does not establish scholarship eligibility. Edits here do not change your answers.","Close","Institution directory"]
  };
  const lang = () => document.documentElement.lang.slice(0,2);
  function openAdmissionCalculator() {
    document.getElementById("pm-admission-modal")?.remove();
    if (!window.pmIsGuest?.()) window.pmTrackEvent?.("admission_calc");
    const l = lang(), c = labels[l] || labels.he;
    const profile = window.pmGetUserProfile?.().profile || {};
    const {majors=[],selected=[],activeMajor} = window.pmGetSelection?.() || {};
    const ids = selected.length ? selected : [activeMajor?.id];
    const modal = document.createElement("dialog");
    modal.id = "pm-admission-modal";
    modal.setAttribute("aria-labelledby","adm-title");
    modal.style.cssText = "width:min(700px,92vw);max-height:90dvh;box-sizing:border-box;background:#071f1b;color:#ecfdf5;border:1px solid #6be7bd66;border-radius:20px;padding:20px;overflow:auto";
    modal.innerHTML = `
      <style>
        #pm-admission-modal::backdrop{background:#03120fd9}
        #pm-admission-modal a{color:#99f6e4;display:inline-block;padding:8px 0;margin-inline-end:18px}
        #pm-admission-modal h3,#pm-admission-modal h2{color:#ebc783;margin:12px 0}
        #pm-admission-modal input{display:block;width:100%;box-sizing:border-box;color:inherit;background:#123c32;border:1px solid #6be7bd66;border-radius:9px;padding:8px;font-size:16px}
        #pm-admission-modal .adm-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(145px,100%),1fr));gap:12px}
      </style>
      <button class="mini" style="float:inline-end" type="button" id="pm-adm-close">${c[19]} ✕</button>
      <h2 id="adm-title">${c[0]}</h2><strong></strong>
      <p>${c[1]}</p><div class="adm-grid"></div>
      <h3>${c[8]}</h3>
      <a href="https://go.tau.ac.il/he/calculator?degree=firstDegree" target="_blank" rel="noopener noreferrer">${c[9]} ↗</a>
      <a href="https://go.huji.ac.il/?locale=${l==="en"?"en":"he"}" target="_blank" rel="noopener noreferrer">${c[10]} ↗</a>
      <a href="https://admissions.technion.ac.il/" target="_blank" rel="noopener noreferrer">${({he:"הטכניון",ar:"التخنيون",en:"Technion"})[l]} ↗</a>
      <a href="https://www.bgu.ac.il/welcome/ba/calculator/" target="_blank" rel="noopener noreferrer">${({he:"אוניברסיטת בן-גוריון",ar:"جامعة بن غوريون",en:"Ben-Gurion University"})[l]} ↗</a>
      <a href="campus.html?lang=${l}" target="_blank" rel="noopener">${c[20]} ↗</a>
      <h3>${c[11]}</h3><div class="adm-grid"></div>
      <p id="pm-adm-results" role="status" style="color:#ebc783"></p><small>${c[18]}</small>`;
    modal.querySelector("strong").textContent = ids.map(id=>majors.find(m=>m.id===id)?.name[l]).filter(Boolean).join(" · ");
    const grids = modal.querySelectorAll(".adm-grid");
    const fields = ["bagrut","psychometric","mathUnits","mathGrade","engUnits","engGrade","yearlyBudget","cost","grants"].map((key,i)=>{
      const label = document.createElement("label");
      label.textContent = c[i<6 ? i+2 : i+6];
      const input = document.createElement("input");
      input.id = "pm-adm-"+({psychometric:"psycho",yearlyBudget:"budget"}[key] || key);
      input.type="number"; input.min="0"; input.step="any"; input.placeholder="—";
      const value=profile[key];
      input.value = value!=="" && Number.isFinite(Number(value)) ? value : "";
      input.readOnly = i<6;
      label.append(input);
      grids[i<6 ? 0 : 1].append(label);
      return input;
    });
    function update() {
      const [budget,cost,grants] = fields.slice(6);
      const out=modal.querySelector("#pm-adm-results");
      out.textContent="";
      if (!cost.value || !fields.every(f=>f.validity.valid)) return;
      const net=Math.max(0,Number(cost.value)-Number(grants.value));
      const diff=Number(budget.value)-net;
      const fmt=n=>"₪"+n.toLocaleString(l,{maximumFractionDigits:2});
      out.textContent=c[15]+" "+fmt(net)+(budget.value ? " · "+c[diff>=0?16:17]+" "+fmt(Math.abs(diff)) : "");
    }
    modal.oninput=update;
    modal.querySelector("button").onclick=()=>modal.close();
    modal.onclose=()=>modal.remove();
    document.body.append(modal);
    modal.showModal();
  }
  function injectCalculatorButtons() {
    const label = "🎯 " + (labels[lang()] || labels.he)[0];
    ["explore", "compare"].forEach((id) => {
      const sec = document.getElementById(id);
      if (!sec) return;
      const actions = sec.querySelector(".actions");
      if (!actions) return;
      const current = actions.querySelector(".pm-adm-cta-btn");
      if (current) { current.textContent = label; return; }
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "button pm-adm-cta-btn";
      btn.style.cssText = "border-color:rgba(107,231,189,0.55);color:#6be7bd;";
      btn.textContent = label;
      btn.onclick = openAdmissionCalculator;
      actions.appendChild(btn);
    });
  }

  new MutationObserver(injectCalculatorButtons).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  window.pmOpenAdmissionCalculator = openAdmissionCalculator;
  window.addEventListener("DOMContentLoaded", injectCalculatorButtons);
  window.addEventListener("parallelme:compare-rendered", injectCalculatorButtons);
  window.addEventListener("hashchange", () => setTimeout(injectCalculatorButtons, 250));
})();
