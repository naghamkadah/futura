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
          <h3 id="video-modal-title">🎬 ParallelMe</h3>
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

  async function loadSceneImages() {
    const map = {
      wakeup: "assets/scene-wakeup.jpg?v=13",
      study: "assets/scene-study.jpg?v=13",
      friends_coffee: "assets/scene-friends-coffee.jpg?v=13",
      work_morning: "assets/scene-home.jpg?v=13",
      work_coffee: "assets/scene-work.jpg?v=13",
      evening: "assets/scene-evening.jpg?v=13",
      home: "assets/scene-home.jpg?v=13",
      campus: "assets/scene-campus.jpg?v=13",
      work: "assets/scene-work.jpg?v=13"
    };
    await Promise.all(Object.entries(map).map(([k, src]) => new Promise((resolve) => {
      if (videoState.sceneImages[k]) return resolve();
      const img = new Image();
      img.onload = () => { videoState.sceneImages[k] = img; resolve(); };
      img.onerror = resolve;
      img.src = src;
    })));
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

  let speechGeneration = 0;
  if (window.speechSynthesis) window.speechSynthesis.getVoices();

  function speakScene(text) {
    const generation = ++speechGeneration;
    videoState.speechDone = false;
    if (!videoState.voiceEnabled || !window.speechSynthesis) {
      videoState.speechDone = true;
      return;
    }
    const synth = window.speechSynthesis;
    const lang = currentLang();
    synth.cancel();
    const locale = lang === "ar" ? "ar-SA" : lang === "en" ? "en-US" : "he-IL";
    const matching = synth.getVoices().filter(v => v.lang.toLowerCase().split(/[-_]/)[0] === lang);
    const preferred = matching.find(v => /natural|neural|premium|enhanced/i.test(v.name)) ||
      matching.find(v => /google|microsoft/i.test(v.name)) ||
      matching.find(v => v.lang === locale) || matching[0];
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = preferred ? preferred.lang : locale;
    if (preferred) utter.voice = preferred;
    utter.rate = 0.90;
    utter.pitch = 1.0;
    utter.volume = 1.0;
    utter.onend = utter.onerror = () => {
      if (generation === speechGeneration) videoState.speechDone = true;
    };
    synth.speak(utter);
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

  function buildScenes(fieldName, data) {
    const lang = currentLang();
    const details = getCourseAndWorkDetails(fieldName, data);
    const displayName = lang === "ar" ? "أنت" : lang === "en" ? "You" : "את/ה";

    if (lang === "ar") {
      return [
        { theme: "wakeup", time: "07:00", title: "الاستيقاظ صباحاً — بداية يوم دراسي", narration: `يرن المنبه مع شمس الصباح، فيقوم ${displayName} من السرير بنشاط ويتجهز للذهاب إلى الجامعة في مسار ${fieldName}.` },
        { theme: "study", time: "09:30", title: `في المحاضرة — دراسة ${fieldName}`, badges: details.courseList, narration: `في قاعة المحاضرات يتعلم ${displayName} مواد مثل ${details.courses}، مع ${details.heavyStudy ? "عبء دراسي مكثف ومشاريع أسبوعية" : "توازن جيد بين المحاضرات والقراءات"}.` },
        { theme: "friends_coffee", time: "11:15", title: "استراحة القهوة مع الأصدقاء", narration: `بين المحاضرات يلتقي ${displayName} مع أصدقائه في ساحة الجامعة ليشربوا القهوة معاً ويستعدوا لبقية اليوم.` },
        { theme: "work_morning", time: "08:00", timeJump: `بعد ${details.years}...`, title: `بعد ${details.years} — صباح في الطريق إلى العمل`, narration: `بعد ${details.years} والتخرج، يستيقظ ${displayName} صباحاً بطاقة جديدة وينطلق نحو مكان عمله.` },
        { theme: "work_coffee", time: "10:30", title: "في العمل مع فنجان القهوة", narration: `في المكتب مع فنجان القهوة الدافئ، يركز ${displayName} على ${details.computerWork} وسط ${details.officeVibe}.` },
        { theme: "evening", time: details.homeTime, title: "العودة إلى البيت مساءً", narration: `قرابة الساعة ${details.homeTime} ينتهي يوم العمل، ليعود ${displayName} إلى البيت لأجواء دافئة ووقت هادئ.` }
      ];
    }
    if (lang === "en") {
      return [
        { theme: "wakeup", time: "07:00", title: "Waking Up — Start of a Student Day", narration: `As morning sunlight fills the room, ${displayName} gets out of bed and gets ready for university in ${fieldName}.` },
        { theme: "study", time: "09:30", title: `At University — Studying ${fieldName}`, badges: details.courseList, narration: `In class, ${displayName} dives into ${details.courses}, balancing lectures, labs, and projects.` },
        { theme: "friends_coffee", time: "11:15", title: "Coffee Break with Friends", narration: `Between lectures, ${displayName} meets up with friends at the campus cafe to drink coffee and recharge together.` },
        { theme: "work_morning", time: "08:00", timeJump: `After ${details.years}...`, title: `After ${details.years} — Heading to Work`, narration: `After ${details.years} of studying, ${displayName} wakes up in the morning as a graduate and heads out to work.` },
        { theme: "work_coffee", time: "10:30", title: "At Work with Morning Coffee", narration: `At the desk with a warm cup of coffee, ${displayName} focuses on ${details.computerWork} in ${details.officeVibe}.` },
        { theme: "evening", time: details.homeTime, title: "Returning Home in the Evening", narration: `Around ${details.homeTime}, ${displayName} wraps up the workday and returns home for a cozy evening.` }
      ];
    }
    return [
      { theme: "wakeup", time: "07:00", title: "קמים מהמיטה — בוקר של סטודנט/ית", narration: `השעון המעורר מצלצל באור הבוקר, ו-${displayName} קם/ה מהמיטה ומתארגן/ת ליציאה ללימודים ב-${fieldName}.` },
      { theme: "study", time: "09:30", title: `בהרצאה — מה לומדים ב-${fieldName}`, badges: details.courseList, narration: `באוניברסיטה לומדים קורסים כמו ${details.courses}, עם ${details.heavyStudy ? "עומס לימודי גבוה ותרגולים אינטנסיביים" : "איזון נוח בין הרצאות, קריאה ותרגולים"}.` },
      { theme: "friends_coffee", time: "11:15", title: "קפה עם החברים בין ההרצאות", narration: `לפני או בין ההרצאות, ${displayName} נפגש/ת עם החברים בקמפוס, שותים קפה חם יחד ומתכוננים להמשך היום.` },
      { theme: "work_morning", time: "08:00", timeJump: `אחרי ${details.years}...`, title: `אחרי ${details.years} — קמים בבוקר לעבודה`, narration: `אחרי ${details.years} של לימודים, ${displayName} קם/ה בבוקר כבוגר/ת ויוצא/ת ליום העבודה.` },
      { theme: "work_coffee", time: "10:30", title: "בעבודה עם כוס קפה", narration: `במשרד עם כוס הקפה של הבוקר, העבודה מתמקדת ב${details.computerWork}, בתוך ${details.officeVibe}.` },
      { theme: "evening", time: details.homeTime, title: "חזרה הביתה בערב", narration: `לקראת השעה ${details.homeTime} מסיימים את יום העבודה וחוזרים הביתה לאווירה חמה ורגועה.` }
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

    await loadSceneImages();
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
      a.download = "parallelme-future.webm";
      a.click();
      URL.revokeObjectURL(url);
    };
    recorder.start();
    setTimeout(() => { if (recorder.state === "recording") recorder.stop(); }, 6000);
  });
})();
