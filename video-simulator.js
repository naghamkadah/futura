/* ParallelMe AI — Standalone 3D Future-Life Video Simulator */
(function () {
  "use strict";

  function ensureModal() {
    if (document.getElementById("video-modal")) return;
    const modal = document.createElement("div");
    modal.id = "video-modal";
    modal.className = "pm-video-backdrop";
    modal.hidden = true;
    modal.innerHTML = `
      <div class="pm-video-card" role="dialog" aria-modal="true">
        <div class="pm-video-header">
          <h3 id="video-modal-title">🎬 FUTURA</h3>
          <button type="button" id="close-video-modal" class="pm-video-close" aria-label="Close">✕</button>
        </div>
        <p id="video-status-text" class="pm-video-status"></p>
        <div id="video-stage" class="video-stage">
          <canvas id="ai-video-canvas" width="800" height="450"></canvas>
          <button type="button" id="video-center-overlay" class="video-center-overlay" hidden aria-label="Play">▶</button>
          <div class="video-player-bar" dir="ltr">
            <button type="button" id="video-bar-play-btn" class="video-bar-btn" title="Play / Pause">⏸</button>
            <input type="range" id="video-seek-bar" class="video-seek-bar" min="0" max="600" value="0" aria-label="Video timeline" />
            <span id="video-time-label" class="video-time-label">1 / 6</span>
            <button type="button" id="video-bar-voice-btn" class="video-bar-btn" title="Voice">🔊</button>
            <button type="button" id="video-fullscreen-btn" class="video-bar-btn" title="Fullscreen">⛶</button>
          </div>
        </div>
        <div id="video-caption-box" class="video-caption-box"></div>
        <div class="pm-video-actions">
          <div class="pm-btn-group">
            <button type="button" id="video-play-btn" class="pm-vbtn primary">⏸ השהה</button>
            <button type="button" id="video-voice-btn" class="pm-vbtn">🔊 קריינות</button>
          </div>
          <button type="button" id="video-download-btn" class="pm-vbtn">⬇️ הורד סרטון</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  }

  ensureModal();

  const videoModal = document.getElementById("video-modal");
  const videoStage = document.getElementById("video-stage");
  const videoCanvas = document.getElementById("ai-video-canvas");
  const videoCtx = videoCanvas.getContext("2d");
  const videoCaptionBox = document.getElementById("video-caption-box");
  const videoStatusText = document.getElementById("video-status-text");
  const videoSeekBar = document.getElementById("video-seek-bar");
  const videoTimeLabel = document.getElementById("video-time-label");
  const videoCenterOverlay = document.getElementById("video-center-overlay");
  const videoBarPlayBtn = document.getElementById("video-bar-play-btn");
  const videoBarVoiceBtn = document.getElementById("video-bar-voice-btn");
  const videoFullscreenBtn = document.getElementById("video-fullscreen-btn");

  const videoState = {
    scenes: [],
    sceneIndex: 0,
    sceneStartTime: 0,
    pausedElapsedMs: 0,
    speechDone: false,
    playing: false,
    voiceEnabled: true,
    rafId: null,
    sceneImages: {}
  };

  function currentLang() {
    const l = document.documentElement.lang;
    return l === "ar" || l === "en" ? l : "he";
  }

  async function loadSceneImages(neededThemes) {
    const map = {
      wakeup: "assets/scene-wakeup.jpg?v=14",
      dorm_cooking: "assets/scene-dorm-cooking.jpg?v=14",
      study: "assets/scene-study.jpg?v=14",
      study_med: "assets/scene-study-med.jpg?v=14",
      friends_coffee: "assets/scene-friends-coffee.jpg?v=14",
      late_night: "assets/scene-late-night.jpg?v=14",
      work_morning: "assets/scene-home.jpg?v=14",
      work_coffee: "assets/scene-work.jpg?v=14",
      work_med: "assets/scene-work-med.jpg?v=14",
      evening: "assets/scene-evening.jpg?v=14",
      home: "assets/scene-home.jpg?v=14",
      campus: "assets/scene-campus.jpg?v=14",
      work: "assets/scene-work.jpg?v=14"
    };
    const entries = Array.isArray(neededThemes) && neededThemes.length
      ? neededThemes.filter((k) => map[k]).map((k) => [k, map[k]])
      : Object.entries(map);
    const loadOne = ([k, src]) => new Promise((resolve) => {
      if (videoState.sceneImages[k]) return resolve();
      const img = new Image();
      img.onload = () => { videoState.sceneImages[k] = img; resolve(); };
      img.onerror = resolve;
      img.src = src;
    });
    if (entries.length) {
      await loadOne(entries[0]); // Start playback immediately once Scene 1 is ready
      entries.slice(1).forEach((entry) => { void loadOne(entry); });
    }
  }

  function updateVideoPlayerUI() {
    const lang = currentLang();
    const playBtn = document.getElementById("video-play-btn");
    if (videoBarPlayBtn) videoBarPlayBtn.textContent = videoState.playing ? "⏸" : "▶";
    if (playBtn) {
      playBtn.textContent = videoState.playing
        ? (lang === "ar" ? "⏸ إيقاف مؤقت" : lang === "en" ? "⏸ Pause" : "⏸ השהה")
        : (lang === "ar" ? "▶ تشغيل" : lang === "en" ? "▶ Play" : "▶ המשך / נגן");
    }
    if (videoCenterOverlay) videoCenterOverlay.hidden = videoState.playing || !videoState.scenes.length;
    if (videoTimeLabel && videoState.scenes.length) {
      videoTimeLabel.textContent = `${videoState.sceneIndex + 1} / ${videoState.scenes.length}`;
    }
  }

  function stopVideoPlayback(resetOffset = true) {
    if (!resetOffset && videoState.playing) {
      videoState.pausedElapsedMs = Math.max(0, performance.now() - videoState.sceneStartTime);
    } else if (resetOffset) {
      videoState.pausedElapsedMs = 0;
    }
    videoState.playing = false;
    if (videoState.rafId) cancelAnimationFrame(videoState.rafId);
    videoState.rafId = null;
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    updateVideoPlayerUI();
  }

  function speakScene(text) {
    videoState.speechDone = false;
    if (!videoState.voiceEnabled || !window.speechSynthesis) {
      videoState.speechDone = true;
      return;
    }
    const lang = currentLang();
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang === "ar" ? "ar-SA" : lang === "en" ? "en-US" : "he-IL";
    utter.rate = 0.96;
    utter.onend = () => { videoState.speechDone = true; };
    utter.onerror = () => { videoState.speechDone = true; };
    window.speechSynthesis.speak(utter);
  }

  function getCourseAndWorkDetails(fieldName, data) {
    const n = String(fieldName || "").toLowerCase();
    const lang = currentLang();
    if (n.includes("מחשב") || n.includes("תוכנה") || n.includes("computer") || n.includes("حاسوب")) {
      return {
        years: lang === "ar" ? "3 إلى 3.5 سنوات" : lang === "en" ? "3 to 3.5 years" : "3 עד 3.5 שנים",
        courses: lang === "ar" ? "الخوارزميات، هياكل البيانات، والبرمجة العملية" : lang === "en" ? "Algorithms, Data Structures, and OOP" : "אלגוריתמים, מבני נתונים ותכנות מונחה עצמים",
        courseList: lang === "ar" ? ["الخوارزميات", "هياكل البيانات", "البرمجة العملية", "مشاريع مكثفة"] : lang === "en" ? ["Algorithms", "Data Structures", "OOP Coding", "Weekly Labs"] : ["אלגוריתמים", "מבני נתונים", "תכנות מעשי", "עומס תרגילים גבוה"],
        heavyStudy: true,
        computerWork: lang === "ar" ? "تطوير البرمجيات ومراجعة الكود وحل المشكلات التقنية" : lang === "en" ? "writing code, code reviews, and solving technical problems" : "פיתוח קוד בסביבת עבודה מתקדמת, סקירת קוד ופתרון באגים",
        officeVibe: lang === "ar" ? "أجواء تقنية شابة مع عمل جماعي" : lang === "en" ? "a modern tech team atmosphere" : "אווירה טכנולוגית צעירה ועבודה בצוותים",
        homeTime: "19:00"
      };
    }
    if (n.includes("חשבונ") || n.includes("account") || n.includes("محاسب")) {
      return {
        years: lang === "ar" ? "3.5 إلى 4 سنوات" : lang === "en" ? "3.5 to 4 years" : "3.5 עד 4 שנים",
        courses: lang === "ar" ? "المحاسبة المالية، الضرائب، وتدقيق الحسابات" : lang === "en" ? "Financial Accounting, Tax Law, and Auditing" : "חשבונאות פיננסית, דיני מיסים וביקורת חשבונות",
        courseList: lang === "ar" ? ["المحاسبة المالية", "الضرائب", "تدقيق الحسابات", "امتحانات مهنية"] : lang === "en" ? ["Financial Accounting", "Tax Law", "Auditing", "Exam Prep"] : ["חשבונאות פיננסית", "דיני מיסים", "ביקורת", "מבחנים מעמיקים"],
        heavyStudy: true,
        computerWork: lang === "ar" ? "تحليل الميزانيات والتقارير المالية" : lang === "en" ? "analyzing balance sheets and financial reports" : "ניתוח מאזנים ודוחות כספיים באקסל ובמערכות ERP",
        officeVibe: lang === "ar" ? "بيئة عمل منظمة وهادئة" : lang === "en" ? "an organized accounting firm environment" : "אווירה מקצועית ומסודרת במשרד",
        homeTime: "18:45"
      };
    }
    if (n.includes("פסיכולוג") || n.includes("psych") || n.includes("علم نفس")) {
      return {
        years: lang === "ar" ? "3 سنوات (أو 5-6 مع الماجستير)" : lang === "en" ? "3 years (5–6 with Master's)" : "3 שנים (5–6 עם תואר שני)",
        courses: lang === "ar" ? "علم النفس المعرفي، الإحصاء ومناهج البحث" : lang === "en" ? "Cognitive Psychology, Statistics, and Research" : "פסיכולוגיה קוגניטיבית, סטטיסטיקה ושיטות מחקר",
        courseList: lang === "ar" ? ["علم النفس المعرفي", "مناهج البحث", "الإحصاء", "قراءات ومقالات"] : lang === "en" ? ["Cognitive Psych", "Research", "Statistics", "Reading Load"] : ["פסיכולוגיה קוגניטיבית", "שיטות מחקר", "סטטיסטיקה", "קריאת מאמרים"],
        heavyStudy: false,
        computerWork: lang === "ar" ? "كتابة ملخصات الجلسات وتقارير التقييم" : lang === "en" ? "writing session summaries and care plans" : "כתיבת סיכומי פגישות ודוחות הערכה",
        officeVibe: lang === "ar" ? "أجواء هادئة وإنسانية" : lang === "en" ? "a calm, empathetic environment" : "אווירה רגועה וקשובה",
        homeTime: "17:00"
      };
    }
    return {
      years: lang === "ar" ? "3 إلى 4 سنوات" : lang === "en" ? "3 to 4 years" : "3 עד 4 שנים",
      courses: data?.curriculum || fieldName,
      courseList: [fieldName, lang === "ar" ? "مساقات أساسية" : lang === "en" ? "Core Courses" : "קורסי ליבה", lang === "ar" ? "تطبيقات عملية" : lang === "en" ? "Practical Labs" : "תרגולים מעשיים"],
      heavyStudy: false,
      computerWork: lang === "ar" ? `العمل المهني والتحليل في مجال ${fieldName}` : lang === "en" ? `professional work in ${fieldName}` : `עבודה מקצועית ומחקר בתחום ${fieldName}`,
      officeVibe: lang === "ar" ? "بيئة عمل مهنية وتعاونية" : lang === "en" ? "a collaborative professional workplace" : "סביבת עבודה מקצועית ונעימה",
      homeTime: "17:30"
    };
  }

  function readStudentContext(fieldName, data) {
    const lang = currentLang();
    let matchedMajor = null;
    try {
      const sel = window.pmGetSelection ? window.pmGetSelection() : null;
      const list = sel && Array.isArray(sel.majors) ? sel.majors : [];
      matchedMajor = sel?.activeMajor || list.find((m) =>
        m?.name && Object.values(m.name).some((v) => String(v).toLowerCase() === String(fieldName || "").toLowerCase())
      ) || null;
    } catch {}

    let livesInDorms = false;
    try {
      const calcRaw = JSON.parse(localStorage.getItem("parallelme_cost_calc_v2") || "{}");
      const mId = matchedMajor?.id;
      if (mId && calcRaw[mId] && Number(calcRaw[mId].housing) > 0) livesInDorms = true;
      else if (Object.values(calcRaw).some((v) => v && Number(v.housing) > 0)) livesInDorms = true;
    } catch {}

    let studentName = "";
    try {
      const jState = JSON.parse(localStorage.getItem("parallelme_journey_state_v2") || "{}");
      const allNotes = Object.values(jState.notesByKey || {}).join(" ").toLowerCase();
      if (/מעונות|معونات|סكن|dorm/.test(allNotes)) livesInDorms = true;
      const prof = window.pmGetUserProfile ? window.pmGetUserProfile() : null;
      if (prof && prof.name) studentName = String(prof.name).trim();
    } catch {}

    const id = matchedMajor?.id || "";
    const n = String(fieldName || "").toLowerCase();
    const isMedical = ["medicine", "nursing", "ot_physio", "psychology"].includes(id)
      || /רפואה|סיעוד|ריפוי|פיזיותרפ|طب|تمريض|علاج|med|nurs/.test(n);
    const heavyIds = new Set([
      "cs", "data_ai", "cyber", "ee", "me", "industrial", "civil", "architecture",
      "aerospace", "medicine", "nursing", "law", "accounting", "biotech"
    ]);
    const heavyStudy = heavyIds.has(id) || Number(matchedMajor?.years || 0) >= 4
      || /מחשב|הנדסה|רפואה|משפט|חשבונ|תוכנה|סייבר|أطب|هندسة|حاسوب/.test(n);

    const exactYearsNum = Number(matchedMajor?.years || 0);
    const yearsLabel = exactYearsNum > 0
      ? (lang === "ar" ? `${exactYearsNum} سنوات` : lang === "en" ? `${exactYearsNum} years` : `${exactYearsNum} שנים`)
      : (lang === "ar" ? "3 إلى 4 سنوات" : lang === "en" ? "3 to 4 years" : "3 עד 4 שנים");

    const studyText = matchedMajor?.study?.[lang] || data?.curriculum || fieldName;
    const workText = matchedMajor?.work?.[lang] || fieldName;

    return { livesInDorms, studentName, isMedical, heavyStudy, yearsLabel, studyText, workText };
  }

  function buildScenes(fieldName, data) {
    const lang = currentLang();
    const details = getCourseAndWorkDetails(fieldName, data);
    const ctx = readStudentContext(fieldName, data);
    const displayName = ctx.studentName || (lang === "ar" ? "أنت" : lang === "en" ? "You" : "את/ה");
    const studyTheme = ctx.isMedical ? "study_med" : "study";
    const workTheme = ctx.isMedical ? "work_med" : "work_coffee";
    const morningTheme = ctx.livesInDorms ? "dorm_cooking" : "wakeup";
    const nightTheme = ctx.heavyStudy ? "late_night" : "evening";
    const nightTime = ctx.heavyStudy ? "22:30" : "18:30";

    if (lang === "ar") {
      return [
        {
          theme: morningTheme,
          time: "07:15",
          title: ctx.livesInDorms ? "الصباح في السكن الجامعي (מעונות)" : "الاستيقاظ صباحاً — بداية اليوم",
          narration: ctx.livesInDorms
            ? `في السكن الجامعي (מעונות)، يستيقظ ${displayName} باكراً ويحضّر فطوره بنفسه في مطبخ السكن قبل التوجه لمحاضرات ${fieldName}.`
            : `يرن المنبه مع شمس الصباح، فيقوم ${displayName} من السرير ويتجهز للذهاب إلى الجامعة في مسار ${fieldName}.`
        },
        {
          theme: studyTheme,
          time: "09:30",
          title: `في الجامعة — دراسة ${fieldName}`,
          badges: details.courseList,
          narration: `يتعلم ${displayName} في الكلية والجامعة مساقات مثل: ${ctx.studyText}.`
        },
        {
          theme: "friends_coffee",
          time: "12:15",
          title: "استراحة القهوة مع الأصدقاء",
          narration: `بين المحاضرات يلتقي ${displayName} مع الأصدقاء في ساحة الجامعة ليشربوا القهوة معاً ويستعيدوا نشاطهم.`
        },
        {
          theme: nightTheme,
          time: nightTime,
          title: ctx.heavyStudy ? "يوم دراسي طويل — العودة متأخراً ليلاً" : "نهاية اليوم الدراسي — العودة مساءً",
          narration: ctx.heavyStudy
            ? `بسبب طول اليوم الدراسي وضغط التخصص، يغادر ${displayName} الجامعة متأخراً قرابة ${nightTime} عائداً إلى ${ctx.livesInDorms ? "السكن الجامعي" : "البيت"} ليرتاح.`
            : `قرابة الساعة ${nightTime} ينهي ${displayName} محاضراته ويعود بهدوء إلى ${ctx.livesInDorms ? "السكن الجامعي" : "البيت"}.`
        },
        {
          theme: "work_morning",
          time: "08:00",
          timeJump: `بعد ${ctx.yearsLabel}...`,
          title: `بعد ${ctx.yearsLabel} — التخرج وبداية العمل`,
          narration: `بعد ${ctx.yearsLabel} من الدراسة والتخرج في ${fieldName}، ينطلق ${displayName} صباحاً إلى يوم عمله الجديد.`
        },
        {
          theme: workTheme,
          time: "09:30",
          title: "يومك في العمل المستقبلي",
          narration: `مع قهوة الصباح في مكان العمل، يباشر ${displayName} مهامه في ${ctx.workText}.`
        }
      ];
    }
    if (lang === "en") {
      return [
        {
          theme: morningTheme,
          time: "07:15",
          title: ctx.livesInDorms ? "Morning in University Dorms" : "Waking Up — Start of Student Day",
          narration: ctx.livesInDorms
            ? `Living in the campus dorms, ${displayName} wakes up and cooks breakfast in the shared kitchen before heading to ${fieldName} classes.`
            : `As morning light fills the room, ${displayName} gets ready for university in ${fieldName}.`
        },
        {
          theme: studyTheme,
          time: "09:30",
          title: `Studying ${fieldName}`,
          badges: details.courseList,
          narration: `On campus, ${displayName} studies: ${ctx.studyText}.`
        },
        {
          theme: "friends_coffee",
          time: "12:15",
          title: "Coffee Break with Friends",
          narration: `Between lectures, ${displayName} meets friends in the campus courtyard for coffee and conversation.`
        },
        {
          theme: nightTheme,
          time: nightTime,
          title: ctx.heavyStudy ? "Long Study Day — Returning Late at Night" : "End of Study Day",
          narration: ctx.heavyStudy
            ? `Because of the intensive schedule, ${displayName} heads back late around ${nightTime} to the ${ctx.livesInDorms ? "dorms" : "apartment"}.`
            : `Around ${nightTime}, ${displayName} wraps up classes and heads back to the ${ctx.livesInDorms ? "dorms" : "home"}.`
        },
        {
          theme: "work_morning",
          time: "08:00",
          timeJump: `After ${ctx.yearsLabel}...`,
          title: `After ${ctx.yearsLabel} — Heading to Work`,
          narration: `After ${ctx.yearsLabel} of studying ${fieldName}, ${displayName} wakes up as a graduate and heads to work.`
        },
        {
          theme: workTheme,
          time: "09:30",
          title: "Your Future Workday",
          narration: `With morning coffee in hand, ${displayName} focuses on ${ctx.workText}.`
        }
      ];
    }
    return [
      {
        theme: morningTheme,
        time: "07:15",
        title: ctx.livesInDorms ? "בוקר במעונות הסטודנטים" : "בוקר של סטודנט/ית",
        narration: ctx.livesInDorms
          ? `כיוון שבחרת במעונות, ${displayName} קם/ה בבוקר במעונות הסטודנטים ומכין/ה ארוחת בוקר במטבח המשותף לפני היציאה ללימודי ${fieldName}.`
          : `השעון מצלצל באור הבוקר, ו-${displayName} מתארגן/ת ליציאה מהבית ללימודים ב-${fieldName}.`
      },
      {
        theme: studyTheme,
        time: "09:30",
        title: `באוניברסיטה — מה לומדים ב-${fieldName}`,
        badges: details.courseList,
        narration: `במהלך הלימודים לומדים על: ${ctx.studyText}.`
      },
      {
        theme: "friends_coffee",
        time: "12:15",
        title: "קפה עם החברים בקמפוס",
        narration: `בין ההרצאות, ${displayName} נפגש/ת עם החברים בדשא של הקמפוס, שותים קפה יחד ומחליפים חוויות.`
      },
      {
        theme: nightTheme,
        time: nightTime,
        title: ctx.heavyStudy ? "יום ארוך — חוזרים מאוחר בלילה" : "סיום יום הלימודים בערב",
        narration: ctx.heavyStudy
          ? `בגלל העומס ויום הלימודים הארוך ב-${fieldName}, ${displayName} חוזר/ת ${ctx.livesInDorms ? "למעונות" : "הביתה"} מאוחר לקראת השעה ${nightTime}.`
          : `לקראת השעה ${nightTime} מסיימים את היום וחוזרים בנחת ${ctx.livesInDorms ? "למעונות" : "הביתה"}.`
      },
      {
        theme: "work_morning",
        time: "08:00",
        timeJump: `אחרי ${ctx.yearsLabel}...`,
        title: `אחרי ${ctx.yearsLabel} — יוצאים לעבודה`,
        narration: `אחרי ${ctx.yearsLabel} של תואר ב-${fieldName}, ${displayName} קם/ה בבוקר כבוגר/ת ויוצא/ת ליום העבודה.`
      },
      {
        theme: workTheme,
        time: "09:30",
        title: "יום בעבודה העתידית",
        narration: `עם כוס הקפה של הבוקר במקום העבודה, היום מתמקד ב${ctx.workText}.`
      }
    ];
  }

  function drawSceneFrame(scene, progress, elapsedSec) {
    const w = videoCanvas.width;
    const h = videoCanvas.height;
    const localT = (elapsedSec % 7.5) / 7.5;
    let alpha = 1;
    if (localT < 0.12) alpha = localT / 0.12;
    else if (localT > 0.88) alpha = (1 - localT) / 0.12;

    videoCtx.fillStyle = "#061b18";
    videoCtx.fillRect(0, 0, w, h);

    const bgImg = videoState.sceneImages[scene.theme];
    videoCtx.save();
    videoCtx.globalAlpha = Math.max(0.15, Math.min(1, alpha));
    if (bgImg && bgImg.naturalWidth) {
      const zoom = 1.04 + localT * 0.11;
      const panX = (localT - 0.5) * 30 * (scene.theme === "evening" ? -1 : 1);
      const panY = (localT - 0.5) * -14 + Math.sin(elapsedSec * 1.4) * 3;
      const imgRatio = bgImg.naturalWidth / bgImg.naturalHeight;
      const canvasRatio = w / h;
      let drawW = w * zoom;
      let drawH = h * zoom;
      if (imgRatio > canvasRatio) drawW = drawH * imgRatio;
      else drawH = drawW / imgRatio;
      videoCtx.drawImage(bgImg, (w - drawW) / 2 + panX, (h - drawH) / 2 + panY, drawW, drawH);
    }
    videoCtx.restore();

    const vig = videoCtx.createLinearGradient(0, 0, 0, h);
    vig.addColorStop(0, "rgba(6, 27, 24, 0.25)");
    vig.addColorStop(0.5, "rgba(6, 27, 24, 0.04)");
    vig.addColorStop(1, "rgba(6, 27, 24, 0.86)");
    videoCtx.fillStyle = vig;
    videoCtx.fillRect(0, 0, w, h);

    if (scene.theme === "friends_coffee" || scene.theme === "work_coffee" || scene.theme === "work_morning" || scene.theme === "evening") {
      videoCtx.save();
      for (let i = 0; i < 8; i++) {
        const cycle = ((elapsedSec * 0.45) + i * 0.18) % 1;
        const sx = w * 0.44 + Math.sin(elapsedSec * 2.2 + i) * 14 + (i % 3) * 16;
        const sy = h * 0.62 - cycle * 95;
        videoCtx.fillStyle = `rgba(255, 255, 255, ${(1 - cycle) * 0.22})`;
        videoCtx.beginPath();
        videoCtx.arc(sx, sy, 5 + cycle * 9, 0, Math.PI * 2);
        videoCtx.fill();
      }
      videoCtx.restore();
    }

    if (scene.theme === "study" && Array.isArray(scene.badges)) {
      videoCtx.save();
      scene.badges.slice(0, 4).forEach((badge, idx) => {
        const appear = Math.max(0, Math.min(1, (elapsedSec - idx * 0.65) / 0.5));
        if (appear <= 0) return;
        const bx = 26 + (1 - appear) * -28;
        const by = 82 + idx * 42 + Math.sin(elapsedSec * 2 + idx) * 3;
        videoCtx.globalAlpha = appear;
        videoCtx.font = "bold 13px Segoe UI, Arial";
        const tw = Math.min(250, videoCtx.measureText(badge).width + 36);
        videoCtx.fillStyle = idx === 3 ? "rgba(211, 170, 99, 0.9)" : "rgba(6, 27, 24, 0.82)";
        videoCtx.beginPath();
        videoCtx.roundRect(bx, by, tw, 32, 16);
        videoCtx.fill();
        videoCtx.strokeStyle = "rgba(107, 231, 189, 0.55)";
        videoCtx.lineWidth = 1;
        videoCtx.stroke();
        videoCtx.fillStyle = "#ffffff";
        videoCtx.textAlign = "left";
        videoCtx.fillText(`📘 ${badge}`, bx + 12, by + 21);
      });
      videoCtx.restore();
    }

    if (scene.timeJump && elapsedSec < 2.6) {
      const cardAlpha = elapsedSec < 0.4 ? elapsedSec / 0.4 : elapsedSec > 2.0 ? (2.6 - elapsedSec) / 0.6 : 1;
      videoCtx.save();
      videoCtx.globalAlpha = Math.max(0, Math.min(1, cardAlpha));
      videoCtx.fillStyle = "rgba(6, 27, 24, 0.82)";
      videoCtx.fillRect(0, 0, w, h);
      videoCtx.fillStyle = "#ebc783";
      videoCtx.font = "bold 30px Segoe UI, Arial";
      videoCtx.textAlign = "center";
      videoCtx.fillText(`⏳ ${scene.timeJump}`, w / 2, h / 2 - 4);
      videoCtx.restore();
    }

    if (videoState.scenes.length > 0) {
      videoCtx.save();
      const total = videoState.scenes.length;
      const startX = w / 2 - ((total - 1) * 18) / 2;
      for (let i = 0; i < total; i++) {
        const active = i === videoState.sceneIndex;
        videoCtx.fillStyle = active ? "#6be7bd" : i < videoState.sceneIndex ? "rgba(107, 231, 189, 0.55)" : "rgba(255, 255, 255, 0.35)";
        videoCtx.beginPath();
        videoCtx.arc(startX + i * 18, 38, active ? 5.5 : 3.5, 0, Math.PI * 2);
        videoCtx.fill();
      }
      videoCtx.restore();
    }

    videoCtx.save();
    videoCtx.fillStyle = "rgba(6, 27, 24, 0.72)";
    videoCtx.beginPath();
    videoCtx.roundRect(24, 24, 96, 34, 17);
    videoCtx.fill();
    videoCtx.fillStyle = "#6be7bd";
    videoCtx.font = "bold 15px Segoe UI, Arial";
    videoCtx.textAlign = "center";
    videoCtx.fillText(scene.time, 72, 46);
    videoCtx.restore();

    videoCtx.fillStyle = "#ebc783";
    videoCtx.font = "bold 17px Segoe UI, Arial";
    videoCtx.textAlign = "center";
    videoCtx.fillText(scene.title, w / 2, h - 92);

    videoCtx.fillStyle = "#ffffff";
    videoCtx.font = "500 15px Segoe UI, Arial";
    const words = scene.narration.split(" ");
    const lines = [];
    let cur = "";
    for (const word of words) {
      const test = cur ? `${cur} ${word}` : word;
      if (videoCtx.measureText(test).width > w - 90) {
        lines.push(cur);
        cur = word;
      } else {
        cur = test;
      }
    }
    if (cur) lines.push(cur);
    lines.slice(0, 3).forEach((ln, i) => {
      videoCtx.fillText(ln, w / 2, h - 66 + i * 21);
    });

    videoCtx.fillStyle = "rgba(255, 255, 255, 0.2)";
    videoCtx.fillRect(0, h - 6, w, 6);
    videoCtx.fillStyle = "#6be7bd";
    videoCtx.fillRect(0, h - 6, w * progress, 6);
  }

  function startCurrentScene(now, offsetMs = 0) {
    const scene = videoState.scenes[videoState.sceneIndex];
    videoState.sceneStartTime = now - offsetMs;
    videoState.pausedElapsedMs = 0;
    videoCaptionBox.textContent = `${scene.time} — ${scene.title}: ${scene.narration}`;
    speakScene(scene.narration);
    updateVideoPlayerUI();
  }

  function videoTick(now) {
    if (!videoState.playing) return;
    const elapsedInScene = now - videoState.sceneStartTime;
    const readyToAdvance = (elapsedInScene >= 5500 && videoState.speechDone) || elapsedInScene >= 24000;

    if (readyToAdvance) {
      if (videoState.sceneIndex < videoState.scenes.length - 1) {
        videoState.sceneIndex += 1;
        startCurrentScene(now, 0);
      } else {
        videoState.playing = false;
        videoState.pausedElapsedMs = 0;
        const lastScene = videoState.scenes[videoState.scenes.length - 1];
        drawSceneFrame(lastScene, 1, elapsedInScene / 1000);
        if (videoSeekBar) videoSeekBar.value = 600;
        updateVideoPlayerUI();
        return;
      }
    }

    const scene = videoState.scenes[videoState.sceneIndex];
    const sceneFrac = Math.min(1, elapsedInScene / 9000);
    const progress = Math.min(1, (videoState.sceneIndex + sceneFrac) / videoState.scenes.length);
    if (videoSeekBar) videoSeekBar.value = Math.round(progress * 600);
    drawSceneFrame(scene, progress, elapsedInScene / 1000);
    videoState.rafId = requestAnimationFrame(videoTick);
  }

  function toggleVideoPlayPause() {
    if (!videoState.scenes.length) return;
    if (videoState.playing) {
      stopVideoPlayback(false);
    } else {
      const atEnd = videoState.sceneIndex >= videoState.scenes.length - 1 && videoState.pausedElapsedMs === 0 && Number(videoSeekBar?.value || 0) >= 595;
      if (atEnd) videoState.sceneIndex = 0;
      videoState.playing = true;
      startCurrentScene(performance.now(), videoState.pausedElapsedMs);
      videoState.rafId = requestAnimationFrame(videoTick);
    }
  }

  window.openAiVideoForField = async function (fieldName, data) {
    stopVideoPlayback(true);
    const lang = currentLang();
    document.getElementById("video-modal-title").textContent = `🎬 ${fieldName}`;
    videoStatusText.textContent = lang === "ar" ? "جارٍ تجهيز مشاهد القصة ثلاثية الأبعاد..." : lang === "en" ? "Preparing 3D story scenes..." : "מכין את סצנות התלת-ממד...";
    videoCaptionBox.textContent = "";
    if (videoSeekBar) videoSeekBar.value = 0;
    videoModal.hidden = false;

    await loadSceneImages(videoState.scenes.map((s) => s.theme));
    videoState.scenes = buildScenes(fieldName, data);
    videoStatusText.textContent = lang === "ar" ? "الفيديو جاهز — يمكنك الإيقاف، التقديم، أو التكبير." : lang === "en" ? "Ready — click video to pause, scrub timeline, or expand." : "הסרטון מוכן — אפשר לעצור, לדלג על ציר הזמן ולהגדיל למסך מלא.";
    videoState.sceneIndex = 0;
    videoState.playing = true;
    startCurrentScene(performance.now(), 0);
    videoState.rafId = requestAnimationFrame(videoTick);
  };

  window.getFieldData = window.getFieldData || (() => ({}));

  document.getElementById("close-video-modal")?.addEventListener("click", () => {
    stopVideoPlayback(true);
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    videoStage?.classList.remove("expanded");
    videoModal.querySelector(".pm-video-card")?.classList.remove("expanded-modal");
    videoModal.hidden = true;
  });

  document.getElementById("video-play-btn")?.addEventListener("click", toggleVideoPlayPause);
  videoBarPlayBtn?.addEventListener("click", toggleVideoPlayPause);
  videoCanvas?.addEventListener("click", toggleVideoPlayPause);
  videoCenterOverlay?.addEventListener("click", toggleVideoPlayPause);

  videoSeekBar?.addEventListener("input", () => {
    if (!videoState.scenes.length) return;
    const total = videoState.scenes.length;
    const val = Math.max(0, Math.min(600, Number(videoSeekBar.value)));
    const exactScene = Math.min(total - 0.001, (val / 600) * total);
    const nextIdx = Math.floor(exactScene);
    const localMs = (exactScene - nextIdx) * 9000;
    const sceneChanged = nextIdx !== videoState.sceneIndex;
    videoState.sceneIndex = nextIdx;
    videoState.pausedElapsedMs = localMs;
    videoState.sceneStartTime = performance.now() - localMs;
    const scene = videoState.scenes[videoState.sceneIndex];
    videoCaptionBox.textContent = `${scene.time} — ${scene.title}: ${scene.narration}`;
    drawSceneFrame(scene, val / 600, localMs / 1000);
    updateVideoPlayerUI();
    if (videoState.playing && sceneChanged) speakScene(scene.narration);
  });

  function toggleVideoVoice() {
    videoState.voiceEnabled = !videoState.voiceEnabled;
    if (!videoState.voiceEnabled && window.speechSynthesis) window.speechSynthesis.cancel();
    const vb = document.getElementById("video-voice-btn");
    if (vb) vb.textContent = videoState.voiceEnabled ? "🔊 קריינות" : "🔇 מושתק";
    if (videoBarVoiceBtn) videoBarVoiceBtn.textContent = videoState.voiceEnabled ? "🔊" : "🔇";
  }

  document.getElementById("video-voice-btn")?.addEventListener("click", toggleVideoVoice);
  videoBarVoiceBtn?.addEventListener("click", toggleVideoVoice);

  videoFullscreenBtn?.addEventListener("click", () => {
    if (!videoStage) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (videoStage.requestFullscreen) {
      videoStage.requestFullscreen().catch(() => {
        videoStage.classList.toggle("expanded");
        videoModal.querySelector(".pm-video-card")?.classList.toggle("expanded-modal");
      });
    } else {
      videoStage.classList.toggle("expanded");
      videoModal.querySelector(".pm-video-card")?.classList.toggle("expanded-modal");
    }
  });

  document.getElementById("video-download-btn")?.addEventListener("click", () => {
    if (!videoCanvas.captureStream || typeof MediaRecorder === "undefined") {
      alert("Video download is not supported in this browser.");
      return;
    }
    const stream = videoCanvas.captureStream(30);
    const recorder = new MediaRecorder(stream, { mimeType: "video/webm" });
    const chunks = [];
    recorder.ondataavailable = (e) => { if (e.data.size > 0) chunks.push(e.data); };
    recorder.onstop = () => {
      const blob = new Blob(chunks, { type: "video/webm" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "futura-future.webm";
      a.click();
      URL.revokeObjectURL(url);
    };
    recorder.start();
    setTimeout(() => { if (recorder.state === "recording") recorder.stop(); }, 6000);
  });
})();
