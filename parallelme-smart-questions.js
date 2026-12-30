/* ParallelMe AI — Smart Questions, Voice Input, Persistence, Personal Summary & Recommendation Engine (v2) */
(function () {
  "use strict";
  if (typeof Q === "undefined" || typeof majors === "undefined" || !document.getElementById("qchoices")) return;

  const STORAGE_KEY = "parallelme_journey_state_v2";

  const TR = {
    he: {
      multiple: "בחירה מרובה — אפשר לבחור כמה תשובות ולבטל בחירה בלחיצה חוזרת",
      single: "בחירה יחידה — יש לבחור תשובה אחת בלבד (לחיצה חוזרת מבטלת)",
      noteLabel: "רוצה להוסיף תשובה במילים שלך? (כתיבה או דיבור)",
      notePlaceholder: "כתבו כאן פרטים, העדפות או שאלות משלכם...",
      micStart: "🎙️ דבר/י במקום להקליד",
      micListening: "🔴 מקשיב כעת... לחץ/י לעצירה",
      micPrivacy: "זיהוי הדיבור עשוי לשלוח קול לשרתי ספק הדפדפן, למשל Google ב-Chrome. אפשר להקליד במקום לדבר.",
      micUnsupported: "הדפדפן הנוכחי אינו תומך בזיהוי דיבור. אפשר להקליד בחופשיות בתיבת הטקסט.",
      micDenied: "הגישה למיקרופון נדחתה או נחסמה. ניתן לאשר הרשאה בהגדרות הדפדפן או להמשיך בכתיבה.",
      micError: "לא הצלחנו לזהות דיבור כרגע. נסו שוב בקול ברור או הקלידו בתיבה.",
      micTranscriptReady: "הדיבור מומר לטקסט בתיבה למעלה — ניתן לערוך לפני המעבר הלאה.",
      savedNow: "מצב אורח · זמני בלבד",
      savedIdle: "מצב אורח · זמני בלבד",
      errSelectOne: "נא לבחור לפחות תשובה אחת או להוסיף הערה אישית לפני המעבר הלאה.",
      errNumbers: "יש לתקן ערך מספרי לא תקין בשדות שלמטה (או להשאיר ריק אם אינו ידוע).",
      prev: "← הקודם",
      next: "הבא ←",
      toSummary: "מעבר לסיכום האישי ←",
      backToSummary: "חזרה לסיכום האישי ✓",
      resetConfirm: "לאפס את כל התשובות והנתונים שנשמרו בדפדפן?",
      // Extra fields
      budgetTitle: "נתון תקציב אופציונלי",
      yearlyBudget: "תקציב שנתי משוער לשכר לימוד והוצאות (₪)",
      budgetHelp: "רשות — אם אינך בטוח/ה, אפשר להשאיר ריק.",
      regionTitle: "אזור מגורים והעדפת מוסד",
      regionLabel: "אזור מגורים מועדף",
      regions: { all: "כל הארץ / גמיש", north: "צפון", center: "מרכז והשרון", jerusalem: "ירושלים", south: "דרום" },
      constraintsLabel: "מגבלות אישיות הקשורות ללימודים (רשות)",
      constraintsPlaceholder: "לדוגמה: מעדיף ללא משמרות לילה, נגישות בתחבורה ציבורית, לימודי ערב...",
      acadTitle: "נתונים לימודיים (הכול אופציונלי — מי שלא יודע ציון יכול להמשיך בחופשיות)",
      psycho: "ציון פסיכומטרי (200–800)",
      bagrut: "ממוצע בגרויות משוקלל (0–140)",
      mathUnits: "יחידות מתמטיקה",
      mathGrade: "ציון במתמטיקה (0–100)",
      engUnits: "יחידות אנגלית",
      engGrade: "ציון באנגלית (0–100)",
      extraGrades: "ציונים נוספים רלוונטיים (רשות)",
      extraGradesPh: "לדוגמה: פיזיקה 5 יח\"ל 85, אמי\"ר 120, כמותי 132...",
      unitOpts: { unknown: "לא ידוע / טרם נבחנתי", "3": "3 יח\"ל", "4": "4 יח\"ל", "5": "5 יח\"ל" },
      acadNote: "⚠️ הזנת הציונים היא לאומדן בלבד — אין לראות בה קביעת זכאות רשמית. תנאי קבלה מדויקים נבדקים אך ורק באתר מוסד הלימודים.",
      // Validation errors
      errPsycho: "ציון פסיכומטרי חייב להיות בין 200 ל־800.",
      errBagrut: "ממוצע בגרויות חייב להיות בין 0 ל־140.",
      errGrade: "ציון מקצוע חייב להיות בין 0 ל־100.",
      errBudget: "התקציב חייב להיות מספר חיובי עד 300,000 ₪.",
      // Summary
      sumInterests: "תחומי עניין, מקצועות, חוזקות ומטרות",
      sumPrefs: "משך לימודים, תקציב, אזור ומוסד",
      sumNotes: "תשובות חופשיות שהוזנו",
      sumAcad: "נתונים לימודיים ואילוצים אישיים",
      sumEmpty: "לא נבחר / לא הוזן (אופציונלי)",
      editBtn: "✏️ עריכה",
      confirmBtn: "אישור והצגת המלצות הלימודים ✦",
      backQuestionsBtn: "← חזרה לשאלון",
      // Recommendations
      recBannerEnough: "הדירוג מבוסס על חפיפה בין התשובות לפרופילים של התחומים. הוא אינו תחזית קבלה.",
      recBannerLow: "אין מספיק מידע לדירוג אישי. אפשר לעיין בכל 26 תחומי הלימוד או להוסיף תשובות.",
      fitStrong: "התאמה אישית גבוהה",
      fitGood: "התאמה אישית טובה",
      fitExplore: "אפשרות להשוואה וחקירה",
      fitInsufficient: "מידע חלקי — פתוח לבדיקה",
      whyLabel: "למה עשוי להתאים לך:",
      influencesLabel: "תשובות שהשפיעו על ההמלצה:",
      challengesLabel: "קשיים ואילוצים שכדאי להביא בחשבון:",
      checkLabel: "מה חשוב לבדוק לפני הבחירה:",
      admLabel: "סטטוס בדיקת קבלה (נפרד מהתאמה אישית):",
      chosenText: (n) => `נבחרו ${n} מתוך 2 מסלולים להשוואה ולפתיחת הדלתות`,
      pickSelect: "בחירה להשוואה",
      pickSelected: "✓ נבחר למסלול",
      noInfluences: "לא סומנו מספיק העדפות ייחודיות לתחום זה; מומלץ לבחון אותו להשוואה כללית."
    },
    ar: {
      multiple: "اختيار متعدد — يمكنك اختيار أكثر من إجابة وإلغاء الاختيار بنقرة أخرى",
      single: "اختيار واحد فقط — اختر إجابة واحدة (النقرة الثانية تلغي الاختيار)",
      noteLabel: "هل تريد إضافة إجابة بكلماتك؟ (كتابة أو صوت)",
      notePlaceholder: "اكتب هنا تفاصيل، تفضيلات أو ملاحظات خاصة بك...",
      micStart: "🎙️ تحدّث بدل الكتابة",
      micListening: "🔴 نستمع إليك الآن... اضغط للإيقاف",
      micPrivacy: "قد يرسل المتصفح صوتك إلى خوادم مزوّد الخدمة مثل Google في Chrome للتعرّف على الكلام. يمكنك الكتابة بدلًا من التحدث.",
      micUnsupported: "متصفحك الحالي لا يدعم تحويل الصوت إلى نص. يمكنك الكتابة بحرية في مربع النص.",
      micDenied: "تم رفض إذن الميكروفون أو حظره. اسمح بالوصول من إعدادات المتصفح أو تابع بالكتابة.",
      micError: "لم نتمكن من التقاط الكلام الآن. جرّب التحدث بوضوح أو اكتب في المربع.",
      micTranscriptReady: "تم تحويل كلامك إلى نص قابل للتعديل أعلاه — راجعه قبل المتابعة.",
      savedNow: "وضع الضيف · مؤقت فقط",
      savedIdle: "وضع الضيف · مؤقت فقط",
      errSelectOne: "يرجى اختيار إجابة واحدة على الأقل أو كتابة ملاحظة قبل المتابعة.",
      errNumbers: "يرجى تصحيح القيم الرقمية غير الصالحة أدناه (أو ترك الحقل فارغًا إذا لم يكن معروفًا).",
      prev: "→ السابق",
      next: "التالي ←",
      toSummary: "الانتقال للملخص الشخصي ←",
      backToSummary: "العودة للملخص الشخصي ✓",
      resetConfirm: "هل تريد مسح جميع الإجابات والبيانات المحفوظة محليًا؟",
      budgetTitle: "معطى ميزانية اختياري",
      yearlyBudget: "الميزانية السنوية التقريبية للقسط والمصاريف (₪)",
      budgetHelp: "اختياري — اتركه فارغًا إذا لم تكن متأكدًا.",
      regionTitle: "منطقة السكن وتفضيل المؤسسة",
      regionLabel: "منطقة الدراسة المفضلة",
      regions: { all: "كل المناطق / مرن", north: "الشمال", center: "المركز والشارون", jerusalem: "القدس", south: "الجنوب" },
      constraintsLabel: "قيود شخصية مرتبطة بالدراسة (اختياري)",
      constraintsPlaceholder: "مثال: أفضل بدون مناوبات ليلية، وصول بالمواصلات العامة، دراسة مسائية...",
      acadTitle: "المعطيات الدراسية (كلها اختيارية — يمكنك المتابعة بدون معرفة العلامات)",
      psycho: "علامة البسيخومتري (200–800)",
      bagrut: "معدل البجروت الموزون (0–140)",
      mathUnits: "وحدات الرياضيات",
      mathGrade: "علامة الرياضيات (0–100)",
      engUnits: "وحدات الإنجليزي",
      engGrade: "علامة الإنجليزي (0–100)",
      extraGrades: "علامات إضافية ذات صلة (اختياري)",
      extraGradesPh: "مثال: فيزياء 5 وحدات 85، أمير 120، كمّي 132...",
      unitOpts: { unknown: "غير معروف / لم أتقدّم بعد", "3": "3 وحدات", "4": "4 وحدات", "5": "5 وحدات" },
      acadNote: "⚠️ إدخال العلامات للاستكشاف فقط ولا يثبت استيفاء شروط القبول. يجب فحص الشروط الرسمية في موقع المؤسسة.",
      errPsycho: "علامة البسيخومتري يجب أن تكون بين 200 و800.",
      errBagrut: "معدل البجروت يجب أن يكون بين 0 و140.",
      errGrade: "علامة المادة يجب أن تكون بين 0 و100.",
      errBudget: "الميزانية يجب أن تكون رقمًا موجبًا حتى 300,000 ₪.",
      sumInterests: "الاهتمامات، المواد، نقاط القوة والأهداف",
      sumPrefs: "مدة الدراسة، الميزانية، المنطقة ونوع المؤسسة",
      sumNotes: "الملاحظات الحرة التي أضفتها",
      sumAcad: "المعطيات الدراسية والقيود الشخصية",
      sumEmpty: "لم يتم الاختيار / فارغ (اختياري)",
      editBtn: "✏️ تعديل",
      confirmBtn: "تأكيد وعرض التوصيات الدراسية ✦",
      backQuestionsBtn: "→ الرجوع للأسئلة",
      recBannerEnough: "الترتيب حسب توافق إجاباتك مع خصائص كل تخصص، ولا يتنبأ بالقبول.",
      recBannerLow: "المعلومات لا تكفي لترتيب شخصي. يمكنك تصفّح التخصصات الـ26 أو إضافة إجابات.",
      fitStrong: "ملاءمة شخصية عالية",
      fitGood: "ملاءمة شخصية جيدة",
      fitExplore: "خيار متاح للاستكشاف والمقارنة",
      fitInsufficient: "معلومات جزئية — مفتوح للاستكشاف",
      whyLabel: "لماذا قد يناسبك:",
      influencesLabel: "الإجابات التي أثّرت في التوصية:",
      challengesLabel: "تحديات وقيود يجب مراعاتها:",
      checkLabel: "ما يجب فحصه قبل القرار:",
      admLabel: "وضع القبول الرسمي (منفصل عن الملاءمة الشخصية):",
      chosenText: (n) => `تم اختيار ${n} من 2 مسارات للمقارنة وفتح البوّابات`,
      pickSelect: "اختر للمقارنة",
      pickSelected: "✓ تم اختياره",
      noInfluences: "لم تُحدّد إشارات كافية لهذا المجال؛ يُنصح بمقارنته بشكل عام."
    },
    en: {
      multiple: "Multi-select — pick as many as apply, click again to unselect",
      single: "Single choice — select one option only (click again to clear)",
      noteLabel: "Want to add a note in your own words? (Type or speak)",
      notePlaceholder: "Write personal details, preferences or constraints here...",
      micStart: "🎙️ Speak instead of typing",
      micListening: "🔴 Listening now... click to stop",
      micPrivacy: "Speech recognition may send audio to the browser provider’s servers, such as Google in Chrome. You can type instead.",
      micUnsupported: "Speech recognition is not supported by this browser. You can type freely in the box.",
      micDenied: "Microphone permission was denied or blocked. Allow access in browser settings or continue typing.",
      micError: "Could not recognize speech right now. Try speaking clearly or type your answer.",
      micTranscriptReady: "Your speech was added as editable text above — review it before continuing.",
      savedNow: "Guest mode · temporary only",
      savedIdle: "Guest mode · temporary only",
      errSelectOne: "Please select at least one option or add a personal note before continuing.",
      errNumbers: "Please fix the invalid numeric value below (or leave empty if unknown).",
      prev: "← Previous",
      next: "Next →",
      toSummary: "Review Personal Summary →",
      backToSummary: "Back to Summary ✓",
      resetConfirm: "Reset all answers and locally saved data?",
      budgetTitle: "Optional budget figure",
      yearlyBudget: "Estimated annual budget for tuition & expenses (₪)",
      budgetHelp: "Optional — leave blank if you are unsure.",
      regionTitle: "Region & institution preference",
      regionLabel: "Preferred study region",
      regions: { all: "Anywhere in Israel / Flexible", north: "North", center: "Center & Sharon", jerusalem: "Jerusalem", south: "South" },
      constraintsLabel: "Personal study constraints (optional)",
      constraintsPlaceholder: "E.g., prefer no night shifts, public transit access, evening classes...",
      acadTitle: "Academic details (all optional — skip any unknown score and continue)",
      psycho: "Psychometric score (200–800)",
      bagrut: "Weighted Bagrut average (0–140)",
      mathUnits: "Math units",
      mathGrade: "Math grade (0–100)",
      engUnits: "English units",
      engGrade: "English grade (0–100)",
      extraGrades: "Additional relevant grades (optional)",
      extraGradesPh: "E.g., Physics 5 units 85, AMIR 120, Quantitative 132...",
      unitOpts: { unknown: "Unknown / not taken yet", "3": "3 units", "4": "4 units", "5": "5 units" },
      acadNote: "⚠️ Entered grades are for exploration only and never imply official admission eligibility. Always check each institution's admissions site.",
      errPsycho: "Psychometric score must be between 200 and 800.",
      errBagrut: "Bagrut average must be between 0 and 140.",
      errGrade: "Subject grade must be between 0 and 100.",
      errBudget: "Annual budget must be between 0 and 300,000 ₪.",
      sumInterests: "Interests, subjects, strengths & goals",
      sumPrefs: "Duration, budget, region & institution type",
      sumNotes: "Personal free-text notes",
      sumAcad: "Academic figures & personal constraints",
      sumEmpty: "Not specified (optional)",
      editBtn: "✏️ Edit",
      confirmBtn: "Confirm & View Study Recommendations ✦",
      backQuestionsBtn: "← Back to Questions",
      recBannerEnough: "Ranked by how your answers match each field’s profile. This is not an admission prediction.",
      recBannerLow: "Not enough information to rank your choices. Explore all 26 fields or add answers.",
      fitStrong: "Strong Personal Fit",
      fitGood: "Good Personal Fit",
      fitExplore: "Worth Exploring",
      fitInsufficient: "Limited Data — Open to Explore",
      whyLabel: "Why it may fit you:",
      influencesLabel: "Answers that influenced this:",
      challengesLabel: "Challenges & constraints to consider:",
      checkLabel: "What to verify before choosing:",
      admLabel: "Admissions status (separate from personal fit):",
      chosenText: (n) => `Selected ${n} of 2 tracks for comparison and future doors`,
      pickSelect: "Select to compare",
      pickSelected: "✓ Selected",
      noInfluences: "Few specific signals matched this field yet; included for broad exploration."
    }
  };
  const T = (k) => (TR[language] || TR.he)[k];

  // Inject clean styles for smart extras, validation, summary, recommendation cards
  const style = document.createElement("style");
  style.textContent = `
    #pm-smart-extras {
      margin-top: 18px;
      padding: 18px;
      border: 1px solid #71d8b75c;
      background: #0b2d27;
      border-radius: 18px;
    }
    #pm-smart-extras label.pm-lbl {
      display: block;
      color: #f2d79a;
      font-weight: 700;
      margin-bottom: 8px;
      font-size: 14px;
    }
    #pm-smart-extras textarea, #pm-smart-extras input, #pm-smart-extras select {
      width: 100%;
      background: #08241f;
      color: #f5fff9;
      border: 1px solid #8acaae88;
      border-radius: 11px;
      padding: 11px 12px;
      font: inherit;
    }
    #pm-smart-extras textarea { min-height: 84px; resize: vertical; }
    #pm-smart-extras input.pm-invalid { border-color: #ff8b80; background: #261417; }
    .pm-input-toolbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 10px;
      margin-top: 10px;
    }
    .pm-voice {
      padding: 9px 15px;
      background: #174f40;
      color: #f5e1b6;
      border: 1px solid #deca8d;
      border-radius: 12px;
      font-weight: 700;
      transition: .2s;
    }
    .pm-voice[aria-pressed="true"] {
      background: #7c2d26;
      border-color: #ffb49f;
      color: #fff;
      box-shadow: 0 0 18px #ff7b6b55;
      animation: pmPulse 1.3s ease-in-out infinite alternate;
    }
    @keyframes pmPulse { to { box-shadow: 0 0 26px #ff7b6b99; } }
    .pm-save-badge {
      font-size: 12px;
      color: #8cefd0;
      font-weight: 700;
    }
    .pm-status { font-size: 13px; color: #b6dfd0; margin: 8px 0 0; min-height: 18px; line-height: 1.5; }
    .pm-privacy-note { font-size: 11.5px; color: #95bfb0; margin: 6px 0 0; }
    .pm-subpanel {
      margin-top: 16px;
      padding-top: 15px;
      border-top: 1px solid #6be7bd2b;
    }
    .pm-subpanel h4 { margin: 0 0 10px; color: #ebd094; font-size: 15px; }
    .pm-grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
    .pm-field { display: flex; flex-direction: column; gap: 6px; color: #d6ece0; font-size: 13px; }
    .pm-field.wide { grid-column: 1 / -1; }
    .pm-field small { color: #9cc4b4; font-size: 12px; }
    .pm-inline-error {
      margin-top: 12px;
      padding: 11px 14px;
      border-radius: 12px;
      background: #3d181a;
      border: 1px solid #ff978b;
      color: #ffd7d2;
      font-size: 14px;
      font-weight: 650;
    }
    /* Summary Screen */
    .pm-summary-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
    .pm-sum-card {
      background: #0a2a24;
      border: 1px solid #76cca755;
      border-radius: 18px;
      padding: 18px;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .pm-sum-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
    .pm-sum-head h3 { margin: 0; color: #f3d492; font-size: 17px; }
    .pm-sum-edit {
      padding: 6px 12px;
      border-radius: 10px;
      border: 1px solid #d6b77588;
      background: #144438;
      color: #f6dda3;
      font-size: 12px;
      font-weight: 700;
    }
    .pm-sum-row { border-top: 1px solid #6be7bd1f; padding-top: 8px; font-size: 14px; line-height: 1.6; }
    .pm-sum-row b { color: #99ecd0; display: block; font-size: 12px; margin-bottom: 3px; }
    .pm-sum-tags { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 4px; }
    .pm-tag {
      background: #16493d;
      border: 1px solid #6be7bd44;
      color: #e9f9f1;
      border-radius: 999px;
      padding: 4px 10px;
      font-size: 12.5px;
    }
    /* Recommendations */
    .pm-rec-notice {
      background: #133f36;
      border: 1px solid #e6c68166;
      border-radius: 14px;
      padding: 12px 16px;
      color: #f7e4b6;
      font-size: 14px;
      margin-bottom: 16px;
      line-height: 1.6;
    }
    .pm-rec-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex-wrap: wrap;
      margin-bottom: 4px;
    }
    .pm-rec-rank {
      font-size: 11.5px;
      font-weight: 800;
      color: #ebc783;
      background: rgba(235, 199, 131, 0.14);
      border: 1px solid rgba(235, 199, 131, 0.45);
      border-radius: 999px;
      padding: 2px 9px;
      direction: ltr;
    }
    .pm-rec-meter {
      margin: 6px 0 8px;
    }
    .pm-rec-meter-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 11.5px;
      color: #b7ded0;
      margin-bottom: 4px;
    }
    .pm-rec-meter-head b { color: #93f7d2; direction: ltr; }
    .pm-rec-meter-track {
      height: 6px;
      border-radius: 999px;
      background: rgba(6, 27, 24, 0.85);
      overflow: hidden;
      border: 1px solid rgba(107, 231, 189, 0.18);
    }
    .pm-rec-meter-fill {
      height: 100%;
      border-radius: 999px;
      background: linear-gradient(90deg, #6be7bd, #ebc783);
    }
    .pm-rec-badge {
      display: inline-block;
      font-size: 12px;
      font-weight: 800;
      padding: 4px 10px;
      border-radius: 999px;
      align-self: flex-start;
    }
    .pm-rec-badge.strong { background: #1d644e; color: #93f7d2; border: 1px solid #6be7bd; }
    .pm-rec-badge.good { background: #264c3d; color: #f6da97; border: 1px solid #ebc78388; }
    .pm-rec-badge.explore { background: #15352e; color: #c4ddd2; border: 1px solid #7fb39e66; }
    .pm-rec-block { font-size: 13.5px; line-height: 1.65; color: #d9eee3; }
    .pm-rec-block strong { color: #f1d38f; display: block; font-size: 12.5px; margin-top: 4px; }
    .pm-rec-pick {
      margin-top: auto;
      padding-top: 10px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      color: #f5d896;
      font-weight: 800;
      font-size: 13px;
      border-top: 1px solid #6be7bd26;
    }
    @media (max-width: 720px) {
      .pm-grid-2, .pm-summary-grid { grid-template-columns: 1fr; }
      .pm-field.wide { grid-column: auto; }
    }
  `;
  document.head.appendChild(style);

  const DEFAULT_PROFILE = () => ({
    psychometric: "",
    bagrut: "",
    mathUnits: "unknown",
    mathGrade: "",
    engUnits: "unknown",
    engGrade: "",
    extraGrades: "",
    yearlyBudget: "",
    region: "all",
    constraints: ""
  });

  let notesByKey = {};
  let profile = DEFAULT_PROFILE();
  let returnToSummary = false;
  let speech = null;
  let listening = false;

  // Account integration: guest data remains local; authenticated data belongs to /users/{uid}.
  const accountText = {
    ar: { account:"حسابي الشخصي", guest:"أول مرة بتستخدم FUTURA؟ اختار «إنشاء حساب جديد» قبل تسجيل الدخول.", newUser:"أول مرة؟", returning:"عندك حساب؟", signupHint:"أدخل اسمك وإيميلك واختَر كلمة سر خاصة بحساب FUTURA.", loading:"جارٍ تحميل حسابك…", login:"تسجيل الدخول", signup:"إنشاء حساب جديد", name:"الاسم الكامل", email:"البريد الإلكتروني", pass:"كلمة المرور", forgot:"نسيت كلمة المرور؟", submitLogin:"دخول", submitSignup:"إنشاء الحساب", logout:"تسجيل الخروج", save:"حفظ الآن", saved:"✓ محفوظ بحسابك", saving:"جارٍ الحفظ…", unsaved:"لم يتم الحفظ بعد — حاول مرة أخرى", loadError:"تعذّر تحميل بيانات الحساب. حاول مجددًا قبل المتابعة.", retry:"إعادة المحاولة", offline:"تعذّر الاتصال بنظام الحسابات. تحقّق من اتصالك وأعد المحاولة.", resetSent:"إذا كان البريد مسجّلًا، سيصلك رابط تعيين كلمة مرور جديدة.", invalid:"تحقّق من البريد وكلمة المرور.", exists:"لا يمكن إنشاء الحساب بهذا البريد. جرّب تسجيل الدخول.", weak:"كلمة المرور يجب أن تكون 6 أحرف على الأقل.", generic:"تعذّر إتمام العملية. تأكّد من الاتصال وحاول مجددًا.", copy:"احفظ إجاباتي الحالية من وضع الضيف في حسابي الجديد", privacy:"إجاباتك وتقدّمك يُحفظان في حسابك الشخصي.", close:"إغلاق", confirmExit:"لم يكتمل حفظ التغييرات. هل تريد الخروج دون حفظها؟", connected:"مرحبًا", enterEmail:"اكتب بريدك الإلكتروني أولًا.", localError:"تعذّر الحفظ على هذا الجهاز." },
    he: { account:"החשבון שלי", guest:"פעם ראשונה ב־FUTURA? בחרו ביצירת חשבון לפני ההתחברות.", newUser:"פעם ראשונה?", returning:"כבר יש לכם חשבון?", signupHint:"הזינו שם וכתובת אימייל ובחרו סיסמה לחשבון FUTURA.", loading:"טוענים את החשבון…", login:"התחברות", signup:"יצירת חשבון", name:"שם מלא", email:"כתובת דוא״ל", pass:"סיסמה", forgot:"שכחת סיסמה?", submitLogin:"כניסה", submitSignup:"יצירת חשבון", logout:"התנתקות", save:"שמירה עכשיו", saved:"✓ נשמר בחשבון שלך", saving:"שומרים…", unsaved:"טרם נשמר — נסו שוב", loadError:"לא הצלחנו לטעון את נתוני החשבון. נסו שוב לפני המשך.", retry:"ניסיון חוזר", offline:"לא ניתן להתחבר למערכת החשבונות. בדקו את החיבור ונסו שוב.", resetSent:"אם הדוא״ל רשום, יישלח קישור לאיפוס הסיסמה.", invalid:"בדקו את כתובת הדוא״ל והסיסמה.", exists:"לא ניתן ליצור חשבון עם דוא״ל זה. נסו להתחבר.", weak:"הסיסמה חייבת לכלול לפחות 6 תווים.", generic:"הפעולה נכשלה. בדקו את החיבור ונסו שוב.", copy:"שמירת התשובות הנוכחיות מהאורח בחשבון החדש", privacy:"התשובות וההתקדמות שלך יישמרו בחשבון האישי.", close:"סגירה", confirmExit:"השינויים טרם נשמרו. להתנתק ללא שמירה?", connected:"שלום", enterEmail:"הזינו תחילה כתובת דוא״ל.", localError:"לא הצלחנו לשמור במכשיר זה." },
    en: { account:"My account", guest:"New to FUTURA? Create an account before logging in.", newUser:"First visit?", returning:"Already registered?", signupHint:"Enter your name and email, then choose a password for FUTURA.", loading:"Loading your account…", login:"Log in", signup:"Create account", name:"Full name", email:"Email address", pass:"Password", forgot:"Forgot password?", submitLogin:"Log in", submitSignup:"Create account", logout:"Log out", save:"Save now", saved:"✓ Saved to your account", saving:"Saving…", unsaved:"Not saved yet — please retry", loadError:"Could not load your account data. Retry before continuing.", retry:"Retry", offline:"Could not connect to accounts. Check your connection and try again.", resetSent:"If this email is registered, a password reset link will be sent.", invalid:"Check your email and password.", exists:"Unable to create an account with that email. Try logging in.", weak:"Password must contain at least 6 characters.", generic:"Something went wrong. Check your connection and try again.", copy:"Save my current guest answers to my new account", privacy:"Your answers and progress are saved to your personal account.", close:"Close", confirmExit:"Changes have not been saved. Log out without saving?", connected:"Welcome", enterEmail:"Enter your email address first.", localError:"Could not save on this device." }
  };
  const AT = k => (accountText[language] || accountText.he)[k];
  const adminEntry = new URLSearchParams(location.search).get("admin") === "1";
  const entryParams = new URLSearchParams(location.search);
  const requireAuth = entryParams.get("requireAuth") === "1";
  const demoText = {
    he:["כניסה כאורח","אורח · התשובות זמניות עד לרענון או יציאה. שמירה בחשבון ו-Gemini דורשים התחברות.","יציאה ממצב אורח"],
    ar:["الدخول كضيف","ضيف · إجاباتك مؤقتة حتى التحديث أو الخروج. الحفظ بالحساب وGemini يتطلّبان تسجيل الدخول.","الخروج من وضع الضيف"],
    en:["Continue as guest","Guest · Answers last until refresh or exit. Account saving and Gemini require sign-in.","Exit guest mode"]
  };
  window.pmIsGuest = () => accountState === "demo";
  let accountState = "loading", accountMode = "login", accountOpen = false;
  let auth = null, db = null, FA = null, FS = null, accountUser = null, accountName = "";
  let transition = 0, actionBusy = false, syncState = "saving", accountMessage = "";
  let saveTimer = null, writing = null, lastSaved = "", pendingSignup = null;
  let localFailed = false, accountNodes = null;
  function stateJSON() {
    return JSON.stringify({ v:2, language, current, qi, answers, notesByKey, profile, selected,
      activeMajorId:activeMajor ? activeMajor.id : null, scene });
  }
  function readGuest() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "null"); } catch (_) { return null; }
  }
  function restoreState(st) {
    stopListening();
    answers = []; notesByKey = {}; profile = DEFAULT_PROFILE(); selected = [];
    activeMajor = null; qi = 0; current = "questions"; scene = 0; returnToSummary = false;
    if (!st || typeof st !== "object") return;
    if (["he","ar","en"].includes(st.language)) language = st.language;
    if (Array.isArray(st.answers)) answers = Q.map((q,i) => {
      const a = Array.isArray(st.answers[i]) ? st.answers[i] : [st.answers[i]];
      const filtered = [...new Set(a.filter(k => q.o.some(([key]) => key === k)))];
      return q.single ? filtered.slice(0,1) : filtered;
    });
    for (const q of Q) {
      if (typeof st.notesByKey?.[q.k] === "string") notesByKey[q.k] = st.notesByKey[q.k];
    }
    for (const k of Object.keys(profile)) {
      if (typeof st.profile?.[k] === "string") profile[k] = st.profile[k];
    }
    if (Array.isArray(st.selected)) selected = [...new Set(st.selected.filter(id => majors.some(m => m.id === id)))].slice(0,2);
    if (Number.isInteger(st.qi) && st.qi >= 0 && st.qi < Q.length) qi = st.qi;
    activeMajor = majors.find(m => m.id === st.activeMajorId) || null;
    if (ORDER.includes(st.current)) current = st.current;
    if ([0,1,2].includes(st.scene)) scene = st.scene;
  }
  function renderRestored(useURL) {
    const params = new URLSearchParams(window.location.search);
    // Keep the language chosen before sign-in, even when restoring a saved screen.
    const l = params.get("lang");
    if (["ar","he","en"].includes(l)) language = l;
    if (useURL) {
      const s = params.get("screen"), m = params.get("major");
      if (ORDER.includes(s)) current = s;
      if (m) activeMajor = majors.find(x => x.id === m) || activeMajor;
    }
    if (current === "simulation") current = selected.length === 2 ? "compare" : (activeMajor ? "explore" : "recommendations");
    if (["doors","compare"].includes(current) && selected.length !== 2) current = "recommendations";
    if (current === "explore" && !activeMajor) current = selected.length === 2 ? "doors" : "questions";
    setLang(language); go(current);
  }
  let adminScope = null;
  let adminDenied = false;
  const localAdmin = ["localhost","127.0.0.1"].includes(location.hostname);
  const codeLogin = localAdmin || Boolean(window.futuraCompareUrl);
  const codeLabels = {
    he:["קוד מנהלת","הזיני את הסיסמה שבחרת לחשבון הניהול.","הקוד שגוי. נסי שוב."],
    ar:["كود المديرة","أدخلي كلمة السر التي اخترتِها لحساب المديرة.","الكود غير صحيح. حاولي مرة أخرى."],
    en:["Admin code","Enter your FUTURA administrator password.","Incorrect code. Try again."]
  };
  const adminLabels = {
    he:["🛠️ כניסה כמנהלת","הזיני את פרטי חשבון הניהול שלך.","לחשבון זה אין הרשאת ניהול."],
    ar:["🛠️ دخول كمديرة","أدخلي بريد حساب الإدارة وكلمة المرور.","هذا الحساب لا يملك صلاحية الإدارة."],
    en:["🛠️ Admin login","Enter your administrator email and password.","This account has no admin access."]
  };
  function getAdminScope() {
    return accountState === "signed" && accountUser?.uid === auth?.currentUser?.uid ? adminScope : null;
  }
  window.__pmGetAdminScope = getAdminScope;
  function isAdminMode() {
    return Boolean(getAdminScope());
  }
  function mountAdminBar() {
    let bar = document.getElementById("pm-admin-bar");
    if (!isAdminMode()) { if (bar) bar.remove(); return; }
    if (bar) return;
    bar = document.createElement("div");
    bar.id = "pm-admin-bar";
    bar.style.cssText = "display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:8px 0 14px;padding:10px 12px;border:1px solid #ebc78388;border-radius:14px;background:rgba(16,62,53,0.92);color:#f5e1b6;font-size:12px;";
    const label = document.createElement("strong");
    const scope = getAdminScope();
    label.textContent = scope && scope.role === "tenant" && scope.tenantId
      ? `🛠️ Admin (${scope.tenantId}):`
      : "🛠️ Admin / מנהלת:";
    label.style.marginInlineEnd = "4px";
    bar.appendChild(label);
    const screens = [
      ["questions", "שאלות"],
      ["summary", "סיכום"],
      ["recommendations", "המלצות"],
      ["doors", "שערים"],
      ["explore", "חקירה"],
      ["compare", "השוואה"]
    ];
    const ensureSampleSelection = () => {
      if (selected.length !== 2 && Array.isArray(majors) && majors.length >= 2) {
        selected = [majors[0].id, majors[1].id];
      }
      if (!activeMajor && Array.isArray(majors) && majors.length >= 1) {
        activeMajor = majors.find(x => x.id === selected[0]) || majors[0];
      }
    };
    screens.forEach(([id, title]) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "mini";
      b.textContent = title;
      b.onclick = () => {
        if (["doors", "explore", "compare", "simulation"].includes(id)) ensureSampleSelection();
        if (typeof go === "function") go(id);
        if (typeof renderAll === "function") renderAll();
      };
      bar.appendChild(b);
    });
    const pdfBtn = document.createElement("button");
    pdfBtn.type = "button";
    pdfBtn.className = "mini";
    pdfBtn.textContent = "📄 דוח PDF";
    pdfBtn.onclick = () => {
      ensureSampleSelection();
      if (typeof window.pmExportPdfReport === "function") window.pmExportPdfReport();
    };
    bar.appendChild(pdfBtn);
    const b2bBtn = document.createElement("button");
    b2bBtn.type = "button";
    b2bBtn.className = "mini active";
    b2bBtn.textContent = "📊 נתוני מוסד";
    b2bBtn.onclick = () => {
      if (typeof window.pmOpenB2bDashboard === "function") window.pmOpenB2bDashboard();
    };
    bar.appendChild(b2bBtn);
    const admBtn = document.createElement("button");
    admBtn.type = "button";
    admBtn.className = "mini";
    admBtn.textContent = "🎯 קבלה ומלגות";
    admBtn.onclick = () => {
      ensureSampleSelection();
      if (typeof window.pmOpenAdmissionCalculator === "function") window.pmOpenAdmissionCalculator();
    };
    bar.appendChild(admBtn);
    const exitBtn = document.createElement("button");
    exitBtn.type = "button";
    exitBtn.className = "mini";
    exitBtn.textContent = "🚪 יציאת מנהלת";
    exitBtn.onclick = () => accountNodes?.logout?.click();
    bar.appendChild(exitBtn);
    document.getElementById("pm-account")?.after(bar);
  }
  function lockJourney(lock) {
    const unlocked = !lock && (accountState === "demo" || (accountState === "signed" && !!accountUser && auth?.currentUser?.uid === accountUser.uid));
    document.getElementById("pm-account")?.classList.toggle("pm-account-gate", !unlocked && accountState !== "signed");
    document.querySelectorAll(".screen, #progress, #resetJourneyBtn, #replayIntroBtn").forEach(n => {
      n.inert = !unlocked; n.classList.toggle("pm-account-locked", !unlocked);
    });
    if (unlocked) mountAdminBar();
  }
  function saveState() {
    if (accountState === "signed" && accountUser) {
      if (stateJSON() !== lastSaved) {
        syncState = "saving";
        clearTimeout(saveTimer);
        saveTimer = setTimeout(() => { void flushAccount(); }, 700);
      }
    }
    paintAccount();
  }
  window.__pmSaveState = saveState;
  async function flushAccount() {
    clearTimeout(saveTimer);
    if (accountState !== "signed" || !accountUser || auth.currentUser?.uid !== accountUser.uid) return false;
    const user = accountUser, epoch = transition;
    while (writing) { await writing; if (transition !== epoch) return false; }
    const json = stateJSON();
    if (json === lastSaved) { syncState = "saved"; paintAccount(); return true; }
    syncState = "saving"; paintAccount();
    const task = (async () => {
      try {
        await FS.setDoc(FS.doc(db,"users",user.uid), {
          journeyJson: json, fullName: accountName, updatedAt: FS.serverTimestamp()
        }, {merge:true});
        if (transition === epoch && accountUser?.uid === user.uid) {
          lastSaved = json;
          syncState = stateJSON() === json ? "saved" : "saving";
          if (syncState === "saving") saveTimer = setTimeout(() => { void flushAccount(); },700);
          paintAccount();
        }
        return true;
      } catch (_) {
        if (transition === epoch) { syncState = "unsaved"; paintAccount(); }
        return false;
      }
    })();
    writing = task;
    const ok = await task;
    if (writing === task) writing = null;
    return ok;
  }
  async function loadAccount(user, initial = false) {
    window.dispatchEvent(new Event("parallelme:account-change"));
    const epoch = ++transition;
    adminScope = null;
    document.getElementById("pm-admin-bar")?.remove();
    document.getElementById("pm-b2b-modal")?.remove();
    clearTimeout(saveTimer);
    writing = null; lastSaved = ""; accountUser = user;
    accountState = "loading"; accountMessage = ""; lockJourney(true); paintAccount();
    if (!user) {
      accountName = "";
      if (adminDenied) { accountMessage = "adminDenied"; adminDenied = false; }
      restoreState(readGuest());
      renderRestored(initial);
      accountState = "guest"; accountOpen = true; lockJourney(true); paintAccount();
      if (initial && !adminEntry && !requireAuth && entryParams.get("guest") === "1") {
        document.getElementById("pm-guest-enter").click();
      }
      return;
    }
    // Never display an earlier user's journey while fetching the next account.
    restoreState(null); renderRestored(false);
    try {
      const requestedAdmin = accountMode === "admin";
      const {claims} = await user.getIdTokenResult(requestedAdmin);
      if (transition !== epoch) return;
      if (claims.futuraRole === "super") adminScope = {role:"super"};
      else if (claims.futuraRole === "tenant" && typeof claims.futuraTenant === "string" && /^[a-z0-9_-]{1,64}$/.test(claims.futuraTenant)) {
        adminScope = {role:"tenant", tenantId:claims.futuraTenant};
      }
      if (requestedAdmin && !adminScope) {
        adminDenied = true;
        await FA.signOut(auth);
        return;
      }
      const snap = await FS.getDocFromServer(FS.doc(db,"users",user.uid));
      if (transition !== epoch) return;
      const data = snap.exists() ? snap.data() : {};
      const seed = pendingSignup?.email === user.email?.toLowerCase() ? pendingSignup : null;
      accountName = typeof data.fullName === "string" && data.fullName ? data.fullName : (seed?.name || user.displayName || "");
      let loaded = null;
      if (typeof data.journeyJson === "string") loaded = JSON.parse(data.journeyJson);
      else if (!snap.exists() && seed?.guest) loaded = seed.guest;
      restoreState(loaded);
      renderRestored(false);
      lastSaved = typeof data.journeyJson === "string" ? stateJSON() : "";
      pendingSignup = null;
      accountState = "signed"; accountOpen = false; syncState = lastSaved ? "saved" : "saving";
      lockJourney(false); paintAccount();
      if (!lastSaved) saveState();
      if (requestedAdmin && getAdminScope()) {
        accountMode = "login";
        void window.pmOpenB2bDashboard?.();
      }
    } catch (_) {
      if (transition === epoch) {
        accountState = "loadError"; accountName = user.displayName || ""; paintAccount();
      }
    }
  }
  function paintAccount() {
    if (!accountNodes) return;
    const n = accountNodes;
    const signed = accountState === "signed";
    const authed = signed || accountState === "loadError";
    const guest = accountState === "guest";
    const demo = accountState === "demo";
    const unlocked = signed || demo;
    n.heading.textContent = guest ? AT(accountMode === "signup" ? "signup" : "login") : AT("account");
    document.getElementById("pm-account")?.classList.toggle("pm-account-gate", !unlocked);
    n.status.textContent = accountState === "loading" ? AT("loading") :
      accountState === "loadError" ? AT("loadError") : accountState === "offline" ? AT("offline") :
      signed ? (AT("connected") + " " + (accountName || accountUser.email || "") + " · " + AT(syncState)) :
      (localFailed ? AT("localError") : AT(accountMode === "signup" ? "signupHint" : "guest"));
    n.status.setAttribute("role","status");
    n.toggle.textContent = accountOpen ? AT("close") : AT("login") + " / " + AT("signup");
    n.toggle.hidden = true;
    n.logout.hidden = !authed; n.logout.textContent = AT("logout");
    const [enter, hint, exit] = demoText[language];
    const guestButton = document.getElementById("pm-guest-enter");
    guestButton.hidden = !(guest || accountState === "offline") || adminEntry || requireAuth;
    guestButton.disabled = actionBusy;
    guestButton.textContent = enter;
    if (demo) {
      n.heading.textContent = enter;
      n.status.textContent = hint;
      n.logout.hidden = false;
      n.logout.textContent = exit;
    }
    n.save.hidden = !signed; n.save.textContent = AT("save");
    n.retry.hidden = !["loadError","offline"].includes(accountState); n.retry.textContent = AT("retry");
    n.form.hidden = !guest;
    const [adminTitle, adminHint, denied] = adminLabels[language] || adminLabels.he;
    const admin = document.getElementById("pm-admin-login-btn");
    admin.textContent = adminTitle;
    admin.disabled = actionBusy;
    admin.hidden = !adminEntry || accountMode === "admin";
    if (guest && accountMode === "admin") n.heading.textContent = adminTitle;
    for (const [button, hint, label] of [[n.signup,"newUser","signup"], [n.login,"returning","login"]]) {
      button.querySelector("small").textContent = AT(hint);
      button.querySelector("strong").textContent = AT(label);
    }
    n.login.setAttribute("aria-pressed",String(accountMode==="login"));
    n.signup.setAttribute("aria-pressed",String(accountMode==="signup"));
    n.nameWrap.hidden = accountMode !== "signup"; n.name.required = accountMode === "signup";
    n.nameLabel.textContent = AT("name"); n.emailLabel.textContent = AT("email"); n.passLabel.textContent = AT("pass");
    n.password.autocomplete = accountMode === "signup" ? "new-password" : "current-password";
    n.copyWrap.hidden = accountMode !== "signup" || !readGuest()?.answers?.length; n.copyLabel.textContent = AT("copy");
    n.submit.textContent = accountMode === "signup" ? AT("submitSignup") : AT("submitLogin");
    n.forgot.textContent = AT("forgot"); n.forgot.hidden = accountMode !== "login";
    const codeOnly = codeLogin && accountMode === "admin";
    n.email.closest("label").hidden = codeOnly;
    n.email.disabled = codeOnly;
    n.privacy.hidden = codeOnly;
    n.privacy.textContent = AT("privacy");
    if (accountMode === "admin") {
      n.submit.textContent = adminTitle;
      n.forgot.hidden = codeOnly;
      if (codeOnly) {
        n.passLabel.textContent = codeLabels[language][0];
        if (guest) n.status.textContent = codeLabels[language][1];
      }
    }
    n.msg.textContent = accountMessage === "adminDenied" ? denied :
      accountMessage ? AT(accountMessage) : guest && accountMode === "admin" ? adminHint : "";
    if (codeOnly && guest && (!accountMessage || accountMessage === "invalid")) {
      n.msg.textContent = accountMessage ? codeLabels[language][2] : "";
    }
    for (const control of [n.submit,n.forgot,n.login,n.signup,n.logout,n.save,n.retry]) control.disabled = actionBusy;
    const badge = document.getElementById("pm-save-indicator");
    if (badge) badge.textContent = signed ? AT(syncState) : localFailed ? AT("localError") :
      accountState === "loading" || accountState === "loadError" ? AT(accountState) : T("savedIdle");
  }
  function authError(e) {
    const code = String(e?.code || "");
    if (code.includes("weak-password")) return "weak";
    if (code.includes("email-already-in-use")) return "exists";
    if (/invalid-credential|invalid-email|wrong-password|user-not-found/.test(code)) return "invalid";
    return "generic";
  }
  function mountAccount() {
    const css = document.createElement("style");
    css.textContent = `
      #pm-account {margin:12px 0 18px;padding:13px 16px;border:1px solid #78c9aa55;border-radius:16px;background:#10372e;color:#e7fff3;}
      #pm-account [hidden] {display:none!important}
      #pm-account .pm-account-row {display:flex;align-items:center;gap:9px;flex-wrap:wrap}
      #pm-account .pm-account-title {font-weight:800;color:#f2d79a}
      #pm-account .pm-account-status {flex:1 1 200px;min-width:0;font-size:13px;overflow-wrap:break-word;line-height:1.45}
      #pm-account button {border:1px solid #ddc78a99;border-radius:11px;background:#174f40;color:#f5e1b6;padding:9px 13px;font:inherit;cursor:pointer}
      #pm-account button[aria-pressed="true"] {background:#daca94;color:#123e32}
      #pm-account :is(#pm-account-login,#pm-account-signup) {min-width:0;padding:9px 4px;white-space:normal;line-height:1.35}
      #pm-account button small {display:block;font-size:13px;margin-bottom:3px}
      #pm-account button strong {display:block;font-size:15px}
      #pm-account button:disabled {opacity:.6;cursor:wait}
      #pm-account form {display:grid;gap:10px;max-width:460px;margin-top:14px}
      #pm-account label {display:grid;gap:5px;font-size:13px}
      #pm-account input:not([type="checkbox"]) {width:100%;box-sizing:border-box;background:#08241f;color:#f5fff9;border:1px solid #8acaae88;border-radius:10px;padding:11px;font:inherit}
      #pm-account .pm-account-check {display:flex;align-items:start;gap:8px}
      #pm-account .pm-account-note {font-size:12px;color:#bee1d2;line-height:1.6}
      .pm-account-locked {display:none!important}
      #pm-account.pm-account-gate {
        max-width:490px; margin:clamp(22px,6vh,68px) auto; padding:clamp(20px,3.5vw,32px);
        border-radius:25px; border-color:#ddc78a77;
        background:linear-gradient(155deg,#164a3b,#092b25);
        box-shadow:0 20px 75px #0005,0 0 45px #a3dc9c0e;
      }
      #pm-account.pm-account-gate > .pm-account-row {justify-content:center;flex-direction:column;gap:6px;text-align:center}
      #pm-account.pm-account-gate .pm-account-title {font-size:clamp(23px,4vw,32px);line-height:1.2;margin:0}
      #pm-account.pm-account-gate .pm-account-status {flex:none!important;width:100%;height:auto!important;min-height:0!important;font-size:14px;line-height:1.45;margin:0}
      #pm-account.pm-account-gate form {margin:14px auto 0;max-width:none;gap:12px}
      #pm-account.pm-account-gate form > .pm-account-row:first-child {display:grid;grid-template-columns:1fr 1fr;gap:8px}
      #pm-account.pm-account-gate form > .pm-account-row:last-child {display:grid;gap:9px}
      #pm-account.pm-account-gate form label:not(.pm-account-check) {font-size:14px}
      #pm-account.pm-account-gate input:not([type="checkbox"]) {min-height:46px;font-size:16px}
      #pm-account.pm-account-gate #pm-account-submit {background:linear-gradient(135deg,#e6c979,#f2dda0);border:0;color:#143d2d;font-weight:800;min-height:45px}
      #pm-account.pm-account-gate #pm-account-forgot {background:transparent;border-color:transparent}
      #pm-account.pm-account-gate #pm-account-msg {text-align:center}
      #pm-account.pm-account-gate #pm-account-msg:empty {display:none}
    `;
    document.head.appendChild(css);
    const panel = document.createElement("section");
    panel.id = "pm-account";
    panel.innerHTML = `<div class="pm-account-row"><strong class="pm-account-title" id="pm-account-heading"></strong><span class="pm-account-status" id="pm-account-status" aria-live="polite"></span><button type="button" id="pm-account-toggle"></button><button type="button" id="pm-account-save" hidden></button><button type="button" id="pm-account-retry" hidden></button><button type="button" id="pm-account-logout" hidden></button></div>
      <form id="pm-account-form" hidden>
        <div class="pm-account-row"><button type="button" id="pm-account-signup"><small></small><strong></strong></button><button type="button" id="pm-account-login"><small></small><strong></strong></button></div>
        <label id="pm-account-name-wrap"><span id="pm-account-name-label"></span><input id="pm-account-name" autocomplete="name" maxlength="100"></label>
        <label><span id="pm-account-email-label"></span><input id="pm-account-email" type="email" autocomplete="email" required dir="ltr"></label>
        <label><span id="pm-account-pass-label"></span><input id="pm-account-password" type="password" minlength="6" required dir="ltr"></label>
        <label class="pm-account-check" id="pm-account-copy-wrap"><input type="checkbox" id="pm-account-copy"><span id="pm-account-copy-label"></span></label>
        <p class="pm-account-note" id="pm-account-privacy"></p>
        <div class="pm-account-row"><button type="submit" id="pm-account-submit"></button><button type="button" id="pm-account-forgot"></button></div>
        <div class="pm-account-row"><button type="button" id="pm-admin-login-btn" hidden style="width:100%;margin-top:4px;background:rgba(20,75,60,0.85);border-style:dashed;">🛠️ כניסה כמנהלת</button></div>
      </form>
      <button type="button" id="pm-guest-enter" hidden style="width:100%;margin-top:12px;border-color:#6be7bd"></button>
      <p id="pm-account-msg" role="status" class="pm-account-note"></p>`;
    panel.querySelector("form").before(panel.querySelector("#pm-guest-enter"));
    el("progress").before(panel);
    const find = suffix => panel.querySelector("#pm-account-" + suffix);
    accountNodes = Object.fromEntries(Object.entries({
      heading:"heading",status:"status",toggle:"toggle",logout:"logout",save:"save",retry:"retry",form:"form",login:"login",signup:"signup",nameWrap:"name-wrap",name:"name",nameLabel:"name-label",emailLabel:"email-label",email:"email",passLabel:"pass-label",password:"password",copyWrap:"copy-wrap",copy:"copy",copyLabel:"copy-label",submit:"submit",forgot:"forgot",privacy:"privacy",msg:"msg"
    }).map(([key,id])=>[key,find(id)]));
    const n = accountNodes;
    panel.querySelector("#pm-guest-enter").onclick = () => {
      if (requireAuth || adminEntry || actionBusy || accountUser || !["guest","offline"].includes(accountState)) return;
      n.form.reset();
      accountState = "demo"; accountMessage = ""; accountMode = "login";
      restoreState(null);
      renderRestored(false);
      lockJourney(false); paintAccount();
    };
    n.toggle.onclick = () => { accountOpen = !accountOpen; n.form.dataset.userOpened = accountOpen ? "1" : ""; accountMessage = ""; paintAccount(); if (accountOpen) n.email.focus(); else n.password.value = ""; };
    n.login.onclick = () => { n.password.value = ""; accountMode = "login"; accountMessage = ""; paintAccount(); };
    n.signup.onclick = () => { n.password.value = ""; accountMode = "signup"; accountMessage = ""; paintAccount(); };
    panel.querySelector("#pm-admin-login-btn").onclick = () => {
      if (!adminEntry || actionBusy || accountState !== "guest") return;
      accountMode = "admin";
      accountMessage = "";
      paintAccount();
      n.password.value = "";
      (codeLogin ? n.password : n.email).focus();
    };
    n.form.onsubmit = async e => {
      e.preventDefault();
      if (actionBusy || accountState !== "guest") return;
      const email = n.email.value.trim().toLowerCase(), password = n.password.value, name = n.name.value.trim();
      if (accountMode === "signup" && !name) { n.name.focus(); return; }
      syncCurrentInputs();
      actionBusy = true; accountMessage = ""; lockJourney(true); paintAccount();
      try {
        if (accountMode === "signup") {
          pendingSignup = { email, name, guest:n.copy.checked ? JSON.parse(stateJSON()) : null };
          const cred = await FA.createUserWithEmailAndPassword(auth,email,password);
          try { await FA.updateProfile(cred.user,{displayName:name}); } catch (_) {}
        } else {
          pendingSignup = null;
          let loginEmail = email;
          if (accountMode === "admin" && localAdmin) {
            const response = await fetch("./admin.local.json", {cache:"no-store", redirect:"error"});
            if (!response.ok) throw new Error("Admin configuration missing");
            loginEmail = (await response.json()).email;
          } else if (accountMode === "admin" && codeLogin) {
            const result = await fetch(window.futuraCompareUrl, {
              method:"POST", redirect:"error", credentials:"omit", cache:"no-store",
              headers:{"Content-Type":"application/json"},
              body:JSON.stringify({action:"admin-login", password}), signal:AbortSignal.timeout(15000)
            });
            if (result.status === 401) throw {code:"auth/invalid-credential"};
            if (!result.ok) throw new Error("Admin service unavailable");
            loginEmail = (await result.json()).email;
          }
          await FA.signInWithEmailAndPassword(auth,loginEmail,password);
        }
        n.form.reset();
      } catch (e) { pendingSignup = null; accountMessage = authError(e); }
      finally { n.password.value = ""; actionBusy = false; if (accountState==="guest") lockJourney(true); paintAccount(); }
    };
    n.forgot.onclick = async () => {
      if (actionBusy || accountState !== "guest") return;
      if (!n.email.value.trim() || !n.email.validity.valid) { accountMessage="enterEmail"; paintAccount(); return; }
      actionBusy = true; accountMessage = ""; paintAccount();
      try { auth.languageCode = language; await FA.sendPasswordResetEmail(auth,n.email.value.trim()); accountMessage="resetSent"; }
      catch(e) { accountMessage=authError(e); }
      finally { actionBusy=false; paintAccount(); }
    };
    n.save.onclick = async () => { syncCurrentInputs(); await flushAccount(); };
    n.retry.onclick = () => { if (accountState === "loadError" && auth?.currentUser) void loadAccount(auth.currentUser); else if (accountState==="offline") window.location.reload(); };
    n.logout.onclick = async () => {
      if (accountState === "demo") {
        stopListening();
        location.replace(location.pathname + "?lang=" + language);
        return;
      }
      if (actionBusy || !accountUser) return;
      actionBusy = true; lockJourney(true); paintAccount();
      try {
        if (accountState === "signed") {
          syncCurrentInputs();
          const saved = await Promise.race([flushAccount(), new Promise(resolve => setTimeout(() => resolve(false), 8000))]);
          if (!saved && !confirm(AT("confirmExit"))) return;
        }
        await FA.signOut(auth);
        n.form.reset(); accountOpen=false;
      } catch (_) { accountMessage="generic"; }
      finally { actionBusy=false; if (accountState === "signed") lockJourney(false); else lockJourney(true); paintAccount(); }
    };
    paintAccount();
  }
  async function initAccounts() {
    const params = new URLSearchParams(window.location.search);
    mountAccount();
    lockJourney(true);
    const startLang = params.get("lang");
    if (["he","ar","en"].includes(startLang)) setLang(startLang);
    try {
      const sdk = "https://www.gstatic.com/firebasejs/13.5.0/";
      const [APP,authModule,storeModule] = await Promise.all([
        import(sdk+"firebase-app.js"), import(sdk+"firebase-auth.js"), import(sdk+"firebase-firestore.js")
      ]);
      FA = authModule; FS = storeModule;
      const app = APP.initializeApp({
        apiKey:"AIzaSyA4Psu5QN0wzroDC4jqfFVgbSS02DOPFWA",
        authDomain:"parallelme-ai.firebaseapp.com",
        projectId:"parallelme-ai", storageBucket:"parallelme-ai.firebasestorage.app",
        messagingSenderId:"855895070411", appId:"1:855895070411:web:3dd2affc52ba9576e4ed4e"
      });
      auth = FA.getAuth(app); db = FS.getFirestore(app);
      window.__pmFirebase = {
        getDb: () => db,
        getFS: () => FS,
        getUser: () => accountUser,
        getAuth: () => auth
      };
      try { window.dispatchEvent(new CustomEvent("parallelme:firebase-ready")); } catch {}
      let first = true;
      FA.onAuthStateChanged(auth,user => { const initial = first; first = false; void loadAccount(user,initial); }, () => {
        accountState="offline"; restoreState(readGuest()); renderRestored(true); lockJourney(true); paintAccount();
      });
      window.addEventListener("online",() => { if (accountState==="signed" && stateJSON()!==lastSaved) void flushAccount(); });
      document.addEventListener("visibilitychange",() => {
        if (document.visibilityState==="hidden" && accountState==="signed") void flushAccount();
      });
    } catch (_) {
      accountState="offline"; restoreState(readGuest()); renderRestored(true); lockJourney(true); paintAccount();
    }
  }

  window.pmGetUserProfile = () => ({
    answers: [...answers],
    notesByKey: { ...notesByKey },
    profile: { ...profile },
    regionLabel: T("regions")[profile.region || "all"],
    choices: Q.map((q,i) => ({question:t(q.t), answers:choicesAt(i).map(k => optionLabel(q.k,k))})).filter(q => q.answers.length),
    picks: allPicks()
  });

  function choicesAt(idx) {
    const val = answers[idx];
    return Array.isArray(val) ? val : val ? [val] : [];
  }
  const allPicks = () => answers.flatMap(v => (Array.isArray(v) ? v : v ? [v] : []));
  const allNotesText = () => Object.values(notesByKey).filter(Boolean).join(" ").toLowerCase() + " " + String(profile.constraints || "").toLowerCase();

  function showSaveBadge(justSaved) {
    const badge = document.getElementById("pm-save-indicator");
    if (badge) badge.textContent = accountState === "signed" ? AT(syncState) : localFailed ? AT("localError") : justSaved ? T("savedNow") : T("savedIdle");
  }

  function showError(msg) {
    const box = document.getElementById("pm-q-error");
    if (!box) return;
    if (!msg) {
      box.hidden = true;
      box.textContent = "";
    } else {
      box.hidden = false;
      box.textContent = msg;
    }
  }

  function syncCurrentInputs() {
    const q = Q[qi];
    if (q) {
      const area = document.getElementById("pm-question-note");
      if (area) notesByKey[q.k] = area.value;
    }
    const map = [
      ["yearlyBudget", "pm-year-budget"],
      ["region", "pm-region"],
      ["constraints", "pm-constraints"],
      ["psychometric", "pm-psych"],
      ["bagrut", "pm-bagrut"],
      ["mathUnits", "pm-math-units"],
      ["mathGrade", "pm-math-grade"],
      ["engUnits", "pm-eng-units"],
      ["engGrade", "pm-eng-grade"],
      ["extraGrades", "pm-extra-grades"]
    ];
    for (const [k, id] of map) {
      const node = document.getElementById(id);
      if (node) profile[k] = String(node.value || "").trim();
    }
    saveState();
  }
  window.__pmSyncBeforeNav = syncCurrentInputs;

  function validateStructuredFields() {
    const q = Q[qi];
    if (!q) return true;
    const checkNum = (id, min, max, errKey) => {
      const node = document.getElementById(id);
      if (!node) return null;
      node.classList.remove("pm-invalid");
      const raw = node.value.trim();
      if (raw === "") return null;
      const num = Number(raw);
      if (!Number.isFinite(num) || num < min || num > max) {
        node.classList.add("pm-invalid");
        return T(errKey);
      }
      return null;
    };
    const errors = [
      checkNum("pm-year-budget", 0, 300000, "errBudget"),
      checkNum("pm-psych", 200, 800, "errPsycho"),
      checkNum("pm-bagrut", 0, 140, "errBagrut"),
      checkNum("pm-math-grade", 0, 100, "errGrade"),
      checkNum("pm-eng-grade", 0, 100, "errGrade")
    ].filter(Boolean);
    if (errors.length) {
      showError(errors[0]);
      return false;
    }
    return true;
  }

  function stopListening() {
    if (speech) {
      const active = speech;
      speech = null;
      try { active.abort(); } catch (_) {}
    }
    listening = false;
    const btn = document.getElementById("pm-voice-btn");
    if (btn) {
      btn.disabled = false;
      btn.setAttribute("aria-pressed", "false");
      btn.textContent = T("micStart");
    }
  }

  function micHelp(status, reason) {
    if (!status) return;
    const [label, ios, android, other, capture] = ({
      ar: ["إعدادات الميكروفون", "على iPhone افتح الموقع في Safari، ثم قائمة الصفحة بجانب العنوان ← إعدادات الموقع ← الميكروفون ← سماح.", "في Chrome على أندرويد اضغط رمز إعدادات الموقع بجانب العنوان ← الأذونات ← الميكروفون ← سماح.", "من إعدادات الموقع بجانب العنوان، اسمح للميكروفون. تأكد أيضًا أن المتصفح يملك إذن الميكروفون في إعدادات الجهاز، ثم جرّب مجددًا.", "تعذّر تشغيل الميكروفون. تأكّد من توصيله وأغلق أي تطبيق يستخدمه، ثم أعد المحاولة."],
      he: ["הגדרות המיקרופון", "ב־iPhone פתחו את האתר ב־Safari. בתפריט הדף ליד הכתובת בחרו בהגדרות האתר, במיקרופון ואז באישור.", "ב־Chrome באנדרואיד לחצו על סמל הגדרות האתר ליד הכתובת, בחרו בהרשאות ואפשרו גישה למיקרופון.", "אפשרו גישה למיקרופון בהגדרות האתר ליד הכתובת. בדקו גם שלדפדפן יש הרשאה בהגדרות המכשיר ונסו שוב.", "המיקרופון לא זמין. בדקו את החיבור וסגרו יישומים שמשתמשים בו לפני ניסיון נוסף."],
      en: ["Microphone settings", "On iPhone or iPad, open this page in Safari. Open the page menu beside the address, then Website Settings → Microphone → Allow.", "In Chrome on Android, tap the site controls next to the address, then Permissions → Microphone → Allow.", "Allow microphone access in the site settings beside the address. Check that the browser also has microphone permission in device settings, then try again.", "The microphone is unavailable. Check its connection and close other apps using it, then try again."]
    })[language] || [];
    status.textContent = reason === "denied" ? T("micDenied") : reason === "capture" ? capture : T("micError");
    const details = document.createElement("details");
    const summary = document.createElement("summary");
    summary.textContent = "⚙️ " + label;
    summary.style.cssText = "cursor:pointer;padding:12px 0;font-weight:700;color:#f2d79a";
    const ua = navigator.userAgent;
    const apple = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    details.append(summary, apple ? ios : /Android/.test(ua) ? android : other);
    status.append(details);
  }

  function dictationHelp(status, reason) {
    const [focus, tip, network, silent] = {
      ar:["الانتقال لخانة الإجابة","داخل ChatGPT، اضغط على خانة الإجابة ثم استخدم مايك لوحة المفاتيح على الهاتف أو Win + H على ويندوز. يمكنك أيضًا فتح الموقع في Chrome أو Safari.","تعذّر الاتصال بخدمة التعرّف على الصوت.","لم نلتقط كلامًا. جرّب مرة أخرى."],
      he:["מעבר לשדה התשובה","בתוך ChatGPT לחצו על שדה התשובה והשתמשו במיקרופון במקלדת הטלפון או ב־Win + H ב-Windows. אפשר גם לפתוח את האתר ב-Chrome או ב-Safari.","לא ניתן להתחבר לשירות זיהוי הדיבור.","לא נקלט דיבור. נסו שוב."],
      en:["Focus answer field","Inside ChatGPT, tap the answer field and use your phone keyboard’s microphone or Win + H on Windows. You can also open the site in Chrome or Safari.","Could not connect to the speech service.","No speech detected. Try again."]
    }[language];
    if (reason === "denied" || reason === "capture") micHelp(status, reason);
    else status.textContent = reason === "network" ? network : reason === "no-speech" ? silent : T("micUnsupported");
    const hint = document.createElement("p");
    hint.textContent = tip;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "pm-voice";
    button.textContent = focus;
    button.onclick = () => document.getElementById("pm-question-note")?.focus();
    status.append(hint, button);
  }

  function voiceClick() {
    const status = document.getElementById("pm-voice-status");
    const area = document.getElementById("pm-question-note");
    const btn = document.getElementById("pm-voice-btn");
    if (!status || !area || !btn) return;
    if (listening) {
      // stop() can deliver the final result asynchronously. Keep the session alive until end.
      const active = speech;
      if (!active || btn.disabled) return;
      btn.disabled = true;
      btn.textContent = "…";
      try { active.stop(); } catch (_) { active.onend(); }
      setTimeout(() => { if (speech === active) active.onend(); }, 3000);
      return;
    }
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return dictationHelp(status, "unsupported");
    const languages = {he:["he-IL","he"], ar:["ar-IL","ar-SA","ar"], en:["en-US","en-GB"]}[language];
    const base = area.value;
    let last = base;
    function start(idx) {
      let rec;
      try { rec = new SR(); } catch (_) {
        stopListening();
        return dictationHelp(status, "unsupported");
      }
      speech = rec;
      rec.lang = languages[idx];
      rec.continuous = false;
      rec.interimResults = true;
      rec.maxAlternatives = 1;
      const current = () => speech === rec && area.isConnected;
      const fail = reason => {
        if (!current()) return;
        stopListening();
        dictationHelp(status, reason);
      };
      rec.onresult = event => {
        if (!current()) return;
        // Never overwrite manual edits, or write a late result into the next question.
        if (area.value !== last) { stopListening(); return; }
        const parts = Array.from(event.results || []).map(r => r[0]?.transcript?.trim()).filter(Boolean);
        if (!parts.length) return;
        last = base + (base && !/\s$/.test(base) ? " " : "") + parts.join(" ");
        area.value = last;
        area.dispatchEvent(new Event("input", {bubbles:true}));
        status.textContent = T("micTranscriptReady");
      };
      rec.onerror = event => {
        if (!current()) return;
        const err = event.error;
        if (err === "language-not-supported" && languages[idx+1] && !btn.disabled) {
          speech = null;
          start(idx+1);
          return;
        }
        if (err === "aborted" && last !== base) return rec.onend();
        fail(["not-allowed","service-not-allowed"].includes(err) ? "denied" : err === "audio-capture" ? "capture" : err);
      };
      rec.onend = () => {
        if (!current()) return;
        speech = null;
        stopListening();
        if (last === base) dictationHelp(status, "no-speech");
        else status.textContent = T("micTranscriptReady");
      };
      let started = false;
      rec.onstart = () => { started = true; };
      listening = true;
      btn.setAttribute("aria-pressed", "true");
      btn.textContent = T("micListening");
      status.textContent = T("micListening");
      try { rec.start(); } catch (e) {
        fail(["NotAllowedError","SecurityError"].includes(e.name) ? "denied" : "unsupported");
        return;
      }
      setTimeout(() => { if (current() && !started && last === base) fail("network"); }, 12000);
    }
    start(0);
  }

  function buildExtraInputsForQuestion(extraRoot, qKey) {
    if (qKey === "budgetWork") {
      const sub = document.createElement("div");
      sub.className = "pm-subpanel";
      sub.innerHTML = `
        <h4>${T("budgetTitle")}</h4>
        <div class="pm-grid-2">
          <label class="pm-field wide">
            <span>${T("yearlyBudget")}</span>
            <input id="pm-year-budget" type="number" min="0" max="300000" step="100" placeholder="${T("budgetHelp")}" />
          </label>
        </div>
      `;
      extraRoot.appendChild(sub);
      const inp = sub.querySelector("#pm-year-budget");
      inp.value = profile.yearlyBudget || "";
      inp.addEventListener("input", () => {
        syncCurrentInputs();
        validateStructuredFields();
        showSaveBadge(true);
      });
    } else if (qKey === "locationInst") {
      const sub = document.createElement("div");
      sub.className = "pm-subpanel";
      const regs = T("regions");
      sub.innerHTML = `
        <h4>${T("regionTitle")}</h4>
        <div class="pm-grid-2">
          <label class="pm-field">
            <span>${T("regionLabel")}</span>
            <select id="pm-region">
              ${Object.entries(regs).map(([val, lbl]) => `<option value="${val}">${lbl}</option>`).join("")}
            </select>
          </label>
          <label class="pm-field">
            <span>${T("constraintsLabel")}</span>
            <input id="pm-constraints" type="text" placeholder="${T("constraintsPlaceholder")}" />
          </label>
        </div>
      `;
      extraRoot.appendChild(sub);
      const regSel = sub.querySelector("#pm-region");
      const conInp = sub.querySelector("#pm-constraints");
      regSel.value = profile.region || "all";
      conInp.value = profile.constraints || "";
      regSel.addEventListener("change", () => { syncCurrentInputs(); showSaveBadge(true); });
      conInp.addEventListener("input", () => { syncCurrentInputs(); showSaveBadge(true); });
    } else if (qKey === "academics") {
      const sub = document.createElement("div");
      sub.className = "pm-subpanel";
      const u = T("unitOpts");
      const unitOptions = Object.entries(u).map(([v, lbl]) => `<option value="${v}">${lbl}</option>`).join("");
      sub.innerHTML = `
        <h4>${T("acadTitle")}</h4>
        <div class="pm-grid-2">
          <label class="pm-field">
            <span>${T("psycho")}</span>
            <input id="pm-psych" type="number" min="200" max="800" step="1" placeholder="${T("sumEmpty")}" />
          </label>
          <label class="pm-field">
            <span>${T("bagrut")}</span>
            <input id="pm-bagrut" type="number" min="0" max="140" step="0.1" placeholder="${T("sumEmpty")}" />
          </label>
          <label class="pm-field">
            <span>${T("mathUnits")}</span>
            <select id="pm-math-units">${unitOptions}</select>
          </label>
          <label class="pm-field">
            <span>${T("mathGrade")}</span>
            <input id="pm-math-grade" type="number" min="0" max="100" step="1" placeholder="${T("sumEmpty")}" />
          </label>
          <label class="pm-field">
            <span>${T("engUnits")}</span>
            <select id="pm-eng-units">${unitOptions}</select>
          </label>
          <label class="pm-field">
            <span>${T("engGrade")}</span>
            <input id="pm-eng-grade" type="number" min="0" max="100" step="1" placeholder="${T("sumEmpty")}" />
          </label>
          <label class="pm-field wide">
            <span>${T("extraGrades")}</span>
            <input id="pm-extra-grades" type="text" placeholder="${T("extraGradesPh")}" />
          </label>
        </div>
        <p class="pm-status" style="color:#f5d592">${T("acadNote")}</p>
      `;
      extraRoot.appendChild(sub);
      sub.querySelector("#pm-psych").value = profile.psychometric || "";
      sub.querySelector("#pm-bagrut").value = profile.bagrut || "";
      sub.querySelector("#pm-math-units").value = profile.mathUnits || "unknown";
      sub.querySelector("#pm-math-grade").value = profile.mathGrade || "";
      sub.querySelector("#pm-eng-units").value = profile.engUnits || "unknown";
      sub.querySelector("#pm-eng-grade").value = profile.engGrade || "";
      sub.querySelector("#pm-extra-grades").value = profile.extraGrades || "";
      sub.querySelectorAll("input,select").forEach(inp => {
        inp.addEventListener("input", () => {
          syncCurrentInputs();
          validateStructuredFields();
          showSaveBadge(true);
        });
        inp.addEventListener("change", () => {
          syncCurrentInputs();
          validateStructuredFields();
          showSaveBadge(true);
        });
      });
    }
  }

  function draw() {
    stopListening();
    showError("");
    const q = Q[qi];
    if (!q) return;
    const isSingle = Boolean(q.single);
    el("qcount").textContent = (language === "he" ? "שאלה " : language === "en" ? "Question " : "السؤال ") + (qi + 1) + " / " + Q.length;
    el("qbar").style.width = (((qi + 1) * 100) / Q.length) + "%";
    const badge = el("qmodeBadge");
    badge.textContent = isSingle ? T("single") : T("multiple");
    badge.className = "q-mode-badge" + (isSingle ? " single" : "");
    el("qtext").textContent = t(q.t);

    const picked = choicesAt(qi);
    const choicesRoot = el("qchoices");
    choicesRoot.replaceChildren();
    for (const [key, label] of q.o) {
      const b = document.createElement("button");
      b.type = "button";
      const on = picked.includes(key);
      b.className = "pick" + (on ? " selected" : "");
      b.setAttribute("aria-pressed", String(on));
      b.innerHTML = `<span>${t(label)}</span><span class="pick-mark">${on ? "✓" : isSingle ? "○" : "+"}</span>`;
      b.addEventListener("click", () => {
        syncCurrentInputs();
        const cur = choicesAt(qi);
        if (isSingle) {
          answers[qi] = cur.includes(key) ? [] : [key];
        } else {
          answers[qi] = cur.includes(key) ? cur.filter(k => k !== key) : [...cur, key];
        }
        saveState();
        draw();
        showSaveBadge(true);
      });
      choicesRoot.appendChild(b);
    }

    const extra = el("pm-smart-extras");
    extra.replaceChildren();

    const lbl = document.createElement("label");
    lbl.className = "pm-lbl";
    lbl.htmlFor = "pm-question-note";
    lbl.textContent = T("noteLabel");

    const area = document.createElement("textarea");
    area.id = "pm-question-note";
    area.placeholder = T("notePlaceholder");
    area.value = notesByKey[q.k] || "";
    area.addEventListener("input", () => {
      syncCurrentInputs();
      showError("");
      showSaveBadge(true);
    });

    const toolbar = document.createElement("div");
    toolbar.className = "pm-input-toolbar";

    const mic = document.createElement("button");
    mic.type = "button";
    mic.id = "pm-voice-btn";
    mic.className = "pm-voice";
    mic.textContent = T("micStart");
    mic.setAttribute("aria-pressed", "false");
    mic.addEventListener("click", voiceClick);

    const saveInd = document.createElement("span");
    saveInd.id = "pm-save-indicator";
    saveInd.className = "pm-save-badge";
    saveInd.setAttribute("aria-live", "polite");
    saveInd.textContent = accountState === "signed" ? AT(syncState) : T("savedIdle");

    toolbar.append(mic, saveInd);

    const status = document.createElement("div");
    status.id = "pm-voice-status";
    status.className = "pm-status";
    status.setAttribute("role", "status");

    const priv = document.createElement("p");
    priv.className = "pm-privacy-note";
    priv.textContent = T("micPrivacy");

    extra.append(lbl, area, toolbar, status, priv);
    buildExtraInputsForQuestion(extra, q.k);

    const prevBtn = el("qprev");
    prevBtn.textContent = T("prev");
    prevBtn.style.visibility = qi === 0 ? "hidden" : "visible";
    prevBtn.disabled = qi === 0;

    const backSumBtn = el("qBackSummary");
    backSumBtn.textContent = T("backToSummary");
    backSumBtn.hidden = !returnToSummary;
    backSumBtn.onclick = () => {
      syncCurrentInputs();
      if (!validateStructuredFields()) return;
      returnToSummary = false;
      go("summary");
    };

    el("qnext").textContent = qi === Q.length - 1 ? T("toSummary") : T("next");
  }

  function previous() {
    syncCurrentInputs();
    stopListening();
    if (qi > 0) {
      qi -= 1;
      saveState();
      draw();
    }
  }

  function next() {
    syncCurrentInputs();
    stopListening();
    if (!validateStructuredFields()) return;
    const q = Q[qi];
    const hasChoices = choicesAt(qi).length > 0;
    const hasNote = Boolean((notesByKey[q.k] || "").trim());
    // Academic question (last question) is always optional even if empty!
    if (q.k !== "academics" && !hasChoices && !hasNote) {
      showError(T("errSelectOne"));
      return;
    }
    if (qi < Q.length - 1) {
      qi += 1;
      try { history.pushState({ screen: "questions", q: qi }, "", "#q" + (qi + 1)); } catch (_) {}
      saveState();
      draw();
    } else {
      returnToSummary = false;
      saveState();
      go("summary");
    }
  }

  // --- PERSONAL SUMMARY SCREEN ---
  function optionLabel(qKey, optKey) {
    const q = Q.find(x => x.k === qKey);
    const opt = q?.o.find(([k]) => k === optKey);
    return opt ? t(opt[1]) : optKey;
  }

  function renderSummary() {
    const root = el("summaryContainer");
    if (!root) return;
    const esc = (s) => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    const jumpToQ = (idx) => {
      qi = idx;
      returnToSummary = true;
      go("questions");
      draw();
    };
    const tagList = (qIdx) => {
      const q = Q[qIdx];
      const arr = choicesAt(qIdx);
      if (!arr.length) return `<span style="color:#9cc2b3">${esc(T("sumEmpty"))}</span>`;
      return `<div class="pm-sum-tags">${arr.map(k => `<span class="pm-tag">${esc(optionLabel(q.k, k))}</span>`).join("")}</div>`;
    };

    const noteEntries = Q.map((q, idx) => ({ idx, title: t(q.t), note: (notesByKey[q.k] || "").trim() })).filter(x => x.note);
    const regs = T("regions");
    const unitLabel = (val) => (T("unitOpts")[val] || val);

    root.innerHTML = `
      <div class="pm-summary-grid">
        <div class="pm-sum-card">
          <div class="pm-sum-head">
            <h3>1. ${esc(T("sumInterests"))}</h3>
            <button type="button" class="pm-sum-edit" data-jump="0">${esc(T("editBtn"))}</button>
          </div>
          <div class="pm-sum-row"><b>${esc(t(Q[0].t))}</b>${tagList(0)}</div>
          <div class="pm-sum-row"><b>${esc(t(Q[1].t))}</b>${tagList(1)}</div>
          <div class="pm-sum-row"><b>${esc(t(Q[2].t))}</b>${tagList(2)}</div>
          <div class="pm-sum-row"><b>${esc(t(Q[3].t))}</b>${tagList(3)}</div>
          <div class="pm-sum-row"><b>${esc(t(Q[4].t))}</b>${tagList(4)}</div>
          <div class="pm-sum-row"><b>${esc(t(Q[5].t))}</b>${tagList(5)}</div>
        </div>

        <div class="pm-sum-card">
          <div class="pm-sum-head">
            <h3>2. ${esc(T("sumPrefs"))}</h3>
            <button type="button" class="pm-sum-edit" data-jump="6">${esc(T("editBtn"))}</button>
          </div>
          <div class="pm-sum-row"><b>${esc(t(Q[6].t))}</b>${tagList(6)}</div>
          <div class="pm-sum-row"><b>${esc(t(Q[7].t))}</b>${tagList(7)}
            ${profile.yearlyBudget ? `<div style="margin-top:6px">${esc(T("yearlyBudget"))}: <strong>${Number(profile.yearlyBudget).toLocaleString("en-US")} ₪</strong></div>` : ""}
          </div>
          <div class="pm-sum-row"><b>${esc(t(Q[8].t))}</b>${tagList(8)}
            <div style="margin-top:6px">${esc(T("regionLabel"))}: <strong>${esc(regs[profile.region] || regs.all)}</strong></div>
            ${profile.constraints ? `<div>${esc(T("constraintsLabel"))}: <strong>${esc(profile.constraints)}</strong></div>` : ""}
          </div>
        </div>

        <div class="pm-sum-card">
          <div class="pm-sum-head">
            <h3>3. ${esc(T("sumNotes"))}</h3>
            <button type="button" class="pm-sum-edit" data-jump="${noteEntries[0]?.idx ?? 0}">${esc(T("editBtn"))}</button>
          </div>
          ${noteEntries.length ? noteEntries.map(n => `
            <div class="pm-sum-row">
              <b>${esc(n.title)} <button type="button" class="pm-sum-edit" style="padding:2px 8px;margin-inline-start:6px" data-jump="${n.idx}">${esc(T("editBtn"))}</button></b>
              <div>${esc(n.note)}</div>
            </div>
          `).join("") : `<p style="color:#9cc2b3">${esc(T("sumEmpty"))}</p>`}
        </div>

        <div class="pm-sum-card">
          <div class="pm-sum-head">
            <h3>4. ${esc(T("sumAcad"))}</h3>
            <button type="button" class="pm-sum-edit" data-jump="9">${esc(T("editBtn"))}</button>
          </div>
          <div class="pm-sum-row"><b>${esc(t(Q[9].t))}</b>${tagList(9)}</div>
          <div class="pm-sum-row">
            <b>${esc(T("psycho"))}</b>
            <div>${profile.psychometric ? esc(profile.psychometric) : esc(T("sumEmpty"))}</div>
          </div>
          <div class="pm-sum-row">
            <b>${esc(T("bagrut"))}</b>
            <div>${profile.bagrut ? esc(profile.bagrut) : esc(T("sumEmpty"))}</div>
          </div>
          <div class="pm-sum-row">
            <b>${esc(T("mathUnits"))} / ${esc(T("engUnits"))}</b>
            <div>${esc(unitLabel(profile.mathUnits))}${profile.mathGrade ? ` (${esc(profile.mathGrade)})` : ""} · ${esc(unitLabel(profile.engUnits))}${profile.engGrade ? ` (${esc(profile.engGrade)})` : ""}</div>
          </div>
          ${profile.extraGrades ? `<div class="pm-sum-row"><b>${esc(T("extraGrades"))}</b><div>${esc(profile.extraGrades)}</div></div>` : ""}
        </div>
      </div>
      <div class="actions">
        <button type="button" class="button outline" id="sumBackBtn">${esc(T("backQuestionsBtn"))}</button>
        <button type="button" class="button primary" id="sumConfirmBtn">${esc(T("confirmBtn"))}</button>
      </div>
    `;

    root.querySelectorAll("[data-jump]").forEach(btn => {
      btn.addEventListener("click", () => jumpToQ(Number(btn.dataset.jump)));
    });
    root.querySelector("#sumBackBtn").addEventListener("click", () => {
      returnToSummary = false;
      go("questions");
      draw();
    });
    root.querySelector("#sumConfirmBtn").addEventListener("click", () => {
      returnToSummary = false;
      go("recommendations");
    });
  }
  window.renderSummary = renderSummary;

  // --- SMART RECOMMENDATION ENGINE ---
  const MAJOR_PROFILES = {
    cs: {
      weights: { tech: 4, cs_subj: 4, math: 3, logic: 3, formulas: 2, projects: 2, hitech: 3, salary: 2, numbers: 2, detail: 1 },
      keywords: ["תכנות", "קוד", "מחשב", "הייטק", "אלגוריתם", "תוכנה", "برمج", "حاسوب", "كود", "هايتك", "coding", "software", "programming", "computer", "ai"],
      mathImportant: true,
      workHeavy: true,
      centerJobBias: true
    },
    data: {
      weights: { numbers: 4, math: 4, tech: 3, cs_subj: 2, logic: 3, formulas: 3, projects: 2, hitech: 2, corp_env: 2, salary: 2, detail: 2, depth: 2 },
      keywords: ["נתונים", "דאטה", "סטטיסטיקה", "אנליזה", "בינה", "بيانات", "إحصاء", "تحليل", "data", "analytics", "statistics", "machine learning"],
      mathImportant: true,
      workHeavy: true,
      centerJobBias: true
    },
    psych: {
      weights: { people: 4, society: 4, empathy: 4, research: 3, meaning: 3, school_env: 1, clinic: 2, lang: 1, depth: 3 },
      keywords: ["פסיכולוג", "נפש", "טיפול", "התנהגות", "רגש", "מחקר", "نفس", "سلوك", "علاج", "psych", "behavior", "therapy"],
      longPathForClinical: true
    },
    nursing: {
      weights: { people: 4, science: 4, bio: 3, empathy: 3, hands: 3, clinical: 4, clinic: 4, meaning: 4, salary: 1 },
      keywords: ["סיעוד", "רפואה", "בית חולים", "מטופלים", "בריאות", "تمريض", "مستشفى", "مرضى", "صحة", "nursing", "nurse", "hospital", "health", "clinical"],
      fourYearClinical: true,
      shiftWork: true
    },
    design: {
      weights: { creative: 4, art: 4, visual: 4, studio: 4, studio_env: 4, projects: 2, flexibility: 3, hitech: 1 },
      keywords: ["עיצוב", "גרפי", "איור", "ux", "ui", "סטודיו", "אמנות", "מיתוג", "تصميم", "رسم", "فنون", "ستوديو", "design", "visual", "branding", "art"],
      portfolioRequired: true,
      fourYearStudio: true
    },
    business: {
      weights: { business: 4, econ: 4, numbers: 2, lead: 3, growth: 4, corp_env: 4, salary: 3, people: 2, projects: 2 },
      keywords: ["ניהול", "עסקים", "שיווק", "כלכלה", "מימון", "יזמות", "إدارة", "أعمال", "تسويق", "اقتصاد", "مالية", "business", "marketing", "finance", "management"],
      workFriendly: true
    },
    biology: {
      weights: { science: 4, bio: 4, hands: 3, clinical: 2, lab_env: 4, research: 3, depth: 3, detail: 2 },
      keywords: ["ביולוגיה", "מעבדה", "גנטיקה", "ביוטק", "טבע", "כימיה", "أحياء", "مختبر", "جينات", "بيولوجيا", "biology", "genetics", "lab", "biotech"],
      gradForResearch: true
    },
    education: {
      weights: { education: 4, people: 3, lang: 3, empathy: 3, society: 2, school_env: 4, clinical: 2, meaning: 4, flexibility: 2 },
      keywords: ["חינוך", "הוראה", "ילדים", "בית ספר", "הדרכה", "מורה", "تربية", "تعليم", "مدارس", "معلم", "education", "teaching", "teacher", "school"],
      teachingCertNeeded: true,
      workFriendly: true
    },
    law: {
      weights: { reading: 4, society: 3, lang: 4, research: 3, detail: 3, lead: 2, corp_env: 3, salary: 3, meaning: 2 },
      keywords: ["משפטים", "חוק", "עורך דין", "בית משפט", "חוזה", "حقوق", "قانون", "محام", "قضاء", "law", "legal", "attorney", "lawyer"],
      workFriendly: true
    },
    acct: {
      weights: { numbers: 4, econ: 4, math: 2, detail: 4, formulas: 2, corp_env: 4, salary: 3, business: 3 },
      keywords: ["חשבונאות", "רואה חשבון", "מיסים", "דוחות", "מאזן", "محاسب", "تدقيق", "ضرائب", "accounting", "cpa", "audit", "tax"],
      workHeavy: true
    },
    industrial: {
      weights: { tech: 3, numbers: 4, business: 3, econ: 3, math: 3, logic: 3, projects: 4, hitech: 3, corp_env: 3, lead: 3, salary: 3 },
      keywords: ["תעשייה וניהול", "תפעול", "מערכות מידע", "פרויקטים", "הנדסה", "صناعية", "إدارة مشاريع", "تشغيل", "industrial", "operations", "systems"],
      mathImportant: true,
      fourYearClinical: true
    },
    electrical: {
      weights: { tech: 4, math: 4, logic: 4, formulas: 4, hands: 3, projects: 3, hitech: 4, lab_env: 3, salary: 4, detail: 2 },
      keywords: ["חשמל", "אלקטרוניקה", "שבבים", "פיזיקה", "חומרה", "كهرباء", "إلكترونيات", "رقائق", "فيزياء", "electrical", "electronics", "hardware", "chip"],
      mathImportant: true,
      workHeavy: true,
      fourYearClinical: true
    },
    medicine: {
      weights: { science: 4, bio: 4, people: 3, empathy: 3, hands: 4, clinical: 4, clinic: 4, meaning: 4, depth: 4, detail: 3, salary: 3 },
      keywords: ["רפואה", "רופא", "קליני", "בית חולים", "אנטומיה", "طب", "طبيب", "مستشفى", "تشريح", "medicine", "doctor", "medical", "physician"],
      longPathForClinical: true,
      workHeavy: true
    },
    social: {
      weights: { people: 4, society: 4, empathy: 4, hands: 3, clinical: 3, school_env: 2, clinic: 3, meaning: 4 },
      keywords: ["עבודה סוציאלית", "רווחה", "קהילה", "סיוע", "عمل اجتماعي", "رعاية", "مجتمع", "social work", "welfare", "community"],
      workFriendly: true
    },
    econ: {
      weights: { numbers: 4, econ: 4, math: 3, business: 3, formulas: 2, corp_env: 4, salary: 3, logic: 2 },
      keywords: ["כלכלה", "בנק", "שוק ההון", "פיננסים", "اقتصاد", "بنوك", "مالية", "economics", "finance", "banking"],
      mathImportant: true
    },
    infosys: {
      weights: { tech: 4, cs_subj: 3, numbers: 3, business: 3, projects: 4, hitech: 4, corp_env: 3, salary: 3 },
      keywords: ["מערכות מידע", "erp", "crm", "אנליסט", "نظم معلومات", "تحليل نظم", "information systems", "bi"],
      mathImportant: true,
      centerJobBias: true
    },
    sweng: {
      weights: { tech: 4, cs_subj: 4, math: 3, logic: 4, projects: 4, hitech: 4, salary: 4, detail: 2 },
      keywords: ["הנדסת תוכנה", "תכנות", "פיתוח", "קוד", "هندسة برمجيات", "تطوير", "software engineering", "coding"],
      mathImportant: true,
      workHeavy: true,
      fourYearClinical: true
    },
    biotech: {
      weights: { science: 4, bio: 4, hands: 3, clinical: 2, lab_env: 4, research: 3, tech: 2 },
      keywords: ["ביוטכנולוגיה", "פארמה", "גנטיקה", "מעבדה", "تكنولوجيا حيوية", "أدوية", "biotech", "pharma", "genetics"],
      gradForResearch: true
    },
    marketing: {
      weights: { creative: 3, business: 4, art: 2, people: 3, visual: 3, projects: 3, studio_env: 3, corp_env: 3, growth: 4 },
      keywords: ["שיווק", "דיגיטל", "תקשורת", "מיתוג", "פרסום", "تسويق", "إعلام", "إعلان", "marketing", "digital", "media"],
      workFriendly: true
    },
    civil: {
      weights: { math: 4, logic: 3, hands: 4, projects: 4, detail: 3, formulas: 3, salary: 3 },
      keywords: ["הנדסה אזרחית", "בניין", "בנייה", "תשתיות", "هندسة مدنية", "بناء", "إنشاءات", "civil engineering", "construction"],
      mathImportant: true,
      fourYearClinical: true
    },
    arch: {
      weights: { creative: 4, art: 4, visual: 4, studio: 4, studio_env: 4, projects: 3, hands: 2, detail: 2 },
      keywords: ["אדריכלות", "עיצוב פנים", "תכנון", "معمارية", "عمارة", "تصميم داخلي", "architecture", "urban"],
      portfolioRequired: true,
      longPathForClinical: true
    },
    physio: {
      weights: { science: 4, bio: 3, people: 4, hands: 4, clinical: 4, clinic: 4, meaning: 4, empathy: 3 },
      keywords: ["פיזיותרפיה", "שיקום", "ספורט", "תנועה", "علاج طبيعي", "تأهيل", "physiotherapy", "rehab", "physical therapy"],
      fourYearClinical: true
    },
    speech: {
      weights: { people: 4, lang: 4, science: 3, empathy: 4, clinical: 4, clinic: 4, school_env: 3, meaning: 4 },
      keywords: ["קלינאות תקשורת", "הפרעות בתקשורת", "שפה", "דיבור", "שמיעה", "نطق", "سمع", "تخاطب", "speech", "audiology"],
      fourYearClinical: true
    },
    pharmacy: {
      weights: { science: 4, bio: 4, detail: 4, lab_env: 3, clinic: 3, clinical: 3, salary: 3 },
      keywords: ["רוקחות", "תרופות", "כימיה", "בית מרקחת", "صيدلة", "أدوية", "كيمياء", "pharmacy", "pharma", "chemistry"],
      fourYearClinical: true
    },
    polisci: {
      weights: { society: 4, lang: 3, research: 4, reading: 3, lead: 3, people: 2, meaning: 2 },
      keywords: ["מדעי המדינה", "יחסים בינלאומיים", "פוליטיקה", "ממשל", "علوم سياسية", "دبلوماسية", "political", "diplomacy"],
      workFriendly: true
    },
    crim: {
      weights: { society: 4, people: 3, research: 3, empathy: 3, reading: 3, meaning: 3 },
      keywords: ["קרימינולוגיה", "פלילי", "שיקום", "אכיפה", "علم الجريمة", "جنائي", "criminology", "forensic"],
      workFriendly: true
    },
    food_eng: {
      weights: { science: 4, bio: 4, tech: 3, hands: 3, lab_env: 4, projects: 3, detail: 3, meaning: 2 },
      keywords: ["מזון", "פודטק", "ביוטכנולוגיה", "כימיה", "תזונה", "غذاء", "أغذية", "فودتيك", "تصنيع غذائي", "food", "foodtech", "nutrition"],
      mathImportant: true,
      fourYearClinical: true
    },
    biomed_eng: {
      weights: { tech: 4, science: 4, bio: 4, math: 3, logic: 3, projects: 4, hitech: 3, lab_env: 3, meaning: 4, salary: 3 },
      keywords: ["ביו-רפואית", "ביורפואית", "מכשור רפואי", "מדטק", "طبية حيوية", "أجهزة طبية", "biomedical", "medtech", "medical device"],
      mathImportant: true,
      workHeavy: true,
      fourYearClinical: true
    },
    materials_eng: {
      weights: { science: 4, tech: 4, math: 3, formulas: 4, hands: 3, lab_env: 4, projects: 3, hitech: 3, detail: 3, salary: 3 },
      keywords: ["חומרים", "ננו", "פולימרים", "שבבים", "כימיה", "مواد", "نانو", "بوليمرات", "رقائق", "materials", "nanotech", "polymers"],
      mathImportant: true,
      workHeavy: true,
      fourYearClinical: true
    },
    env_water_eng: {
      weights: { science: 4, tech: 3, math: 3, hands: 3, projects: 4, meaning: 4, society: 2, lab_env: 3 },
      keywords: ["סביבה", "מים", "התפלה", "אקלים", "קיימות", "بيئة", "مياه", "تحلية", "مناخ", "استدامة", "environmental", "water", "climate", "sustainability"],
      mathImportant: true,
      fourYearClinical: true
    },
    geomatics: {
      weights: { tech: 4, math: 3, logic: 3, cs_subj: 2, projects: 4, hitech: 3, detail: 3, visual: 2 },
      keywords: ["מיפוי", "גיאו", "gis", "לוויין", "רחפנים", "מדידה", "مساحة", "جيوماتيكا", "خرائط", "أقمار", "geomatics", "mapping", "spatial", "drone"],
      mathImportant: true,
      fourYearClinical: true
    },
    agritech: {
      weights: { science: 4, bio: 4, hands: 4, tech: 2, meaning: 4, lab_env: 3, projects: 3 },
      keywords: ["חקלאות", "אגרוטק", "צמח", "קרקע", "גידול", "زراعة", "أغروتيك", "نبات", "تربة", "ري", "agriculture", "agritech", "agronomy", "plant"],
      gradForResearch: true
    },
    marine_sci: {
      weights: { science: 4, bio: 4, hands: 4, research: 3, lab_env: 3, meaning: 3 },
      keywords: ["ים", "ימית", "אוקיינוס", "דגים", "אלמוגים", "بحار", "بحرية", "محيط", "استزراع", "marine", "ocean", "aquaculture"],
      gradForResearch: true
    },
    ot_therapy: {
      weights: { people: 4, science: 3, bio: 3, empathy: 4, hands: 4, clinical: 4, clinic: 4, school_env: 3, meaning: 4 },
      keywords: ["ריפוי בעיסוק", "שיקום", "התפתחות הילד", "טיפול", "علاج وظيفي", "تأهيل", "تطور الطفل", "occupational therapy", "rehab"],
      fourYearClinical: true
    },
    optometry: {
      weights: { science: 4, bio: 3, people: 3, hands: 3, detail: 4, clinical: 4, clinic: 4, formulas: 2 },
      keywords: ["אופטומטריה", "ראייה", "עיניים", "משקפיים", "עדשות", "بصريات", "أوبتومتريا", "عيون", "نظر", "optometry", "vision", "eye"],
      fourYearClinical: true
    },
    actuarial: {
      weights: { numbers: 4, math: 4, econ: 4, formulas: 4, logic: 4, detail: 4, corp_env: 4, salary: 4 },
      keywords: ["אקטואריה", "ביטוח", "סיכונים", "הסתברות", "פנסיה", "إكتواري", "تأمين", "مخاطر", "احتمالات", "actuarial", "actuary", "risk", "insurance"],
      mathImportant: true
    },
    ind_design: {
      weights: { creative: 4, art: 4, visual: 4, hands: 4, studio: 4, studio_env: 4, projects: 4, tech: 2 },
      keywords: ["עיצוב תעשייתי", "עיצוב מוצר", "אבטיפוס", "תלת מימד", "تصميم صناعي", "تصميم منتجات", "industrial design", "product design", "cad"],
      portfolioRequired: true,
      fourYearStudio: true
    },
    nlp_ling: {
      weights: { lang: 4, tech: 4, cs_subj: 4, logic: 4, research: 3, hitech: 4, reading: 3, salary: 3 },
      keywords: ["בלשנות", "nlp", "שפה", "מודלי שפה", "ai", "لسانيات", "معالجة لغة", "ذكاء اصطناعي", "linguistics", "language tech", "llm"],
      mathImportant: true,
      centerJobBias: true
    },
    aerospace_eng: {
      weights: { tech: 4, math: 4, logic: 4, formulas: 4, projects: 4, hitech: 3, salary: 4, detail: 3 },
      keywords: ["אווירונאוטיקה", "חלל", "תעופה", "לוויין", "כטבם", "طيران", "فضاء", "صاروخ", "قمر صناعي", "aerospace", "aviation", "space", "uav"],
      mathImportant: true,
      workHeavy: true,
      fourYearClinical: true
    },
    chem_eng: {
      weights: { science: 4, tech: 4, math: 4, formulas: 4, hands: 3, lab_env: 4, projects: 3, salary: 3 },
      keywords: ["הנדסה כימית", "כימיה", "ריאקטור", "תהליכים", "פארמה", "هندسة كيميائية", "كيمياء", "تفاعلات", "مصانع", "chemical engineering", "chemistry", "process"],
      mathImportant: true,
      workHeavy: true,
      fourYearClinical: true
    },
    bioinformatics: {
      weights: { tech: 4, cs_subj: 4, science: 4, bio: 4, math: 3, logic: 4, research: 3, hitech: 4, salary: 4 },
      keywords: ["ביואינפורמטיקה", "גנום", "dna", "ביולוגיה חישובית", "معلوماتية حيوية", "جينوم", "بيولوجيا حاسوبية", "bioinformatics", "genomics", "computational biology"],
      mathImportant: true
    },
    neuroscience: {
      weights: { science: 4, bio: 4, research: 4, depth: 4, logic: 3, lab_env: 3, meaning: 3 },
      keywords: ["מדעי המוח", "נוירו", "קוגניציה", "מוח", "علم الأعصاب", "دماغ", "أعصاب", "neuroscience", "brain", "neurotech"],
      gradForResearch: true
    },
    mechatronics: {
      weights: { tech: 4, math: 4, logic: 4, hands: 4, projects: 4, hitech: 3, lab_env: 3, salary: 3 },
      keywords: ["רובוטיקה", "מכונות", "מכטרוניקה", "אוטומציה", "רכב", "روبوتات", "ميكاترونيكس", "ميكانيكا", "أتمتة", "robotics", "mechatronics", "mechanical"],
      mathImportant: true,
      workHeavy: true,
      fourYearClinical: true
    },
    nutrition_sci: {
      weights: { science: 4, bio: 4, people: 4, empathy: 3, clinic: 4, clinical: 4, meaning: 4 },
      keywords: ["תזונה", "דיאטן", "אוכל", "בריאות", "تغذية", "أخصائي تغذية", "حمية", "صحة", "nutrition", "dietitian", "dietetics"],
      fourYearClinical: true
    },
    medical_lab: {
      weights: { science: 4, bio: 4, detail: 4, lab_env: 4, clinical: 3, clinic: 3, meaning: 3 },
      keywords: ["מעבדה רפואית", "המטולוגיה", "pcr", "אבחון", "בדיקות דם", "مختبر طبي", "فحوصات", "دم", "تشخيص", "medical lab", "diagnostics", "hematology"]
    },
    emergency_med: {
      weights: { science: 3, bio: 3, people: 4, hands: 4, clinical: 4, clinic: 4, meaning: 4, lead: 3 },
      keywords: ["רפואת חירום", "פראמדיק", "מדא", "טראומה", "מיון", "طب طوارئ", "باراميديك", "إسعاف", "طوارئ", "paramedic", "emergency", "ems"],
      shiftWork: true
    },
    logistics_supply: {
      weights: { business: 4, numbers: 3, projects: 4, corp_env: 4, lead: 3, econ: 3, detail: 3 },
      keywords: ["לוגיסטיקה", "שרשרת אספקה", "רכש", "שילוח", "מלאי", "لوجستيات", "سلاسل إمداد", "مشتريات", "شحن", "logistics", "supply chain", "procurement"],
      workFriendly: true
    },
    health_mgmt: {
      weights: { business: 3, people: 3, society: 3, econ: 3, corp_env: 3, clinic: 3, lead: 3, meaning: 3 },
      keywords: ["מערכות בריאות", "בריאות הציבור", "ניהול מרפאות", "בית חולים", "أنظمة صحية", "صحة عامة", "إدارة مستشفيات", "health management", "public health", "hospital admin"],
      workFriendly: true
    },
    urban_planning: {
      weights: { society: 4, visual: 3, projects: 4, research: 3, meaning: 3, detail: 2, reading: 2 },
      keywords: ["תכנון ערים", "גיאוגרפיה", "תחבורה", "קיימות", "עירוני", "تخطيط حضري", "جغرافيا", "مدن", "مواصلات", "urban planning", "geography", "city"],
      workFriendly: true
    },
    physics: {
      weights: { science: 4, math: 4, logic: 4, formulas: 4, research: 4, depth: 4, hitech: 3, lab_env: 3, salary: 3 },
      keywords: ["פיזיקה", "קוונטים", "אופטיקה", "לייזר", "שבבים", "فيزياء", "كم", "بصريات", "ليزر", "physics", "quantum", "optics", "laser"],
      mathImportant: true,
      gradForResearch: true
    },
    chemistry: {
      weights: { science: 4, formulas: 4, hands: 3, lab_env: 4, research: 4, detail: 3, depth: 3 },
      keywords: ["כימיה", "מעבדה", "מולקולות", "פארמה", "תרופות", "كيمياء", "مختبر", "تفاعلات", "أدوية", "chemistry", "organic", "analytical"],
      gradForResearch: true
    },
    mathematics: {
      weights: { math: 4, logic: 4, formulas: 4, depth: 4, numbers: 4, research: 3, hitech: 3, salary: 3 },
      keywords: ["מתמטיקה", "אלגברה", "אנליזה", "הצפנה", "משוואות", "رياضيات", "جبر", "تشفير", "معادلات", "mathematics", "math", "algebra", "cryptography"],
      mathImportant: true
    },
    statistics: {
      weights: { numbers: 4, math: 4, logic: 4, formulas: 3, cs_subj: 2, hitech: 3, corp_env: 3, salary: 3 },
      keywords: ["סטטיסטיקה", "הסתברות", "חקר ביצועים", "דאטה", "סקרים", "إحصاء", "احتمالات", "بحوث عمليات", "بيانات", "statistics", "probability", "operations research"],
      mathImportant: true
    },
    cyber_eng: {
      weights: { tech: 4, cs_subj: 4, logic: 4, math: 3, hitech: 4, projects: 4, salary: 4, detail: 3 },
      keywords: ["סייבר", "אבטחת מידע", "האקינג", "רשתות", "הצפנה", "سايبر", "أمن معلومات", "شبكات", "حماية", "cyber", "security", "infosec"],
      mathImportant: true,
      workHeavy: true,
      fourYearClinical: true
    },
    geo_earth: {
      weights: { science: 4, hands: 4, research: 3, meaning: 3, lab_env: 3, projects: 3 },
      keywords: ["גיאולוגיה", "כדור הארץ", "אקלים", "מטאורולוגיה", "סלעים", "جيولوجيا", "علوم الأرض", "مناخ", "طقس", "geology", "earth science", "climate"],
      gradForResearch: true
    },
    dental: {
      weights: { science: 4, bio: 4, hands: 4, detail: 4, clinical: 4, clinic: 4, people: 3, meaning: 3, salary: 4 },
      keywords: ["רפואת שיניים", "שיניים", "פה ולסת", "אורתודונטיה", "طب أسنان", "أسنان", "لثة", "تقويم", "dentistry", "dental", "dmd"],
      longPathForClinical: true,
      workHeavy: true
    },
    med_imaging: {
      weights: { science: 3, tech: 3, hands: 4, detail: 4, clinical: 4, clinic: 4, people: 3, meaning: 3 },
      keywords: ["דימות", "רנטגן", "mri", "ct", "אולטרסאונד", "تصوير طبي", "أشعة", "رنين", "radiography", "imaging", "xray"],
      shiftWork: true
    },
    animal_sci: {
      weights: { science: 4, bio: 4, hands: 4, empathy: 3, lab_env: 3, meaning: 4 },
      keywords: ["בעלי חיים", "וטרינריה", "חיות", "חקלאות", "علوم الحيوان", "بيطرة", "حيوانات", "animal science", "veterinary", "pre-vet"],
      gradForResearch: true
    },
    interior_design: {
      weights: { creative: 4, art: 4, visual: 4, studio: 4, studio_env: 4, projects: 4, people: 2 },
      keywords: ["עיצוב פנים", "חללים", "אדריכלות פנים", "ריהוט", "تصميم داخلي", "ديكور", "مساحات", "interior design", "spaces"],
      portfolioRequired: true,
      fourYearStudio: true
    },
    fashion_design: {
      weights: { creative: 4, art: 4, visual: 4, hands: 4, studio: 4, studio_env: 4, projects: 3 },
      keywords: ["אופנה", "טקסטיל", "תפירה", "בגדים", "סטיילינג", "أزياء", "موضة", "نسيج", "خياطة", "fashion", "textile", "apparel"],
      portfolioRequired: true,
      fourYearStudio: true
    },
    film_tv: {
      weights: { creative: 4, art: 4, visual: 4, lang: 3, projects: 4, studio: 3, studio_env: 3, people: 3 },
      keywords: ["קולנוע", "טלוויזיה", "בימוי", "תסריט", "עריכת וידאו", "سينما", "تلفزيون", "إخراج", "مونتاج", "film", "cinema", "tv", "production"],
      portfolioRequired: true
    },
    music_academy: {
      weights: { creative: 4, art: 4, hands: 4, studio: 4, studio_env: 4, depth: 3, meaning: 3 },
      keywords: ["מוזיקה", "נגינה", "הלחנה", "זמרה", "הפקה מוזיקלית", "موسيقى", "عزف", "تلحين", "غناء", "music", "composition", "performance"],
      portfolioRequired: true
    },
    special_ed: {
      weights: { education: 4, people: 4, empathy: 4, society: 3, school_env: 4, meaning: 4, lang: 2 },
      keywords: ["חינוך מיוחד", "לקויות למידה", "אוטיזם", "שילוב", "تربية خاصة", "صعوبات تعلم", "توحد", "دمج", "special education", "learning disabilities"],
      teachingCertNeeded: true,
      fourYearClinical: true
    },
    sports_sci: {
      weights: { education: 3, hands: 4, bio: 3, people: 3, school_env: 3, meaning: 3, lead: 2 },
      keywords: ["חינוך גופני", "ספורט", "אימון", "וינגייט", "כושר", "تربية بدنية", "رياضة", "تدريب", "لياقة", "sports", "physical education", "fitness"],
      teachingCertNeeded: true,
      fourYearClinical: true
    },
    translation_lang: {
      weights: { lang: 4, reading: 4, creative: 2, detail: 3, flexibility: 3, society: 2 },
      keywords: ["תרגום", "שפות", "ספרות", "עריכה לשונית", "ترجمة", "لغات", "أدب", "تدقيق لغوي", "translation", "literature", "languages"],
      workFriendly: true
    },
    history_arch: {
      weights: { reading: 4, research: 4, society: 3, lang: 3, depth: 4, meaning: 2 },
      keywords: ["היסטוריה", "ארכיאולוגיה", "עתיקות", "מוזיאון", "تاريخ", "آثار", "حفريات", "متاحف", "history", "archaeology", "museums"],
      workFriendly: true
    },
    ppe_phil: {
      weights: { reading: 4, society: 4, econ: 4, research: 4, logic: 3, lead: 4, lang: 3, meaning: 3 },
      keywords: ["פכמ", "פילוסופיה", "כלכלה", "מדע המדינה", "מדיניות", "فلسفة", "اقتصاد", "سياسة", "ppe", "philosophy", "policy"],
      workFriendly: true
    },
    tourism_hosp: {
      weights: { business: 4, people: 4, lang: 3, lead: 3, corp_env: 3, flexibility: 3 },
      keywords: ["תיירות", "מלונאות", "תעופה", "אירועים", "سياحة", "فندقة", "طيران", "فعاليات", "tourism", "hospitality", "hotel"],
      workFriendly: true
    },
    behavioral_sci: {
      weights: { people: 4, society: 4, empathy: 3, research: 3, business: 2, corp_env: 2, meaning: 3 },
      keywords: ["מדעי ההתנהגות", "משאבי אנוש", "סוציולוגיה", "פסיכולוגיה", "علوم سلوكية", "موارد بشرية", "علم اجتماع", "behavioral", "hr"],
      workFriendly: true
    },
    hr_mgmt: {
      weights: { people: 4, business: 4, corp_env: 4, lead: 3, empathy: 3, society: 2, growth: 3 },
      keywords: ["משאבי אנוש", "גיוס", "hr", "ניהול עובדים", "פיתוח ארגוני", "موارد بشرية", "توظيف", "تطوير تنظيمي", "human resources", "talent", "recruiting"],
      workFriendly: true
    },
    human_services: {
      weights: { people: 4, empathy: 4, society: 4, business: 2, corp_env: 2, meaning: 4 },
      keywords: ["שירותי אנוש", "שירות", "רווחה", "משאבי אנוש", "קהל", "خدمات إنسانية", "خدمة", "موارد بشرية", "human services", "client care"],
      workFriendly: true
    },
    labor_studies: {
      weights: { society: 4, business: 3, econ: 3, research: 3, corp_env: 3, people: 3, reading: 3 },
      keywords: ["לימודי עבודה", "יחסי עבודה", "שוק העבודה", "משאבי אנוש", "ועדים", "دراسات العمل", "علاقات عمل", "موارد بشرية", "labor studies", "industrial relations"],
      workFriendly: true
    },
    public_admin: {
      weights: { society: 4, business: 3, lead: 3, econ: 3, corp_env: 3, meaning: 3, reading: 3 },
      keywords: ["מינהל ציבורי", "מדיניות ציבורית", "עירייה", "ממשל", "ניהול", "إدارة عامة", "سياسات عامة", "بلديات", "public administration", "policy"],
      workFriendly: true
    },
    edu_counseling: {
      weights: { education: 4, people: 4, empathy: 4, society: 3, school_env: 4, meaning: 4, lang: 2 },
      keywords: ["ייעוץ חינוכי", "התפתחות האדם", "הנחיה", "ליווי", "توجيه تربوي", "استشارة تربوية", "تنمية الإنسان", "educational counseling", "career guidance"],
      longPathForClinical: true,
      workFriendly: true
    },
    early_childhood: {
      weights: { education: 4, people: 4, empathy: 4, hands: 3, school_env: 4, meaning: 4 },
      keywords: ["גיל רך", "גן ילדים", "גננת", "ילדים", "طفولة مبكرة", "روضة", "أطفال", "early childhood", "kindergarten", "preschool"],
      teachingCertNeeded: true,
      fourYearClinical: true
    },
    landscape_arch: {
      weights: { creative: 4, visual: 4, studio: 4, studio_env: 3, projects: 4, hands: 3, meaning: 3 },
      keywords: ["אדריכלות נוף", "גנים", "פארקים", "צמחייה", "סביבה", "مناظر طبيعية", "حدائق", "تنسيق", "landscape architecture", "parks"],
      portfolioRequired: true,
      fourYearStudio: true
    },
    journalism_comm: {
      weights: { lang: 4, reading: 4, creative: 3, people: 3, society: 4, projects: 3 },
      keywords: ["תקשורת", "עיתונאות", "דוברות", "יחסי ציבור", "חדשות", "إعلام", "صحافة", "علاقات عامة", "أخبار", "journalism", "media", "pr"],
      workFriendly: true
    },
    tech_mgmt: {
      weights: { tech: 4, business: 4, numbers: 3, projects: 4, hitech: 4, corp_env: 4, lead: 3, salary: 3 },
      keywords: ["ניהול טכנולוגיה", "ניהול מוצר", "הייטק", "יזמות", "טכנולוגי", "إدارة التكنولوجيا", "إدارة منتج", "ابتكار", "technology management", "product manager"],
      workFriendly: true
    },
    animation_games: {
      weights: { creative: 4, art: 4, visual: 4, tech: 3, studio: 4, studio_env: 4, projects: 4 },
      keywords: ["אנימציה", "משחקים", "תלת מימד", "גיימינג", "ציור", "رسوم متحركة", "ألعاب", "تصميم ألعاب", "animation", "game design", "3d"],
      portfolioRequired: true,
      fourYearStudio: true
    },
    photography_media: {
      weights: { creative: 4, art: 4, visual: 4, hands: 3, studio: 4, studio_env: 4, projects: 3 },
      keywords: ["צילום", "מצלמה", "תיעוד", "סטודיו", "אמנות חזותית", "تصوير", "فوتوغرافي", "كاميرا", "photography", "visual media"],
      portfolioRequired: true,
      fourYearStudio: true
    },
    fine_arts: {
      weights: { creative: 4, art: 4, visual: 4, hands: 4, studio: 4, studio_env: 4, depth: 3, meaning: 3 },
      keywords: ["אמנות", "ציור", "פיסול", "גלריה", "מוזיאון", "فنون", "رسم", "نحت", "معارض", "fine arts", "painting", "sculpture"],
      portfolioRequired: true,
      fourYearStudio: true
    },
    theater_acting: {
      weights: { creative: 4, art: 4, people: 3, lang: 3, studio: 4, studio_env: 3, empathy: 3 },
      keywords: ["תיאטרון", "משחק", "במה", "דרמה", "בימוי", "مسرح", "تمثيل", "دراما", "إخراج", "theater", "acting", "drama"],
      portfolioRequired: true
    },
    middle_east_studies: {
      weights: { reading: 4, society: 4, research: 4, lang: 4, depth: 3, meaning: 2 },
      keywords: ["מזרח תיכון", "אסלאם", "ערבית", "היסטוריה", "מדיניות", "شرق أوسط", "إسلام", "تاريخ", "middle east", "islamic studies"],
      workFriendly: true
    },
    youth_informal_ed: {
      weights: { education: 4, people: 4, empathy: 4, society: 4, lead: 3, meaning: 4 },
      keywords: ["חינוך בלתי פורמלי", "נוער", "קידום נוער", "מתנס", "קהילה", "شبيبة", "تربية لامنهجية", "مجتمع", "informal education", "youth work"],
      workFriendly: true
    },
    data_analytics: {
      weights: { numbers: 4, tech: 3, business: 4, logic: 3, cs_subj: 2, corp_env: 4, hitech: 4, detail: 3, salary: 3 },
      keywords: ["דאטה אנליסט", "אנליטיקת נתונים", "data analysis", "data analyst", "bi", "sql", "tableau", "power bi", "تحليل البيانات", "محلل بيانات", "ذكاء أعمال"],
      workFriendly: true
    },
    comp_eng: {
      weights: { tech: 4, cs_subj: 4, math: 4, logic: 4, formulas: 3, hands: 3, projects: 4, hitech: 4, salary: 4 },
      keywords: ["הנדסת מחשבים", "שבבים", "חומרה", "מעבדים", "תוכנה", "هندسة الحاسوب", "رقائق", "معالجات", "computer engineering", "hardware", "vlsi"],
      mathImportant: true,
      workHeavy: true,
      fourYearClinical: true
    },
    biochem_eng: {
      weights: { science: 4, bio: 4, tech: 4, math: 3, formulas: 3, lab_env: 4, projects: 3, salary: 3 },
      keywords: ["הנדסה ביוכימית", "ביוכימיה", "פארמה", "תסיסה", "بיוטק", "هندسة بيوكيميائية", "كيمياء حيوية", "أدوية", "biochemical engineering", "bioprocess"],
      mathImportant: true,
      workHeavy: true,
      fourYearClinical: true
    },
    med_sciences: {
      weights: { science: 4, bio: 4, research: 4, depth: 4, lab_env: 4, clinical: 2, meaning: 3 },
      keywords: ["מדעי הרפואה", "רפואה", "מחקר רפואי", "אנטומיה", "גנטיקה", "علوم طبية", "أبحاث طبية", "تشريح", "medical sciences", "pre-med", "biomedical research"],
      gradForResearch: true
    },
    sci_tech_ed: {
      weights: { education: 4, science: 4, tech: 3, math: 3, people: 3, school_env: 4, meaning: 4 },
      keywords: ["חינוך למדע וטכנולוגיה", "הוראת מדעים", "מורה למתמטיקה", "edtech", "تربية للعلوم", "تدريس علوم", "تكنولوجيا تعليمية", "science education", "stem teaching"],
      teachingCertNeeded: true,
      fourYearClinical: true
    },
    sustainability: {
      weights: { society: 4, science: 3, econ: 3, projects: 4, meaning: 4, corp_env: 3, lead: 2 },
      keywords: ["קיימות", "סביבה", "אקלים", "esg", "אנרגיה ירוקה", "استدامة", "مناخ", "بيئة", "طاقة خضراء", "sustainability", "climate", "esg"],
      workFriendly: true
    },
    entrepreneurship: {
      weights: { business: 4, lead: 4, creative: 3, growth: 4, projects: 4, corp_env: 3, hitech: 3, salary: 3 },
      keywords: ["יזמות", "סטארטאפ", "חדשנות", "הקמת עסק", "ריادة أعمال", "ابتكار", "شركات ناشئة", "entrepreneurship", "startup", "venture"],
      workFriendly: true
    },
    med_chemistry: {
      weights: { science: 4, bio: 3, formulas: 4, detail: 4, lab_env: 4, research: 4, depth: 3 },
      keywords: ["כימיה תרופתית", "תרופות", "פארמה", "מולקולות", "מעבדה", "كيمياء دوائية", "أدوية", "جزيئات", "medicinal chemistry", "pharma", "drug discovery"],
      gradForResearch: true
    },
    info_science: {
      weights: { tech: 4, cs_subj: 3, logic: 3, projects: 4, hitech: 4, detail: 3, corp_env: 3 },
      keywords: ["מדעי המידע", "web", "ai", "אחזור מידע", "ניהול ידע", "علم المعلومات", "ذكاء اصطناعي", "ويب", "information science", "web tech"],
      workFriendly: true
    },
    cognitive_sci: {
      weights: { science: 3, research: 4, logic: 4, depth: 4, people: 3, tech: 3, reading: 3 },
      keywords: ["קוגניציה", "מדעי המוח", "בינה מלאכותית", "חשיבה", "שפה", "إدراك", "علوم إدراكية", "دماغ", "cognitive science", "cognition", "ux research"],
      gradForResearch: true
    },
    east_asian: {
      weights: { lang: 4, society: 4, reading: 3, business: 2, flexibility: 3, research: 3 },
      keywords: ["מזרח אסיה", "סין", "יפן", "קוריאה", "סינית", "יפנית", "شرق آسيا", "الصين", "اليابان", "كوريا", "east asia", "china", "japan"],
      workFriendly: true
    },
    philosophy: {
      weights: { reading: 4, logic: 4, research: 4, depth: 4, society: 3, lang: 3, meaning: 3 },
      keywords: ["פילוסופיה", "אתיקה", "לוגיקה", "מוסר", "מחשבה", "فلسفة", "أخلاقيات", "منطق", "philosophy", "ethics", "logic"],
      workFriendly: true
    },
    sociology: {
      weights: { society: 4, people: 4, reading: 4, research: 4, empathy: 3, meaning: 3 },
      keywords: ["סוציולוגיה", "אנתרופולוגיה", "חברה", "קהילה", "תרבות", "علم اجتماع", "أنثروبولوجيا", "مجتمع", "sociology", "anthropology", "social research"],
      workFriendly: true
    },
    multidisciplinary_ba: {
      weights: { society: 3, business: 3, people: 3, flexibility: 4, reading: 3, projects: 2 },
      keywords: ["רב תחומי", "רב-תחומי", "כללי", "שילוב", "متعدد التخصصات", "مسار مرن", "multidisciplinary", "liberal arts", "general ba"],
      workFriendly: true
    },
    art_history: {
      weights: { art: 4, creative: 3, reading: 4, visual: 4, research: 3, depth: 3 },
      keywords: ["תולדות האמנות", "מוזיאון", "אוצרות", "גלריה", "تاريخ الفن", "متاحف", "معارض", "art history", "curation", "museum"],
      workFriendly: true
    }
  };

  function getOptionTextByToken(token) {
    for (const q of Q) {
      const found = q.o.find(([k]) => k === token);
      if (found) return t(found[1]);
    }
    return token;
  }

  const NEGATION_RE = /(?:^|[\s,.;:!?()'"״׳\-])(לא|בלי|ללא|שונא|שונאת|מתעב|מתעבת|פחות|אל|נמנע|נמנעת|لا|مش|مو|ما|بدون|غير|أكره|اكره|تجنب|not|no|don't|dont|never|hate|avoid|without|dislike)\s+(?:\S+\s+){0,2}$/i;

  function matchKeywordsWithNegation(text, keywords) {
    if (!text || !Array.isArray(keywords)) return { positive: false, negated: false };
    let positive = false;
    let negated = false;
    for (const rawKw of keywords) {
      const kw = String(rawKw || "").toLowerCase();
      if (!kw) continue;
      let idx = text.indexOf(kw);
      while (idx !== -1) {
        const prefix = text.slice(Math.max(0, idx - 32), idx);
        if (NEGATION_RE.test(prefix)) {
          negated = true;
        } else {
          positive = true;
        }
        idx = text.indexOf(kw, idx + kw.length);
      }
    }
    return { positive, negated };
  }

  const reachable = new Set(Q.flatMap(q => q.o.map(([key]) => key)));
  function analyzeMajor(m) {
    const prof = MAJOR_PROFILES[m.id];
    const picks = allPicks();
    const text = allNotesText();
    let score = 0;
    const matchedTokens = [];
    let keywordMatched = false;

    for (const tk of picks) {
      const w = prof.weights[tk];
      if (w) {
        score += w;
        matchedTokens.push(tk);
      }
    }
    matchedTokens.sort((a,b) => prof.weights[b] - prof.weights[a]);
    const kwMatch = matchKeywordsWithNegation(text, prof.keywords);
    if (kwMatch.positive) {
      score += 4;
      keywordMatched = true;
    }

    const dur = choicesAt(6)[0] || "";
    const budgetPicks = choicesAt(7);
    const locPicks = choicesAt(8);
    const challenges = [];
    const checks = [];

    if (kwMatch.negated && !kwMatch.positive) {
      challenges.push({
        he: `בהערות שלך ציינת הסתייגות מתחומי ${m.name.he}.`,
        ar: `في ملاحظاتك أشرتَ إلى عدم تفضيل مجال ${m.name.ar}.`,
        en: `Your written notes indicated a preference against ${m.name.en}.`
      });
    }

    // Duration impact
    if (dur === "short3") {
      if (m.years > 3.5) {
        score -= 3;
        challenges.push({
          he: `בחרת מסלול של כ־3 שנים, אך התואר ב${m.name.he} אורך כ־${m.years} שנים.`,
          ar: `اخترت مسار 3 سنوات تقريبًا، لكن مدة ${m.name.ar} نحو ${m.years} سنوات.`,
          en: `You preferred ~3 years, while ${m.name.en} typically takes ~${m.years} years.`
        });
      }
      if (prof.longPathForClinical || prof.gradForResearch) {
        challenges.push({
          he: `התואר הראשון הוא 3 שנים, אך עבודה קלינית/מחקר עצמאי דורשת גם תואר שני.`,
          ar: `اللقب الأول 3 سنوات، لكن العلاج/البحث المستقل يتطلب لقبًا ثانيًا إضافيًا.`,
          en: `The BA/BSc is 3 years, yet clinical practice or independent research requires a Master's.`
        });
      }
    } else if (dur === "long_grad" && (prof.longPathForClinical || prof.gradForResearch)) {
      score += 2;
    } else if (dur === "four4" && m.years >= 4) {
      score += 2;
    }

    // Budget & work constraints
    if (budgetPicks.includes("must_work")) {
      if (prof.workHeavy) {
        score -= 2;
        challenges.push({
          he: "התוכנית עמוסה במיוחד בשנה א׳–ב׳ — שילוב עבודה בהיקף גבוה עלול להכביד.",
          ar: "الدراسة مكثفة جدًا في السنة الأولى والثانية — قد يصعب العمل لساعات طويلة بالتوازي.",
          en: "Heavy Year 1–2 workload can make significant part-time work difficult."
        });
      } else if (prof.workFriendly) {
        score += 1;
      }
    }
    if (budgetPicks.includes("funded") && m.id === "design") {
      checks.push({
        he: "חומרים, הדפסות וציוד סטודיו בתקשורת חזותית מוסיפים עלויות מעבר לשכר הלימוד.",
        ar: "مواد الستوديو والطباعة والتجهيزات تضيف مصاريف فوق القسط السنوي.",
        en: "Studio supplies, printing and hardware add expenses beyond base tuition."
      });
    }
    if (profile.yearlyBudget && Number(profile.yearlyBudget) > 0 && Number(profile.yearlyBudget) < 16000) {
      checks.push({
        he: `הגדרת תקציב של ${Number(profile.yearlyBudget).toLocaleString("en-US")} ₪/שנה — חשוב לבחור מוסד מתוקצב ולבדוק מלגות.`,
        ar: `ميزانيتك المعلنة ${Number(profile.yearlyBudget).toLocaleString("en-US")} ₪/سنة — ركّز على المؤسسات المموّلة والمنح.`,
        en: `Your stated budget is ₪${Number(profile.yearlyBudget).toLocaleString("en-US")}/yr — prioritize publicly funded institutions & scholarships.`
      });
    }

    // Shift work / personal constraints
    if (prof.shiftWork && /משמרות|לילה|שבת|مناوب|ليل|shift|night/.test(text)) {
      score -= 3;
      challenges.push({
        he: "ציינת מגבלה לגבי משמרות/שעות — בסיעוד העבודה הקלינית והתורנויות כוללות לעיתים משמרות.",
        ar: "ذكرت قيدًا حول المناوبات — التمريض يتطلب غالبًا مناوبات وساعات غير تقليدية.",
        en: "You noted shift constraints — nursing placements and hospital roles often involve shifts."
      });
    }

    // Region & job geography
    if (locPicks.includes("near_home") && prof.centerJobBias && (profile.region === "north" || profile.region === "south")) {
      challenges.push({
        he: "רבים מתפקידי ההייטק/דאטה מרוכזים במרכז (או בעבודה היברידית) — חשוב לבדוק זמינות משרות באזורך.",
        ar: "كثير من وظائف الهايتك والبيانات تتركز في المركز (أو بنظام هجين) — افحص فرص منطقتك.",
        en: "Many tech/data roles cluster in central Israel (or hybrid) — verify local or remote job availability."
      });
    }

    // Academic checks (STRICTLY separated from fit!)
    const mu = profile.mathUnits;
    if (prof.mathImportant) {
      if (mu === "3") {
        challenges.push({
          he: "במסלולים טכנולוגיים/כמותיים נדרשות לרוב 4–5 יח\"ל מתמטיקה (או מכינה ייעודית).",
          ar: "تتطلب المسارات التقنية والكمّية غالبًا 4–5 وحدات رياضيات (أو سنة تحضيرية).",
          en: "Tech/data programs usually require 4–5 math units (or a math prep track)."
        });
      } else if (mu === "5") {
        score += 1;
      }
      checks.push({
        he: "בדוק/י סף מתמטיקה (4/5 יח\"ל) וציון סכם/פסיכומטרי מדויק במחשבון הקבלה של כל מוסד.",
        ar: "تحقّق من شرط وحدات الرياضيات (4/5) وعلامة القبول في حاسبة كل مؤسسة.",
        en: "Verify exact 4/5-unit math thresholds and composite cutoffs on each institution's calculator."
      });
    }
    if (prof.portfolioRequired) {
      checks.push({
        he: "נדרשים לרוב תרגילי מיון, תיק עבודות וראיון — הקבלה אינה רק לפי ציונים.",
        ar: "غالبًا يُطلب ملف أعمال وتمارين قبول ومقابلة — القبول لا يعتمد على العلامات وحدها.",
        en: "Selection tasks, portfolio review and interviews are usually required beyond grades."
      });
    }
    if (prof.teachingCertNeeded) {
      checks.push({
        he: "וודא/י האם המסלול כולל תעודת הוראה והתמחות (סטאז׳) לצורך רישיון הוראה.",
        ar: "تأكّد هل يتضمن المسار شهادة تدريس وسنة تطبيق (ستاج) للحصول على رخصة التدريس.",
        en: "Check whether the track includes a teaching certificate & practicum required for licensing."
      });
    }
    if (m.id === "nursing") {
      checks.push({
        he: "בדוק/י דרישות שפה (עברית/יע״ל ואנגלית), הכשרות קליניות ובחינת הרישוי הממשלתית.",
        ar: "افحص شروط اللغة (العبرية/يعيل والإنجليزية)، التدريب السريري وامتحان الترخيص الحكومي.",
        en: "Confirm language thresholds, clinical placements and the national nursing licensing exam."
      });
    }
    if (m.id === "psych") {
      checks.push({
        he: "תואר ראשון בפסיכולוגיה אינו מסמיך לטיפול — בדוק/י מה נדרש להמשך לתואר שני.",
        ar: "اللقب الأول لا يؤهّل للعلاج النفسي — تحقّق من شروط القبول للّقب الثاني.",
        en: "A BA alone does not license clinical therapy — check Master's admission competition."
      });
    }
    if (!checks.length) {
      checks.push({
        he: "השווה סילבוס, תנאי קבלה רשמיים ושפת לימוד בין אוניברסיטאות ומכללות.",
        ar: "قارن الخطة الدراسية، شروط القبول الرسمية ولغة التدريس بين المؤسسات.",
        en: "Compare syllabus, official entry cutoffs and language rules across institutions."
      });
    }
    if (!challenges.length) {
      challenges.push({
        he: "בדוק/י את העומס השבועי בפועל והתאמתו לתכניות העבודה או הנסיעות שלך.",
        ar: "افحص العبء الأسبوعي الفعلي ومدى ملاءمته لخطط العمل أو المواصلات.",
        en: "Review weekly course load against your work and commuting plans."
      });
    }

    // Separate admissions status (NEVER assume eligibility!)
    let admStatus;
    const hasSomeGrades = Boolean(profile.psychometric || profile.bagrut || (mu && mu !== "unknown"));
    if (!hasSomeGrades) {
      admStatus = {
        he: "לא הוזנו ציונים — יש לבדוק תנאי קבלה רשמיים מול מחשבון המוסד.",
        ar: "لم تُدخل علامات — يجب فحص شروط القبول الرسمية عبر حاسبة المؤسسة.",
        en: "No scores entered — check official admissions criteria with each institution."
      };
    } else if (prof.mathImportant && mu === "3") {
      admStatus = {
        he: "הוזנו 3 יח\"ל מתמטיקה — בחלק מהמוסדות נדרשת השלמה ל־4–5 יח\"ל או מכינה; חובה לבדוק סף רשמי.",
        ar: "أُدخلت 3 وحدات رياضيات — بعض البرامج تتطلب 4–5 وحدات أو سنة تحضيرية؛ افحص الموقع الرسمي.",
        en: "3-unit math entered — many programs require 4–5 units or a prep track; verify official rules."
      };
    } else {
      admStatus = {
        he: "הנתונים שהזנת משמשים להתרשמות בלבד — אין אישור זכאות אוטומטי ללא בדיקת סכם רשמי במוסד.",
        ar: "المعطيات المدخلة للتقدير فقط — لا يُفترض استيفاء القبول دون فحص السخم الرسمي للمؤسسة.",
        en: "Entered grades are indicative only — final eligibility must be checked on official calculators."
      };
    }

    // Weighted overlap: compare each field to its own reachable profile.
    // Extra choices lower specificity. Constraints only adjust this evidence.

    const possible = Object.entries(prof.weights).reduce((sum,[key,w]) => sum + (reachable.has(key) ? w : 0), 0);
    const common = new Set(matchedTokens);
    const earned = [...common].reduce((sum,key) => sum + prof.weights[key], 0);
    const extra = Q.slice(0,6).reduce((sum,q,i) => sum + choicesAt(i).filter(key => !common.has(key)).length, 0);
    const overlap = earned / Math.max(1, possible + extra * 2);
    const adjustment = score - earned - (keywordMatched ? 4 : 0);
    const evidence = earned > 0 || keywordMatched;
    const rankValue = evidence ? overlap + (keywordMatched ? 0.12 : kwMatch.negated ? -0.12 : 0) + adjustment * 0.025 : 0;
    const totalSignals = Q.slice(0,6).filter((q,i) => choicesAt(i).length || notesByKey[q.k]?.trim()).length;
    return {
      ...m,
      score, rankValue,
      totalSignals,
      matchedTokens: [...new Set(matchedTokens)],
      keywordMatched,
      challenges,
      checks,
      admStatus
    };
  }

  function smartRank() {
    return majors.map(analyzeMajor).sort((a, b) => b.rankValue - a.rankValue || b.matchedTokens.length - a.matchedTokens.length || a.id.localeCompare(b.id));
  }

  window.pmSimulationInterest = id => {
    const major = majors.find(m => m.id === id);
    const token = major && analyzeMajor(major).matchedTokens[0];
    return token ? getOptionTextByToken(token) : "";
  };
  function smartReason(m) {
    const info = m.matchedTokens ? m : analyzeMajor(m);
    if (info.totalSignals < 2) {
      return T("noInfluences");
    }
    const labels = info.matchedTokens.slice(0, 3).map(getOptionTextByToken);
    if (info.keywordMatched) {
      labels.push(language === "he" ? "הערות הטקסט החופשי שלך" : language === "ar" ? "ملاحظاتك المكتوبة" : "your written notes");
    }
    if (!labels.length) return T("noInfluences");
    return labels.join(" · ");
  }

  function buildRecs() {
    const list = smartRank();
    const enoughData = list[0].totalSignals >= 2 && list.some(m => m.rankValue > 0);
    const isQualified = (m) => m.rankValue > 0 && (m.matchedTokens.length >= 2 || m.keywordMatched || m.rankValue >= 0.14);
    const qualifiedCount = list.filter(isQualified).length;
    const dynamicTopLimit = enoughData ? Math.min(6, Math.max(1, qualifiedCount)) : list.length;
    window.__pmTopMatchCount = dynamicTopLimit;

    el("reasons").textContent = enoughData ? T("recBannerEnough") : T("recBannerLow");
    const notice = el("recNotice");
    if (notice) {
      notice.hidden = enoughData;
      if (!enoughData) notice.textContent = T("recBannerLow");
    }

    const root = el("majorCards");
    root.replaceChildren();
    const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

    list.forEach((m, i) => {
      const isSel = selected.includes(m.id);
      const b = document.createElement("button");
      b.type = "button";
      b.className = "major" + (isSel ? " selected" : "");
      b.dataset.rank = String(i);
      b.dataset.score = String(m.rankValue);
      b.dataset.majorId = m.id;
      b.dataset.selected = isSel ? "1" : "0";
      b.dataset.fitQualified = (enoughData && isQualified(m)) ? "1" : "0";
      const badgeText = enoughData && isQualified(m) ? ({he:"בחירות משותפות", ar:"اختيارات متوافقة", en:"Matching choices"})[language] + " · " + m.matchedTokens.length : T("fitExplore");
      const badgeCls = "explore";
      const influences = smartReason(m);
      b.innerHTML = `
        <div class="pm-rec-top">
          <span class="pm-rec-badge ${badgeCls}">${esc(badgeText)}</span>
          ${enoughData && m.rankValue > 0 ? `<span class="pm-rec-rank">#${i + 1}</span>` : ""}
        </div>
        <h3>${m.icon} ${esc(t(m.name))}</h3>
        <div class="pm-rec-block">
          <strong>${esc(T("whyLabel"))}</strong> ${esc(t(m.study))}
          <strong>${esc(T("influencesLabel"))}</strong> ${esc(influences)}
          <strong>${esc(T("challengesLabel"))}</strong> ${esc(t(m.challenges[0]))}
          <strong>${esc(T("checkLabel"))}</strong> ${esc(t(m.checks[0]))}
          <strong>${esc(T("admLabel"))}</strong> ${esc(t(m.admStatus))}
        </div>
        <div class="pm-rec-pick">
          <span>${isSel ? esc(T("pickSelected")) : esc(T("pickSelect"))}</span>
          <span>${isSel ? "✓" : "＋"}</span>
        </div>
      `;
      b.addEventListener("click", () => {
        if (selected.includes(m.id)) selected = selected.filter(v => v !== m.id);
        else if (selected.length < 2) selected.push(m.id);
        else selected = [selected[1], m.id];
        saveState();
        buildRecs();
        progress();
      });
      root.appendChild(b);
    });
    el("chosenCount").textContent = T("chosenText")(selected.length);
    el("toDoors").disabled = selected.length !== 2;
    if (typeof window.__pmApplyMajorFilter === "function") window.__pmApplyMajorFilter();
  }

  // Wire Reset button cleanly
  const resetBtn = el("resetJourneyBtn");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      if (!confirm(T("resetConfirm"))) return;
      answers = [];
      notesByKey = {};
      profile = DEFAULT_PROFILE();
      selected = [];
      activeMajor = null;
      qi = 0;
      returnToSummary = false;
      if (accountState === "guest") { try { localStorage.removeItem(STORAGE_KEY); } catch (_) {} }
      go("questions");
      draw();
    });
  }

  window.addEventListener("popstate", (e) => {
    if (e.state && typeof e.state.q === "number" && e.state.q >= 0 && e.state.q < Q.length) {
      qi = e.state.q;
      if (typeof go === "function" && current !== "questions") go("questions", true);
      draw();
    }
  });

  // Hook into journey globals
  drawQuestion = draw;
  prevQuestion = previous;
  nextQuestion = next;
  ranked = smartRank;
  reason = smartReason;
  buildRecommendations = buildRecs;

  // Boot after Firebase auth state is known.
  void initAccounts();
})();

