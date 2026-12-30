/* ParallelMe AI — Comprehensive 8-Major Guide, Verified Israeli Institutions,
   Detailed Cost Calculator & Side-by-Side Track Comparison (v2).
   Planning example: Tel Aviv University undergraduate base, 2026/27, subject to eligibility.
   Private tuition, scholarships, living costs & dynamic cutoffs are explicitly labeled. */
(function () {
  "use strict";

  const CALC_STORAGE_KEY = "parallelme_cost_calc_v2";

  const DATA = {
    cs: {
      he: {
        about: "תואר מדעי-הנדסי הבונה בסיס מתמטי ותיאורטי חזק לצד פיתוח תוכנה, אלגוריתמים, מבני נתונים וארכיטקטורת מערכות מחשב.",
        subjects: ["מבוא למדעי המחשב ותכנות (Python / Java / C)", "מתמטיקה בדידה, אינפי ולינארית", "מבני נתונים ואלגוריתמים", "מערכות הפעלה, רשתות ומסדי נתונים", "הנדסת תוכנה, סייבר ובינה מלאכותית"],
        duration: "3–3.5 שנים לתואר ראשון (B.Sc.) במסלול מלא.",
        difficulty: "גבוהה — שנה א׳ עמוסה במתמטיקה מופשטת ותרגילי תכנות ארוכים; נדרשת התמדה ועבודה עצמית מרובה.",
        studentDay: "09:00 הרצאה באלגוריתמים והוכחות נכונות; 12:00 מעבדת תכנות ב-C/Python; 15:30 עבודה בזוגות על פרויקט מערכות הפעלה; 18:30 דיבאגינג והגשת מטלת קוד.",
        careers: ["מפתח/ת תוכנה (Backend / Frontend / Full-Stack)", "מהנדס/ת DevOps, ענן ואבטחת מידע", "מהנדס/ת QA ואוטומציה", "תפקידי AI / Machine Learning (לרוב עם רקע מתאים או תואר מתקדם)"],
        workday: "09:30 פגישת סטנד-אפ קצרה; 10:15 כתיבת פיצ׳ר ובדיקות אוטומטיות; 13:30 Code Review ותכנון ארכיטקטורה עם מנהל מוצר; 16:30 פתרון תקלות בסביבת בדיקות.",
        continuation: "תואר שני (M.Sc.) במדעי המחשב, בינה מלאכותית או סייבר, וכן התמחויות תעשייתיות במערכות מבוזרות וענן.",
        pros: ["ביקוש טכנולוגי רחב ופוטנציאל שכר גבוה", "כישורים אנליטיים ומעשיים שמאפשרים גמישות תעסוקתית ועבודה היברידית"],
        cons: ["מתמטיקה אינטנסיבית בשנה א׳–ב׳", "שוק ג׳וניורים תחרותי — התואר לבדו אינו מבטיח משרה ראשונה ללא תיק פרויקטים"],
        idealFor: "מי שנהנה מפתרון בעיות לוגיות ומורכבות, ישיבה ממושכת מול קוד, דיוק מחשבתי ולמידה טכנולוגית מתמדת.",
        skillsToBuild: "חיזוק מתמטיקה (4–5 יח״ל), אנגלית טכנית, תרגול לוגיקה ותכנות בסיסי ובניית פרויקטים עצמאיים."
      },
      ar: {
        about: "لقب علمي يجمع بين الأساس الرياضي والنظري المتين وبين تطوير البرمجيات، الخوارزميات، هياكل البيانات وبناء الأنظمة.",
        subjects: ["مقدمة في علوم الحاسوب والبرمجة (Python / Java / C)", "الرياضيات المتقطعة، التفاضل والتكامل والجبر الخطي", "هياكل البيانات والخوارزميات", "أنظمة التشغيل، الشبكات وقواعد البيانات", "هندسة البرمجيات، الأمن السيبراني والذكاء الاصطناعي"],
        duration: "3–3.5 سنوات للّقب الأول (B.Sc.) في المسار الاعتيادي.",
        difficulty: "مرتفعة — السنة الأولى مكثفة بالرياضيات المجردة وواجبات البرمجة الطويلة؛ يتطلب مثابرة وتعلّمًا ذاتيًا.",
        studentDay: "09:00 محاضرة خوارزميات وبراهين؛ 12:00 مختبر برمجة؛ 15:30 عمل ثنائي على مشروع أنظمة؛ 18:30 فحص أخطاء وتسليم مهمة برمجية.",
        careers: ["مطوّر/ة برمجيات (Backend / Frontend / Full-Stack)", "مهندس/ة DevOps وسحابة وأمن معلومات", "مهندس/ة فحص جودة وأتمتة", "أدوار ذكاء اصطناعي وتعلّم آلي مع مهارات أو لقب متقدم"],
        workday: "09:30 اجتماع فريق سريع؛ 10:15 تطوير ميزة وكتابة اختبارات؛ 13:30 مراجعة كود وتخطيط مع مدير المنتج؛ 16:30 معالجة أعطال تقنية.",
        continuation: "لقب ثانٍ (M.Sc.) في علوم الحاسوب أو الذكاء الاصطناعي أو السايبر، ومسارات تخصص في السحابة والأنظمة.",
        pros: ["طلب واسع في سوق التكنولوجيا وإمكانات دخل عالية", "مهارات تحليلية وعملية تتيح مرونة وظيفية وعملًا هجينًا"],
        cons: ["عبء رياضي مكثف في السنتين الأولى والثانية", "منافسة قوية على وظائف الخريجين الجدد — الشهادة وحدها لا تضمن الوظيفة الأولى"],
        idealFor: "من يستمتع بحلّ المسائل المنطقية المعقدة، البرمجة، الدقة الفكرية والتعلّم التقني المستمر.",
        skillsToBuild: "تقوية الرياضيات (4–5 وحدات)، الإنجليزية التقنية، ممارسة البرمجة وبناء مشاريع عملية."
      },
      en: {
        about: "A rigorous scientific degree combining mathematical foundations with software engineering, algorithms, data structures, and computer systems.",
        subjects: ["Intro to CS & Programming (Python / Java / C)", "Discrete Math, Calculus & Linear Algebra", "Data Structures & Algorithms", "Operating Systems, Networks & Databases", "Software Engineering, Security & AI"],
        duration: "3–3.5 years for a B.Sc. (full-time).",
        difficulty: "High — Year 1 is math-heavy with demanding weekly coding labs requiring persistence and self-study.",
        studentDay: "09:00 Algorithms lecture; 12:00 C/Python lab; 15:30 pair programming on OS project; 18:30 debugging and submitting weekly code.",
        careers: ["Software Engineer (Backend / Frontend / Full-Stack)", "Cloud / DevOps / Security Engineer", "QA & Test Automation Engineer", "AI / ML Engineer (often with advanced study or strong portfolio)"],
        workday: "09:30 Team standup; 10:15 feature coding & automated tests; 13:30 code review & architecture sync; 16:30 investigating staging issues.",
        continuation: "M.Sc. in Computer Science, AI, or Cybersecurity, plus industry specializations in distributed systems.",
        pros: ["Strong technical demand and competitive compensation potential", "Transferable problem-solving skills and hybrid work flexibility"],
        cons: ["Heavy theoretical math in early semesters", "Competitive entry-level market — portfolio and internships matter beyond grades"],
        idealFor: "Students who enjoy sustained logical problem-solving, coding, precision, and continuous self-learning.",
        skillsToBuild: "4–5 unit Math fluency, technical English, coding practice, and personal software projects."
      }
    },
    psych: {
      he: {
        about: "חקר מדעי של תהליכים קוגניטיביים, רגשיים, התפתחותיים וחברתיים באדם. חשוב לדעת: תואר ראשון לבדו אינו מקנה רישיון לטיפול פסיכולוגי.",
        subjects: ["מבוא לפסיכולוגיה ופסיכולוגיה קוגניטיבית", "פסיכולוגיה התפתחותית וחברתית", "פסיכופתולוגיה ופסיכוביולוגיה", "סטטיסטיקה, SPSS ושיטות מחקר ניסוייות", "קריאת מאמרים וסמינר מחקרי"],
        duration: "3 שנים לתואר ראשון (B.A.); מסלול קליני/טיפולי מחייב תואר שני (2–3 שנים) והתמחות ארוכה.",
        difficulty: "בינונית-גבוהה — היקף קריאה אקדמית גדול (כולל באנגלית), סטטיסטיקה ותחרות גבוהה על ממוצע לתואר שני.",
        studentDay: "09:30 הרצאה בפסיכולוגיה קוגניטיבית; 12:00 תרגול סטטיסטיקה וניתוח שאלונים; 15:00 סמינר מחקר וקריאת מאמרים; 17:30 התנדבות שבועית בקהילה.",
        careers: ["מחקר, סקרים ועבודה בארגוני מחקר (כעוזר/ת מחקר)", "גיוס, משאבי אנוש ופיתוח ארגוני", "הדרכה, חינוך ושירותי רווחה וקהילה", "לאחר תואר שני ורישוי: פסיכולוגיה קלינית, חינוכית, שיקומית או ארגונית"],
        workday: "לבוגרי תואר ראשון ב-HR/ארגון: 09:00 ראיונות עומק ומיון; 12:30 ניתוח מדדי עובדים ושימור; 15:30 פגישות ליווי מנהלים ותכנון סדנאות.",
        continuation: "תואר שני (M.A.) בפסיכולוגיה קלינית/חינוכית/תעסוקתית/מחקרית (קבלה תחרותית עם מתא״ם וראיונות), או ייעוץ חינוכי/עבודה סוציאלית.",
        pros: ["העמקה מרתקת בנפש האדם, התנהגות ומחקר", "אפשרויות תעסוקה בפריסה ארצית בתחום האנושי והארגוני"],
        cons: ["תואר ראשון אינו מסמיך כמטפל/ת", "קבלה לתואר שני קליני תחרותית מאוד ומצריכה ממוצע גבוה, מבחן מתא״ם והתנסות בשטח"],
        idealFor: "מי שסקרן לגבי התנהגות אנושית, נהנה מקריאה וכתיבה מחקרית, אמפתי ומוכן למסלול המשך אם ירצה טיפול.",
        skillsToBuild: "שליטה באנגלית אקדמית לקריאת מאמרים, בסיס בסטטיסטיקה, כתיבה מדעית והתנדבות חברתית."
      },
      ar: {
        about: "دراسة علمية للعمليات الإدراكية والانفعالية والنمائية والاجتماعية. ملاحظة أساسية: اللقب الأول وحده لا يؤهل لممارسة العلاج النفسي.",
        subjects: ["مقدمة في علم النفس وعلم النفس الإدراكي", "علم النفس النمائي والاجتماعي", "علم النفس المرضي والبيولوجي", "الإحصاء ومناهج البحث التجريبي", "قراءة الأبحاث وحلقة بحث"],
        duration: "3 سنوات للّقب الأول (B.A.)؛ المسار العلاجي يتطلب لقبًا ثانيًا (2–3 سنوات) وتخصصًا طويلاً.",
        difficulty: "متوسطة إلى مرتفعة — قراءة أكاديمية مكثفة بالإنجليزية، إحصاء، ومنافسة عالية على المعدل للقب الثاني.",
        studentDay: "09:30 محاضرة علم نفس إدراكي؛ 12:00 تطبيق إحصاء وتحليل بيانات؛ 15:00 قراءة أبحاث؛ 17:30 تطوع ميداني أسبوعي.",
        careers: ["مساعد/ة بحث ومراكز دراسات", "الموارد البشرية والتوظيف والتطوير التنظيمي", "أطر تربوية ومجتمعية ومساندة", "بعد اللقب الثاني والترخيص: علم نفس علاجي، تربوي أو تنظيمي"],
        workday: "لخريج لقب أول في الموارد البشرية: 09:00 مقابلات تقييم؛ 12:30 تحليل مؤشرات الموظفين؛ 15:30 جلسات توجيه وإعداد ورشات.",
        continuation: "لقب ثانٍ (M.A.) في علم النفس العلاجي/التربوي/التنظيمي/البحثي (يتطلب معدلًا عاليًا وامتحان متآم)، أو استشارة تربوية.",
        pros: ["فهم عميق لسلوك الإنسان والدوافع النفسية", "فرص عمل منتشرة في مختلف المناطق في الأطر الإنسانية والتنظيمية"],
        cons: ["اللقب الأول وحده لا يمنح رخصة علاج نفسي", "المنافسة على اللقب الثاني العلاجي شديدة وتستغرق سنوات إضافية"],
        idealFor: "من يهتم بسلوك الإنسان، يجيد القراءة والبحث، يتمتع بالتعاطف ومستعد لمسار متابعة إذا أراد العلاج.",
        skillsToBuild: "إنجليزية أكاديمية لقراءة المقالات، أساس في الإحصاء، كتابة علمية وتجربة تطوعية."
      },
      en: {
        about: "Scientific study of cognition, emotion, human development, and social behavior. Key fact: a bachelor's degree alone does not license clinical therapy.",
        subjects: ["Intro & Cognitive Psychology", "Developmental & Social Psychology", "Psychopathology & Psychobiology", "Statistics & Experimental Research Methods", "Research Seminar & Academic Literature"],
        duration: "3 years for a B.A.; clinical practice requires an M.A. (2–3 years) plus supervised internship.",
        difficulty: "Moderate-High — heavy academic reading (often English), statistics, and competitive GPA pressure for graduate admission.",
        studentDay: "09:30 Cognitive psychology lecture; 12:00 statistics lab; 15:00 research seminar & journal critique; 17:30 community volunteering.",
        careers: ["Research Assistant & Behavioral Analytics", "HR, Recruitment & Organizational Development", "Educational & Community Support Roles", "After M.A. & licensing: Clinical, Educational, or Organizational Psychologist"],
        workday: "In HR/Org roles: 09:00 candidate interviews; 12:30 employee survey analysis; 15:30 coaching managers & workshop planning.",
        continuation: "Competitive M.A. tracks (Clinical, Educational, Social, Organizational) requiring MITAM exam and interviews, or Social Work / Counseling.",
        pros: ["Deep insight into human behavior and scientific research", "Broad nationwide demand across people-focused and organizational roles"],
        cons: ["BA alone does not permit independent therapy", "Very competitive bottleneck into clinical Master's programs"],
        idealFor: "Curious observers of human behavior who enjoy research reading, empathy, and multi-stage academic planning.",
        skillsToBuild: "Academic English reading, foundational statistics, scientific writing, and community volunteering."
      }
    },
    data: {
      he: {
        about: "תחום בינתחומי המשלב סטטיסטיקה, תכנות, אלגוריתמים ולמידת מכונה כדי להפיק תובנות, תחזיות והחלטות מנתונים מורכבים.",
        subjects: ["הסתברות, סטטיסטיקה מתמטית והסקה סטטיסטית", "תכנות ב-Python / R ומבני נתונים", "בסיסי נתונים (SQL) והנדסת נתונים", "למידת מכונה (Machine Learning) וכריית נתונים", "ויזואליזציה של נתונים ופרויקט סיום יישומי"],
        duration: "3–4 שנים לתואר ראשון (B.Sc., תלוי מוסד ומסלול — חלק מהתוכניות 4-שנתיות בהנדסת נתונים).",
        difficulty: "גבוהה — שילוב תובעני של מתמטיקה (אינפי, לינארית, הסתברות) ותכנות יישומי.",
        studentDay: "09:00 שיעור הסתברות וסטטיסטיקה; 12:00 תרגול Python וניקוי דאטה; 15:00 בניית מודל חיזוי בפרויקט צוות; 18:00 ניתוח שגיאות והכנת מצגת ממצאים.",
        careers: ["אנליסט/ית נתונים (Data Analyst / BI)", "מדען/ית נתונים (Data Scientist)", "מהנדס/ת נתונים (Data Engineer)", "אנליטיקה פיננסית, רפואית או שיווקית"],
        workday: "09:30 הגדרת מדדי מוצר עם מנהלים; 11:00 שליפת נתונים ב-SQL וניקוי אנומליות; 14:00 אימון ובדיקת מודל ב-Python; 16:30 הצגת דשבורד והמלצות.",
        continuation: "תואר שני במדעי הנתונים, סטטיסטיקה, בינה מלאכותית או הנדסת תעשייה וניהול.",
        pros: ["כישורים מבוקשים במגוון רחב של תעשיות (הייטק, בנקאות, בריאות, שיווק)", "שילוב מרתק בין מתמטיקה, קוד ושאלות מהעולם האמיתי"],
        cons: ["דורש בסיס מתמטי חזק ומתמטיקה של הסתברות", "קשה יותר להתקבל לתפקידי Data Scientist מובהקים מיד אחרי תואר ראשון ללא ניסיון"],
        idealFor: "אוהבי מספרים, חשיבה הסתברותית, תכנות, זיהוי דפוסים והסקת מסקנות מבוססות ראיות.",
        skillsToBuild: "מתמטיקה 4–5 יח״ל, היכרות עם Python ו-SQL, חשיבה סטטיסטית ואנגלית טכנית."
      },
      ar: {
        about: "مجال متعدد التخصصات يدمج الإحصاء والبرمجة وتعلّم الآلة لاستخلاص الرؤى والتنبؤات واتخاذ القرارات من البيانات الضخمة.",
        subjects: ["الاحتمالات والإحصاء الرياضي والاستدلال الإحصائي", "البرمجة بلغة Python / R وهياكل البيانات", "قواعد البيانات SQL وهندسة البيانات", "تعلّم الآلة واستخراج البيانات", "تصوّر البيانات ومشروع تطبيقي"],
        duration: "3–4 سنوات للّقب الأول (B.Sc.؛ بعض المسارات كـهندسة البيانات مدتها 4 سنوات).",
        difficulty: "مرتفعة — يتطلب الجمع بين الرياضيات المتقدمة (التحليل والاحتمالات) والبرمجة التطبيقية.",
        studentDay: "09:00 محاضرة احتمالات وإحصاء؛ 12:00 مختبر Python وتنظيف بيانات؛ 15:00 بناء نموذج تنبؤ؛ 18:00 إعداد عرض للنتائج.",
        careers: ["محلل/ة بيانات وذكاء أعمال (BI / Data Analyst)", "عالم/ة بيانات (Data Scientist)", "مهندس/ة بيانات (Data Engineer)", "تحليلات طبية أو مالية أو تسويقية"],
        workday: "09:30 تحديد سؤال العمل؛ 11:00 استخراج بيانات عبر SQL وتنقيتها؛ 14:00 تدريب نموذج إحصائي؛ 16:30 عرض لوحة المؤشرات للإدارة.",
        continuation: "لقب ثانٍ في علم البيانات، الإحصاء، الذكاء الاصطناعي أو الهندسة الصناعية.",
        pros: ["مهارات مطلوبة في قطاعات متنوعة (الهايتك، البنوك، الصحة، التجارة)", "دمج ممتع بين الرياضيات والبرمجة وحلّ مشكلات واقعية"],
        cons: ["يستلزم أساسًا رياضيًا قويًا في الجبر والاحتمالات", "الأدوار المتقدمة غالبًا تحتاج خبرة عملية أو لقبًا ثانيًا"],
        idealFor: "محبو الأرقام، التفكير الاحتمالي، البرمجة واكتشاف الأنماط من البيانات.",
        skillsToBuild: "رياضيات 4–5 وحدات، أساسيات Python وSQL، وتفكير إحصائي."
      },
      en: {
        about: "An interdisciplinary degree blending statistics, programming, and machine learning to turn raw data into evidence-based decisions.",
        subjects: ["Probability & Mathematical Statistics", "Python / R Programming & Data Structures", "SQL Databases & Data Engineering", "Machine Learning & Data Mining", "Data Visualization & Capstone Project"],
        duration: "3–4 years for a B.Sc. (4 years for Data Engineering tracks such as Technion).",
        difficulty: "High — demands both rigorous probability/calculus math and hands-on coding.",
        studentDay: "09:00 Probability lecture; 12:00 Python data-cleaning lab; 15:00 team predictive modeling; 18:00 evaluating errors & preparing insights.",
        careers: ["Data Analyst / BI Analyst", "Data Scientist", "Data Engineer", "Healthcare, Fintech, or Marketing Analytics"],
        workday: "09:30 Aligning KPIs with stakeholders; 11:00 SQL extraction & data quality checks; 14:00 Python modeling; 16:30 presenting dashboards.",
        continuation: "M.Sc. in Data Science, Statistics, Machine Learning, or Industrial Engineering.",
        pros: ["Versatile skillset across tech, finance, health, and research", "Bridges quantitative theory with practical business/scientific questions"],
        cons: ["Heavy probability and linear algebra requirements", "Pure Data Scientist roles often favor graduate study or prior analyst experience"],
        idealFor: "Analytical thinkers who enjoy statistics, coding, and finding meaningful patterns in evidence.",
        skillsToBuild: "4–5 unit Math, Python/SQL fundamentals, statistical intuition, and clear communication."
      }
    },
    nursing: {
      he: {
        about: "מקצוע בריאות קליני המשלב מדעי הרפואה והחיים עם הכשרה מעשית אינטנסיבית בבתי חולים ובקהילה, לקראת רישוי כאח/ות מוסמך/ת.",
        subjects: ["אנטומיה, פיזיולוגיה ופתופיזיולוגיה", "פרמקולוגיה ומיקרוביולוגיה", "יסודות הסיעוד, בטיחות המטופל ואתיקה", "סיעוד מבוגרים, ילדים, נשים, בריאות הנפש וקהילה", "התנסויות קליניות מודרכות בבתי חולים ומרפאות"],
        duration: "4 שנים לתואר ראשון בסיעוד (B.S.N. / B.A. בסיעוד), ולאחריו בחינת רישוי ממשלתית.",
        difficulty: "גבוהה — שילוב של לימודים מדעיים עיוניים, חובת נוכחות, אחריות קלינית והתנסויות במשמרות.",
        studentDay: "07:30 התייצבות במחלקה בבית חולים להתנסות קלינית מודרכת; 13:30 תדרוך מקרים עם המדריכה; 15:30 הרצאה בפרמקולוגיה; 19:00 הכנת תיק מטופל.",
        careers: ["אח/ות מוסמך/ת במחלקות אשפוז, מיון וטיפול נמרץ", "אח/ות בקהילה (קופות חולים, טיפת חלב)", "ניהול סיעוד, הדרכה קלינית ובריאות הציבור", "התמחויות על-בסיסיות (מיילדות, טיפול נמרץ, אונקולוגיה ועוד)"],
        workday: "07:00 העברת משמרת במחלקה; 08:00 אומדן מטופלים, מתן תרופות ותיאום עם רופאים; 12:30 ליווי משפחות ותיעוד רפואי; 15:00 מסירת משמרת.",
        continuation: "קורסים על-בסיסיים, תואר שני בסיעוד/מנהל מערכות בריאות/בריאות הציבור, ומסלול אח/ות מומחה/ית קליני/ת.",
        pros: ["יציבות תעסוקתית גבוהה וביקוש מתמשך בכל רחבי הארץ", "עבודה בעלת משמעות אנושית ישירה והשפעה על חיי מטופלים"],
        cons: ["משמרות (בוקר/ערב/לילה/שבתות), עומס רגשי ופיזי ואחריות גבוהה", "מעבר של בחינת הרישוי הממשלתית ועמידה בדרישות חיסונים/בריאות חובה"],
        idealFor: "מי שאכפתי, עמיד במצבי לחץ, מסוגל לעבוד בצוות רפואי ובשטח, ומחפש מקצוע יציב עם שליחות.",
        skillsToBuild: "ידע במדעים/ביולוגיה, עברית טובה (רמת יע״ל נדרשת), תקשורת אמפתית וחוסן רגשי."
      },
      ar: {
        about: "تخصص صحي سريري يجمع بين العلوم الطبية والحيوية والتدريب العملي المكثف في المستشفيات والعيادات للحصول على ترخيص ممرض/ة مؤهل/ة.",
        subjects: ["التشريح، علم وظائف الأعضاء والفيزيولوجيا المرضية", "علم الأدوية والأحياء الدقيقة", "أسس التمريض، سلامة المريض والأخلاقيات", "تمريض البالغين، الأطفال، النساء، الصحة النفسية والمجتمع", "تطبيقات سريرية موجّهة في المستشفيات"],
        duration: "4 سنوات للّقب الأول في التمريض (B.S.N.)، يتبعها امتحان الترخيص الحكومي.",
        difficulty: "مرتفعة — يجمع بين المواد العلمية المكثفة والالتزام بالحضور والتدريب السريري والمناوبات.",
        studentDay: "07:30 تدريب سريري صباحي في قسم المستشفى؛ 13:30 نقاش حالات مع المرشدة؛ 15:30 محاضرة أدوية؛ 19:00 توثيق متطلبات التدريب.",
        careers: ["ممرض/ة مؤهل/ة في أقسام المستشفيات والطوارئ والعناية المركزة", "ممرض/ة في صناديق المرضى وعيادات المجتمع", "إدارة التمريض والإرشاد السريري والصحة العامة", "دورات تخصص متقدمة (القبالة، العناية المركزة، الأورام...)"],
        workday: "07:00 استلام المناوبة؛ 08:00 متابعة المرضى وإعطاء الأدوية والتنسيق مع الأطباء؛ 12:30 إرشاد العائلات والتوثيق؛ 15:00 تسليم المناوبة.",
        continuation: "دورات تخصصية متقدمة، لقب ثانٍ في التمريض أو إدارة النظم الصحية أو الصحة العامة، ومسار ممرض أخصائي.",
        pros: ["طلب مستمر واستقرار وظيفي في جميع أنحاء البلاد", "رسالة إنسانية واضحة وتأثير مباشر على حياة المرضى"],
        cons: ["عمل بنظام مناوبات (صباح/مساء/ليل)، ضغط جسدي ونفسي ومسؤولية كبيرة", "يتطلب اجتياز امتحان الترخيص الحكومي وشروط التطعيمات والصحة"],
        idealFor: "من يتحلى بالتعاطف، الثبات تحت الضغط، العمل ضمن فريق طبي والبحث عن مهنة مستقرة وإنسانية.",
        skillsToBuild: "تقوية العلوم والأحياء، إتقان العبرية (امتحان يعيل)، التواصل المهني والمرونة النفسية."
      },
      en: {
        about: "A clinical healthcare degree combining biomedical sciences with extensive supervised hospital and community placements toward RN licensure.",
        subjects: ["Anatomy, Physiology & Pathophysiology", "Pharmacology & Microbiology", "Fundamentals of Nursing & Patient Safety", "Adult, Pediatric, Maternal, Mental Health & Community Care", "Supervised Hospital & Clinic Rotations"],
        duration: "4 years for a B.S.N., followed by the national licensing examination.",
        difficulty: "High — combines demanding life-science exams with mandatory attendance and clinical shift rotations.",
        studentDay: "07:30 Hospital ward clinical rotation; 13:30 clinical debrief; 15:30 pharmacology lecture; 19:00 patient care plan review.",
        careers: ["Registered Nurse in Hospital Wards, ER & ICU", "Community Clinic & Public Health Nurse", "Nursing Management & Clinical Instruction", "Post-basic specializations (Midwifery, ICU, Oncology)"],
        workday: "07:00 Shift handover; 08:00 patient assessments, medications & physician rounds; 12:30 family guidance & charting; 15:00 handover.",
        continuation: "Post-basic certifications, M.S.N. / Health Systems Management / Public Health, and Nurse Practitioner tracks.",
        pros: ["Strong nationwide job stability and continuous healthcare demand", "Meaningful, hands-on human impact every workday"],
        cons: ["Shift work (evenings, nights, weekends), emotional/physical strain", "Requires passing national licensing and meeting clinical health clearances"],
        idealFor: "Empathetic, resilient individuals who work well in medical teams and want hands-on clinical impact.",
        skillsToBuild: "Biology/chemistry readiness, Hebrew/English clinical communication, and stress resilience."
      }
    },
    design: {
      he: {
        about: "תואר יצירתי-יישומי העוסק בהפיכת רעיונות ומסרים מורכבים לשפה חזותית חיה: מיתוג, טיפוגרפיה, ממשקים דיגיטליים (UX/UI), איור ואנימציה.",
        subjects: ["יסודות העיצוב, קומפוזיציה ותורת הצבע", "טיפוגרפיה ועיצוב אותיות", "מיתוג, זהות תאגידית ופרסום", "עיצוב דיגיטלי וחוויית משתמש (UX/UI)", "איור, Motion Design ופרויקטי סטודיו"],
        duration: "4 שנים לתואר ראשון בעיצוב (B.Des.).",
        difficulty: "גבוהה בעומס פרויקטים — מעט מבחנים עיוניים, אך שעות סטודיו רבות, הגשות תכופות וביקורות עבודות.",
        studentDay: "09:00 שיעור סטודיו וביקורת עבודות (קריטיק) מול מרצה וכיתה; 13:00 עבודה על אבטיפוס ב-Figma/Illustrator; 17:00 מחקר משתמשים ושיפור סקיצות.",
        careers: ["מעצב/ת UX/UI ואפיון מוצר דיגיטלי", "מעצב/ת מיתוג וזהות חזותית", "מעצב/ת Motion ואנימציה", "ארט-דירקשן, פרילנס או עבודה בסטודיו ובהייטק"],
        workday: "09:30 בריף עם לקוח או מנהל מוצר; 11:00 מחקר מתחרים ועיצוב מסכים ב-Figma; 14:30 פגישת משוב עם מפתחים; 16:30 תיקונים והכנת קבצי ייצור.",
        continuation: "תואר שני בעיצוב, אינטראקציה וטכנולוגיה, ניהול עיצוב או התמחות בפיתוח Front-End / Product.",
        pros: ["ביטוי יצירתי משמעותי לצד השתלבות בתעשייה הדיגיטלית ובהייטק (UX/UI)", "מיעוט מבחנים מסורתיים — הלמידה מבוססת עשייה ותיק עבודות"],
        cons: ["קבלה מותנית בתרגילי מיון, תיק עבודות וראיון אישי", "עלות גבוהה של ציוד (לפטופ חזק, תוכנות, הדפסות) ותחרות על תפקידים ראשונים"],
        idealFor: "מי שחושב ויזואלית, סקרן לאסתטיקה ולחוויית משתמש, פתוח לביקורת בונה ומוכן לעבודת סטודיו אינטנסיבית.",
        skillsToBuild: "בניית תיק עבודות מקורי, התנסות ב-Figma/Adobe, פיתוח עין ביקורתית והכנה לתרגילי מיון."
      },
      ar: {
        about: "تخصص إبداعي تطبيقي يحوّل الأفكار والرسائل إلى لغة بصرية واضحة عبر الهوية البصرية، الطباعة، واجهات UX/UI، الرسم والتحريك.",
        subjects: ["أسس التصميم، التكوين ونظرية الألوان", "الطباعة وتصميم الحروف (Typography)", "بناء الهوية البصرية والعلامات التجارية", "تصميم الواجهات وتجربة المستخدم UX/UI", "الرسوم المتحركة ومشاريع الستوديو"],
        duration: "4 سنوات للّقب الأول في التصميم (B.Des.).",
        difficulty: "مرتفعة في عبء المشاريع — امتحانات نظرية قليلة مقابل ساعات ستوديو طويلة وتسليمات ونقد مستمر.",
        studentDay: "09:00 حصة ستوديو ونقد مشاريع؛ 13:00 العمل على نموذج واجهة في Figma/Illustrator؛ 17:00 بحث مستخدمين وتطوير مسودات.",
        careers: ["مصمم/ة UX/UI وتجربة منتجات رقمية", "مصمم/ة براندينغ وهوية بصرية", "مصمم/ة Motion ورسوم متحركة", "إدارة فنية أو عمل حر أو شركات تقنية"],
        workday: "09:30 اجتماع مع العميل أو مدير المنتج؛ 11:00 تصميم واجهات وتجارب؛ 14:30 مراجعة مع المطورين؛ 16:30 تعديلات وتسليم الملفات.",
        continuation: "لقب ثانٍ في التصميم والتفاعل والتكنولوجيا، أو تخصص في تصميم المنتجات والواجهات.",
        pros: ["تعبير إبداعي عملي مع فرص دخول للهايتك في UX/UI", "التقييم يعتمد على المشاريع وملف الأعمال أكثر من الحفظ"],
        cons: ["القبول يشمل اختبارات قدرات إبداعية وملف أعمال ومقابلة", "مصاريف إضافية للمعدات والطباعة والحاسوب، ومنافسة قوية على الوظائف"],
        idealFor: "أصحاب الحس البصري والاهتمام بتجربة المستخدم، ممن يتقبلون النقد البنّاء ويحبون العمل الإبداعي المكثف.",
        skillsToBuild: "تجهيز ملف أعمال شخصي، تجربة أدوات التصميم مثل Figma/Adobe والتحضير لامتحانات الفرز."
      },
      en: {
        about: "An applied creative degree transforming ideas into visual communication across branding, typography, UX/UI, illustration, and motion.",
        subjects: ["Design Foundations, Composition & Color", "Typography & Editorial Design", "Branding & Visual Identity", "Digital Interfaces & UX/UI Design", "Illustration, Motion & Studio Critiques"],
        duration: "4 years for a B.Des. degree.",
        difficulty: "High project workload — fewer traditional exams, but intense studio hours, deadlines, and iterative critiques.",
        studentDay: "09:00 Studio critique session; 13:00 prototyping in Figma/Adobe; 17:00 user testing & refining visual iterations.",
        careers: ["UX/UI & Product Designer", "Brand & Visual Identity Designer", "Motion / Multimedia Designer", "Creative Studio, Agency, Tech, or Freelance"],
        workday: "09:30 Product/client brief; 11:00 wireframing & visual prototypes; 14:30 developer handoff sync; 16:30 design refinements.",
        continuation: "Master's in Design, Human-Computer Interaction (HCI), or Product Management.",
        pros: ["Creative expression combined with digital tech demand (UX/UI)", "Portfolio-driven, hands-on studio education"],
        cons: ["Admissions require creative tests, portfolio, and interviews", "Additional hardware/software/printing expenses and portfolio competition"],
        idealFor: "Visual thinkers passionate about aesthetics, user experience, storytelling, and iterative feedback.",
        skillsToBuild: "Original portfolio projects, Figma/Adobe practice, and creative problem-solving exercises."
      }
    },
    business: {
      he: {
        about: "תואר המקנה הבנה מערכתית של ארגונים, ניהול, מימון, שיווק, אסטרטגיה וקבלת החלטות עסקיות — עם אפשרות להתמחות במערכות מידע, פיננסים או שיווק.",
        subjects: ["מיקרו ומאקרו כלכלה", "יסודות החשבונאות ומימון תאגידי", "התנהגות ארגונית, משאבי אנוש וניהול פרויקטים", "שיווק דיגיטלי ואסטרטגיה עסקית", "סטטיסטיקה וניתוח החלטות עסקיות"],
        duration: "3 שנים לתואר ראשון (B.A.).",
        difficulty: "בינונית — משלב הבנה כמותית בסיסית, עבודות צוות, ניתוח מקרים ומבחנים; מאפשר לרוב לשלב עבודה.",
        studentDay: "09:00 הרצאה במימון או כלכלה; 12:00 ניתוח מקרה (Case Study) בשיווק עם צוות; 15:30 עבודת סטודנט חלקית בחברה או לימוד למבחן.",
        careers: ["ניהול פרויקטים ותפעול", "שיווק דיגיטלי, מיתוג ומכירות B2B", "אנליזה עסקית, פיננסים ובנקאות", "משאבי אנוש, פיתוח עסקי ויזמות"],
        workday: "09:00 סקירת מדדי מכירות וביצוע (KPIs); 11:30 ישיבת תקציב עם צוות תפעול ושיווק; 14:30 משא ומתן עם ספקים/לקוחות; 17:00 תכנון רבעוני.",
        continuation: "תואר שני במנהל עסקים (MBA), התמחות בייעוץ השקעות/פיננסים או תואר נוסף משלים.",
        pros: ["גמישות תעסוקתית רחבה וזיקה לשילוב עבודה במהלך התואר", "בסיס טוב למי שרוצה להבין כסף, ניהול ויזמות"],
        cons: ["תואר כללי יחסית — התמחות מעשית וניסיון עבודה קריטיים כדי לבלוט", "מוסדות פרטיים בתחום יקרים משמעותית ממוסדות מתוקצבים"],
        idealFor: "מי שאוהב לשלב בין אנשים, מספרים עסקיים, יוזמה, שיווק והובלת פרויקטים.",
        skillsToBuild: "אקסל, אנגלית עסקית, יוזמות מעשיות והתמחות ממוקדת (כגון מימון, דאטה או שיווק)."
      },
      ar: {
        about: "لقب يمنح فهمًا شاملاً لكيفية عمل المؤسسات عبر الإدارة، التسويق، التمويل، المحاسبة والاستراتيجية واتخاذ القرار.",
        subjects: ["الاقتصاد الجزئي والكلي", "مبادئ المحاسبة والتمويل", "السلوك التنظيمي وإدارة المشاريع", "التسويق الرقمي والاستراتيجية", "الإحصاء وتحليل القرارات التجارية"],
        duration: "3 سنوات للّقب الأول (B.A.).",
        difficulty: "متوسطة — يجمع بين الأساس الكمّي، دراسة الحالات، مشاريع الفريق والامتحانات؛ يتيح غالبًا العمل الجزئي.",
        studentDay: "09:00 محاضرة تمويل أو اقتصاد؛ 12:00 تحليل حالة شركة مع فريق؛ 15:30 عمل طلابي جزئي أو تحضير عرض.",
        careers: ["إدارة المشاريع والتشغيل", "التسويق الرقمي والمبيعات", "التحليل المالي والبنوك والمبيعات", "الموارد البشرية، تطوير الأعمال والريادة"],
        workday: "09:00 مراجعة مؤشرات الأداء؛ 11:30 اجتماع ميزانية وتسويق؛ 14:30 تواصل مع عملاء وموردين؛ 17:00 تخطيط خطوة العمل القادمة.",
        continuation: "لقب ثانٍ في إدارة الأعمال (MBA)، أو شهادات مالية واستثمارية مهنية.",
        pros: ["مرونة مهنية واسعة وإمكانية دمج العمل أثناء الدراسة", "قاعدة قوية لفهم الإدارة والمال والريادة"],
        cons: ["شهادة عامة نسبيًا — الخبرة العملية والتخصص الداخلي مهمان للتميّز", "الأقساط في الكليات الخاصة مرتفعة مقارنة بالمؤسسات المموّلة"],
        idealFor: "من يحب الجمع بين التواصل مع الناس، التفكير التجاري، المبادرة وقيادة المشاريع.",
        skillsToBuild: "إتقان Excel، الإنجليزية التجارية، وبناء خبرة عملية أو تخصص واضح في التمويل أو البيانات."
      },
      en: {
        about: "Builds a broad organizational foundation across management, marketing, finance, accounting, operations, and business strategy.",
        subjects: ["Micro & Macroeconomics", "Accounting & Corporate Finance", "Organizational Behavior & Project Management", "Digital Marketing & Strategy", "Business Statistics & Decision Analysis"],
        duration: "3 years for a B.A.",
        difficulty: "Moderate — combines quantitative basics, case studies, and teamwork; typically compatible with part-time student jobs.",
        studentDay: "09:00 Finance lecture; 12:00 group marketing case study; 15:30 part-time student internship or exam prep.",
        careers: ["Project & Operations Coordinator", "Digital Marketing & Account Management", "Financial / Business Analyst", "HR, Business Development & Entrepreneurship"],
        workday: "09:00 Reviewing KPIs; 11:30 budget & campaign sync; 14:30 client or vendor negotiations; 17:00 quarterly planning.",
        continuation: "MBA, Finance/Investment certifications, or Analytics specializations.",
        pros: ["Broad career versatility and friendly schedule for working students", "Practical overview of leadership, markets, and finance"],
        cons: ["General degree — internships and specialization (e.g., finance/analytics) matter to stand out", "Private colleges charge significantly higher tuition than funded institutions"],
        idealFor: "Goal-oriented students who enjoy people, numbers, initiative, and cross-functional projects.",
        skillsToBuild: "Excel/data fluency, business English, and early internships."
      }
    },
    biology: {
      he: {
        about: "תואר מדעי החוקר את עולם החי והאורגניזמים — מגנטיקה וביוכימיה מולקולרית ועד אקולוגיה ופיזיולוגיה, כולל עבודת מעבדה מעשית.",
        subjects: ["ביולוגיה של התא וביולוגיה מולקולרית", "גנטיקה ואבולוציה", "ביוכימיה וכימיה אורגנית", "מיקרוביולוגיה, אימונולוגיה ופיזיולוגיה", "מעבדות ניסוי וניתוח נתונים ביולוגיים"],
        duration: "3 שנים לתואר ראשון (B.Sc.). תפקידי מחקר ופיתוח עצמאיים דורשים לרוב תואר שני/שלישי.",
        difficulty: "בינונית-גבוהה — שילוב של כימיה, פיזיקה וסטטיסטיקה, מעבדות חובה וכתיבת דוחות מדעיים.",
        studentDay: "09:00 הרצאה בגנטיקה מולקולרית; 12:00 מעבדת מיקרוביולוגיה של 4 שעות; 17:00 ניתוח תוצאות ניסוי וכתיבת דוח מעבדה.",
        careers: ["טכנאי/ת ועוזר/ת מעבדה בתעשיית הביוטק, הפארמה והמזון", "בקרת איכות (QA/QC) וניסויים קליניים (CRA)", "מסלול הסבה/הוראת מדעים או בסיס ללימודי רפואה 4-שנתיים", "לאחר תואר שני/דוקטורט: חוקר/ת בפארמה ובאקדמיה"],
        workday: "08:30 הכנת דגימות ותמיסות במעבדה; 11:30 הרצת בדיקות PCR/בקרת איכות; 14:30 ניתוח ממצאים בישיבת צוות R&D; 16:30 תיעוד פרוטוקולים.",
        continuation: "תואר שני/שלישי במדעי החיים, ביוטכנולוגיה, ביואינפורמטיקה, או מועמדות למסלול רפואה 4-שנתי (בכפוף לתנאי הקבלה).",
        pros: ["בסיס מדעי מרתק עם מגוון מסלולי המשך בביוטק, מחקר ובריאות", "שילוב מוחשי בין חומר תיאורטי לניסויים במעבדה"],
        cons: ["תואר ראשון בלבד מגביל חלק ממשרות המחקר והשכר — רבים ממשיכים לתואר מתקדם", "תואר בביולוגיה אינו מקנה רישיון לעסוק ברפואה"],
        idealFor: "מי שסקרן להבין איך פועלים תאים, גנים וגוף האדם, נהנה ממעבדה ומדיוק מדעי.",
        skillsToBuild: "בסיס במתמטיקה ובמדעים (ביולוגיה/כימיה), אנגלית מדעית וסקרנות מחקרית."
      },
      ar: {
        about: "لقب علمي يبحث في الحياة والكائنات من الجينات والبيوكيمياء الجزيئية حتى علم البيئة والفيزيولوجيا مع تدريب مخبري عملي.",
        subjects: ["بيولوجيا الخلية والبيولوجيا الجزيئية", "علم الوراثة والتطور", "الكيمياء الحيوية والعضوية", "الأحياء الدقيقة والمناعة والفيزيولوجيا", "مختبرات تجريبية وتحليل نتائج علمية"],
        duration: "3 سنوات للّقب الأول (B.Sc.)؛ البحث والتطوير المستقل يتطلب غالبًا لقبًا ثانيًا أو دكتوراه.",
        difficulty: "متوسطة إلى مرتفعة — يشمل كيمياء وإحصاء ومختبرات إلزامية وكتابة تقارير علمية.",
        studentDay: "09:00 محاضرة وراثة جزيئية؛ 12:00 مختبر أحياء دقيقة لمدة 4 ساعات؛ 17:00 تحليل النتائج وكتابة تقرير المختبر.",
        careers: ["فني/ة ومساعد/ة مختبر في التكنولوجيا الحيوية والأدوية والغذاء", "مراقبة الجودة والتجارب السريرية (QC/CRA)", "تدريس العلوم أو أساس للتقديم لمسار الطب الرباعي", "بعد اللقب الثاني/الدكتوراه: باحث/ة في الصناعات الدوائية والأكاديميا"],
        workday: "08:30 تحضير العينات والمحاليل في المختبر؛ 11:30 إجراء فحوصات مخبرية وضبط الجودة؛ 14:30 تحليل النتائج مع الفريق؛ 16:30 توثيق السجلات.",
        continuation: "لقب ثانٍ أو دكتوراه في علوم الحياة، البيوتكنولوجيا، المعلوماتية الحيوية، أو التقديم لمسار الطب ذي الـ4 سنوات (حسب الشروط).",
        pros: ["فهم علمي عميق للحياة ومسارات متعددة في الأبحاث والتكنولوجيا الحيوية", "دمج واضح بين المحاضرات والتجربة المخبرية العملية"],
        cons: ["اللقب الأول وحده يحدّ من وظائف البحث المستقل — كثيرون يكملون للّقب الثاني", "شهادة الأحياء لا تعطي رخصة لممارسة الطب"],
        idealFor: "من تثيره الخلية والجينات والطبيعة، ويستمتع بالتجارب المخبرية والدقة العلمية.",
        skillsToBuild: "تقوية العلوم والرياضيات، الإنجليزية العلمية، ودقة الملاحظة والتحليل."
      },
      en: {
        about: "A life-sciences degree exploring living systems from molecular genetics and biochemistry to ecology and physiology, with hands-on lab work.",
        subjects: ["Cell & Molecular Biology", "Genetics & Evolution", "Biochemistry & Organic Chemistry", "Microbiology, Immunology & Physiology", "Experimental Labs & Data Analysis"],
        duration: "3 years for a B.Sc.; independent R&D roles typically require M.Sc./Ph.D.",
        difficulty: "Moderate-High — blends chemistry, statistics, mandatory lab hours, and technical lab reports.",
        studentDay: "09:00 Molecular genetics lecture; 12:00 4-hour microbiology lab; 17:00 data analysis & lab report writing.",
        careers: ["Lab Technician / Assistant in Biotech, Pharma & Food", "Quality Control (QC) & Clinical Research Associate (CRA)", "Science Teaching (with cert) or 4-year Med School applicant", "After M.Sc./Ph.D.: Research Scientist in Biotech or Academia"],
        workday: "08:30 Sample & reagent prep; 11:30 running assays/QC tests; 14:30 R&D data review meeting; 16:30 protocol documentation.",
        continuation: "M.Sc./Ph.D. in Life Sciences, Biotechnology, Bioinformatics, or 4-year MD track (subject to admission).",
        pros: ["Strong scientific foundation opening research, biotech, and health gateways", "Concrete blend of theory and experimental lab practice"],
        cons: ["Advancement in research usually requires postgraduate degrees", "A Biology B.Sc. does not qualify for medical practice"],
        idealFor: "Curious minds drawn to genetics, lab experiments, healthcare science, and systematic discovery.",
        skillsToBuild: "Science/math foundation, scientific English, and methodical lab habits."
      }
    },
    education: {
      he: {
        about: "תואר העוסק בהתפתחות הילד והאדם, פדגוגיה, הוראה, חינוך מיוחד והובלת תהליכי למידה. חשוב לוודא שהמסלול כולל תעודת הוראה אם המטרה היא הוראה בבתי ספר.",
        subjects: ["פסיכולוגיה התפתחותית וחינוכית", "תורת ההוראה (פדגוגיה) והערכת למידה", "חינוך מיוחד, לקויות למידה והכלה", "סוציולוגיה ומדיניות חינוך", "התנסות מעשית (פרקטיקום) במוסדות חינוך"],
        duration: "3–4 שנים (תואר B.Ed. כולל לרוב תעודת הוראה ב־4 שנים כולל סטאז׳; תואר B.A. כללי בחינוך הוא 3 שנים ולעיתים דורש השלמת תעודת הוראה).",
        difficulty: "בינונית — הדגש הוא על עבודות, תכנון שיעורים, רפלקציה, התנסות בשטח ועמידה מול קהל.",
        studentDay: "08:30 סדנת פרקטיקום בבית ספר יסודי/תיכון; 13:00 הרצאה בפסיכולוגיה חינוכית; 16:00 בניית מערך שיעור ופעילות מותאמת.",
        careers: ["הוראה בבתי ספר וגנים (בכפוף לתעודת הוראה וסטאז׳)", "חינוך מיוחד והוראה מתקנת", "פיתוח הדרכה ולמידה בארגונים (EdTech / L&D)", "חינוך בלתי פורמלי, ניהול תוכניות נוער והכוונה לייעוץ חינוכי"],
        workday: "08:00 הוראה בכיתה או קבוצה קטנה; 11:30 פגישת צוות רב-מקצועי ותוכנית אישית לתלמיד; 14:30 שיחות הורים, משוב והכנת חומרי למידה.",
        continuation: "תואר שני בייעוץ חינוכי, לקויות למידה, ניהול מערכות חינוך, או טיפול בהבעה ויצירה.",
        pros: ["השפעה ישירה ומשמעותית על הדור הצעיר", "במסלולי הוראה מסוימים קיימות מלגות ייעודיות/הלוואות מותנות מטעם משרד החינוך"],
        cons: ["שחיקה רגשית, ניהול כיתה ועומס הכנות", "לא כל תואר ראשון בחינוך (B.A.) מקנה רישיון הוראה בלי תעודת הוראה וסטאז׳"],
        idealFor: "מי שנהנה מהסברה, סבלנות, תקשורת עם ילדים או נוער, ורצון להשפיע חברתית.",
        skillsToBuild: "כישורי הדרכה והצגה, ניסיון בהוראה/נוער, שפה גבוהה (כולל יע״ל במידת הצורך) ואינטליגנציה רגשית."
      },
      ar: {
        about: "تخصص يركز على نمو الطفل والإنسان، طرائق التدريس، التربية الخاصة وقيادة عمليات التعلّم. تأكّد من شمول شهادة التدريس إذا كان هدفك التعليم المدرسي.",
        subjects: ["علم النفس النمائي والتربوي", "طرائق التدريس والتقييم التربوي", "التربية الخاصة وصعوبات التعلّم والدمج", "علم اجتماع التربية والسياسات التعليمية", "تطبيق عملي ميداني في المدارس والروضات"],
        duration: "3–4 سنوات (B.Ed. يشمل عادة شهادة تدريس في 4 سنوات مع ستاج؛ B.A. في التربية 3 سنوات وقد يحتاج استكمال شهادة تدريس).",
        difficulty: "متوسطة — التركيز على الأبحاث التربوية، التخطيط، الوقوف أمام الصفوف والتطبيق العملي.",
        studentDay: "08:30 تطبيق عملي في مدرسة؛ 13:00 محاضرة علم نفس تربوي؛ 16:00 تحضير خطة درس وتنسيق مع المرشد.",
        careers: ["معلم/ة في المدارس والروضات (بعد شهادة التدريس والستاج)", "التربية الخاصة والتعليم العلاجي", "تطوير التدريب والتعلّم الرقمي (EdTech)", "التربية اللامنهجية وتنسيق البرامج المجتمعية"],
        workday: "08:00 تدريس في الصف؛ 11:30 اجتماع طاقم لبناء خطة دعم لطالب؛ 14:30 تواصل مع الأهل وتقييم مهام وتحضير الدروس.",
        continuation: "لقب ثانٍ في الاستشارة التربوية، صعوبات التعلّم، إدارة المؤسسات التربوية أو العلاج بالفنون.",
        pros: ["أثر إنساني ومجتمعي مباشر في حياة الطلاب", "تتوفر أحيانًا منح وقروض مشروطة من وزارة التربية لمسارات التدريس"],
        cons: ["جهد عاطفي وإداري ومواجهة ضغوط الصف", "ليس كل لقب B.A. في التربية يمنح رخصة تدريس بدون شهادة تدريس وستاج"],
        idealFor: "من يملك الصبر، مهارة الشرح، محبة العمل مع الأطفال والشباب والرغبة في إحداث تغيير مجتمعي.",
        skillsToBuild: "خبرة في الإرشاد أو الشباب، مهارات تواصل، إتقان اللغة المطلوبة والمرونة التربوية."
      },
      en: {
        about: "Explores child/human development, pedagogy, inclusive education, and curriculum design. Check whether your track includes a Teaching Certificate if you aim to teach in schools.",
        subjects: ["Developmental & Educational Psychology", "Pedagogy, Curriculum & Assessment", "Special Education & Inclusion", "Sociology of Education", "Supervised School Practicum"],
        duration: "3–4 years (B.Ed. usually integrates a Teaching Certificate over 4 years with internship; a general Education B.A. is 3 years and may require adding certification).",
        difficulty: "Moderate — emphasizes lesson planning, reflective writing, classroom management, and fieldwork.",
        studentDay: "08:30 Supervised school practicum; 13:00 educational psychology lecture; 16:00 designing differentiated lesson materials.",
        careers: ["School / Early Childhood Teacher (with teaching credential & internship)", "Special Education & Learning Specialist", "Instructional Design / EdTech / L&D", "Youth Programs & Non-Formal Education (or School Counseling after M.A.)"],
        workday: "08:00 Teaching classes; 11:30 multidisciplinary student-support meeting; 14:30 parent updates, grading & lesson prep.",
        continuation: "M.A. in Educational Counseling, Learning Disabilities, Educational Leadership, or Expressive Arts Therapy.",
        pros: ["Direct human impact and meaningful community work", "Ministry of Education conditional loans/scholarships often exist in teaching tracks"],
        cons: ["Emotional and administrative workload in classrooms", "A general B.A. in Education does not grant a teaching license without certification"],
        idealFor: "Patient communicators who enjoy mentoring youth, explaining ideas, and shaping learning environments.",
        skillsToBuild: "Youth mentoring/tutoring experience, communication clarity, language fluency, and emotional resilience."
      }
    },
    law: {
      he: {
        about: "תואר משפטי המעמיק בחוקים, פסיקה, ניתוח חוזים, טיעון משפטי ואתיקה מקצועית לקראת התמחות ובחינות לשכת עורכי הדין.",
        subjects: ["משפט חוקתי ומנהלי", "דיני חוזים ונזיקין", "משפט פלילי וראיות", "דיני תאגידים ומשפט מסחרי", "סדרי דין ואתיקה משפטית"],
        duration: "3.5 שנים לתואר ראשון (LL.B.), ולאחריהן התמחות ובחינת לשכה.",
        difficulty: "בינונית-גבוהה — קריאה מרובה של פסקי דין, כתיבה משפטית מדויקת וזיכרון אנליטי.",
        studentDay: "09:00 הרצאה בדיני חוזים; 12:00 סדנת ניתוח פסיקה וכתיבת כתב טענות; 15:30 קליניקה משפטית לסיוע אזרחי; 18:00 קריאת פסקי דין.",
        careers: ["עורך/ת דין במשרדים מסחריים או אזרחיים", "יועץ/ת משפטי/ת בחברות (In-house)", "פרקליטות, רגולציה וציות (Compliance)"],
        workday: "09:00 פגישת לקוח ובדיקת חוזה; 11:30 דיון או ניסוח הסכם מסחרי; 14:30 מחקר פסיקה; 17:00 סיכום משא ומתן.",
        continuation: "התמחות של שנה וחצי ובחינות לשכה, וכן תואר שני (LL.M.) במשפט מסחרי, ציבורי או בינלאומי.",
        pros: ["כישורי ניתוח, שכנוע וניסוח חזקים", "מגוון אפשרויות במגזר הפרטי, הציבורי והעסקי"],
        cons: ["שוק עריכת דין תחרותי", "התמחות אינטנסיבית ובחינות לשכה תובעניות"],
        idealFor: "מי שאוהב לקרוא, לנתח טקסטים לעומק, לטעון טיעונים מנומקים ולעבוד עם פרטים ודיוק לשוני.",
        skillsToBuild: "שליטה גבוהה בעברית ובאנגלית משפטית, קריאה ביקורתית, כתיבה בהירה ויכולת שכנוע."
      },
      ar: {
        about: "لقب في القانون يتعمق في التشريعات، الأحكام القضائية، صياغة العقود، المرافعة والأخلاقيات المهنية تمهيدًا للتدريب وامتحان النقابة.",
        subjects: ["القانون الدستوري والإداري", "قانون العقود والأضرار", "القانون الجنائي والبيّنات", "قانون الشركات والتجارة", "أصول المحاكمات والأخلاقيات"],
        duration: "3.5 سنوات للّقب الأول (LL.B.) يليها تدريب وامتحان نقابة المحامين.",
        difficulty: "متوسطة إلى مرتفعة — قراءة مكثفة للأحكام القضائية وصياغة قانونية دقيقة.",
        studentDay: "09:00 محاضرة عقود؛ 12:00 ورشة تحليل أحكام وصياغة لوائح؛ 15:30 عيادة قانونية؛ 18:00 قراءة ملفات قضائية.",
        careers: ["محامٍ/ية في مكاتب تجارية أو مدنية", "مستشار/ة قانوني/ة في شركات", "النيابة، التنظيم والامتثال (Compliance)"],
        workday: "09:00 اجتماع موكّل ومراجعة عقد؛ 11:30 جلسة محكمة أو صياغة اتفاق؛ 14:30 بحث قانوني؛ 17:00 متابعة تفاوض.",
        continuation: "تدريب سنة ونصف وامتحان النقابة، أو لقب ثانٍ (LL.M.) في القانون التجاري أو الدولي.",
        pros: ["مهارات تحليل وإقناع وصياغة عالية", "مسارات متعددة في القطاع الخاص والعام والأعمال"],
        cons: ["سوق محاماة تنافسي", "فترة تدريب مكثفة وامتحان نقابة متطلب"],
        idealFor: "من يحب القراءة المعمّقة، تحليل النصوص، بناء الحجج المنطقية والدقة اللغوية.",
        skillsToBuild: "إتقان العبرية والإنجليزية، القراءة النقدية، الكتابة الواضحة ومهارات الإقناع."
      },
      en: {
        about: "An LL.B. legal degree covering legislation, case law, contract drafting, advocacy, and ethics ahead of bar licensing.",
        subjects: ["Constitutional & Administrative Law", "Contracts & Torts", "Criminal Law & Evidence", "Corporate & Commercial Law", "Civil Procedure & Ethics"],
        duration: "3.5 years for LL.B., followed by legal internship and Bar exams.",
        difficulty: "Moderate-high — heavy case-law reading, precise legal writing, and analytical rigor.",
        studentDay: "09:00 Contracts lecture; 12:00 case-briefing workshop; 15:30 legal aid clinic; 18:00 reading rulings.",
        careers: ["Attorney in commercial or civil law firms", "In-house legal counsel", "Public prosecution, regulation & compliance"],
        workday: "09:00 Client call & contract review; 11:30 court hearing or drafting; 14:30 legal research; 17:00 deal wrap-up.",
        continuation: "18-month internship & Bar exam, plus LL.M. in commercial, public, or international law.",
        pros: ["Strong analytical, writing, and negotiation skills", "Versatile paths across law firms, business, and public sector"],
        cons: ["Competitive legal market", "Demanding internship and Bar licensing process"],
        idealFor: "Detail-oriented thinkers who enjoy reading deeply, structuring arguments, and persuasive writing.",
        skillsToBuild: "Strong Hebrew & English fluency, critical reading, clear writing, and structured argumentation."
      }
    },
    acct: {
      he: {
        about: "מסלול פיננסי-עסקי המתמקד בדיווח כספי, ביקורת חשבונות, דיני מיסים, הערכת שווי וחשבות בחברות.",
        subjects: ["חשבונאות פיננסית ותקני דיווח (IFRS)", "ביקורת חשבונות", "דיני מיסים", "מימון תאגידי והערכת שווי", "חשבונאות ניהולית ותמחיר"],
        duration: "3.5 שנים לתואר + שנת השלמה (מומלצת כהכנה לבחינות מועצת רואי החשבון).",
        difficulty: "גבוהה — דורשת דיוק מספרי, עקביות ועמידה בבחינות מועצה תובעניות.",
        studentDay: "09:00 הרצאה בחשבונאות פיננסית; 12:00 תרגול ניתוח מאזנים; 15:00 שיעור בדיני מיסים; 18:00 פתרון בחינות.",
        careers: ["רואה/ת חשבון במשרדי Big 4 ומשרדים מובילים", "חשב/ת שכר או עוזר/ת חשב בחברות", "אנליסט/ית פיננסי/ת וייעוץ מס"],
        workday: "09:00 בדיקת דוחות כספיים ונתוני ERP; 11:30 ישיבת ביקורת עם לקוח; 14:30 תיאום מס ותקציב; 17:30 בקרה.",
        continuation: "שנת השלמה, התמחות של שנתיים במשרד רו״ח ובחינות מועצת רואי החשבון (אפשרי גם MBA).",
        pros: ["מקצוע יציב ומבוקש בכל ארגון", "בסיס מצוין לתפקידי סמנכ״ל כספים (CFO) וניהול פיננסי"],
        cons: ["עומס בחינות מועצה ושנת השלמה", "שעות עבודה ארוכות בעונות הדוחות"],
        idealFor: "אנשים מסודרים, מדויקים ואנליטיים שמתחברים לעולם המספרים, הכספים והעסקים.",
        skillsToBuild: "אקסל מתקדם, דיוק מספרי, קריאת דוחות עסקיים ועבודה שיטתית."
      },
      ar: {
        about: "مسار مالي وتجاري يركّز على التقارير المالية، تدقيق الحسابات، قوانين الضرائب، تقييم الشركات والرقابة المالية.",
        subjects: ["المحاسبة المالية ومعايير IFRS", "تدقيق الحسابات", "قوانين الضرائب", "التمويل المؤسسي وتقييم الشركات", "المحاسبة الإدارية والتكاليف"],
        duration: "3.5 سنوات للّقب + سنة إكمال تحضيرية لامتحانات مجلس مدققي الحسابات.",
        difficulty: "مرتفعة — تتطلب دقة رقمية ومثابرة واجتياز امتحانات مهنية متطلبة.",
        studentDay: "09:00 محاضرة محاسبة مالية؛ 12:00 تطبيق تحليل ميزانيات؛ 15:00 قوانين ضرائب؛ 18:00 حل امتحانات.",
        careers: ["مدقق/ة حسابات في مكاتب كبرى (Big 4)", "مراقب/ة مالي/ة في شركات", "محلل/ة مالي/ة ومستشار/ة ضرائب"],
        workday: "09:00 فحص تقارير مالية وأنظمة ERP؛ 11:30 جلسة تدقيق مع عميل؛ 14:30 تخطيط ضريبي وميزانية؛ 17:30 رقابة.",
        continuation: "سنة الإكمال، تدريب لمدة سنتين وامتحانات مجلس المدققين (أو MBA).",
        pros: ["مهنة مستقرة ومطلوبة في كل قطاع", "أساس ممتاز للوصول إلى مناصب CFO والإدارة المالية"],
        cons: ["عبء امتحانات المجلس وسنة الإكمال", "ساعات عمل طويلة في مواسم التقارير"],
        idealFor: "الأشخاص المنظمون والدقيقون المحبون للأرقام والمالية والأعمال.",
        skillsToBuild: "إتقان Excel، الدقة الرقمية، قراءة التقارير المالية والعمل المنهجي."
      },
      en: {
        about: "A financial-business track focused on financial reporting, auditing, tax law, valuation, and corporate controllership.",
        subjects: ["Financial Accounting & IFRS", "Auditing", "Tax Law", "Corporate Finance & Valuation", "Managerial Accounting"],
        duration: "3.5 years for B.A. + optional completion year for CPA board exams.",
        difficulty: "High — demands numerical precision, consistency, and rigorous board exam prep.",
        studentDay: "09:00 Financial accounting lecture; 12:00 balance-sheet lab; 15:00 tax law; 18:00 practice exams.",
        careers: ["CPA / Auditor at Big 4 & leading firms", "Corporate Controller / Assistant Controller", "Financial Analyst & Tax Consultant"],
        workday: "09:00 Reviewing ERP & financial statements; 11:30 client audit sync; 14:30 tax/budget review; 17:30 reconciliation.",
        continuation: "Completion year, 2-year accounting internship, CPA board exams, or MBA.",
        pros: ["Stable, universally needed profession", "Clear path toward CFO and executive finance roles"],
        cons: ["Heavy board exam workload", "Longer hours during quarterly/annual reporting seasons"],
        idealFor: "Organized, detail-focused analytical thinkers drawn to finance and business.",
        skillsToBuild: "Advanced Excel, numerical accuracy, financial statement literacy, and structured habits."
      }
    },
    industrial: {
      he: {
        about: "תואר הנדסי המחבר בין טכנולוגיה, ניהול, נתונים ואופטימיזציה של תהליכים ומערכות בארגונים ובהייטק.",
        subjects: ["חקר ביצועים ואופטימיזציה", "סטטיסטיקה והסתברות הנדסית", "מערכות מידע ובסיסי נתונים", "ניהול פרויקטים ותפעול", "כלכלה הנדסית ואנליטיקה"],
        duration: "4 שנים לתואר מהנדס (B.Sc.).",
        difficulty: "גבוהה — שילוב של מתמטיקה והנדסה עם ניהול, נתונים ומחשוב.",
        studentDay: "09:00 הרצאה בחקר ביצועים; 12:00 מעבדת SQL ו-Python; 15:00 סדנת ניהול פרויקטים; 18:00 תרגיל בסטטיסטיקה.",
        careers: ["מנהל/ת פרויקטים ומוצר (PM) בהייטק", "מהנדס/ת נתונים / BI ואנליטיקה עסקית", "מהנדס/ת תפעול, שרשרת אספקה ומערכות מידע"],
        workday: "09:30 בניית דשבורד מדדי ביצוע (KPIs); 11:30 ישיבת סנכרון בין הנדסה להנהלה; 14:30 ייעול תהליך עסקי; 17:00 תכנון לוח זמנים.",
        continuation: "תואר שני בהנדסת תעשייה, מדעי הנתונים או מנהל עסקים (MBA).",
        pros: ["שילוב מבוקש של הנדסה, דאטה וניהול", "מעבר חלק לתפקידי מוצר, אנליזה והובלה בהייטק"],
        cons: ["4 שנות לימוד עמוסות במתמטיקה ותחומים מגוונים", "דורש יכולת לנוע בין פרטים טכניים לתמונה עסקית"],
        idealFor: "מי שרוצה בסיס הנדסי ונתונים חזק יחד עם עבודה מול אנשים, פרויקטים וניהול.",
        skillsToBuild: "מתמטיקה 4–5 יח״ל, אקסל, SQL/Python בסיסי ויכולת הובלת משימות."
      },
      ar: {
        about: "لقب هندسي يجمع بين التكنولوجيا، الإدارة، البيانات وتحسين العمليات والأنظمة في المؤسسات والهايتك.",
        subjects: ["بحوث العمليات والتحسين", "الإحصاء والاحتمالات الهندسية", "أنظمة المعلومات وقواعد البيانات", "إدارة المشاريع والتشغيل", "الاقتصاد الهندسي والتحليلات"],
        duration: "4 سنوات للّقب مهندس (B.Sc.).",
        difficulty: "مرتفعة — دمج بين الرياضيات والهندسة والإدارة والبيانات.",
        studentDay: "09:00 محاضرة بحوث عمليات؛ 12:00 مختبر SQL وPython؛ 15:00 ورشة إدارة مشاريع؛ 18:00 تمارين إحصاء.",
        careers: ["مدير/ة مشاريع ومنتج (PM) في الهايتك", "مهندس/ة بيانات وذكاء أعمال (BI)", "مهندس/ة تشغيل وسلاسل إمداد وأنظمة معلومات"],
        workday: "09:30 بناء لوحة مؤشرات أداء (KPIs)؛ 11:30 اجتماع تنسيق بين الهندسة والإدارة؛ 14:30 تحسين عملية؛ 17:00 جدولة.",
        continuation: "لقب ثانٍ في الهندسة الصناعية، علم البيانات أو إدارة الأعمال (MBA).",
        pros: ["مزيج مطلوب جدًا من الهندسة والبيانات والإدارة", "اندماج ممتاز في وظائف المنتج والتحليل والقيادة"],
        cons: ["4 سنوات دراسة مكثفة بالرياضيات والمواد المتنوعة", "يتطلب مرونة بين التفاصيل التقنية والرؤية الإدارية"],
        idealFor: "من يريد أساسًا هندسيًا وكميًا قويًا مع العمل على المشاريع والتواصل الإداري.",
        skillsToBuild: "رياضيات 4–5 وحدات، Excel، أساسيات SQL/Python ومهارات تنظيم."
      },
      en: {
        about: "An engineering degree bridging technology, data analytics, operations optimization, and management across tech and industry.",
        subjects: ["Operations Research & Optimization", "Engineering Statistics", "Information Systems & Databases", "Project & Operations Management", "Engineering Economics"],
        duration: "4 years for B.Sc. in Engineering.",
        difficulty: "High — combines quantitative engineering math with systems, data, and management.",
        studentDay: "09:00 Operations research lecture; 12:00 SQL & Python lab; 15:00 project management studio; 18:00 stats problem sets.",
        careers: ["Project / Product Manager in tech", "BI / Data & Business Analyst", "Operations, Supply Chain & Systems Engineer"],
        workday: "09:30 Building KPI dashboards; 11:30 cross-team sync; 14:30 process optimization; 17:00 roadmap planning.",
        continuation: "M.Sc. in Industrial Engineering, Data Science, or MBA.",
        pros: ["Highly versatile blend of engineering, data, and leadership", "Strong gateway into tech PM, BI, and operations roles"],
        cons: ["Demanding 4-year curriculum across many disciplines", "Requires switching smoothly between technical and business views"],
        idealFor: "Structured problem-solvers who enjoy both quantitative systems and leading projects with people.",
        skillsToBuild: "4–5 unit math, Excel, basic SQL/Python, and project coordination."
      }
    },
    electrical: {
      he: {
        about: "תואר הנדסי מעמיק באלקטרוניקה, פיזיקה, עיבוד אותות, שבבים (VLSI), תקשורת ומערכות אנרגיה וחומרה.",
        subjects: ["פיזיקה ואלקטרומגנטיות", "מעגלים חשמליים ואלקטרוניקה", "אותות ומערכות ועיבוד דיגיטלי", "תכנון שבבים ומערכות משובצות", "תקשורת ובקרה"],
        duration: "4 שנים לתואר מהנדס (B.Sc.).",
        difficulty: "גבוהה מאוד — מהתארים התובעניים בפיזיקה ומתמטיקה; מעבדות ופרויקטי חומרה.",
        studentDay: "08:30 הרצאה באותות ומערכות; 11:30 מעבדת אלקטרוניקה ומדידות; 15:00 תרגול שדות אלקטרומגנטיים; 19:00 פרויקט.",
        careers: ["מהנדס/ת פיתוח שבבים וחומרה (Chip Design / VLSI)", "מהנדס/ת מערכות משובצות (Embedded) ו-RF", "מהנדס/ת אנרגיה, בקרה ותקשורת"],
        workday: "09:30 סימולציית מעגל או שבב; 12:00 בדיקות מעבדה עם אוסצילוסקופ; 15:00 סנכרון עם צוות תוכנה/חומרה; 17:30 דוח.",
        continuation: "תואר שני (M.Sc.) בהנדסת חשמל, ננו-אלקטרוניקה, רובוטיקה או עיבוד אותות.",
        pros: ["ביקוש חזק בתעשיית השבבים והחומרה בישראל", "בסיס מדעי-הנדסי עמוק ושכר גבוה"],
        cons: ["עומס כבד במתמטיקה ופיזיקה", "לימודים אינטנסיביים מאוד לאורך 4 שנים"],
        idealFor: "אוהבי פיזיקה, מתמטיקה, טכנולוגיה עמוקה ובניית מערכות חומרה ומעגלים.",
        skillsToBuild: "מתמטיקה ופיזיקה 5 יח״ל, התמדה גבוהה ויכולת ניתוח מדעית."
      },
      ar: {
        about: "لقب هندسي معمّق في الإلكترونيات، الفيزياء، معالجة الإشارات، تصميم الرقائق (VLSI)، الاتصالات والطاقة.",
        subjects: ["الفيزياء والكهرومغناطيسية", "الدوائر الكهربائية والإلكترونيات", "الإشارات والأنظمة", "تصميم الرقائق والأنظمة المدمجة", "الاتصالات والتحكم"],
        duration: "4 سنوات للّقب مهندس (B.Sc.).",
        difficulty: "مرتفعة جدًا — من أصعب التخصصات في الرياضيات والفيزياء والمختبرات.",
        studentDay: "08:30 محاضرة إشارات وأنظمة؛ 11:30 مختبر إلكترونيات؛ 15:00 تمارين كهرومغناطيسية؛ 19:00 مشروع عتاد.",
        careers: ["مهندس/ة تصميم رقائق وعتاد (Chip Design / VLSI)", "مهندس/ة أنظمة مدمجة (Embedded) وRF", "مهندس/ة طاقة وتحكم واتصالات"],
        workday: "09:30 محاكاة دائرة أو شريحة؛ 12:00 فحص مخبري؛ 15:00 تنسيق مع فريق البرمجيات والعتاد؛ 17:30 توثيق.",
        continuation: "لقب ثانٍ (M.Sc.) في هندسة الكهرباء، النانو-إلكترونيات أو الروبوتيكا.",
        pros: ["طلب قوي في صناعة الرقائق والهايتك في إسرائيل", "أساس علمي هندسي متين ورواتب مرتفعة"],
        cons: ["عبء ثقيل في الرياضيات والفيزياء", "دراسة مكثفة جدًا لمدة 4 سنوات"],
        idealFor: "محبو الفيزياء والرياضيات والتقنية العميقة وبناء الأنظمة الإلكترونية.",
        skillsToBuild: "رياضيات وفيزياء 5 وحدات، مثابرة عالية وقدرة تحليلية."
      },
      en: {
        about: "An engineering degree deep in electronics, physics, signal processing, chip design (VLSI), telecom, and power systems.",
        subjects: ["Physics & Electromagnetics", "Circuits & Electronics", "Signals, Systems & DSP", "Chip Design (VLSI) & Embedded", "Communications & Control"],
        duration: "4 years for B.Sc. in Engineering.",
        difficulty: "Very high — among the most math- and physics-intensive engineering tracks.",
        studentDay: "08:30 Signals lecture; 11:30 electronics lab; 15:00 electromagnetics tutorial; 19:00 hardware project.",
        careers: ["Chip Design / VLSI & Hardware Engineer", "Embedded Systems & RF Engineer", "Power, Control & Telecom Engineer"],
        workday: "09:30 Circuit/RTL simulation; 12:00 lab testing; 15:00 hardware-software team sync; 17:30 verification report.",
        continuation: "M.Sc. in Electrical Engineering, Nanoelectronics, Robotics, or Signal Processing.",
        pros: ["High demand in Israel's semiconductor & hardware industry", "Deep scientific foundation and strong compensation"],
        cons: ["Heavy math and physics workload", "Intensive 4-year study schedule"],
        idealFor: "Strong physics/math students excited by hardware, electronics, and deep engineering.",
        skillsToBuild: "5-unit math & physics, persistence, and strong analytical problem-solving."
      }
    },
    medicine: {
      he: {
        about: "מסלול מקיף להכשרת רופאים: מדעי יסוד רפואיים, אנטומיה, פתולוגיה וסבבים קליניים במחלקות בתי החולים.",
        subjects: ["אנטומיה ופיזיולוגיה", "ביוכימיה, מיקרוביולוגיה ואימונולוגיה", "פרמקולוגיה ופתולוגיה", "רפואה פנימית, כירורגיה וילדים", "סבבים קליניים ואתיקה רפואית"],
        duration: "6 שנים (או 4 שנים במסלול ה־4־שנתי לבעלי תואר), + שנת סטאז׳ + התמחות.",
        difficulty: "גבוהה מאוד — תנאי קבלה תחרותיים, היקף חומר עצום ומחויבות קלינית ארוכה.",
        studentDay: "07:30 ביקור בוקר במחלקה בבית החולים; 11:00 הרצאה בפתולוגיה; 14:30 הדרכה קלינית ליד מיטת המטופל; 19:00 לימוד.",
        careers: ["רופא/ה בבית חולים", "רופא/ה בקהילה / רפואת משפחה", "מחקר רפואי והוראה אקדמית (MD/PhD)"],
        workday: "07:30 קבלת משמרת ובדיקת מטופלים; 10:30 ישיבת רופאים והחלטות טיפול; 14:00 פענוח בדיקות ומעקב; 17:30 תורנות/סיכום.",
        continuation: "שנת סטאז׳, בחינות רישוי, התמחות של 4–6 שנים ותת-התמחות.",
        pros: ["שליחות אנושית עמוקה והצלת חיים", "יציבות תעסוקתית גבוהה והערכה מקצועית"],
        cons: ["מסלול ארוך מאוד (10+ שנים עד מומחיות)", "תורנויות לילה, עומס רגשי ותנאי קבלה קשים"],
        idealFor: "בעלי חוסן נפשי, מסירות גבוהה, סקרנות מדעית ורצון אמיתי לטפל באנשים.",
        skillsToBuild: "ציונים גבוהים, אנגלית מדעית, הכנה למבחני מו״ר/מרק״ם וחוסן רגשי."
      },
      ar: {
        about: "مسار شامل لتأهيل الأطباء: العلوم الطبية الأساسية، التشريح، علم الأمراض، والتدريب السريري في أقسام المستشفيات.",
        subjects: ["التشريح والفيزيولوجيا", "الكيمياء الحيوية والمناعة", "الأدوية وعلم الأمراض", "الطب الباطني، الجراحة والأطفال", "الجولات السريرية وأخلاقيات الطب"],
        duration: "6 سنوات (أو 4 سنوات لمسار حملة اللقب)، + سنة ستاج + التخصص.",
        difficulty: "مرتفعة جدًا — قبول تنافسي للغاية، مادة علمية ضخمة والتزام سريري طويل.",
        studentDay: "07:30 جولة صباحية في القسم؛ 11:00 محاضرة باثولوجيا؛ 14:30 تدريب سريري؛ 19:00 دراسة ومراجعة.",
        careers: ["طبيب/ة في المستشفى", "طبيب/ة عائلة أو عيادات مجتمعية", "البحث الطبي والتدريس الأكاديمي"],
        workday: "07:30 استلام مناوبة وفحص مرضى؛ 10:30 اجتماع أطباء وخطط علاج؛ 14:00 قراءة فحوصات ومتابعة؛ 17:30 مناوبة.",
        continuation: "سنة ستاج، امتحانات الترخيص، وتخصص طبي لمدة 4–6 سنوات.",
        pros: ["رسالة إنسانية عميقة وإنقاذ حياة", "استقرار مهني ومكانة علمية رفيعة"],
        cons: ["مسار طويل جدًا (10+ سنوات حتى الاختصاص)", "مناوبات ليلية، ضغط نفسي وقبول صعب"],
        idealFor: "أصحاب الصبر والمرونة النفسية والشغف العلمي والرغبة الحقيقية في خدمة الإنسان.",
        skillsToBuild: "معدلات عالية جدًا، إنجليزية علمية، تحضير لاختبارات القبول (מור/מרקם) وثبات نفسي."
      },
      en: {
        about: "Comprehensive physician training covering foundational medical sciences, anatomy, pathology, and hospital clinical rotations.",
        subjects: ["Anatomy & Physiology", "Biochemistry & Immunology", "Pharmacology & Pathology", "Internal Medicine, Surgery & Pediatrics", "Clinical Rotations & Ethics"],
        duration: "6 years (or 4-year graduate track) + 1-year internship + residency.",
        difficulty: "Very high — highly competitive admission, massive curriculum, and demanding clinical hours.",
        studentDay: "07:30 Morning hospital rounds; 11:00 pathology lecture; 14:30 bedside clinical training; 19:00 study.",
        careers: ["Hospital Physician / Specialist", "Community / Family Physician", "Medical Research & Academic Medicine"],
        workday: "07:30 Patient rounds; 10:30 clinical team case review; 14:00 diagnostics & treatment updates; 17:30 shifts.",
        continuation: "Internship year, licensing exams, and 4–6 year medical residency.",
        pros: ["Deep human impact and life-saving work", "High career stability and professional respect"],
        cons: ["Very long training path (10+ years to specialist)", "Night shifts, emotional intensity, and steep cutoffs"],
        idealFor: "Resilient, deeply dedicated learners with scientific curiosity and compassion.",
        skillsToBuild: "Top academic grades, scientific English, MOR/MIRKAM prep, and emotional stamina."
      }
    },
    social: {
      he: {
        about: "תואר טיפולי-חברתי המשלב תיאוריה בפסיכולוגיה וסוציולוגיה עם הכשרה מעשית מודרכת בליווי פרטים, משפחות וקהילות.",
        subjects: ["שיטות התערבות פרטניות וקבוצתיות", "מדיניות רווחה וזכויות חברתיות", "פסיכופתולוגיה והתפתחות האדם", "אתיקה מקצועית וטיפול משפחתי", "הכשרה מעשית מודרכת בשטח"],
        duration: "3 שנים לתואר ראשון (B.S.W.) המקנה רישום בפנקס העובדים הסוציאליים.",
        difficulty: "בינונית — עומס רגשי ומעשי של ימי הכשרה בשטח לצד לימודים אקדמיים.",
        studentDay: "09:00 יום הכשרה מעשית במחלקת רווחה/מרפאה; 14:00 הדרכה קבוצתית; 16:30 הרצאה במדיניות חברתית.",
        careers: ["עו״ס במחלקות רווחה עירוניות", "עו״ס בבתי חולים, קופות חולים ובריאות הנפש", "ליווי נוער, קשישים ועמותות חברתיות"],
        workday: "09:00 שיחת ליווי עם משפחה; 11:30 ועדה רב-מקצועית; 14:00 כתיבת דוח והפניה למיצוי זכויות; 16:00 הדרכה.",
        continuation: "תואר שני בעבודה סוציאלית (קלינית/טיפולית), פסיכותרפיה או ניהול ארגונים חברתיים.",
        pros: ["הסמכה מקצועית ישירה כבר בתואר ראשון", "עבודה משמעותית עם שליחות חברתית אמיתית"],
        cons: ["שחיקה רגשית ועומס תיקים", "שכר התחלתי מתון במגזר הציבורי (משתפר עם תואר שני והתמחות)"],
        idealFor: "אנשים בעלי אמפתיה, סבלנות, חוסן רגשי ורצון לשנות מציאות חברתית.",
        skillsToBuild: "הקשבה פעילה, התנדבות קהילתית, גבולות רגשיים ויכולת כתיבה וניסוח."
      },
      ar: {
        about: "لقب علاجي-اجتماعي يجمع بين علم النفس والاجتماع والتدريب الميداني الموجّه لمرافقة الأفراد والعائلات والمجتمعات.",
        subjects: ["أساليب التدخل الفردي والجماعي", "سياسات الرفاه والحقوق الاجتماعية", "علم النفس المرضي والنمو البشري", "الأخلاقيات المهنية والعلاج الأسري", "التدريب الميداني الموجّه"],
        duration: "3 سنوات للّقب الأول (B.S.W.) مع إمكانية التسجيل في سجل العاملين الاجتماعيين.",
        difficulty: "متوسطة — تتضمن أيام تدريب ميداني عملية وضغطًا عاطفيًا إلى جانب الدراسة.",
        studentDay: "09:00 يوم تدريب ميداني في مكتب رفاه/عيادة؛ 14:00 إشراف جماعي؛ 16:30 محاضرة سياسات اجتماعية.",
        careers: ["عامل/ة اجتماعي/ة في أقسام الرفاه بالبلديات", "عامل/ة اجتماعي/ة في المستشفيات وصناديق المرضى", "مرافقة الشبيبة، المسنين والجمعيات"],
        workday: "09:00 جلسة دعم مع عائلة؛ 11:30 لجنة مهنية متعددة التخصصات؛ 14:00 تقرير وتوجيه حقوق؛ 16:00 إشراف.",
        continuation: "لقب ثانٍ في العمل الاجتماعي العلاجي، العلاج النفسي أو إدارة المؤسسات الاجتماعية.",
        pros: ["تأهيل مهني مباشر من اللقب الأول", "عمل إنساني هادف وأثر اجتماعي ملموس"],
        cons: ["إرهاق عاطفي وكثرة ملفات", "راتب ابتدائي معتدل في القطاع العام"],
        idealFor: "أصحاب التعاطف والصبر والصلابة النفسية والرغبة في دعم المجتمع.",
        skillsToBuild: "الإصغاء الفعّال، التطوع المجتمعي، وضع حدود نفسية ومهارات التوثيق."
      },
      en: {
        about: "A human-centered degree combining psychology, social policy, and supervised fieldwork supporting individuals and families.",
        subjects: ["Individual & Group Intervention", "Social Policy & Welfare Rights", "Psychopathology & Human Development", "Professional Ethics & Family Care", "Supervised Field Practicum"],
        duration: "3 years for B.S.W. leading to licensed social worker registration.",
        difficulty: "Moderate — combines academic study with hands-on fieldwork and emotional responsibility.",
        studentDay: "09:00 Fieldwork placement at welfare/health center; 14:00 group supervision; 16:30 social policy seminar.",
        careers: ["Municipal Social Worker", "Hospital / HMO / Mental Health Social Worker", "Youth, Elderly & NGO Support Coordinator"],
        workday: "09:00 Family support session; 11:30 multidisciplinary case meeting; 14:00 documentation & rights advocacy; 16:00 supervision.",
        continuation: "M.S.W. (Clinical track), psychotherapy training, or social service management.",
        pros: ["Direct professional license from B.S.W.", "Deeply meaningful, community-impact work"],
        cons: ["Emotional fatigue and heavy caseloads", "Modest starting public-sector pay (improves with M.S.W.)"],
        idealFor: "Empathetic, patient communicators with emotional resilience and a drive to help others.",
        skillsToBuild: "Active listening, community volunteering, emotional boundaries, and clear case writing."
      }
    }
  };

  // Real Israeli universities & colleges per major (with explicit verification flags & official URLs)
  const INSTITUTIONS_BY_MAJOR = {
    cs: [
      {
        id: "tau", region: "center", type: "university", funded: true,
        name: { he: "אוניברסיטת תל אביב", ar: "جامعة تل أبيب", en: "Tel Aviv University" },
        city: { he: "תל אביב-יפו", ar: "تل أبيب-يافا", en: "Tel Aviv" },
        program: { he: "תואר ראשון במדעי המחשב (B.Sc.)", ar: "لقب أول في علوم الحاسوب (B.Sc.)", en: "B.Sc. in Computer Science" },
        duration: { he: "3 שנים", ar: "3 سنوات", en: "3 years" },
        admission: { he: "סכם מדעים מדויקים ~705+, פסיכומטרי 660+, מתמטיקה 5 יח״ל 80+ או 4 יח״ל 88+ (או בחינת סיווג).", ar: "سخم ~705+، بسيخومتري 660+، رياضيات 5 وحدات 80+ أو 4 وحدات 88+.", en: "Composite cutoff ~705+, Psychometric 660+, Math 5u 80+ or 4u 88+ (or placement test)." },
        psychoBagrut: { he: "פסיכומטרי 660+ ושקלול בגרויות גבוה", ar: "بسيخومتري 660+ ومعدل بجروت عالٍ", en: "Psychometric 660+ & high Bagrut" },
        languageReq: { he: "סיווג אנגלית (לפחות מתקדמים א׳; פטור עד סוף שנה א׳) ועברית/יע״ל לפי תקנון האוניברסיטה.", ar: "تصنيف إنجليزية + متطلبات العبرية/يعيل وفق أنظمة الجامعة.", en: "English classification + Hebrew/YAEL per university rules." },
        tuition: { he: "אומדן לתכנון בלבד לפי דוגמת אוניברסיטת תל אביב בתשפ״ז (12,168 ₪ לשנה). יש לבדוק את התעריף למסלול.", ar: "تقدير للتخطيط حسب مثال جامعة تل أبيب لعام 2026/27 (12,168 ₪ سنويًا). تحقّق من قسط المسار.", en: "Planning example based on Tel Aviv University’s 2026/27 undergraduate rate (₪12,168/year). Verify the program fee." },
        scholarships: { he: "מלגות סיוע כלכלי, הצטיינות ופר״ח (זכאות נבדקת באתר המלגות).", ar: "منح اقتصادية، تفوّق وبيرح (تُفحص الأهلية في موقع الجامعة).", en: "Need/merit grants & Perach (verify eligibility)." },
        dorms: { he: "יש מעונות (כגון מעונות איינשטיין, כ־2,100–2,200 ₪/חודש לחדר משותף לדוגמה — לבדוק מחירון עדכני).", ar: "يتوفر سكن طلابي (~2,100–2,200 ₪/شهر كمثال تقريبي — يجب فحص التسعيرة).", en: "Student dorms available (check current rates & eligibility)." },
        dormUrl: "https://deanstudents.tau.ac.il/tau_housing",
        url: "https://exact-sciences.tau.ac.il/yedion_computer_programs_bsc"
      },
      {
        id: "haifa", region: "north", type: "university", funded: true,
        name: { he: "אוניברסיטת חיפה", ar: "جامعة حيفا", en: "University of Haifa" },
        city: { he: "חיפה", ar: "حيفا", en: "Haifa" },
        program: { he: "תואר ראשון במדעי המחשב (B.Sc.)", ar: "لقب أول في علوم الحاسوب (B.Sc.)", en: "B.Sc. in Computer Science" },
        duration: { he: "3 שנים", ar: "3 سنوات", en: "3 years" },
        admission: { he: "סכם 700+ (המתנה 680–699), מתמטיקה 5 יח״ל 75+ או 4 יח״ל 90+; קיימים גם אפיקי קבלה חלופיים.", ar: "سخم 700+ (انتظار 680–699)، رياضيات 5 وحدات 75+ أو 4 وحدات 90+.", en: "Composite 700+ (waitlist 680–699), Math 5u 75+ or 4u 90+." },
        psychoBagrut: { he: "סכם 700+ (או מסלול מותאם לפי תקנון)", ar: "سخم 700+ أو مسار بديل وفق الأنظمة", en: "Composite 700+ or alternative track" },
        languageReq: { he: "אנגלית רמת טרום-בסיסי ומעלה, ועמידה בדרישות הידע בעברית (יע״ל/יעלנ״ט במידת הצורך).", ar: "إنجليزية مستوى تمهيدي على الأقل + متطلبات اللغة العبرية (يعيل).", en: "English placement & Hebrew/YAEL requirement where applicable." },
        tuition: { he: "אומדן לתכנון בלבד לפי דוגמת אוניברסיטת תל אביב בתשפ״ז (12,168 ₪ לשנה). יש לבדוק את התעריף למסלול.", ar: "تقدير للتخطيط حسب مثال جامعة تل أبيب لعام 2026/27 (12,168 ₪ سنويًا). تحقّق من قسط المسار.", en: "Planning example based on Tel Aviv University’s 2026/27 undergraduate rate (₪12,168/year). Verify the program fee." },
        scholarships: { he: "מלגות דיקנאט הסטודנטים, מלגות חברתיות ופר״ח (בכפוף לתנאי זכאות).", ar: "منح عمادة الطلبة ومنح اجتماعية وبيرح (حسب الأهلية).", en: "Dean of Students grants & Perach (verify eligibility)." },
        dorms: { he: "יש מעונות בקמפוס (מעונות פדרמן/טליה — יש לבדוק זמינות ומחירון באתר המעונות).", ar: "يتوفر سكن داخل الحرم (يجب فحص التوفر والأسعار بالموقع).", en: "On-campus dorms available (verify rates)." },
        dormUrl: "https://dekanat.haifa.ac.il/%D7%94%D7%99%D7%97%D7%99%D7%93%D7%94-%D7%9C%D7%9E%D7%A2%D7%95%D7%A0%D7%95%D7%AA-%D7%95%D7%93%D7%99%D7%95%D7%A8/",
        url: "https://admissions.haifa.ac.il/"
      },
      {
        id: "mta", region: "center", type: "college", funded: true,
        name: { he: "המכללה האקדמית תל אביב-יפו (MTA)", ar: "الكلية الأكاديمية تل أبيب–يافا (MTA)", en: "Academic College of Tel Aviv–Yaffo" },
        city: { he: "תל אביב-יפו", ar: "تل أبيب–يافا", en: "Tel Aviv–Yaffo" },
        program: { he: "תואר ראשון במדעי המחשב (B.Sc.)", ar: "لقب أول في علوم الحاسوب (B.Sc.)", en: "B.Sc. in Computer Science" },
        duration: { he: "3 שנים", ar: "3 سنوات", en: "3 years" },
        admission: { he: "מתמטיקה 4 יח״ל 90+ או 5 יח״ל 70+, ציון משולב 630+ או פסיכומטרי 670+ או בגרות 102+ (ויש מסלולים מתוגברים/מכינה).", ar: "رياضيات 4 وحدات 90+ أو 5 وحدات 70+، علامة مدمجة 630+ أو بسيخومتري 670+ أو بجروت 102+.", en: "Math 4u 90+ or 5u 70+, combined 630+ or Psychometric 670+ or Bagrut 102+ (prep tracks exist)." },
        psychoBagrut: { he: "פסיכומטרי 670+ או משולב 630+ או בגרות 102+", ar: "بسيخومتري 670+ أو مدمج 630+ أو بجروت 102+", en: "Psychometric 670+ / combined 630+ / Bagrut 102+" },
        languageReq: { he: "אנגלית 100+ בפרק האנגלית/אמי״ר; דרישות עברית לפי תקנון המכללה.", ar: "إنجليزية 100+ في البسيخومتري/أمير؛ ومتطلبات العبرية حسب النظام.", en: "English 100+ (Psychometric/AMIR) + Hebrew requirement." },
        tuition: { he: "אומדן לתכנון בלבד לפי דוגמת אוניברסיטת תל אביב בתשפ״ז (12,168 ₪ לשנה). יש לבדוק את התעריף למסלול.", ar: "تقدير للتخطيط حسب مثال جامعة تل أبيب لعام 2026/27 (12,168 ₪ سنويًا). تحقّق من قسط المسار.", en: "Planning example based on Tel Aviv University’s 2026/27 undergraduate rate (₪12,168/year). Verify the program fee." },
        scholarships: { he: "מלגות משרד הביטחון, דיקנאט, פר״ח ומלגות הצטיינות (בבדיקה באתר המכללה).", ar: "منح تفوّق، عمادة الطلبة وبيرح (تُفحص في موقع الكلية).", en: "Dean & merit scholarships (verify online)." },
        dorms: { he: "יש מעונות סטודנטים בקמפוס יפו.", ar: "يوجد سكن طلابي تابع للكلية.", en: "Student dorms available." },
        dormUrl: "https://www.mta.ac.il/dormitories",
        url: "https://www.mta.ac.il/"
      },
      {
        id: "colman", region: "center", type: "college", funded: false,
        name: { he: "המסלול האקדמי המכללה למינהל", ar: "الكلية الأكاديمية للإدارة (ريشون لتسيون)", en: "College of Management Academic Studies" },
        city: { he: "ראשון לציון", ar: "ريشون لتسيون", en: "Rishon LeZion" },
        program: { he: "תואר ראשון במדעי המחשב (B.Sc.)", ar: "لقب أول في علوم الحاسوب (B.Sc.)", en: "B.Sc. in Computer Science" },
        duration: { he: "3 שנים", ar: "3 سنوات", en: "3 years" },
        admission: { he: "בגרות 85+ עם מתמטיקה 5 יח״ל 70+ / 4 יח״ל 80+ ומבדק פנימי, או פסיכומטרי 600+ וכמותי 120+.", ar: "بجروت 85+ مع رياضيات 5 وحدات 70+ / 4 وحدات 80+ وفحص داخلي، أو بسيخومتري 600+ وكمّي 120+.", en: "Bagrut 85+ with Math 5u 70+ / 4u 80+ & internal test, or Psychometric 600+ (quant 120+)." },
        psychoBagrut: { he: "פסיכומטרי 600+ או בגרות 85+ עם מבדק פנימי", ar: "بسيخومتري 600+ أو بجروت 85+ مع اختبار داخلي", en: "Psychometric 600+ or Bagrut 85+ + internal exam" },
        languageReq: { he: "אנגלית ודרישות קבלה לשפה בהתאם לתקנון המכללה (יש לאמת פרטים באתר).", ar: "شروط الإنجليزية واللغة وفق أنظمة الكلية (يُرجى التحقق).", en: "English & language placement per college rules (verify online)." },
        tuition: { he: "מוסד פרטי (לא מתוקצב) — אומדן שנה א׳ סביב 38,900 ₪ (יש לאמת בתקנון השנתי).", ar: "مؤسسة خاصة غير مموّلة — تقدير السنة الأولى نحو 38,900 ₪ (يجب التأكد).", en: "Private (non-funded) — Year 1 estimate ~₪38,900 (confirm official tariff)." },
        scholarships: { he: "מלגות סיוע והצטיינות של המכללה (זכאות משתנה לפי תקנון).", ar: "منح مساعدة وتفوّق من الكلية (حسب الأهلية).", en: "Institutional merit & need grants (verify online)." },
        dorms: { he: "לא דווחו מעונות מוסדיים במאגר הקיים — יש לבדוק פתרונות דיור בסביבה.", ar: "لا معلومات مؤكدة عن سكن تابع للمؤسسة — افحص السكن في المنطقة.", en: "Institution-run dorms not confirmed — check nearby housing." },
        url: "https://www.colman.ac.il/"
      }
    ],
    psych: [
      {
        id: "mta", region: "center", type: "college", funded: true,
        name: { he: "המכללה האקדמית תל אביב-יפו (MTA)", ar: "الكلية الأكاديمية تل أبيب–يافا (MTA)", en: "Academic College of Tel Aviv–Yaffo" },
        city: { he: "תל אביב-יפו", ar: "تل أبيب–يافا", en: "Tel Aviv–Yaffo" },
        program: { he: "תואר ראשון בפסיכולוגיה (B.A.)", ar: "لقب أول في علم النفس (B.A.)", en: "B.A. in Psychology" },
        duration: { he: "3 שנים", ar: "3 سنوات", en: "3 years" },
        showAdmissionRoutes: true,
        admission: { he: "תנאי סף במתמטיקה: 3 יח״ל 80+ או 4–5 יח״ל 55+. בנוסף נדרש אחד ממסלולי הקבלה המפורטים להלן.", ar: "الحد الأدنى في الرياضيات 80 في 3 وحدات أو 55 في 4 أو 5 وحدات. يجب أيضًا استيفاء أحد مسارات القبول أدناه.", en: "Minimum math grade: 80 for 3 units or 55 for 4 or 5 units. You must also meet one of the admission routes below." },
        psychoBagrut: { he: "פסיכומטרי 605+ עם זכאות לבגרות, או ציון משולב 620+, או בגרות 102+ עם מתמטיקה 4 יח״ל 75+ או 5 יח״ל 60+, או בגרות 104+ עם מתמטיקה 3 יח״ל 90+, 4 יח״ל 70+ או 5 יח״ל 60+.", ar: "بسيخومتري 605 مع استحقاق البجروت، أو علامة مدمجة 620، أو معدّل بجروت 102 مع رياضيات 4 وحدات بعلامة 75 أو 5 بعلامة 60، أو معدّل 104 مع رياضيات 3 وحدات بعلامة 90 أو 4 بعلامة 70 أو 5 بعلامة 60. الأرقام حدود دنيا.", en: "Psychometric 605+ with Bagrut eligibility, combined score 620+, Bagrut average 102+ with math (4 units 75+ or 5 units 60+), or average 104+ with math (3 units 90+, 4 units 70+ or 5 units 60+)." },
        languageReq: { he: "אנגלית 85+ בפרק האנגלית בפסיכומטרי או באמיר/אמירנט. יש לבדוק גם את דרישות העברית במכללה.", ar: "الإنجليزية 85 على الأقل في قسم الإنجليزية بالبسيخومتري أو امتحان أمير أو أميرنت. تحقّق أيضًا من متطلبات العبرية لدى الكلية.", en: "English 85+ on the psychometric English section or AMIR/AMIRNET. Check the college’s Hebrew requirements as well." },
        tuition: { he: "אומדן לתכנון בלבד לפי דוגמת אוניברסיטת תל אביב בתשפ״ז (12,168 ₪ לשנה). יש לבדוק את התעריף למסלול.", ar: "تقدير للتخطيط حسب مثال جامعة تل أبيب لعام 2026/27 (12,168 ₪ سنويًا). تحقّق من قسط المسار.", en: "Planning example based on Tel Aviv University’s 2026/27 undergraduate rate (₪12,168/year). Verify the program fee." },
        scholarships: { he: "מלגות סיוע, דיקנאט ופר״ח (לפי זכאות).", ar: "منح عمادة، مساعدة مالية وبيرح.", en: "Dean, need-based & Perach grants." },
        dorms: { he: "יש מעונות סטודנטים בקמפוס.", ar: "يوجد سكن طلابي في الحرم.", en: "On-campus dorms available." },
        dormUrl: "https://www.mta.ac.il/dormitories",
        url: "https://campaigns.mta.ac.il/campaigns/ba/psychology"
      },
      {
        id: "haifa", region: "north", type: "university", funded: true,
        name: { he: "אוניברסיטת חיפה", ar: "جامعة حيفا", en: "University of Haifa" },
        city: { he: "חיפה", ar: "حيفا", en: "Haifa" },
        program: { he: "תואר ראשון בפסיכולוגיה (B.A.)", ar: "لقب أول في علم النفس (B.A.)", en: "B.A. in Psychology" },
        duration: { he: "3 שנים", ar: "3 سنوات", en: "3 years" },
        admission: { he: "ציון סכם 650+ (טווח המתנה 630–649) ותעודת בגרות מלאה.", ar: "سخم 650+ (نطاق انتظار 630–649) وشهادة بجروت كاملة.", en: "Composite score 650+ (waitlist 630–649) & full Bagrut." },
        psychoBagrut: { he: "סכם משוקלל 650+ (בגרות + פסיכומטרי)", ar: "سخم موزون 650+ (بجروت + بسيخومتري)", en: "Composite 650+ (Bagrut + Psychometric)" },
        languageReq: { he: "אנגלית טרום-בסיסי ומעלה; לבוגרי תיכון לא-עברי: יע״ל/יעלנ״ט 90+ (או השלמה בשנה א׳).", ar: "إنجليزية تمهيدي على الأقل؛ وיעيل 90+ لخريجي المدارس غير العبرية.", en: "English placement + Hebrew YAEL 90+ if non-Hebrew high school." },
        tuition: { he: "אומדן לתכנון בלבד לפי דוגמת אוניברסיטת תל אביב בתשפ״ז (12,168 ₪ לשנה). יש לבדוק את התעריף למסלול.", ar: "تقدير للتخطيط حسب مثال جامعة تل أبيب لعام 2026/27 (12,168 ₪ سنويًا). تحقّق من قسط المسار.", en: "Planning example based on Tel Aviv University’s 2026/27 undergraduate rate (₪12,168/year). Verify the program fee." },
        scholarships: { he: "מלגות סיוע כלכלי, הצטיינות ופר״ח באתר דיקנאט הסטודנטים.", ar: "منح اقتصادية وتفوّق وبيرح عبر عمادة الطلبة.", en: "Dean of Students grants & Perach." },
        dorms: { he: "יש מעונות בקמפוס הכרמל.", ar: "يتوفر سكن في الحرم الجامعي.", en: "On-campus dorms available." },
        dormUrl: "https://dekanat.haifa.ac.il/%D7%94%D7%99%D7%97%D7%99%D7%93%D7%94-%D7%9C%D7%9E%D7%A2%D7%95%D7%A0%D7%95%D7%AA-%D7%95%D7%93%D7%99%D7%95%D7%A8/",
        url: "https://admissions.haifa.ac.il/social-sciences/program/3268/"
      },
      {
        id: "tau", region: "center", type: "university", funded: true,
        name: { he: "אוניברסיטת תל אביב", ar: "جامعة تل أبيب", en: "Tel Aviv University" },
        city: { he: "תל אביב-יפו", ar: "تل أبيب-يافا", en: "Tel Aviv" },
        program: { he: "תואר ראשון במדעי הפסיכולוגיה (B.A.)", ar: "لقب أول في علم النفس (B.A.)", en: "B.A. in Psychological Sciences" },
        duration: { he: "3 שנים", ar: "3 سنوات", en: "3 years" },
        admission: { he: "ציון התאמה סביב 660+ (משתנה לפי שנתון), או פסיכומטרי 730+ עם בגרות, או חלופות קורסים מקוונים.", ar: "علامة ملاءمة ~660+، أو بسيخومتري 730+ مع بجروت، أو مسارات بديلة عبر مساقات.", en: "Composite cutoff ~660+, or Psychometric 730+ with Bagrut, or online-course tracks." },
        psychoBagrut: { he: "סכם ~660+ / פסיכומטרי 730+", ar: "سخم ~660+ / بسيخومتري 730+", en: "Composite ~660+ / Psychometric 730+" },
        languageReq: { he: "אנגלית ועברית (יע״ל) בהתאם לדרישות הכלל-אוניברסיטאיות.", ar: "متطلبات الإنجليزية والعبرية (يعيل) وفق أنظمة الجامعة.", en: "University-wide English & Hebrew (YAEL) rules." },
        tuition: { he: "אומדן לתכנון בלבד לפי דוגמת אוניברסיטת תל אביב בתשפ״ז (12,168 ₪ לשנה). יש לבדוק את התעריף למסלול.", ar: "تقدير للتخطيط حسب مثال جامعة تل أبيب لعام 2026/27 (12,168 ₪ سنويًا). تحقّق من قسط المسار.", en: "Planning example based on Tel Aviv University’s 2026/27 undergraduate rate (₪12,168/year). Verify the program fee." },
        scholarships: { he: "מלגות סיוע והצטיינות של דקאנט הסטודנטים (נבדק לפי זכאות).", ar: "منح مساعدة وتفوّق من عمادة الطلبة.", en: "TAU Dean financial & merit aid." },
        dorms: { he: "יש מעונות סטודנטים.", ar: "يتوفر سكن طلابي.", en: "Student dorms available." },
        dormUrl: "https://deanstudents.tau.ac.il/tau_housing",
        url: "https://www.tau.ac.il/"
      },
      {
        id: "colman", region: "center", type: "college", funded: false,
        name: { he: "המסלול האקדמי המכללה למינהל", ar: "الكلية الأكاديمية للإدارة", en: "College of Management Academic Studies" },
        city: { he: "ראשון לציון", ar: "ريشون لتسيون", en: "Rishon LeZion" },
        program: { he: "תואר ראשון בפסיכולוגיה (B.A.)", ar: "لقب أول في علم النفس (B.A.)", en: "B.A. in Psychology" },
        duration: { he: "3 שנים", ar: "3 سنوات", en: "3 years" },
        admission: { he: "ממוצע בגרות משוקלל 94+, או פסיכומטרי 590+ עם בגרות 85+, או אקדמאים 85+.", ar: "معدل بجروت موزون 94+، أو بسيخومتري 590+ مع بجروت 85+، أو لقب أول 85+.", en: "Weighted Bagrut 94+, or Psychometric 590+ with Bagrut 85+, or prior degree 85+." },
        psychoBagrut: { he: "בגרות 94+ או פסיכומטרי 590+ + בגרות 85+", ar: "بجروت 94+ أو بسيخومتري 590+ وبجروت 85+", en: "Bagrut 94+ or Psychometric 590+ & Bagrut 85+" },
        languageReq: { he: "רמות אנגלית ועברית לפי תקנון המוסד.", ar: "متطلبات اللغة حسب أنظمة المؤسسة.", en: "English & Hebrew placement per college rules." },
        tuition: { he: "פרטי (לא מתוקצב) — אומדן ~37,900 ₪ שנה א׳ ו-~33,900 ₪ בשנים מתקדמות (~105,700 ₪ לתואר, ללא נלווים; יש לאמת בתקנון).", ar: "خاص غير مموّل — تقدير ~37,900 ₪ سنة أولى و~33,900 ₪ لاحقًا (يجب التأكد من الكلية).", en: "Private (non-funded) — est. ~₪37,900 Yr1 & ~₪33,900 Yr2–3 (verify online)." },
        scholarships: { he: "מלגות מכללה לפי תנאים (לבדוק באתר המוסד).", ar: "منح داخلية وفق شروط المؤسسة.", en: "Institutional scholarships (verify eligibility)." },
        dorms: { he: "לא אומתו מעונות מוסדיים.", ar: "لم يؤكد سكن تابع للمؤسسة.", en: "Institution-run dorms not confirmed." },
        url: "https://www.colman.ac.il/"
      }
    ],
    data: [
      {
        id: "haifa", region: "north", type: "university", funded: true,
        name: { he: "אוניברסיטת חיפה", ar: "جامعة حيفا", en: "University of Haifa" },
        city: { he: "חיפה", ar: "حيفا", en: "Haifa" },
        program: { he: "תואר ראשון במדעי הנתונים (B.Sc.)", ar: "لقب أول في علم البيانات (B.Sc.)", en: "B.Sc. in Data Science" },
        duration: { he: "3 שנים", ar: "3 سنوات", en: "3 years" },
        admission: { he: "סכם 700+ (המתנה 680–699), מתמטיקה 4 יח״ל 90+ או 5 יח״ל 75+; קיימים מסלולי קבלה חלופיים (כגון אופק).", ar: "سخم 700+ (انتظار 680–699)، رياضيات 4 وحدات 90+ أو 5 وحدات 75+.", en: "Composite 700+ (waitlist 680–699), Math 4u 90+ or 5u 75+." },
        psychoBagrut: { he: "סכם 700+ ומתמטיקה מוגברת", ar: "سخم 700+ ورياضيات متقدمة", en: "Composite 700+ & strong Math" },
        languageReq: { he: "אנגלית טרום-בסיסי ומעלה; יע״ל/יעלנ״ט 120+ למי שנדרש בעברית.", ar: "إنجليزية تمهيدي على الأقل؛ وיעيل 120+ بالعبرية لمن يلزم.", en: "English placement; Hebrew YAEL 120+ where required." },
        tuition: { he: "אומדן לתכנון בלבד לפי דוגמת אוניברסיטת תל אביב בתשפ״ז (12,168 ₪ לשנה). יש לבדוק את התעריף למסלול.", ar: "تقدير للتخطيط حسب مثال جامعة تل أبيب لعام 2026/27 (12,168 ₪ سنويًا). تحقّق من قسط المسار.", en: "Planning example based on Tel Aviv University’s 2026/27 undergraduate rate (₪12,168/year). Verify the program fee." },
        scholarships: { he: "מלגות סיוע והצטיינות דרך דיקנאט הסטודנטים.", ar: "منح مساعدة وتفوّق عبر عمادة الطلبة.", en: "Dean of Students grants." },
        dorms: { he: "יש מעונות בקמפוס.", ar: "يتوفر سكن في الحرم.", en: "On-campus dorms available." },
        dormUrl: "https://dekanat.haifa.ac.il/%D7%94%D7%99%D7%97%D7%99%D7%93%D7%94-%D7%9C%D7%9E%D7%A2%D7%95%D7%A0%D7%95%D7%AA-%D7%95%D7%93%D7%99%D7%95%D7%A8/",
        url: "https://shnaton2027.haifa.ac.il/2026/06/30/232-%D7%AA%D7%95%D7%90%D7%A8-%D7%A8%D7%90%D7%A9%D7%95%D7%9F-%D7%91%D7%9E%D7%93%D7%A2%D7%99-%D7%94%D7%A0%D7%AA%D7%95%D7%A0%D7%99%D7%9D-b-sc/"
      },
      {
        id: "technion", region: "north", type: "university", funded: true,
        name: { he: "הטכניון", ar: "التخنيון", en: "Technion" },
        city: { he: "חיפה", ar: "حيفا", en: "Haifa" },
        program: { he: "הנדסת נתונים ומידע (B.Sc.)", ar: "هندسة البيانات والمعلومات (B.Sc.)", en: "B.Sc. in Data & Information Engineering" },
        duration: { he: "4 שנים", ar: "4 سنوات", en: "4 years" },
        admission: { he: "סכם טכניוני משוער סביב ~91, מתמטיקה 5 יח״ל 70+ (או 4 יח״ל עם סיווג); קבלה תחרותית.", ar: "سخم تخنيوني تقديري نحو ~91، رياضيات 5 وحدات 70+.", en: "Estimated Technion cutoff ~91, Math 5u 70+ (competitive)." },
        psychoBagrut: { he: "סכם ~91 (שקלול בגרות ריאלית ופסיכומטרי)", ar: "سخم ~91 (موزون بجروت علمي وبسيخومتري)", en: "Technion score ~91" },
        languageReq: { he: "אנגלית 104+ בפסיכומטרי/אמי״ר; עברית לפי תקנון הטכניון.", ar: "إنجليزية 104+ في البسيخومتري/أمير؛ والعبرية حسب نظام التخنيون.", en: "English 104+ (Psychometric/AMIR) + Hebrew requirement." },
        tuition: { he: "אומדן לתכנון בלבד לפי דוגמת אוניברסיטת תל אביב בתשפ״ז (12,168 ₪ לשנה). יש לבדוק את התעריף למסלול.", ar: "تقدير للتخطيط حسب مثال جامعة تل أبيب لعام 2026/27 (12,168 ₪ سنويًا). تحقّق من قسط المسار.", en: "Planning example based on Tel Aviv University’s 2026/27 undergraduate rate (₪12,168/year). Verify the program fee." },
        scholarships: { he: "מלגות סיוע, הצטיינות ופר״ח (בכפוף לתנאים).", ar: "منح مساعدة وتفوّق وبيرح.", en: "Merit, need & Perach scholarships." },
        dorms: { he: "יש מעונות נרחבים בקמפוס הטכניון.", ar: "يتوفر سكن طلابي واسع في الحرم.", en: "Extensive on-campus dorms." },
        dormUrl: "https://dean.technion.ac.il/dormitories/",
        url: "https://www.technion.ac.il/"
      },
      {
        id: "afeka", region: "center", type: "college", funded: true,
        name: { he: "מכללת אפקה להנדסה", ar: "كلية أفيكا للهندسة", en: "Afeka College of Engineering" },
        city: { he: "תל אביב", ar: "تل أبيب", en: "Tel Aviv" },
        program: { he: "תואר ראשון במדעי הנתונים ובינה מלאכותית (B.Sc.)", ar: "لقب أول في علم البيانات والذكاء الاصطناعي (B.Sc.)", en: "B.Sc. in Data Science & AI" },
        duration: { he: "3–4 שנים (לבדוק מבנה מסלול עדכני באתר)", ar: "3–4 سنوات (راجع هيكل المسار بالموقع)", en: "3–4 years (confirm current track length)" },
        admission: { he: "ללא פסיכומטרי: מתמטיקה 4 יח״ל 85–90+ או 5 יח״ל 75–80+ (תלוי מוגבר מדעי) ואנגלית 4 יח״ל 70+/5 יח״ל 60+; או פסיכומטרי 600–620+ (כמותי 115+).", ar: "بدون بسيخومتري: رياضيات 4 وحدات 85–90+ أو 5 وحدات 75–80+؛ أو بسيخومتري 600–620+ (كمّي 115+).", en: "No-Psychometric Bagrut track (Math 4u 85–90+ / 5u 75–80+) or Psychometric 600–620+ (quant 115+)." },
        psychoBagrut: { he: "בגרות מדעית גבוהה או פסיכומטרי 600–620+", ar: "بجروت علمي عالٍ أو بسيخومتري 600–620+", en: "High science Bagrut or Psychometric 600–620+" },
        languageReq: { he: "אנגלית בבגרות 4 יח״ל 70+ / 5 יח״ל 60+ וסיווג אקדמי/עברית לפי התקנון.", ar: "إنجليزية بجروت 4 وحدات 70+ / 5 وحدات 60+ وتصنيف لغة.", en: "English 4u 70+ / 5u 60+ plus placement rules." },
        tuition: { he: "אומדן לתכנון בלבד לפי דוגמת אוניברסיטת תל אביב בתשפ״ז (12,168 ₪ לשנה). יש לבדוק את התעריף למסלול.", ar: "تقدير للتخطيط حسب مثال جامعة تل أبيب لعام 2026/27 (12,168 ₪ سنويًا). تحقّق من قسط المسار.", en: "Planning example based on Tel Aviv University’s 2026/27 undergraduate rate (₪12,168/year). Verify the program fee." },
        scholarships: { he: "מלגות מכללה, קרן לחיילים משוחררים ופר״ח.", ar: "منح الكلية وبيرح حسب الأهلية.", en: "College & Perach grants (verify eligibility)." },
        dorms: { he: "לא אומתו מעונות של המוסד עצמו.", ar: "لم يؤكد سكن تابع للكلية نفسها.", en: "Institution-run dorms not confirmed." },
        url: "https://www.afeka.ac.il/academic-departments/"
      }
    ],
    nursing: [
      {
        id: "tau", region: "center", type: "university", funded: true,
        name: { he: "אוניברסיטת תל אביב", ar: "جامعة تل أبيب", en: "Tel Aviv University" },
        city: { he: "תל אביב-יפו", ar: "تل أبيب-يافا", en: "Tel Aviv" },
        program: { he: "תואר ראשון במדעי האחיוּת / סיעוד (B.S.N.)", ar: "لقب أول في علوم التمريض (B.S.N.)", en: "B.S.N. in Nursing Sciences" },
        duration: { he: "3.5–4 שנים (כולל הסמכה קלינית)", ar: "3.5–4 سنوات (مع التأهيل السريري)", en: "3.5–4 years (incl. clinical certification)" },
        admission: { he: "פסיכומטרי 520+, ציון התאמה מינימלי 530+, מבדק התאמה למקצוע טיפולי וראיון לפי החלטת ועדת הקבלה.", ar: "بسيخومتري 520+، علامة ملاءمة 530+، اختبار ملاءمة لمهنة علاجية ومقابلة شخصية.", en: "Psychometric 520+, composite 530+, suitability screening & interview." },
        psychoBagrut: { he: "פסיכומטרי 520+ וסכם 530+", ar: "بسيخومتري 520+ وملاءمة 530+", en: "Psychometric 520+ & composite 530+" },
        languageReq: { he: "דרישות אנגלית ועברית (יע״ל) כלליות של האוניברסיטה, וכן אישורי חיסונים ובריאות.", ar: "شروط الإنجليزية والعبرية (يعيل) إضافة لشروط التطعيمات الصحية.", en: "University English/Hebrew rules plus mandatory health/vaccine clearances." },
        tuition: { he: "אומדן לתכנון בלבד לפי דוגמת אוניברסיטת תל אביב בתשפ״ז (12,168 ₪ לשנה). יש לבדוק את התעריף למסלול.", ar: "تقدير للتخطيط حسب مثال جامعة تل أبيب لعام 2026/27 (12,168 ₪ سنويًا). تحقّق من قسط المسار.", en: "Planning example based on Tel Aviv University’s 2026/27 undergraduate rate (₪12,168/year). Verify the program fee." },
        scholarships: { he: "מלגות משרד הבריאות/דקאנט והלוואות מותנות לעידוד אחים/ות (לבדוק זכאות).", ar: "منح وقروض وزارة الصحة والعمادة (تُفحص الأهلية).", en: "Ministry of Health / Dean grants (verify eligibility)." },
        dorms: { he: "יש מעונות (למשל איינשטיין, כ־2,100–2,200 ₪/חודש לדוגמה).", ar: "يتوفر سكن طلابي.", en: "Student dorms available." },
        dormUrl: "https://deanstudents.tau.ac.il/tau_housing",
        url: "https://go.tau.ac.il/he/med/ba/nursing?v=about"
      },
      {
        id: "haifa", region: "north", type: "university", funded: true,
        name: { he: "אוניברסיטת חיפה", ar: "جامعة حيفا", en: "University of Haifa" },
        city: { he: "חיפה", ar: "حيفا", en: "Haifa" },
        program: { he: "תואר ראשון במדעי האחיוּת (B.S.N.)", ar: "لقب أول في علوم التمريض (B.S.N.)", en: "B.S.N. in Nursing" },
        duration: { he: "4 שנים", ar: "4 سنوات", en: "4 years" },
        admission: { he: "סכם 580+ (המתנה 570–579), פסיכומטרי גולמי 550+, לפחות 8 יח״ל מדעיות בבגרות, ומבחן אינטליגנציה רגשית ממוחשב.", ar: "سخم 580+ (انتظار 570–579)، بسيخومتري 550+، 8 وحدات علمية على الأقل بالبجروت، واختبار ذكاء عاطفي.", en: "Composite 580+ (waitlist 570–579), Psychometric 550+, 8+ science Bagrut units, emotional intelligence screening." },
        psychoBagrut: { he: "פסיכומטרי 550+ וסכם 580+ + 8 יח״ל מדעיות", ar: "بسيخومتري 550+ وسخم 580+ و8 وحدات علمية", en: "Psychometric 550+, composite 580+, 8 science units" },
        languageReq: { he: "אנגלית טרום-בסיסי ומעלה, ועמידה בסף עברית (יע״ל/יעב״ץ) כנדרש.", ar: "إنجليزية تمهيدي على الأقل واجتياز متطلب العبرية (يعيل).", en: "English placement & Hebrew (YAEL) proficiency required." },
        tuition: { he: "אומדן לתכנון בלבד לפי דוגמת אוניברסיטת תל אביב בתשפ״ז (12,168 ₪ לשנה). יש לבדוק את התעריף למסלול.", ar: "تقدير للتخطيط حسب مثال جامعة تل أبيب لعام 2026/27 (12,168 ₪ سنويًا). تحقّق من قسط المسار.", en: "Planning example based on Tel Aviv University’s 2026/27 undergraduate rate (₪12,168/year). Verify the program fee." },
        scholarships: { he: "מלגות משרד הבריאות/דיקנאט ופר״ח (לפי תנאי שנת הרישום).", ar: "منح وزارة الصحة والعمادة وبيرح.", en: "Ministry of Health / Dean grants (verify online)." },
        dorms: { he: "יש מעונות בקמפוס הכרמל.", ar: "يتوفر سكن في الحرم.", en: "On-campus dorms available." },
        dormUrl: "https://dekanat.haifa.ac.il/%D7%94%D7%99%D7%97%D7%99%D7%93%D7%94-%D7%9C%D7%9E%D7%A2%D7%95%D7%A0%D7%95%D7%AA-%D7%95%D7%93%D7%99%D7%95%D7%A8/",
        url: "https://admissions.haifa.ac.il/social-welfare-health-sciences/program/2973/"
      },
      {
        id: "ashkelon", region: "south", type: "college", funded: true,
        name: { he: "המכללה האקדמית אשקלון", ar: "الكلية الأكاديمية أشكلون", en: "Ashkelon Academic College" },
        city: { he: "אשקלון", ar: "أشكلون", en: "Ashkelon" },
        program: { he: "תואר ראשון בסיעוד (B.S.N.)", ar: "لقب أول في التمريض (B.S.N.)", en: "B.S.N. in Nursing" },
        duration: { he: "4 שנים", ar: "4 سنوات", en: "4 years" },
        admission: { he: "קבלה מבוססת בגרות מלאה, פסיכומטרי וראיון/התאמה — יש לבדוק ספי פסיכומטרי ובגרות עדכניים באתר המכללה.", ar: "يتطلب بجروت كامل وبسيخومتري ومقابلة ملاءمة — راجع الحدود المحدثة بموقع الكلية.", en: "Requires full Bagrut, Psychometric & screening interview — check current cutoffs online." },
        psychoBagrut: { he: "ספי פסיכומטרי ובגרות לפי שנתון המכללה (לבדוק באתר)", ar: "حدود البسيخومتري والبجروت حسب السنة الدراسية بالموقع", en: "Annual Psychometric & Bagrut cutoffs (verify online)" },
        languageReq: { he: "רמת עברית (יע״ל) ואנגלית בהתאם לדרישות החוג והרישוי.", ar: "مستوى العبرية (يعيل) والإنجليزية وفق شروط القسم والترخيص.", en: "Hebrew (YAEL) & English per department & licensing rules." },
        tuition: { he: "אומדן לתכנון בלבד לפי דוגמת אוניברסיטת תל אביב בתשפ״ז (12,168 ₪ לשנה). יש לבדוק את התעריף למסלול.", ar: "تقدير للتخطيط حسب مثال جامعة تل أبيب لعام 2026/27 (12,168 ₪ سنويًا). تحقّق من قسط المسار.", en: "Planning example based on Tel Aviv University’s 2026/27 undergraduate rate (₪12,168/year). Verify the program fee." },
        scholarships: { he: "מלגות פריפריה, משרד הבריאות ודיקנאט (בכפוף לזכאות).", ar: "منح الجنوب ووزارة الصحة والعمادة.", en: "Periphery, Health Ministry & Dean grants." },
        dorms: { he: "יש מעונות מכללה.", ar: "يتوفر سكن طلابي.", en: "College dorms available." },
        dormUrl: "https://www.aac.ac.il/dean/%D7%9E%D7%A2%D7%95%D7%A0%D7%95%D7%AA-%D7%94%D7%9E%D7%9B%D7%9C%D7%9C%D7%94/",
        url: "https://www.aac.ac.il/"
      }
    ],
    design: [
      {
        id: "shenkar", region: "center", type: "college", funded: true,
        name: { he: "שנקר — הנדסה, עיצוב ואמנות", ar: "شنكار — هندسة وتصميم وفنون", en: "Shenkar – Engineering, Design and Art" },
        city: { he: "רמת גן", ar: "رمات غان", en: "Ramat Gan" },
        program: { he: "תקשורת חזותית (B.Des.)", ar: "الاتصال البصري (B.Des.)", en: "B.Des. in Visual Communication" },
        duration: { he: "4 שנים", ar: "4 سنوات", en: "4 years" },
        admission: { he: "בגרות מלאה (או חלופה), בחינות מיון מעשיות, תיק עבודות וראיון אישי — המיון היצירתי מכריע.", ar: "بجروت كامل، امتحانات فرز عملية، ملف أعمال ومقابلة شخصية.", en: "Full Bagrut plus creative admission tasks, portfolio review and interview." },
        psychoBagrut: { he: "בגרות מלאה (תיק עבודות ומיון מעשי מרכזיים)", ar: "بجروت كامل (ملف الأعمال والفرز العملي أساسيان)", en: "Full Bagrut (portfolio & tasks are central)" },
        languageReq: { he: "רמת עברית ואנגלית לפי תקנון שנקר (יע״ל/אמי״ר במידת הצורך).", ar: "مستوى العبرية والإنجليزية حسب أنظمة شنكار.", en: "Hebrew & English placement per Shenkar rules." },
        tuition: { he: "אומדן לתכנון בלבד לפי דוגמת אוניברסיטת תל אביב בתשפ״ז (12,168 ₪ לשנה). יש לבדוק את התעריף למסלול.", ar: "تقدير للتخطيط حسب مثال جامعة تل أبيب لعام 2026/27 (12,168 ₪ سنويًا). تحقّق من قسط المسار.", en: "Planning example based on Tel Aviv University’s 2026/27 undergraduate rate (₪12,168/year). Verify the program fee." },
        scholarships: { he: "מלגות סיוע, דיקנאט ומלגות יצירה (לבדוק באתר שנקר).", ar: "منح مساعدة وإبداع (راجع موقع شنكار).", en: "Dean & creative grants (verify online)." },
        dorms: { he: "לא אומתו מעונות מוסדיים במאגר — יש לבדוק מגורים באזור רמת גן/ת״א.", ar: "لم يؤكد سكن تابع للمؤسسة — افحص السكن في منطقة رمات غان/تل أبيب.", en: "Institution-run dorms not confirmed — check nearby housing." },
        url: "https://www.shenkar.ac.il/design/bachelors/visual_communication/admission/"
      },
      {
        id: "bezalel", region: "jerusalem", type: "college", funded: true,
        name: { he: "בצלאל — אקדמיה לאמנות ועיצוב", ar: "أكاديمية بتسلئيل للفنون والتصميم", en: "Bezalel Academy of Arts and Design" },
        city: { he: "ירושלים", ar: "القدس", en: "Jerusalem" },
        program: { he: "תקשורת חזותית (B.Des.)", ar: "الاتصال البصري (B.Des.)", en: "B.Des. in Visual Communication" },
        duration: { he: "4 שנים", ar: "4 سنوات", en: "4 years" },
        admission: { he: "זכאות לבגרות מלאה + תרגיל בית, תיק עבודות ושלבי מיון וראיון.", ar: "بجروت كامل + تمرين منزلي وملف أعمال ومقابلة فرز.", en: "Full Bagrut + home assignment, portfolio & selection interview." },
        psychoBagrut: { he: "בגרות מלאה (תיק עבודות וראיון מכריעים)", ar: "بجروت كامل (ملف الأعمال والمقابلة أساسيان)", en: "Full Bagrut (portfolio & interview decisive)" },
        languageReq: { he: "דרישות עברית (יע״ל) ואנגלית אקדמית לפי תקנון בצלאל.", ar: "متطلبات العبرية (يعيل) والإنجليزية وفق أنظمة بتسلئيل.", en: "Hebrew (YAEL) & English per Bezalel rules." },
        tuition: { he: "אומדן לתכנון בלבד לפי דוגמת אוניברסיטת תל אביב בתשפ״ז (12,168 ₪ לשנה). יש לבדוק את התעריף למסלול.", ar: "تقدير للتخطيط حسب مثال جامعة تل أبيب لعام 2026/27 (12,168 ₪ سنويًا). تحقّق من قسط المسار.", en: "Planning example based on Tel Aviv University’s 2026/27 undergraduate rate (₪12,168/year). Verify the program fee." },
        scholarships: { he: "מלגות דיקנאט ומלגות סיוע לסטודנטים בירושלים (לבדוק זכאות).", ar: "منح عمادة ومنح دعم للطلبة في القدس.", en: "Dean & Jerusalem student grants (verify online)." },
        dorms: { he: "יש מעונות/פתרונות דיור לסטודנטים של בצלאל בירושלים.", ar: "يتوفر سكن طلابي لطلبة بتسلئيل في القدس.", en: "Bezalel student housing options in Jerusalem." },
        dormUrl: "https://www.bezalel.ac.il/services/dean/residence_jerusalem",
        url: "https://www.bezalel.ac.il/academics/bachelor_degree/viscom"
      },
      {
        id: "haifa_design", region: "north", type: "university", funded: true,
        name: { he: "אוניברסיטת חיפה (מרכז ויצו לשעבר)", ar: "جامعة حيفا (مركز فيتسو سابقًا)", en: "University of Haifa (Design)" },
        city: { he: "חיפה", ar: "حيفا", en: "Haifa" },
        program: { he: "תואר ראשון בתקשורת חזותית (B.Des. / הוראת עיצוב בהתאם למסלול)", ar: "لقب أول في الاتصال البصري", en: "Visual Communication Design Program" },
        duration: { he: "4 שנים", ar: "4 سنوات", en: "4 years" },
        admission: { he: "בגרות מלאה, תיק עבודות ומבחן/ראיון מיון של בית הספר לעיצוב.", ar: "بجروت كامل، ملف أعمال واختبار/مقابلة القبول.", en: "Full Bagrut, portfolio & design school interview/test." },
        psychoBagrut: { he: "בגרות + תיק עבודות וראיון", ar: "بجروت + ملف أعمال ومقابلة", en: "Bagrut + portfolio & interview" },
        languageReq: { he: "אנגלית ועברית לפי תקנון אוניברסיטת חיפה.", ar: "إنجليزية وعبرية حسب أنظمة جامعة حيفا.", en: "English & Hebrew per University of Haifa rules." },
        tuition: { he: "אומדן לתכנון בלבד לפי דוגמת אוניברסיטת תל אביב בתשפ״ז (12,168 ₪ לשנה). יש לבדוק את התעריף למסלול.", ar: "تقدير للتخطيط حسب مثال جامعة تل أبيب لعام 2026/27 (12,168 ₪ سنويًا). تحقّق من قسط المسار.", en: "Planning example based on Tel Aviv University’s 2026/27 undergraduate rate (₪12,168/year). Verify the program fee." },
        scholarships: { he: "מלגות דיקנאט והצטיינות.", ar: "منح عمادة وتفوّق.", en: "Dean & merit scholarships." },
        dorms: { he: "אפשרות למעונות אוניברסיטת חיפה.", ar: "إمكانية السكن في سكن جامعة حيفا.", en: "University of Haifa dorm options." },
        dormUrl: "https://dekanat.haifa.ac.il/%D7%94%D7%99%D7%97%D7%99%D7%93%D7%94-%D7%9C%D7%9E%D7%A2%D7%95%D7%A0%D7%95%D7%AA-%D7%95%D7%93%D7%99%D7%95%D7%A8/",
        url: "https://admissions.haifa.ac.il/nb-haifa-design/program/2937/"
      }
    ],
    business: [
      {
        id: "ruppin", region: "center", type: "college", funded: true,
        name: { he: "המרכז האקדמי רופין", ar: "المركز الأكاديمي روبين", en: "Ruppin Academic Center" },
        city: { he: "עמק חפר (שרון)", ar: "عيمق حيفر (الشارون)", en: "Emek Hefer" },
        program: { he: "תואר ראשון במנהל עסקים (B.A.)", ar: "لقب أول في إدارة الأعمال (B.A.)", en: "B.A. in Business Administration" },
        duration: { he: "3 שנים", ar: "3 سنوات", en: "3 years" },
        admission: { he: "בגרות מלאה, מתמטיקה 4–5 יח״ל 70+, וכן ממוצע בגרות 100+ או פסיכומטרי 580+ או סכם 102+ עם פסיכומטרי 540+ (או כמותי 120+).", ar: "بجروت كامل، رياضيات 4–5 وحدات 70+، ومعدل بجروت 100+ أو بسيخومتري 580+ أو سخم 102+.", en: "Full Bagrut, Math 4–5u 70+, plus Bagrut 100+ or Psychometric 580+ or Ruppin score 102+." },
        psychoBagrut: { he: "בגרות 100+ / פסיכומטרי 580+ / סכם 102+", ar: "بجروت 100+ / بسيخومتري 580+ / سخم 102+", en: "Bagrut 100+ / Psychometric 580+ / score 102+" },
        languageReq: { he: "סיווג אנגלית (אמי״ר/פסיכומטרי) ודרישות עברית לפי תקנון המרכז.", ar: "تصنيف الإنجليزية (أمير/بسيخومتري) ومتطلبات العبرية.", en: "English placement & Hebrew rules per Ruppin." },
        tuition: { he: "אומדן לתכנון בלבד לפי דוגמת אוניברסיטת תל אביב בתשפ״ז (12,168 ₪ לשנה). יש לבדוק את התעריף למסלול.", ar: "تقدير للتخطيط حسب مثال جامعة تل أبيب لعام 2026/27 (12,168 ₪ سنويًا). تحقّق من قسط المسار.", en: "Planning example based on Tel Aviv University’s 2026/27 undergraduate rate (₪12,168/year). Verify the program fee." },
        scholarships: { he: "מלגות סיוע, דיקנאט ופר״ח (בבדיקה באתר רופין).", ar: "منح عمادة، مساعدة مالية وبيرح.", en: "Dean, need & Perach grants." },
        dorms: { he: "יש מעונות סטודנטים בקמפוס רופין.", ar: "يتوفر سكن طلابي في الحرم.", en: "On-campus dorms available." },
        dormUrl: "https://www.ruppin.ac.il/campus-life/ruppin-dormitory/",
        url: "https://www.ruppin.ac.il/ba/"
      },
      {
        id: "colman", region: "center", type: "college", funded: false,
        name: { he: "המסלול האקדמי המכללה למינהל", ar: "الكلية الأكاديمية للإدارة", en: "College of Management Academic Studies" },
        city: { he: "ראשון לציון", ar: "ريشون لتسيون", en: "Rishon LeZion" },
        program: { he: "תואר ראשון במנהל עסקים (B.A.) עם התמחויות", ar: "لقب أول في إدارة الأعمال (B.A.) مع تخصصات", en: "B.A. in Business Administration" },
        duration: { he: "3 שנים", ar: "3 سنوات", en: "3 years" },
        admission: { he: "ממוצע בגרות משוקלל 100+, או פסיכומטרי 555+ (כמותי 100+), או מכינת שחקים / תנאי 85–100 בהתאמה.", ar: "معدل بجروت موزون 100+، أو بسيخومتري 555+ (كمّي 100+)، أو سنة تحضيرية شحاكيم.", en: "Weighted Bagrut 100+, or Psychometric 555+ (quant 100+), or Shachakim prep." },
        psychoBagrut: { he: "בגרות 100+ או פסיכומטרי 555+", ar: "بجروت 100+ أو بسيخومتري 555+", en: "Bagrut 100+ or Psychometric 555+" },
        languageReq: { he: "רמות אנגלית ועברית לפי תקנון המכללה.", ar: "مستوى الإنجليزية والعبرية حسب نظام الكلية.", en: "English & Hebrew per college policy." },
        tuition: { he: "פרטי (לא מתוקצב) — לרוב סביב ~30,000–33,000 ₪ לשנה (יש לאמת במדור שכ״ל).", ar: "خاص غير مموّل — غالبًا نحو 30,000–33,000 ₪/سنة (يُرجى التحقق).", en: "Private (non-funded) — typically ~₪30,000–33,000/yr (verify online)." },
        scholarships: { he: "מלגות סיוע והצטיינות של המכללה.", ar: "منح مساعدة وتفوّق من الكلية.", en: "Institutional merit & need grants." },
        dorms: { he: "לא אומתו מעונות מוסדיים.", ar: "لم يؤكد سكن تابع للمؤسسة.", en: "Institution-run dorms not confirmed." },
        url: "https://www.colman.ac.il/"
      },
      {
        id: "reichman", region: "center", type: "university", funded: false,
        name: { he: "אוניברסיטת רייכמן", ar: "جامعة رايخمان", en: "Reichman University" },
        city: { he: "הרצליה", ar: "هرتسليا", en: "Herzliya" },
        program: { he: "תואר ראשון במנהל עסקים (B.A.)", ar: "لقب أول في إدارة الأعمال (B.A.)", en: "B.A. in Business Administration" },
        duration: { he: "3 שנים", ar: "3 سنوات", en: "3 years" },
        admission: { he: "בגרות 100+, או ציון מתואם 630+, או פסיכומטרי 650+; אנגלית 5 יח״ל 75+ / 4 יח״ל 90+; בחלק מהמסלולים ראיון.", ar: "بجروت 100+ أو علامة مدمجة 630+ أو بسيخومتري 650+؛ إنجليزية 5 وحدات 75+ / 4 وحدات 90+.", en: "Bagrut 100+, composite 630+, or Psychometric 650+; English 5u 75+ / 4u 90+." },
        psychoBagrut: { he: "בגרות 100+ / מתואם 630+ / פסיכומטרי 650+", ar: "بجروت 100+ / مدمج 630+ / بسيخومتري 650+", en: "Bagrut 100+ / composite 630+ / Psychometric 650+" },
        languageReq: { he: "אנגלית 5 יח״ל 75+ / 4 יח״ל 90+ (או סיווג); קיימים גם מסלולים באנגלית.", ar: "إنجليزية 5 وحدات 75+ / 4 وحدات 90+ (وتتوفر مسارات بالإنجليزية).", en: "English 5u 75+ / 4u 90+ (English-taught tracks exist)." },
        tuition: { he: "פרטי (לא מתוקצב) — שכר לימוד שנתי ~53,900 ₪/שנה (לבדוק עדכון בתקנון).", ar: "خاص غير مموّل — قسط سنوي نحو 53,900 ₪/سنة (يُرجى التحقق).", en: "Private (non-funded) — ~₪53,900/yr (verify current tariff)." },
        scholarships: { he: "תכניות מלגות סיוע והצטיינות של רייכמן (לבדוק תנאים).", ar: "منح مساعدة وتفوّق خاصة بالجامعة.", en: "Reichman merit & financial aid." },
        dorms: { he: "יש מעונות סטודנטים בקמפוס.", ar: "يتوفر سكن طلابي في الحرم.", en: "On-campus student dorms." },
        dormUrl: "https://www.runi.ac.il/students/dormitories/",
        url: "https://www.runi.ac.il/schools/business/undergraduate/ba"
      }
    ],
    biology: [
      {
        id: "tau", region: "center", type: "university", funded: true,
        name: { he: "אוניברסיטת תל אביב", ar: "جامعة تل أبيب", en: "Tel Aviv University" },
        city: { he: "תל אביב-יפו", ar: "تل أبيب-يافا", en: "Tel Aviv" },
        program: { he: "תואר ראשון בביולוגיה / מדעי החיים (B.Sc.)", ar: "لقب أول في الأحياء / علوم الحياة (B.Sc.)", en: "B.Sc. in Biology / Life Sciences" },
        duration: { he: "3 שנים", ar: "3 سنوات", en: "3 years" },
        admission: { he: "ציון התאמה ~576+ למסלול הרגיל, או פסיכומטרי 700+ עם שני מקצועות ריאליים, או בגרות 106+ ללא פסיכומטרי (עם 5 יח״ל מדע ואנגלית).", ar: "علامة ملاءمة ~576+، أو بسيخومتري 700+، أو بجروت 106+ مع تخصص علمي وإنجليزي 5 وحدات.", en: "Composite ~576+, or Psychometric 700+, or Bagrut 106+ with 5u science & English." },
        psychoBagrut: { he: "סכם ~576+ / בגרות 106+ / פסיכומטרי 700+", ar: "سخم ~576+ / بجروت 106+ / بسيخومتري 700+", en: "Composite ~576+ / Bagrut 106+ / Psychometric 700+" },
        languageReq: { he: "דרישות אנגלית ועברית (יע״ל) של האוניברסיטה.", ar: "شروط الإنجليزية والعبرية (يعيل) الجامعية.", en: "University English & Hebrew (YAEL) rules." },
        tuition: { he: "אומדן לתכנון בלבד לפי דוגמת אוניברסיטת תל אביב בתשפ״ז (12,168 ₪ לשנה). יש לבדוק את התעריף למסלול.", ar: "تقدير للتخطيط حسب مثال جامعة تل أبيب لعام 2026/27 (12,168 ₪ سنويًا). تحقّق من قسط المسار.", en: "Planning example based on Tel Aviv University’s 2026/27 undergraduate rate (₪12,168/year). Verify the program fee." },
        scholarships: { he: "מלגות סיוע והצטיינות דרך דקאנט הסטודנטים.", ar: "منح عمادة الطلبة حسب الأهلية.", en: "TAU Dean merit & need grants." },
        dorms: { he: "יש מעונות סטודנטים.", ar: "يتوفر سكن طلابي.", en: "Student dorms available." },
        dormUrl: "https://deanstudents.tau.ac.il/tau_housing",
        url: "https://go.tau.ac.il/he/life/ba/bio"
      },
      {
        id: "haifa", region: "north", type: "university", funded: true,
        name: { he: "אוניברסיטת חיפה", ar: "جامعة حيفا", en: "University of Haifa" },
        city: { he: "חיפה", ar: "حيفا", en: "Haifa" },
        program: { he: "תואר ראשון בביולוגיה (B.Sc.)", ar: "لقب أول في الأحياء (B.Sc.)", en: "B.Sc. in Biology" },
        duration: { he: "3 שנים", ar: "3 سنوات", en: "3 years" },
        admission: { he: "סכם 640+ (המתנה 620–639), מתמטיקה 3 יח״ל 90+ / 4 יח״ל 80+ / 5 יח״ל 70+.", ar: "سخم 640+ (انتظار 620–639)، رياضيات 3 وحدات 90+ / 4 وحدات 80+ / 5 وحدات 70+.", en: "Composite 640+ (waitlist 620–639), Math 3u 90+ / 4u 80+ / 5u 70+." },
        psychoBagrut: { he: "סכם 640+ וסף מתמטיקה", ar: "سخم 640+ وشرط رياضيات", en: "Composite 640+ & Math threshold" },
        languageReq: { he: "אנגלית טרום-בסיסי ומעלה; יע״ל/יעלנ״ט 110+ בעברית למי שנדרש.", ar: "إنجليزية تمهيدي على الأقل؛ وיעيل 110+ بالعبرية عند اللزوم.", en: "English placement & Hebrew YAEL 110+ where required." },
        tuition: { he: "אומדן לתכנון בלבד לפי דוגמת אוניברסיטת תל אביב בתשפ״ז (12,168 ₪ לשנה). יש לבדוק את התעריף למסלול.", ar: "تقدير للتخطيط حسب مثال جامعة تل أبيب لعام 2026/27 (12,168 ₪ سنويًا). تحقّق من قسط المسار.", en: "Planning example based on Tel Aviv University’s 2026/27 undergraduate rate (₪12,168/year). Verify the program fee." },
        scholarships: { he: "מלגות סיוע והצטיינות.", ar: "منح مساعدة وتفوّق.", en: "Need & merit scholarships." },
        dorms: { he: "יש מעונות בקמפוס.", ar: "يتوفر سكن في الحرم.", en: "On-campus dorms available." },
        dormUrl: "https://dekanat.haifa.ac.il/%D7%94%D7%99%D7%97%D7%99%D7%93%D7%94-%D7%9C%D7%9E%D7%A2%D7%95%D7%A0%D7%95%D7%AA-%D7%95%D7%93%D7%99%D7%95%D7%A8/",
        url: "https://admissions.haifa.ac.il/natural-sciences/program/3036/"
      },
      {
        id: "telhai", region: "north", type: "college", funded: true,
        name: { he: "תל-חי (המכללה האקדמית / האוניברסיטה בגליל)", ar: "تل حاي (الجليل الأعلى)", en: "Tel-Hai" },
        city: { he: "הגליל העליון", ar: "الجليل الأعلى", en: "Upper Galilee" },
        program: { he: "תואר ראשון במדעי החיים / ביוטכנולוגיה (B.Sc.)", ar: "لقب أول في علوم الحياة / البيوتكنولوجيا (B.Sc.)", en: "B.Sc. in Life Sciences / Biotechnology" },
        duration: { he: "3 שנים", ar: "3 سنوات", en: "3 years" },
        admission: { he: "פסיכומטרי ~580+ (דיון ועדה מ־550+), מתמטיקה 4 יח״ל 75+ או 5 יח״ל 65+ (או 3 יח״ל גבוה בהתאם לחוג).", ar: "بسيخومتري ~580+ (لجنة من 550+)، رياضيات 4 وحدات 75+ أو 5 وحدات 65+.", en: "Psychometric ~580+ (committee from 550+), Math 4u 75+ or 5u 65+." },
        psychoBagrut: { he: "פסיכומטרי ~580+ או מסלול בגרות לפי החוג", ar: "بسيخومتري ~580+ أو مسار بجروت حسب القسم", en: "Psychometric ~580+ or Bagrut track" },
        languageReq: { he: "אנגלית ועברית (יע״ל) לפי תקנון המוסד.", ar: "إنجليزية وعبرية (يعيل) حسب أنظمة المؤسسة.", en: "English & Hebrew (YAEL) per college rules." },
        tuition: { he: "אומדן לתכנון בלבד לפי דוגמת אוניברסיטת תל אביב בתשפ״ז (12,168 ₪ לשנה). יש לבדוק את התעריף למסלול.", ar: "تقدير للتخطيط حسب مثال جامعة تل أبيب لعام 2026/27 (12,168 ₪ سنويًا). تحقّق من قسط المسار.", en: "Planning example based on Tel Aviv University’s 2026/27 undergraduate rate (₪12,168/year). Verify the program fee." },
        scholarships: { he: "מלגות צפון/פריפריה (כולל זכאות אפשרית לשנה א׳ לחיילים משוחררים/שירות לאומי) ודיקנאט.", ar: "منح الشمال ومساعدات العمادة حسب الأهلية.", en: "Northern periphery & Dean grants (verify eligibility)." },
        dorms: { he: "יש מעונות סטודנטים באזור.", ar: "يتوفر سكن طلابي.", en: "Student dorms available." },
        dormUrl: "https://www.telhai.ac.il/%D7%9E%D7%A2%D7%95%D7%A0%D7%95%D7%AA_%D7%94%D7%9E%D7%9B%D7%9C%D7%9C%D7%94_%D7%94%D7%90%D7%A7%D7%93%D7%9E%D7%99%D7%AA_%D7%AA%D7%9C-%D7%97%D7%99",
        url: "https://www.telhai.ac.il/"
      }
    ],
    education: [
      {
        id: "oranim", region: "north", type: "college", funded: true,
        name: { he: "מכללת אורנים לחינוך", ar: "كلية أورانيم للتربية", en: "Oranim Academic College of Education" },
        city: { he: "קריית טבעון (צפון)", ar: "كريات طبعون (الشمال)", en: "Kiryat Tivon" },
        program: { he: "תואר ראשון בחינוך והוראה (B.Ed. + תעודת הוראה / B.A.)", ar: "لقب أول في التربية والتعليم (B.Ed. + شهادة تدريس / B.A.)", en: "B.Ed. (+ Teaching Cert) or B.A. in Education" },
        duration: { he: "3–4 שנים (B.Ed. עם תעודת הוראה וסטאז׳ 4 שנים)", ar: "3–4 سنوات (B.Ed. مع شهادة تدريس وستاج 4 سنوات)", en: "3–4 years (4 yrs for B.Ed. + Teaching Cert)" },
        admission: { he: "B.Ed.: בגרות/מכינה 92–93+ (עם אנגלית 4 יח״ל ומוגבר 5 יח״ל), או משולב 525–530+; B.A.: בגרות 85+; לעיתים ראיון.", ar: "لـ B.Ed.: بجروت 92–93+، أو مدمج 525–530+؛ لـ B.A.: بجروت 85+؛ وقد تُطلب مقابلة.", en: "B.Ed.: Bagrut 92–93+ or combined 525–530+; B.A.: Bagrut 85+; possible interview." },
        psychoBagrut: { he: "בגרות 85–93+ או משולב 525+", ar: "بجروت 85–93+ أو مدمج 525+", en: "Bagrut 85–93+ or combined 525+" },
        languageReq: { he: "אנגלית 4–5 יח״ל בחלק מהחוגים ויע״ל לדו-לשוניים לפי תקנון המכללה.", ar: "إنجليزية 4–5 وحدات في بعض الأقسام ويعيل بالعبرية حسب الأنظمة.", en: "English 4–5u (track dependent) & Hebrew YAEL where required." },
        tuition: { he: "אומדן לתכנון בלבד לפי דוגמת אוניברסיטת תל אביב בתשפ״ז (12,168 ₪ לשנה). יש לבדוק את התעריף למסלול.", ar: "تقدير للتخطيط حسب مثال جامعة تل أبيب لعام 2026/27 (12,168 ₪ سنويًا). تحقّق من قسط المسار.", en: "Planning example based on Tel Aviv University’s 2026/27 undergraduate rate (₪12,168/year). Verify the program fee." },
        scholarships: { he: "מלגות והלוואות מותנות של משרד החינוך למתמידים בהוראה, וכן מלגות מכללה.", ar: "منح وقروض مشروطة من وزارة التربية للمعلمين المستقبليين ومنح الكلية.", en: "Ministry of Education conditional loans & college scholarships." },
        dorms: { he: "לא אומתו מעונות מוסדיים במאגר — יש לבדוק מגורים בקריית טבעון/חיפה.", ar: "لم يؤكد سكن تابع للمؤسسة — افحص السكن في طبعون وحيفا.", en: "Institution-run dorms not confirmed — check nearby housing." },
        url: "https://www.oranim.ac.il/sites/heb/interested/ba/pages/default.aspx"
      },
      {
        id: "beitberl", region: "center", type: "college", funded: true,
        name: { he: "המכללה האקדמית בית ברל", ar: "كلية بيت بيرل الأكاديمية", en: "Beit Berl Academic College" },
        city: { he: "כפר סבא / בית ברל (מרכז)", ar: "كفار سابا / بيت بيرل (المركز)", en: "Beit Berl (Center)" },
        program: { he: "תואר ראשון בחינוך ותעודת הוראה (B.Ed.)", ar: "لقب أول في التربية وشهادة تدريس (B.Ed.)", en: "B.Ed. & Teaching Certificate" },
        duration: { he: "4 שנים (כולל סטאז׳ והוראה)", ar: "4 سنوات (شامل شهادة التدريس والتطبيق)", en: "4 years (incl. teaching certification)" },
        admission: { he: "בגרות 85–87+ (לפי מסלול), או ציון משולב, + ראיון אישי/קבוצתי; יש גם אפיק מעורבות חברתית.", ar: "بجروت 85–87+ أو علامة مدمجة + مقابلة شخصية/جماعية؛ توجد مسارات للمبادرة الاجتماعية.", en: "Bagrut 85–87+ or combined score + interviews; social-leadership tracks exist." },
        psychoBagrut: { he: "בגרות 85–87+ או משולב + ראיון", ar: "بجروت 85–87+ أو مدمج + مقابلة", en: "Bagrut 85–87+ or combined + interview" },
        languageReq: { he: "יע״ל לדו-לשוניים; חלק מהמסלולים (כמו הוראת אנגלית) דורשים אנגלית 5 יח״ל 80+.", ar: "يعيل بالعبرية؛ مسار تدريس الإنجليزية يتطلب 5 وحدات 80+.", en: "Hebrew YAEL where required; English track requires 5u 80+." },
        tuition: { he: "אומדן לתכנון בלבד לפי דוגמת אוניברסיטת תל אביב בתשפ״ז (12,168 ₪ לשנה). יש לבדוק את התעריף למסלול.", ar: "تقدير للتخطيط حسب مثال جامعة تل أبيب لعام 2026/27 (12,168 ₪ سنويًا). تحقّق من قسط المسار.", en: "Planning example based on Tel Aviv University’s 2026/27 undergraduate rate (₪12,168/year). Verify the program fee." },
        scholarships: { he: "הלוואות מותנות/מלגות משרד החינוך, מלגות סיוע והצטיינות.", ar: "قروض مشروطة/منح وزارة التربية ومنح مساعدة.", en: "Ministry of Education conditional loans & need/merit grants." },
        dorms: { he: "לא אומתו מעונות מוסדיים.", ar: "لم يؤكد سكن تابع للمؤسسة.", en: "Institution-run dorms not confirmed." },
        url: "https://www.beitberl.ac.il/"
      },
      {
        id: "haifa_edu", region: "north", type: "university", funded: true,
        name: { he: "אוניברסיטת חיפה", ar: "جامعة حيفا", en: "University of Haifa" },
        city: { he: "חיפה", ar: "حيفا", en: "Haifa" },
        program: { he: "תואר ראשון בחינוך / מדעי הלמידה וההוראה (B.A., אפשרות לתעודת הוראה)", ar: "لقب أول في التربية / علوم التعلّم والتدريس (B.A.)", en: "B.A. in Education / Learning & Teaching Sciences" },
        duration: { he: "3 שנים לתואר (תעודת הוראה מתווספת במקביל או בנפרד)", ar: "3 سنوات للّقب (شهادة التدريس تضاف بالتوازي أو بشكل منفصل)", en: "3 years for B.A. (teaching cert alongside or separate)" },
        admission: { he: "בגרות מלאה וסכם 580+ (בחינוך מיוחד ~600+ + קו״ח וראיון).", ar: "بجروت كامل وسخم 580+ (التربية الخاصة ~600+ مع سيرة ذاتية ومقابلة).", en: "Full Bagrut & composite 580+ (Special Ed ~600+ + CV & interview)." },
        psychoBagrut: { he: "סכם 580–600+", ar: "سخم 580–600+", en: "Composite 580–600+" },
        languageReq: { he: "אנגלית טרום-בסיסי ומעלה; יע״ל 100–120+ בהתאם לחוג.", ar: "إنجليزية تمهيدي على الأقل؛ وיעيل 100–120+ حسب القسم.", en: "English placement & Hebrew YAEL 100–120+." },
        tuition: { he: "אומדן לתכנון בלבד לפי דוגמת אוניברסיטת תל אביב בתשפ״ז (12,168 ₪ לשנה). יש לבדוק את התעריף למסלול.", ar: "تقدير للتخطيط حسب مثال جامعة تل أبيب لعام 2026/27 (12,168 ₪ سنويًا). تحقّق من قسط المسار.", en: "Planning example based on Tel Aviv University’s 2026/27 undergraduate rate (₪12,168/year). Verify the program fee." },
        scholarships: { he: "מלגות סיוע, דיקנאט ופר״ח.", ar: "منح عمادة، مساعدة وبيرح.", en: "Dean & Perach grants." },
        dorms: { he: "יש מעונות בקמפוס.", ar: "يتوفر سكن في الحرم.", en: "On-campus dorms available." },
        dormUrl: "https://dekanat.haifa.ac.il/%D7%94%D7%99%D7%97%D7%99%D7%93%D7%94-%D7%9C%D7%9E%D7%A2%D7%95%D7%A0%D7%95%D7%AA-%D7%95%D7%93%D7%99%D7%95%D7%A8/",
        url: "https://admissions.haifa.ac.il/"
      }
    ],
    law: [
      {
        id: "tau_law", region: "center", type: "university", funded: true,
        name: { he: "אוניברסיטת תל אביב", ar: "جامعة تل أبيب", en: "Tel Aviv University" },
        city: { he: "תל אביב-יפו", ar: "تل أبيب-يافا", en: "Tel Aviv" },
        program: { he: "תואר ראשון במשפטים (LL.B.)", ar: "لقب أول في الحقوق (LL.B.)", en: "LL.B. in Law" },
        duration: { he: "3.5 שנים", ar: "3.5 سنوات", en: "3.5 years" },
        admission: { he: "סכם ~675+, פסיכומטרי ובגרות גבוהים.", ar: "سخم ~675+، بسيخومتري وبجروت عاليان.", en: "Composite cutoff ~675+, high Psychometric & Bagrut." },
        psychoBagrut: { he: "סכם ~675+", ar: "سخم ~675+", en: "Composite ~675+" },
        languageReq: { he: "רמת אנגלית ועברית (יע״ל) לפי תקנון האוניברסיטה.", ar: "متطلبات الإنجليزية والعبرية (يعيل) حسب الجامعة.", en: "English & Hebrew/YAEL per university rules." },
        tuition: { he: "אומדן לתכנון בלבד לפי דוגמת אוניברסיטת תל אביב בתשפ״ז (12,168 ₪ לשנה). יש לבדוק את התעריף למסלול.", ar: "تقدير للتخطيط حسب مثال جامعة تل أبيب لعام 2026/27 (12,168 ₪ سنويًا). تحقّق من قسط المسار.", en: "Planning example based on Tel Aviv University’s 2026/27 undergraduate rate (₪12,168/year). Verify the program fee." },
        scholarships: { he: "מלגות סיוע, הצטיינות ופר״ח.", ar: "منح مساعدة، تفوّق وبيرح.", en: "Need/merit grants & Perach." },
        dorms: { he: "יש מעונות בקמפוס.", ar: "يتوفر سكن طلابي.", en: "Campus dorms available." },
        url: "https://law.tau.ac.il/"
      },
      {
        id: "huji_law", region: "jerusalem", type: "university", funded: true,
        name: { he: "האוניברסיטה העברית בירושלים", ar: "الجامعة العبرية في القدس", en: "Hebrew University of Jerusalem" },
        city: { he: "ירושלים", ar: "القدس", en: "Jerusalem" },
        program: { he: "תואר ראשון במשפטים (LL.B.)", ar: "لقب أول في الحقوق (LL.B.)", en: "LL.B. in Law" },
        duration: { he: "3.5 שנים", ar: "3.5 سنوات", en: "3.5 years" },
        admission: { he: "בדיקת סיכויי קבלה במחשבון האוניברסיטה (שקלול בגרות ופסיכומטרי).", ar: "فحص فرص القبول في حاسبة الجامعة (بجروت + بسيخومتري).", en: "Check eligibility via HUJI admissions calculator." },
        psychoBagrut: { he: "שקלול בגרות + פסיכומטרי תחרותי", ar: "بجروت + بسيخومتري تنافسي", en: "Competitive Bagrut + Psychometric" },
        languageReq: { he: "אנגלית ויע״ל בהתאם לתקנון.", ar: "إنجليزية وיעيل حسب الأنظمة.", en: "English & YAEL requirements." },
        tuition: { he: "אומדן לתכנון בלבד לפי דוגמת אוניברסיטת תל אביב בתשפ״ז (12,168 ₪ לשנה). יש לבדוק את התעריף למסלול.", ar: "تقدير للتخطيط حسب مثال جامعة تل أبيب لعام 2026/27 (12,168 ₪ سنويًا). تحقّق من قسط المسار.", en: "Planning example based on Tel Aviv University’s 2026/27 undergraduate rate (₪12,168/year). Verify the program fee." },
        scholarships: { he: "מלגות סיוע והצטיינות.", ar: "منح مساعدة وتفوّق.", en: "Merit & need scholarships." },
        dorms: { he: "יש מעונות הר הצופים.", ar: "يتوفر سكن جبل المشارف.", en: "Mt. Scopus dorms available." },
        url: "https://law.huji.ac.il/"
      }
    ],
    acct: [
      {
        id: "tau_acct", region: "center", type: "university", funded: true,
        name: { he: "אוניברסיטת תל אביב", ar: "جامعة تل أبيب", en: "Tel Aviv University" },
        city: { he: "תל אביב-יפו", ar: "تل أبيب-يافا", en: "Tel Aviv" },
        program: { he: "חשבונאות (דו-חוגי, B.A.)", ar: "محاسبة (ثنائي المسار B.A.)", en: "B.A. in Accounting (Dual-Major)" },
        duration: { he: "3 שנים + שנת השלמה", ar: "3 سنوات + سنة إكمال", en: "3 years + completion year" },
        admission: { he: "סכם ~660+ וציון כמותי חזק בפסיכומטרי.", ar: "سخم ~660+ وعلامة كميّة قوية في البسيخومتري.", en: "Composite ~660+ & strong quantitative score." },
        psychoBagrut: { he: "סכם ~660+", ar: "سخم ~660+", en: "Composite ~660+" },
        languageReq: { he: "אנגלית ועברית (יע״ל).", ar: "إنجليزية وعبرية (يعيل).", en: "English & YAEL." },
        tuition: { he: "אומדן לתכנון בלבד לפי דוגמת אוניברסיטת תל אביב בתשפ״ז (12,168 ₪ לשנה). יש לבדוק את התעריף למסלול.", ar: "تقدير للتخطيط حسب مثال جامعة تل أبيب لعام 2026/27 (12,168 ₪ سنويًا). تحقّق من قسط المسار.", en: "Planning example based on Tel Aviv University’s 2026/27 undergraduate rate (₪12,168/year). Verify the program fee." },
        scholarships: { he: "מלגות סיוע והצטיינות.", ar: "منح مساعدة وتفوّق.", en: "Need & merit grants." },
        dorms: { he: "יש מעונות.", ar: "يتوفر سكن.", en: "Dorms available." },
        url: "https://en-coller.tau.ac.il/"
      },
      {
        id: "bgu_acct", region: "south", type: "university", funded: true,
        name: { he: "אוניברסיטת בן-גוריון בנגב", ar: "جامعة بن غوريون في النقب", en: "Ben-Gurion University" },
        city: { he: "באר שבע", ar: "بئر السبع", en: "Beer Sheva" },
        program: { he: "כלכלה וחשבונאות (B.A.)", ar: "اقتصاد ومحاسبة (B.A.)", en: "Economics & Accounting" },
        duration: { he: "3.5 שנים + שנת השלמה", ar: "3.5 سنوات + سنة إكمال", en: "3.5 yrs + completion year" },
        admission: { he: "סכם כמותי/ניהול לפי מחשבון בן-גוריון.", ar: "سخم كمي/إدارة حسب حاسبة بن غوريون.", en: "Quantitative composite per BGU calculator." },
        psychoBagrut: { he: "סכם ~650+", ar: "سخم ~650+", en: "Composite ~650+" },
        languageReq: { he: "אנגלית ועברית (יע״ל).", ar: "إنجليزية وعبرية (يعيل).", en: "English & YAEL." },
        tuition: { he: "אומדן לתכנון בלבד לפי דוגמת אוניברסיטת תל אביב בתשפ״ז (12,168 ₪ לשנה). יש לבדוק את התעריף למסלול.", ar: "تقدير للتخطيط حسب مثال جامعة تل أبيب لعام 2026/27 (12,168 ₪ سنويًا). تحقّق من قسط المسار.", en: "Planning example based on Tel Aviv University’s 2026/27 undergraduate rate (₪12,168/year). Verify the program fee." },
        scholarships: { he: "מלגות דיקנאט ונגב.", ar: "منح عمادة والنقب.", en: "Dean & Negev grants." },
        dorms: { he: "יש מעונות.", ar: "يتوفر سكن.", en: "Dorms available." },
        url: "https://in.bgu.ac.il/"
      }
    ],
    industrial: [
      {
        id: "technion_ie", region: "north", type: "university", funded: true,
        name: { he: "הטכניון — מכון טכנולוגי לישראל", ar: "التخنيون — معهد إسرائيل للتكنولوجيا", en: "Technion" },
        city: { he: "חיפה", ar: "حيفا", en: "Haifa" },
        program: { he: "הנדסת תעשייה וניהול (B.Sc.)", ar: "الهندسة الصناعية والإدارة (B.Sc.)", en: "B.Sc. Industrial Engineering & Management" },
        duration: { he: "4 שנים", ar: "4 سنوات", en: "4 years" },
        admission: { he: "סכם טכניון ~86+, מתמטיקה ופיזיקה/מדעי הטבע ברמה גבוהה.", ar: "سخم تخنيون ~86+، رياضيات وفيزياء بمستوى عالٍ.", en: "Technion composite ~86+, strong math & physics." },
        psychoBagrut: { he: "סכם טכניון ~86+", ar: "سخم تخنيون ~86+", en: "Technion score ~86+" },
        languageReq: { he: "אנגלית ויע״ל לפי תקנון הטכניון.", ar: "إنجليزية وיעيل حسب التخنيون.", en: "English & YAEL." },
        tuition: { he: "אומדן לתכנון בלבד לפי דוגמת אוניברסיטת תל אביב בתשפ״ז (12,168 ₪ לשנה). יש לבדוק את התעריף למסלול.", ar: "تقدير للتخطيط حسب مثال جامعة تل أبيب لعام 2026/27 (12,168 ₪ سنويًا). تحقّق من قسط المسار.", en: "Planning example based on Tel Aviv University’s 2026/27 undergraduate rate (₪12,168/year). Verify the program fee." },
        scholarships: { he: "מלגות מצוינות וסיוע.", ar: "منح تفوّق ومساعدة.", en: "Merit & need grants." },
        dorms: { he: "מעונות נרחבים בקמפוס.", ar: "سكن واسع في الحرم.", en: "Extensive campus dorms." },
        url: "https://admissions.technion.ac.il/"
      },
      {
        id: "braude_ie", region: "north", type: "college", funded: true,
        name: { he: "המכללה האקדמית להנדסה בראודה", ar: "كلية براوده للهندسة", en: "Braude College of Engineering" },
        city: { he: "כרמיאל", ar: "كرميئيل", en: "Karmiel" },
        program: { he: "הנדסת תעשייה וניהול (B.Sc.)", ar: "الهندسة الصناعية والإدارة (B.Sc.)", en: "B.Sc. Industrial Engineering" },
        duration: { he: "4 שנים", ar: "4 سنوات", en: "4 years" },
        admission: { he: "פסיכומטרי ~580+ ומתמטיקה 4–5 יח״ל (או מכינה).", ar: "بسيخومتري ~580+ ورياضيات 4–5 وحدات (أو سنة تحضيرية).", en: "Psychometric ~580+ & 4–5u math (or prep)." },
        psychoBagrut: { he: "פסיכומטרי ~580+", ar: "بسيخومتري ~580+", en: "Psychometric ~580+" },
        languageReq: { he: "אנגלית ועברית (יע״ל).", ar: "إنجليزية وعبرية.", en: "English & YAEL." },
        tuition: { he: "אומדן לתכנון בלבד לפי דוגמת אוניברסיטת תל אביב בתשפ״ז (12,168 ₪ לשנה). יש לבדוק את התעריף למסלול.", ar: "تقدير للتخطيط حسب مثال جامعة تل أبيب لعام 2026/27 (12,168 ₪ سنويًا). تحقّق من قسط المسار.", en: "Planning example based on Tel Aviv University’s 2026/27 undergraduate rate (₪12,168/year). Verify the program fee." },
        scholarships: { he: "מלגות פריפריה וסיוע.", ar: "منح الضواحي ومساعدة.", en: "Periphery & need grants." },
        dorms: { he: "יש מעונות סטודנטים.", ar: "يتوفر سكن طلابي.", en: "Student dorms available." },
        url: "https://www.braude.ac.il/"
      }
    ],
    electrical: [
      {
        id: "technion_ee", region: "north", type: "university", funded: true,
        name: { he: "הטכניון — מכון טכנולוגי לישראל", ar: "التخنيون", en: "Technion" },
        city: { he: "חיפה", ar: "حيفا", en: "Haifa" },
        program: { he: "הנדסת חשמל ומחשבים (B.Sc.)", ar: "هندسة الكهرباء والحاسوب (B.Sc.)", en: "B.Sc. Electrical & Computer Engineering" },
        duration: { he: "4 שנים", ar: "4 سنوات", en: "4 years" },
        admission: { he: "בדקו את דרישות המתמטיקה והפיזיקה במסלול הנדסת חשמל באתר המוסד.", ar: "تحقّق من متطلبات الرياضيات والفيزياء لهندسة الكهرباء بموقع الجامعة.", en: "Check the university’s math and physics requirements for electrical engineering." },
        psychoBagrut: { he: "הספים משתנים לפי שנה ומסלול. בדקו במחשבון הקבלה הרשמי.", ar: "تختلف الشروط حسب السنة والمسار. راجع حاسبة القبول الرسمية.", en: "Thresholds vary by year and route. Use the official admissions calculator." },
        languageReq: { he: "בדקו דרישות עברית ואנגלית באתר המוסד.", ar: "راجع شروط العبرية والإنجليزية في موقع الجامعة.", en: "Check the institution’s Hebrew and English requirements." },
        tuition: { he: "אומדן לתכנון בלבד לפי דוגמת אוניברסיטת תל אביב בתשפ״ז (12,168 ₪ לשנה). יש לבדוק את התעריף למסלול.", ar: "تقدير للتخطيط حسب مثال جامعة تل أبيب لعام 2026/27 (12,168 ₪ سنويًا). تحقّق من قسط المسار.", en: "Planning example based on Tel Aviv University’s 2026/27 undergraduate rate (₪12,168/year). Verify the program fee." },
        scholarships: { he: "מלגות הצטיינות וסיוע.", ar: "منح تفوق ومساعدة.", en: "Merit & need grants." },
        dorms: { he: "יש מעונות.", ar: "يتوفر سكن.", en: "Dorms available." },
        url: "https://admissions.technion.ac.il/"
      },
      {
        id: "bgu_ee", region: "south", type: "university", funded: true,
        name: { he: "אוניברסיטת בן-גוריון בנגב", ar: "جامعة بن غوريون", en: "Ben-Gurion University" },
        city: { he: "באר שבע", ar: "بئر السبع", en: "Beer Sheva" },
        program: { he: "הנדסת חשמל ומחשבים (B.Sc.)", ar: "هندسة الكهرباء والحاسوب (B.Sc.)", en: "B.Sc. Electrical & Computer Engineering" },
        duration: { he: "4 שנים", ar: "4 سنوات", en: "4 years" },
        admission: { he: "בדקו את דרישות המתמטיקה והפיזיקה במסלול הנדסת חשמל באתר המוסד.", ar: "تحقّق من متطلبات الرياضيات والفيزياء لهندسة الكهرباء بموقع الجامعة.", en: "Check the university’s math and physics requirements for electrical engineering." },
        psychoBagrut: { he: "הספים משתנים לפי שנה ומסלול. בדקו במחשבון הקבלה הרשמי.", ar: "تختلف الشروط حسب السنة والمسار. راجع حاسبة القبول الرسمية.", en: "Thresholds vary by year and route. Use the official admissions calculator." },
        languageReq: { he: "בדקו דרישות עברית ואנגלית באתר המוסד.", ar: "راجع شروط العبرية والإنجليزية في موقع الجامعة.", en: "Check the institution’s Hebrew and English requirements." },
        tuition: { he: "אומדן לתכנון בלבד לפי דוגמת אוניברסיטת תל אביב בתשפ״ז (12,168 ₪ לשנה). יש לבדוק את התעריף למסלול.", ar: "تقدير للتخطيط حسب مثال جامعة تل أبيب لعام 2026/27 (12,168 ₪ سنويًا). تحقّق من قسط المسار.", en: "Planning example based on Tel Aviv University’s 2026/27 undergraduate rate (₪12,168/year). Verify the program fee." },
        scholarships: { he: "מלגות נגב וסיוע.", ar: "منح النقب ومساعدة.", en: "Negev & need grants." },
        dorms: { he: "יש מעונות.", ar: "يتوفر سكن.", en: "Dorms available." },
        url: "https://www.bgu.ac.il/welcome/ba/calculator/"
      }
    ],
    medicine: [
      {
        id: "huji_med", region: "jerusalem", type: "university", funded: true,
        name: { he: "האוניברסיטה העברית והדסה", ar: "الجامعة العبرية وهداسا", en: "Hebrew University & Hadassah" },
        city: { he: "ירושלים", ar: "القدس", en: "Jerusalem" },
        program: { he: "רפואה (M.D. — מסלול 6 שנתי)", ar: "الطب البشري (M.D. — 6 سنوات)", en: "M.D. Medicine (6-year)" },
        duration: { he: "6 שנים + שנת סטאז׳", ar: "6 سنوات + سنة ستاج", en: "6 years + internship" },
        admission: { he: "בדקו את שלבי המיון לרפואה ואת מועדי ההרשמה באתר הפקולטה.", ar: "تحقّق من مراحل الفرز للطب ومواعيد التسجيل لدى الكلية.", en: "Check medical selection stages and deadlines with the faculty." },
        psychoBagrut: { he: "הספים משתנים לפי שנה ומסלול. בדקו במחשבון הקבלה הרשמי.", ar: "تختلف الشروط حسب السنة والمسار. راجع حاسبة القبول الرسمية.", en: "Thresholds vary by year and route. Use the official admissions calculator." },
        languageReq: { he: "בדקו דרישות עברית ואנגלית באתר המוסד.", ar: "راجع شروط العبرية والإنجليزية في موقع الجامعة.", en: "Check the institution’s Hebrew and English requirements." },
        tuition: { he: "יש לברר בנפרד את התעריף לשנים הקדם־קליניות ולשנים הקליניות.", ar: "تحقّق من قسط السنوات قبل السريرية والسنوات السريرية كلّ على حدة.", en: "Check preclinical and clinical tuition separately." },
        scholarships: { he: "מלגות מצוינות וסיוע.", ar: "منح تفوّق ومساعدة.", en: "Merit & need grants." },
        dorms: { he: "מעונות עין כרם.", ar: "سكن عين كارم.", en: "Ein Kerem dorms." },
        url: "https://medicine.ekmd.huji.ac.il/"
      },
      {
        id: "tau_med", region: "center", type: "university", funded: true,
        name: { he: "אוניברסיטת תל אביב", ar: "جامعة تل أبيب", en: "Tel Aviv University" },
        city: { he: "תל אביב-יפו", ar: "تل أبيب-يافا", en: "Tel Aviv" },
        program: { he: "רפואה (M.D.)", ar: "الطب البشري (M.D.)", en: "M.D. Medicine" },
        duration: { he: "6 שנים + שנת סטאז׳", ar: "6 سنوات + سنة ستاج", en: "6 years + internship" },
        admission: { he: "בדקו את שלבי המיון לרפואה ואת מועדי ההרשמה באתר הפקולטה.", ar: "تحقّق من مراحل الفرز للطب ومواعيد التسجيل لدى الكلية.", en: "Check medical selection stages and deadlines with the faculty." },
        psychoBagrut: { he: "הספים משתנים לפי שנה ומסלול. בדקו במחשבון הקבלה הרשמי.", ar: "تختلف الشروط حسب السنة والمسار. راجع حاسبة القبول الرسمية.", en: "Thresholds vary by year and route. Use the official admissions calculator." },
        languageReq: { he: "בדקו דרישות עברית ואנגלית באתר המוסד.", ar: "راجع شروط العبرية والإنجليزية في موقع الجامعة.", en: "Check the institution’s Hebrew and English requirements." },
        tuition: { he: "יש לברר בנפרד את התעריף לשנים הקדם־קליניות ולשנים הקליניות.", ar: "تحقّق من قسط السنوات قبل السريرية والسنوات السريرية كلّ على حدة.", en: "Check preclinical and clinical tuition separately." },
        scholarships: { he: "מלגות סיוע והצטיינות.", ar: "منح مساعدة وتفوّق.", en: "Need & merit grants." },
        dorms: { he: "יש מעונות.", ar: "يتوفر سكن.", en: "Dorms available." },
        url: "https://med.tau.ac.il/"
      }
    ],
    social: [
      {
        id: "haifa_sw", region: "north", type: "university", funded: true,
        name: { he: "אוניברסיטת חיפה", ar: "جامعة حيفا", en: "University of Haifa" },
        city: { he: "חיפה", ar: "حيفا", en: "Haifa" },
        program: { he: "עבודה סוציאלית (B.S.W.)", ar: "العمل الاجتماعي (B.S.W.)", en: "B.S.W. Social Work" },
        duration: { he: "3 שנים", ar: "3 سنوات", en: "3 years" },
        admission: { he: "סכם ~610+, ראיון התאמה/קו״ח בהתאם לשנתון.", ar: "سخم ~610+، ومقابلة/سيرة ذاتية حسب السنة.", en: "Composite ~610+ & suitability review." },
        psychoBagrut: { he: "סכם ~610+", ar: "سخم ~610+", en: "Composite ~610+" },
        languageReq: { he: "יע״ל 120+ ואנגלית.", ar: "يعيل 120+ وإنجليزية.", en: "YAEL 120+ & English." },
        tuition: { he: "אומדן לתכנון בלבד לפי דוגמת אוניברסיטת תל אביב בתשפ״ז (12,168 ₪ לשנה). יש לבדוק את התעריף למסלול.", ar: "تقدير للتخطيط حسب مثال جامعة تل أبيب لعام 2026/27 (12,168 ₪ سنويًا). تحقّق من قسط المسار.", en: "Planning example based on Tel Aviv University’s 2026/27 undergraduate rate (₪12,168/year). Verify the program fee." },
        scholarships: { he: "מלגות דיקנאט ופר״ח.", ar: "منح عمادة وبيرح.", en: "Dean & Perach grants." },
        dorms: { he: "יש מעונות.", ar: "يتوفر سكن.", en: "Dorms available." },
        url: "https://sw.haifa.ac.il/"
      },
      {
        id: "huji_sw", region: "jerusalem", type: "university", funded: true,
        name: { he: "האוניברסיטה העברית", ar: "الجامعة العبرية", en: "Hebrew University" },
        city: { he: "ירושלים", ar: "القدس", en: "Jerusalem" },
        program: { he: "עבודה סוציאלית (B.S.W.)", ar: "العمل الاجتماعي (B.S.W.)", en: "B.S.W. Social Work" },
        duration: { he: "3 שנים", ar: "3 سنوات", en: "3 years" },
        admission: { he: "שקלול בגרות + פסיכומטרי לפי מחשבון האוניברסיטה.", ar: "معدل بجروت + بسيخومتري حسب حاسبة الجامعة.", en: "Bagrut + Psychometric per HUJI calculator." },
        psychoBagrut: { he: "סכם בינוני-גבוה", ar: "سخم متوسط-مرتفع", en: "Moderate-high composite" },
        languageReq: { he: "יע״ל 120+ ואנגלית.", ar: "يعيل 120+ وإنجليزية.", en: "YAEL 120+ & English." },
        tuition: { he: "אומדן לתכנון בלבד לפי דוגמת אוניברסיטת תל אביב בתשפ״ז (12,168 ₪ לשנה). יש לבדוק את התעריף למסלול.", ar: "تقدير للتخطيط حسب مثال جامعة تل أبيب لعام 2026/27 (12,168 ₪ سنويًا). تحقّق من قسط المسار.", en: "Planning example based on Tel Aviv University’s 2026/27 undergraduate rate (₪12,168/year). Verify the program fee." },
        scholarships: { he: "מלגות סיוע ופר״ח.", ar: "منح مساعدة وبيرح.", en: "Need & Perach grants." },
        dorms: { he: "יש מעונות.", ar: "يتوفر سكن.", en: "Dorms available." },
        url: "https://sw.huji.ac.il/"
      }
    ]
  };

  // Register 12 additional high-demand Israeli majors (total 26 majors)
  (function registerExtendedMajors() {
    const ext = [
      ["econ", "3 שנים", "3 سنوات", "3 years", "בינונית-גבוהה — מתמטיקה וסטטיסטיקה כלכלית.", "متوسطة-مرتفعة — رياضيات وإحصاء اقتصادي.", "Moderate-high — math & econometrics.",
        ["מיקרו ומאקרו כלכלה", "אקונומטריקה וסטטיסטיקה", "מימון ושוק ההון"],
        ["الاقتصاد الجزئي والكلي", "الاقتصاد القياسي والإحصاء", "التمويل وسوق المال"],
        ["Micro & Macroeconomics", "Econometrics & Stats", "Finance & Capital Markets"],
        ["כלכלן/ית ואנליסט/ית פיננסי/ת", "בנקאות, ביטוח ושוק ההון", "ייעוץ כלכלי ומגזר ציבורי"],
        ["خبير/ة اقتصاد ومحلل/ة مالي/ة", "البنوك والتأمين وسوق المال", "الاستشارات الاقتصادية والقطاع العام"],
        ["Economist & Financial Analyst", "Banking & Capital Markets", "Economic Consulting & Public Sector"],
        { id: "tau_ec", region: "center", type: "university", he: "אוניברסיטת תל אביב", ar: "جامعة تل أبيب", en: "Tel Aviv University", city: ["תל אביב", "تل أبيب", "Tel Aviv"], adm: ["סכם ~650+", "سخم ~650+", "Composite ~650+"], url: "https://social-sciences.tau.ac.il/" },
        { id: "haifa_ec", region: "north", type: "university", he: "אוניברסיטת חיפה", ar: "جامعة حيفا", en: "University of Haifa", city: ["חיפה", "حيفا", "Haifa"], adm: ["סכם ~620+", "سخم ~620+", "Composite ~620+"], url: "https://admissions.haifa.ac.il/" },
        ["השוו מדדי מחירים ובנו גרף שמסביר שינוי בכוח הקנייה.", "בדקו תחזית ביקוש והציגו להנהלה מה ישתנה אם המחיר יעלה.", "قارن مؤشرات الأسعار وارسم كيف تغيّرت القوة الشرائية.", "راجع توقعات الطلب واعرض للإدارة أثر رفع السعر.", "Compare price indices and plot changes in purchasing power.", "Review a demand forecast and brief managers on a possible price increase."]
      ],
      ["infosys", "3–3.5 שנים", "3–3.5 سنوات", "3–3.5 years", "בינונית-גבוהה — שילוב טכנולוגיה, מסדי נתונים וניהול.", "متوسطة-مرتفعة — دمج التقنية وقواعد البيانات والإدارة.", "Moderate-high — tech, databases & management.",
        ["ניתוח ועיצוב מערכות מידע", "SQL, Python ומסדי נתונים", "BI ואבטחת מידע"],
        ["تحليل وتصميم نظم المعلومات", "SQL وPython وقواعد البيانات", "ذكاء الأعمال وأمن المعلومات"],
        ["Systems Analysis & Design", "SQL, Python & Databases", "BI & Cybersecurity"],
        ["מנתח/ת מערכות מידע", "אנליסט/ית נתונים ו-BI", "מנהל/ת פרויקטים והטמעת ERP"],
        ["محلل/ة نظم معلومات", "محلل/ة بيانات وذكاء أعمال", "مدير/ة مشاريع وتنفيذ ERP"],
        ["Systems Analyst", "BI & Data Analyst", "ERP & Tech Project Manager"],
        { id: "bgu_is", region: "south", type: "university", he: "אוניברסיטת בן-גוריון", ar: "جامعة بن غوريون", en: "Ben-Gurion University", city: ["באר שבע", "بئر السبع", "Beer Sheva"], adm: ["סכם כמותי/ניהול", "سخم كمي/إدارة", "Quantitative cutoff"], url: "https://in.bgu.ac.il/" },
        { id: "yvc_is", region: "north", type: "college", he: "המכללה האקדמית עמק יזרעאל", ar: "كلية عيمق يزراعيل", en: "Max Stern Yezreel Valley College", city: ["עמק יזרעאל", "مرج ابن عامر", "Yezreel Valley"], adm: ["בגרות + פסיכומטרי ~550+", "بجروت + بسيخومتري ~550+", "Bagrut + Psych ~550+"], url: "https://www.yvc.ac.il/" },
        ["מפו תהליך הזמנה ותכננו את טבלאות מסד הנתונים.", "ראיינו את צוות המחסן ובדקו מדוע הזמנות מופיעות פעמיים.", "ارسم مراحل الطلب وصمّم جداول قاعدة البيانات.", "قابل فريق المخزن وتتبّع سبب تكرار الطلبات في النظام.", "Map an order workflow and design its database tables.", "Interview warehouse staff and trace duplicate orders in the system."]
      ],
      ["sweng", "4 שנים", "4 سنوات", "4 years", "גבוהה — מתמטיקה, תכנות אינטנסיבי וארכיטקטורת מערכות.", "مرتفعة — رياضيات وبرمجة مكثفة وهندسة نظم.", "High — math, intensive coding & architecture.",
        ["אלגוריתמים ומבני נתונים", "ארכיטקטורת תוכנה וענן", "בדיקות אוטומטיות ו-DevOps"],
        ["الخوارزميات وهياكل البيانات", "هندسة البرمجيات والسحابة", "الاختبار التلقائي وDevOps"],
        ["Algorithms & Data Structures", "Software Architecture & Cloud", "Automated QA & DevOps"],
        ["מהנדס/ת תוכנה Full-Stack / Backend", "מהנדס/ת DevOps וענן", "מוביל/ת צוות פיתוח"],
        ["مهندس/ة برمجيات Full-Stack / Backend", "مهندس/ة DevOps وسحابة", "قائد/ة فريق تطوير"],
        ["Full-Stack / Backend Engineer", "DevOps & Cloud Engineer", "Tech Lead"],
        { id: "technion_se", region: "north", type: "university", he: "הטכניון", ar: "التخنيون", en: "Technion", city: ["חיפה", "حيفا", "Haifa"], adm: ["סכם טכניון ~88+", "سخم تخنيون ~88+", "Technion ~88+"], url: "https://admissions.technion.ac.il/" },
        { id: "braude_se", region: "north", type: "college", he: "מכללת בראודה להנדסה", ar: "كلية براوده للهندسة", en: "Braude College", city: ["כרמיאל", "كرميئيل", "Karmiel"], adm: ["פסיכומטרי ~600+ ומתמטיקה 4–5 יח״ל", "بسيخومتري ~600+ ورياضيات 4–5 وحدات", "Psych ~600+ & 4-5u math"], url: "https://www.braude.ac.il/" },
        ["כתבו בדיקה אוטומטית ותקנו תקלה שהתגלתה בקוד של הצוות.", "שחזרו תקלה באפליקציה, עברו על תיקון עם עמית ובדקו את הגרסה.", "اكتب اختبارًا آليًا وأصلح خللًا اكتشفه في مشروع الفريق.", "أعِد إنتاج خلل في التطبيق وراجع الحل مع زميل ثم اختبر الإصدار.", "Write an automated test and fix a bug it reveals in a team project.", "Reproduce an app issue, review a fix with a colleague and test the release."]
      ],
      ["biotech", "3–4 שנים", "3–4 سنوات", "3–4 years", "גבוהה — ביולוגיה, כימיה ומעבדות.", "مرتفعة — أحياء وكيمياء ومختبرات.", "High — biology, chemistry & lab work.",
        ["ביולוגיה מולקולרית והנדסה גנטית", "ביוכימיה ומיקרוביולוגיה", "תהליכי פארמה ופודטק"],
        ["البيولوجيا الجزيئية والهندسة الوراثية", "الكيمياء الحيوية والأحياء الدقيقة", "صناعة الأدوية والغذاء"],
        ["Molecular Biology & Genetics", "Biochemistry & Microbiology", "Pharma & Food-Tech"],
        ["חוקר/ת מעבדה ומו״פ בפארמה", "בקרת והבטחת איכות (QA/QC)", "פיתוח ביוטכנולוגי ומזון"],
        ["باحث/ة مختبرات وتطوير دوائي", "ضبط الجودة (QA/QC)", "تطوير تكنولوجيا حيوية وغذائية"],
        ["Pharma R&D Scientist", "QA/QC Specialist", "Biotech & Food-Tech Developer"],
        { id: "technion_bt", region: "north", type: "university", he: "הטכניון", ar: "التخنيون", en: "Technion", city: ["חיפה", "حيفا", "Haifa"], adm: ["סכם טכניון ~84+", "سخم تخنيون ~84+", "Technion ~84+"], url: "https://admissions.technion.ac.il/" },
        { id: "telhai_bt", region: "north", type: "college", he: "המכללה האקדמית תל-חי", ar: "كلية تل حاي", en: "Tel-Hai College", city: ["גליל עליון", "الجليل الأعلى", "Upper Galilee"], adm: ["בגרות + פסיכומטרי ~570+", "بجروت + بسيخومتري ~570+", "Bagrut + Psych ~570+"], url: "https://www.telhai.ac.il/" },
        ["נתחו תוצאות ניסוי לדוגמה והשוו בין קבוצות בגרף.", "בחנו דוח איכות ותעדו פערים בין אצוות לדיון עם הצוות.", "حلّل نتائج تجربة تعليمية وقارن المجموعات في رسم بياني.", "راجع تقرير الجودة ووثّق الفروق بين الدفعات لمناقشتها مع الفريق.", "Plot sample experimental results and compare groups.", "Review a quality report and document batch differences for discussion."]
      ],
      ["marketing", "3 שנים", "3 سنوات", "3 years", "בינונית — פרויקטים, כתיבה, מיתוג ואנליטיקה.", "متوسطة — مشاريع، كتابة، بناء علامات وتحليلات.", "Moderate — projects, branding & analytics.",
        ["שיווק דיגיטלי וקמפיינים", "התנהגות צרכנים ומיתוג", "תקשורת, תוכן ו-SEO/Analytics"],
        ["التسويق الرقمي والحملات", "سلوك المستهلك والهوية", "الإعلام والمحتوى والتحليلات"],
        ["Digital Marketing & Campaigns", "Consumer Behavior & Branding", "Media, Content & Analytics"],
        ["מנהל/ת שיווק דיגיטלי וקמפיינים", "אסטרטג/ית מותג ותוכן", "מנהל/ת מדיה חברתית וצמיחה"],
        ["مدير/ة تسويق رقمي وحملات", "استراتيجي/ة علامة تجارية ومحتوى", "مدير/ة تواصل اجتماعي ونمو"],
        ["Digital Marketing Manager", "Brand & Content Strategist", "Growth & Social Media Lead"],
        { id: "idc_mk", region: "center", type: "university", he: "אוניברסיטת רייכמן", ar: "جامعة رايخمان", en: "Reichman University", city: ["הרצליה", "هرتسليا", "Herzliya"], adm: ["מוסד לא מתוקצב — שכ״ל פרטי", "مؤسسة خاصة — قسط خاص", "Private tuition"], url: "https://www.runi.ac.il/" },
        { id: "sapir_mk", region: "south", type: "college", he: "המכללה האקדמית ספיר", ar: "كلية سبير", en: "Sapir Academic College", city: ["שדרות", "سديروت", "Sderot"], adm: ["בגרות מלאה וסכם ~550+", "بجروت وسخم ~550+", "Bagrut & composite ~550+"], url: "https://www.sapir.ac.il/" },
        ["השוו שתי מודעות ונסחו מסר לקהל יעד מוגדר.", "בדקו אילו מודעות הובילו לרכישות ועדכנו את חלוקת התקציב.", "قارن إعلانين واكتب رسالة لجمهور محدّد.", "حلّل الإعلانات التي أدّت لمشتريات وعدّل توزيع الميزانية.", "Compare two ads and write copy for a specific audience.", "Review which ads led to purchases and revise the campaign budget."]
      ],
      ["civil", "4 שנים", "4 سنوات", "4 years", "גבוהה — פיזיקה, מכניקה, תכן מבנים ומתמטיקה.", "مرتفعة — فيزياء وميكانيكا وتصميم منشآت ورياضيات.", "High — physics, mechanics, structural design & math.",
        ["מכניקה הנדסית וחוזק חומרים", "תכן בטון, פלדה ומבנים", "ניהול בנייה, תחבורה והידרולוגיה"],
        ["الميكانيكا الهندسية ومقاومة المواد", "تصميم الخرسانة والفولاذ والمنشآت", "إدارة البناء والطرق والمياه"],
        ["Engineering Mechanics", "Concrete & Steel Design", "Construction & Transport Mgmt"],
        ["מהנדס/ת קונסטרוקציה ותכנון", "מהנדס/ת ביצוע ופיקוח באתרים", "מנהל/ת פרויקטי תשתית ובנייה"],
        ["مهندس/ة إنشاءات وتخطيط", "مهندس/ة تنفيذ وإشراف ميداني", "مدير/ة مشاريع بنية تحتية"],
        ["Structural Design Engineer", "Site & Execution Engineer", "Infrastructure Project Manager"],
        { id: "technion_ce", region: "north", type: "university", he: "הטכניון", ar: "التخنيون", en: "Technion", city: ["חיפה", "حيفا", "Haifa"], adm: ["סכם טכניון ~83+", "سخم تخنيون ~83+", "Technion ~83+"], url: "https://cee.technion.ac.il/" },
        { id: "sce_ce", region: "south", type: "college", he: "SCE המכללה האקדמית להנדסה", ar: "كلية SCE للهندسة", en: "SCE Engineering College", city: ["באר שבע / אשדוד", "بئر السبع / أشدود", "Beer Sheva / Ashdod"], adm: ["פסיכומטרי ~560+ ומתמטיקה 4–5 יח״ל", "بسيخومتري ~560+ ورياضيات 4–5 وحدات", "Psych ~560+ & 4-5u math"], url: "https://www.sce.ac.il/" },
        ["קראו תוכנית גשר ובנו דגם בקנה מידה.", "השוו את התקדמות האתר לתוכנית ותאמו את השלב הבא עם הקבלן.", "اقرأ مخطط جسر وابنِ نموذجًا مصغّرًا بمقياس رسم.", "قارن تقدّم الموقع بالمخطط ونسّق المرحلة التالية مع المقاول.", "Read a bridge drawing and build a scale model.", "Compare site progress with the plans and coordinate the next phase with the contractor."]
      ],
      ["arch", "5 שנים", "5 سنوات", "5 years", "גבוהה מאוד — 5 שנים, סטודיו אינטנסיבי ובחינות קבלה.", "مرتفعة جدًا — 5 سنوات، ستوديو مكثف واختبار قبول.", "Very high — 5 years, intensive studio & admission exam.",
        ["סטודיו לתכנון אדריכלי", "הנדסת בניין וחומרים", "תכנון עירוני והדמיות 3D"],
        ["ستوديو التصميم المعماري", "هندسة البناء والمواد", "التخطيط الحضري والنمذجة ثلاثية الأبعاد"],
        ["Architectural Design Studio", "Building Systems & Materials", "Urban Planning & 3D Modeling"],
        ["אדריכל/ית מתכנן/ת (בכפוף לרישוי)", "מתכנן/ת ערים ונוף", "אדריכל/ית פנים ומבנים מסחריים"],
        ["مهندس/ة معماري/ة (بعد الترخيص)", "مخطط/ة مدن ومناظر", "تصميم داخلي ومبانٍ تجارية"],
        ["Licensed Architect", "Urban Planner", "Commercial & Interior Architect"],
        { id: "technion_ar", region: "north", type: "university", he: "הטכניון", ar: "التخنيون", en: "Technion", city: ["חיפה", "حيفا", "Haifa"], adm: ["סכם + בחינת מיון באדריכלות", "سخم + امتحان قبول معماري", "Composite + architecture exam"], url: "https://architecture.technion.ac.il/" },
        { id: "tau_ar", region: "center", type: "university", he: "אוניברסיטת תל אביב", ar: "جامعة تل أبيب", en: "Tel Aviv University", city: ["תל אביב", "تل أبيب", "Tel Aviv"], adm: ["סכם + תיק עבודות/מבחן כניסה", "سخم + ملف أعمال/اختبار قبول", "Composite + portfolio/exam"], url: "https://arts.tau.ac.il/" },
        ["הכינו מודל של ספרייה והציגו בסטודיו איך האור נכנס לחלל.", "עברו עם הלקוח על חלופות לתכנון הכניסה ועדכנו את השרטוטים.", "صمّم نموذج مكتبة واعرض في الاستوديو كيف يدخل الضوء.", "ناقش بدائل تصميم المدخل مع العميل وحدّث الرسومات.", "Build a library model and present a daylight study in studio.", "Discuss entrance layouts with a client and update the drawings."]
      ],
      ["physio", "4 שנים", "4 سنوات", "4 years", "גבוהה — מדעי הרפואה + 1,000+ שעות התנסות קלינית.", "مرتفعة — علوم طبية + أكثر من 1,000 ساعة تدريب سريري.", "High — medical sciences + 1,000+ clinical hours.",
        ["אנטומיה, פיזיולוגיה וקינזיולוגיה", "שיקום אורתופדי, נוירולוגי ונשימתי", "התנסות קלינית בבתי חולים"],
        ["التشريح والفيزيولوجيا وعلم الحركة", "التأهيل العظمي والعصبي والتنفسي", "التدريب السريري في المستشفيات"],
        ["Anatomy & Kinesiology", "Orthopedic & Neuro Rehab", "Hospital Clinical Rotations"],
        ["פיזיותרפיסט/ית בבתי חולים וקופות חולים", "שיקום ספורט ומרפאות פרטיות", "התפתחות הילד ושיקום גריאטרי"],
        ["أخصائي/ة علاج طبيعي في المستشفيات والصناديق", "تأهيل رياضي وعيادات خاصة", "تطوير الطفل وتأهيل المسنين"],
        ["Hospital / HMO Physiotherapist", "Sports Rehab Clinic", "Pediatric & Neuro Rehab"],
        { id: "tau_pt", region: "center", type: "university", he: "אוניברסיטת תל אביב", ar: "جامعة تل أبيب", en: "Tel Aviv University", city: ["תל אביב", "تل أبيب", "Tel Aviv"], adm: ["סכם ~660+", "سخم ~660+", "Composite ~660+"], url: "https://med.tau.ac.il/" },
        { id: "haifa_pt", region: "north", type: "university", he: "אוניברסיטת חיפה", ar: "جامعة حيفا", en: "University of Haifa", city: ["חיפה", "حيفا", "Haifa"], adm: ["סכם ~650+", "سخم ~650+", "Composite ~650+"], url: "https://admissions.haifa.ac.il/" },
        ["נתחו סרטון הליכה בשיעור תנועה והשוו תצפיות עם המדריכה.", "עברו על יעדי שיקום עם מטופל ותעדו התקדמות לצוות המטפל.", "حلّل فيديو للمشي في درس الحركة وناقش ملاحظاتك مع المشرف.", "راجع أهداف التأهيل مع المريض ووثّق التقدّم للفريق المعالج.", "Analyze a walking video in class and compare observations with a supervisor.", "Discuss rehabilitation goals with a patient and record progress for the care team."]
      ],
      ["speech", "3.5–4 שנים", "3.5–4 سنوات", "3.5–4 years", "גבוהה — שפה, אודיולוגיה, נוירולוגיה וקליניקה.", "مرتفعة — لغة، سمعيات، أعصاب وتدريب سريري.", "High — linguistics, audiology, neurology & clinic.",
        ["התפתחות שפה ודיבור", "אודיולוגיה ומכשירי שמיעה", "התנסות קלינית מונחית"],
        ["تطور اللغة والنطق", "السمعيات وأجهزة السمع", "تدريب سريري موجّه"],
        ["Speech & Language Development", "Audiology & Hearing Tech", "Supervised Clinical Practicum"],
        ["קלינאי/ת תקשורת במכוני שמיעה", "טיפול בילדים במערכת החינוך והבריאות", "שיקום דיבור ובליעה בבתי חולים"],
        ["أخصائي/ة نطق وسمع في مراكز السمع", "علاج الأطفال في المدارس والمراكز", "تأهيل النطق والبلع في المستشفيات"],
        ["Clinical Audiologist", "Pediatric Speech Therapist", "Hospital Speech & Swallow Rehab"],
        { id: "tau_sp", region: "center", type: "university", he: "אוניברסיטת תל אביב", ar: "جامعة تل أبيب", en: "Tel Aviv University", city: ["תל אביב", "تل أبيب", "Tel Aviv"], adm: ["סכם ~675+", "سخم ~675+", "Composite ~675+"], url: "https://med.tau.ac.il/" },
        { id: "haifa_sp", region: "north", type: "university", he: "אוניברסיטת חיפה", ar: "جامعة حيفا", en: "University of Haifa", city: ["חיפה", "حيفا", "Haifa"], adm: ["סכם ~665+", "سخم ~665+", "Composite ~665+"], url: "https://admissions.haifa.ac.il/" },
        ["תמללו קטע דיבור לדוגמה וזהו דפוסי הגייה בהדרכה.", "הכינו פעילות שפה לילד וסכמו את המפגש עם המשפחה.", "فرّغ عيّنة كلام وحدّد أنماط النطق بإشراف المدرّس.", "حضّر نشاطًا لغويًا لطفل وناقش نتائج اللقاء مع أسرته.", "Transcribe a speech sample and identify pronunciation patterns with a tutor.", "Prepare a language activity for a child and discuss the session with the family."]
      ],
      ["pharmacy", "4 שנים", "4 سنوات", "4 years", "גבוהה — כימיה, ביולוגיה, פרמקולוגיה וסטאז׳.", "مرتفعة — كيمياء وأحياء وأدوية وسنة تدريب.", "High — chemistry, biology, pharmacology & internship.",
        ["כימיה אורגנית ותרופתית", "פרמקולוגיה ורוקחות קלינית", "סטאז׳ של חצי שנה ובחינת רישוי"],
        ["الكيمياء العضوية والدوائية", "علم الأدوية والصيدلة السريرية", "تدريب نصف سنة وامتحان ترخيص"],
        ["Organic & Medicinal Chemistry", "Clinical Pharmacology", "6-Month Internship & Licensing"],
        ["רוקח/ת קהילתי/ת וקליני/ת", "רוקחות בבתי חולים וקופות חולים", "מו״פ ורגולציה בחברות פארמה"],
        ["صيدلي/ة مجتمعي/ة وسريري/ة", "صيدلة المستشفيات وصناديق المرضى", "البحث والتنظيم في شركات الأدوية"],
        ["Community / Clinical Pharmacist", "Hospital Pharmacist", "Pharma R&D & Regulatory Affairs"],
        { id: "huji_ph", region: "jerusalem", type: "university", he: "האוניברסיטה העברית", ar: "الجامعة العبرية", en: "Hebrew University", city: ["ירושלים", "القدس", "Jerusalem"], adm: ["בגרות + פסיכומטרי ~640+ וראיון", "بجروت + بسيخومتري ~640+ ومقابلة", "Bagrut + Psych ~640+ & interview"], url: "https://pharmacy.huji.ac.il/" },
        { id: "bgu_ph", region: "south", type: "university", he: "אוניברסיטת בן-גוריון", ar: "جامعة بن غوريون", en: "Ben-Gurion University", city: ["באר שבע", "بئر السبع", "Beer Sheva"], adm: ["סכם מדעי הבריאות + ראיון", "سخم علوم الصحة + مقابلة", "Health sciences composite + interview"], url: "https://in.bgu.ac.il/" },
        ["נתחו עלון תרופה ותרגלו הסבר ברור בסימולציה.", "בדקו מרשמים, תיאמו בירורים עם המרפאה והדריכו מטופלים.", "حلّل نشرة دواء وتدرّب على شرحها في محاكاة.", "راجع الوصفات ونسّق الاستفسارات مع العيادة وأرشد المراجعين.", "Study a medicine leaflet and practice explaining it in a simulation.", "Review prescriptions, clarify questions with the clinic and counsel patients."]
      ],
      ["polisci", "3 שנים", "3 سنوات", "3 years", "בינונית — קריאה תיאורטית, כתיבה אקדמית ומחקר.", "متوسطة — قراءة نظرية، كتابة أكاديمية وبحث.", "Moderate — theory reading, essays & policy research.",
        ["ממשל ופוליטיקה השוואתית", "יחסים בינלאומיים ודיפלומטיה", "מדיניות ציבורית ומחקר"],
        ["الأنظمة والحكومات المقارنة", "العلاقات الدولية والدبلوماسية", "السياسة العامة والبحث"],
        ["Comparative Politics", "International Relations", "Public Policy & Research"],
        ["שירות ציבורי, משרדי ממשלה ורשויות", "תקשורת, דוברות ומכוני מחקר", "עמותות, דיפלומטיה וניהול פרויקטים"],
        ["القطاع العام والوزارات والبلديات", "الإعلام، الناطقية ومراكز الأبحاث", "الجمعيات، الدبلوماسية وإدارة المشاريع"],
        ["Public Sector & Municipalities", "Media & Policy Think Tanks", "NGOs, Diplomacy & Project Mgmt"],
        { id: "huji_ps", region: "jerusalem", type: "university", he: "האוניברסיטה העברית", ar: "الجامعة العبرية", en: "Hebrew University", city: ["ירושלים", "القدس", "Jerusalem"], adm: ["שקלול בגרות ופסיכומטרי לפי מחשבון", "معدل بجروت وبسيخومتري حسب الحاسبة", "Bagrut + Psych per calculator"], url: "https://politics.huji.ac.il/" },
        { id: "haifa_ps", region: "north", type: "university", he: "אוניברסיטת חיפה", ar: "جامعة حيفا", en: "University of Haifa", city: ["חיפה", "حيفا", "Haifa"], adm: ["סכם ~580+", "سخم ~580+", "Composite ~580+"], url: "https://admissions.haifa.ac.il/" },
        ["השוו הצעות חוק וערכו דיון המדמה ועדה בכנסת.", "רכזו עמדות ציבוריות וכתבו מסמך חלופות לקראת דיון.", "قارن مقترحات قوانين وشارك في محاكاة جلسة لجنة برلمانية.", "اجمع آراء الجمهور واكتب ورقة بدائل قبل جلسة نقاش.", "Compare proposed laws in a mock parliamentary committee.", "Summarize public feedback and draft policy options for a meeting."]
      ],
      ["crim", "3 שנים", "3 سنوات", "3 years", "בינונית — מדעי החברה, חוק, פסיכולוגיה ושטח.", "متوسطة — علوم اجتماعية، قانون، نفس وتطبيق.", "Moderate — social sciences, law, psych & fieldwork.",
        ["תאוריות בקרימינולוגיה וענישה", "משפט פלילי ופסיכולוגיה משפטית", "שיקום, מניעה ואכיפה"],
        ["نظريات الجريمة والعقاب", "القانون الجنائي وعلم النفس الشرعي", "التأهيل والوقاية وإنفاذ القانون"],
        ["Criminological Theory", "Criminal Law & Forensic Psych", "Rehabilitation & Prevention"],
        ["שיקום אסירים ונוער בסיכון", "תפקידי אכיפה, ביטחון וחקירות", "תואר שני בקרימינולוגיה קלינית/ייעוץ"],
        ["تأهيل السجناء والشبيبة في خطر", "وظائف الأمن والتحقيق وإنفاذ القانون", "لقب ثانٍ في الجريمة السريرية أو الإرشاد"],
        ["Rehabilitation & Youth Support", "Security & Investigations", "Clinical Criminology (with M.A.)"],
        { id: "biu_cr", region: "center", type: "university", he: "אוניברסיטת בר-אילן", ar: "جامعة بار إيلان", en: "Bar-Ilan University", city: ["רמת גן", "رمات غان", "Ramat Gan"], adm: ["סכם ~590+", "سخم ~590+", "Composite ~590+"], url: "https://crim.biu.ac.il/" },
        { id: "haifa_cr", region: "north", type: "university", he: "אוניברסיטת חיפה", ar: "جامعة حيفا", en: "University of Haifa", city: ["חיפה", "حيفا", "Haifa"], adm: ["סכם ~590+", "سخم ~590+", "Composite ~590+"], url: "https://admissions.haifa.ac.il/" },
        ["נתחו נתוני פשיעה אנונימיים ודונו בהטיות בדיווח.", "בחנו נתוני השתתפות בתוכנית שיקום והציגו ממצאים לצוות.", "حلّل بيانات جرائم مجهولة الهوية وناقش التحيّز في التبليغ.", "راجع المشاركة في برنامج تأهيل واعرض النتائج للفريق.", "Analyze anonymized crime data and discuss reporting bias.", "Review participation in a rehabilitation program and present findings to the team."]
      ]
    ];

    for (const row of ext) {
      const [id, dHe, dAr, dEn, difHe, difAr, difEn, sHe, sAr, sEn, cHe, cAr, cEn, inst1, inst2, days] = row;
      DATA[id] = {
        he: {
          about: `${sHe.join(", ")}. דוגמאות לנושאי לימוד במסלול.`,
          subjects: sHe,
          duration: dHe,
          difficulty: difHe,
          studentDay: days[0],
          careers: cHe,
          workday: days[1],
          continuation: "תואר שני מחקרי או יישומי, התמחויות והסמכות מקצועיות בתחום.",
          pros: ["אפשרויות תעסוקה לפי ההכשרה", "שילוב ידע אקדמי עם כלים מעשיים"],
          cons: ["דרישות קבלה או השקעה גבוהות בחלק מהמוסדות", "כדאי לבדוק דרישות רישוי/תואר שני לפי המסלול"],
          idealFor: "מי שמתחבר לתחומי הליבה של המסלול ומעוניין בבסיס מקצועי יציב.",
          skillsToBuild: "אנגלית אקדמית, חשיבה ביקורתית, משמעת עצמית ובדיקת תנאי סף מראש."
        },
        ar: {
          about: `${sAr.join("، ")}. أمثلة على مواد المسار.`,
          subjects: sAr,
          duration: dAr,
          difficulty: difAr,
          studentDay: days[2],
          careers: cAr,
          workday: days[3],
          continuation: "لقب ثانٍ بحثي أو تطبيقي، تخصصات مهنية وشهادات اعتماد.",
          pros: ["مسارات عمل حسب التأهيل", "دمج بين المعرفة الأكاديمية والتطبيق العملي"],
          cons: ["متطلبات قبول أو جهد دراسي مرتفع في بعض المؤسسات", "يُنصح بفحص متطلبات الترخيص أو اللقب الثاني"],
          idealFor: "من ينجذب لمجالات التخصص الأساسية ويبحث عن مسار مهني متين.",
          skillsToBuild: "إنجليزية أكاديمية، تفكير نقدي، انضباط ذاتي وفحص شروط القبول مسبقًا."
        },
        en: {
          about: `${sEn.join(", ")}. Sample subjects in this field.`,
          subjects: sEn,
          duration: dEn,
          difficulty: difEn,
          studentDay: days[4],
          careers: cEn,
          workday: days[5],
          continuation: "Graduate study (M.A./M.Sc.) and specialized professional certifications.",
          pros: ["Career paths depending on qualifications", "Strong combination of theory and applied skills"],
          cons: ["Competitive cutoffs or demanding workload at top schools", "Verify licensing or graduate requirements"],
          idealFor: "Students drawn to the core subjects seeking a solid professional foundation.",
          skillsToBuild: "Academic English, critical thinking, self-discipline, and early cutoff checks."
        }
      };
      INSTITUTIONS_BY_MAJOR[id] = [inst1, inst2].map(inst => ({
        id: inst.id,
        region: inst.region,
        type: inst.type,
        funded: inst.id !== "idc_mk",
        name: { he: inst.he, ar: inst.ar, en: inst.en },
        city: { he: inst.city[0], ar: inst.city[1], en: inst.city[2] },
        program: { he: inst.he + " — מסלול מלא", ar: inst.ar + " — مسار كامل", en: inst.en + " — Full Track" },
        duration: { he: dHe, ar: dAr, en: dEn },
        admission: { he: inst.adm[0], ar: inst.adm[1], en: inst.adm[2] },
        psychoBagrut: { he: inst.adm[0], ar: inst.adm[1], en: inst.adm[2] },
        languageReq: { he: "אנגלית ויע״ל בהתאם לתקנון המוסד.", ar: "إنجليزية ويعيل حسب أنظمة المؤسسة.", en: "English & YAEL per institution." },
        tuition: {
          he: inst.id === "idc_mk" ? "מוסד לא מתוקצב — שכר לימוד פרטי (לבדוק באתר המוסד)." : "דוגמת אוניברסיטת תל אביב לתכנון בלבד, 12,168 ₪ לשנה. בדקו את התעריף במוסד.",
          ar: inst.id === "idc_mk" ? "مؤسسة غير ممولة — قسط خاص (يجب فحص الموقع)." : "مثال جامعة تل أبيب للتخطيط فقط، 12,168 ₪ سنويًا. راجع رسوم المؤسسة.",
          en: inst.id === "idc_mk" ? "Private unsubsidized tuition (check site)." : "Tel Aviv University example only, ₪12,168/year. Verify the institution’s rate."
        },
        scholarships: { he: "מלגות סיוע, הצטיינות ופר״ח.", ar: "منح مساعدة، تفوق وبيرح.", en: "Need/merit grants & Perach." },
        dorms: { he: "יש לבדוק זמינות מעונות באתר המוסד.", ar: "يُفحص توفر السكن في موقع المؤسسة.", en: "Verify dorm availability online." },
        url: inst.url
      }));
    }
  })();

  const LABELS = {
    he: {
      heading: "מדריך מלא ומפורט לתחום",
      about: "מה לומדים בפועל",
      subjects: "מקצועות וקורסים מרכזיים",
      duration: "משך הלימודים",
      difficulty: "רמת קושי ואתגרים",
      studentDay: "דוגמה ליום לימודים",
      careers: "מקצועות ואפשרויות תעסוקה",
      workday: "דוגמה ליום עבודה במקצוע",
      continuation: "אפשרויות המשך ללימודים מתקדמים",
      prosCons: "יתרונות וחסרונות",
      prosTitle: "יתרונות מרכזיים",
      consTitle: "חסרונות ואתגרים",
      idealFor: "מי עשוי להתאים למסלול",
      skillsToBuild: "נתונים או כישורים שמומלץ לפתח",
      schoolsTitle: "אוניברסיטאות ומכללות בישראל",
      schoolsSub: "מוסדות אמיתיים המציעים מסלול בתחום זה. סדרו בראש הרשימה מוסדות התואמים לאזור/העדפה שבחרתם. יש לוודא ספים עדכניים במקור הרשמי.",
      matchBadge: "✓ מתאים להעדפת האזור/המוסד שלך",
      progLbl: "תוכנית:",
      locLbl: "מיקום:",
      durLbl: "משך:",
      admLbl: "תנאי קבלה:",
      psyLbl: "פסיכומטרי ובגרות:",
      langLbl: "דרישות שפה:",
      tuiLbl: "שכר לימוד:",
      schLbl: "מלגות:",
      dormLbl: "מעונות:",
      officialLink: "לאתר התוכנית הרשמי ↗",
      dormLink: "מידע על מעונות ↗",
      calcTitle: "מחשבון עלויות לימודים מפורט",
      calcOfficialNote: "דוגמה לתכנון לפי שכר הלימוד הבסיסי לתואר ראשון באוניברסיטת תל אביב בתשפ״ז, לפני תשלומים נלווים ובכפוף לזכאות. התעריף משתנה לפי מוסד, שנה ומסלול. ברפואה יש לבדוק כל שלב בנפרד.",
      calcMode: "סוג שכר לימוד",
      calcModeFunded: "דוגמה מתוקצבת (12,168 ₪ לשנה)",
      calcModeCustom: "הזנה אישית / מוסד פרטי (הגדירו סכום שנתי)",
      calcAnnualTuition: "שכר לימוד שנתי (₪)",
      calcYears: "מספר שנות לימוד",
      calcMonths: "חודשי לימודים/מגורים בשנה",
      calcTravel: "נסיעות חודשיות (₪)",
      calcHousing: "מגורים / מעונות חודשיים (₪)",
      calcLiving: "הוצאות מחיה חודשיות (₪)",
      calcEquip: "ציוד לימודי לשנה (₪)",
      calcExtra: "עלויות נוספות לשנה (אגרות, מבחנים וכו׳) (₪)",
      calcScholar: "הנחת מלגות משוערת לשנה (₪)",
      tagOfficial: "אומדן",
      tagEstimate: "הערכה אישית שלך",
      tagConditional: "השפעה משוערת — תלויה בזכאות",
      bdTuition: "סה״כ שכר לימוד",
      bdTravel: "סה״כ נסיעות",
      bdHousing: "סה״כ מגורים ומעונות",
      bdLiving: "סה״כ הוצאות מחיה",
      bdEquipExtra: "סה״כ ציוד ועלויות נוספות",
      bdGross: "סכום ברוטו לפני מלגות",
      bdScholar: "הפחתה משוערת ממלגות",
      bdNet: "עלות נטו משוערת לכל התואר",
      bdMonthly: "ממוצע חודשי משוער",
      cmpCriteria: ["קריטריון השוואה", "משך לימודים", "קושי ועומס", "תנאי קבלה", "מוסדות לימוד בישראל", "עלויות משוערות", "אפשרויות תעסוקה", "המשך לתארים מתקדמים", "יתרונות וחסרונות", "התאמה להעדפות שלך"],
      cmpSummaryTitle: "תובנות מרכזיות לבחירה בין שני המסלולים",
      cmpBackDoors: "← חזרה לשתי הדלתות",
      cmpExploreA: "חקור לעומק:",
      cmpBackRec: "← שינוי שני המסלולים"
    },
    ar: {
      heading: "الدليل الكامل والمفصّل للتخصص",
      about: "ماذا ستدرس فعليًا",
      subjects: "المواد والمساقات الأساسية",
      duration: "مدة الدراسة",
      difficulty: "مستوى الصعوبة والتحديات",
      studentDay: "مثال ليوم دراسي",
      careers: "المهن وفرص العمل",
      workday: "مثال ليوم عمل في المهنة",
      continuation: "خيارات المتابعة للّقب المتقدم",
      prosCons: "الإيجابيات والسلبيات",
      prosTitle: "أهم الإيجابيات",
      consTitle: "السلبيات والتحديات",
      idealFor: "لمن يناسب هذا المسار",
      skillsToBuild: "معطيات ومهارات يُنصح بتطويرها",
      schoolsTitle: "الجامعات والكليات في إسرائيل",
      schoolsSub: "مؤسسات حقيقية تدرّس هذا التخصص. رُتّبت في البداية المؤسسات المطابقة لتفضيل المنطقة/النوع لديك. تحقّق من الحدود المحدثة عبر الرابط الرسمي.",
      matchBadge: "✓ يطابق تفضيلك للمنطقة / نوع المؤسسة",
      progLbl: "البرنامج:",
      locLbl: "الموقع:",
      durLbl: "المدة:",
      admLbl: "شروط القبول:",
      psyLbl: "البسيخومتري والبجروت:",
      langLbl: "شروط اللغة:",
      tuiLbl: "القسط الدراسي:",
      schLbl: "المنح:",
      dormLbl: "السكن:",
      officialLink: "صفحة البرنامج الرسمية ↗",
      dormLink: "معلومات السكن الرسمية ↗",
      calcTitle: "حاسبة تكاليف الدراسة التفصيلية",
      calcOfficialNote: "مثال للتخطيط حسب قسط اللقب الأول الأساسي بجامعة تل أبيب لعام 2026/27 قبل الرسوم الإضافية وبحسب الأهلية. تختلف الرسوم حسب المؤسسة والسنة والمسار. راجع رسوم كل مرحلة في الطب على حدة.",
      calcMode: "نوع القسط الدراسي",
      calcModeFunded: "مثال لمؤسسة مموّلة (12,168 ₪ سنويًا)",
      calcModeCustom: "إدخال شخصي / كلية خاصة (حدد القسط السنوي)",
      calcAnnualTuition: "القسط السنوي (₪)",
      calcYears: "عدد سنوات الدراسة",
      calcMonths: "أشهر الدراسة/السكن بالسنة",
      calcTravel: "مواصلات شهرية (₪)",
      calcHousing: "سكن / معونات شهريًا (₪)",
      calcLiving: "مصاريف معيشة شهرية (₪)",
      calcEquip: "معدات ومستلزمات سنوية (₪)",
      calcExtra: "مصاريف إضافية سنوية (رسوم وامتحانات) (₪)",
      calcScholar: "تقدير المنح السنوية (₪)",
      tagOfficial: "تقدير",
      tagEstimate: "تقدير شخصي",
      tagConditional: "تأثير تقديري — حسب الأهلية",
      bdTuition: "إجمالي القسط الدراسي",
      bdTravel: "إجمالي المواصلات",
      bdHousing: "إجمالي السكن",
      bdLiving: "إجمالي المعيشة",
      bdEquipExtra: "إجمالي المعدات والإضافات",
      bdGross: "المجموع قبل المنح",
      bdScholar: "تخفيض المنح التقديري",
      bdNet: "التكلفة الصافية التقديرية للّقب",
      bdMonthly: "المتوسط الشهري التقديري",
      cmpCriteria: ["معيار المقارنة", "مدة الدراسة", "الصعوبة والعبء", "شروط القبول", "المؤسسات في إسرائيل", "التكاليف التقديرية", "فرص العمل", "المتابعة للّقب الثاني", "الإيجابيات والسلبيات", "الملاءمة لإجاباتك"],
      cmpSummaryTitle: "فروقات جوهرية تساعدك على الحسم بين المسارين",
      cmpBackDoors: "→ رجوع للبوّابتين",
      cmpExploreA: "استكشف بتعمّق:",
      cmpBackRec: "→ تغيير المسارين"
    },
    en: {
      heading: "Complete Field Guide",
      about: "What You Actually Study",
      subjects: "Core Courses & Subjects",
      duration: "Study Duration",
      difficulty: "Difficulty & Workload",
      studentDay: "Sample Student Day",
      careers: "Careers & Job Paths",
      workday: "Sample Workday in the Profession",
      continuation: "Graduate & Licensing Pathways",
      prosCons: "Pros & Cons",
      prosTitle: "Key Strengths",
      consTitle: "Drawbacks & Risks",
      idealFor: "Who Fits This Track",
      skillsToBuild: "Skills & Academic Prep to Build",
      schoolsTitle: "Israeli Universities & Colleges",
      schoolsSub: "Real Israeli institutions offering this degree. Options matching your preferred region/institution type are placed first. Always verify dynamic cutoffs on official pages.",
      matchBadge: "✓ Matches your region / institution preference",
      progLbl: "Program:",
      locLbl: "Location:",
      durLbl: "Duration:",
      admLbl: "Admissions:",
      psyLbl: "Psychometric & Bagrut:",
      langLbl: "Language:",
      tuiLbl: "Tuition:",
      schLbl: "Scholarships:",
      dormLbl: "Dorms:",
      officialLink: "Official Program Page ↗",
      dormLink: "Official Dorm Info ↗",
      calcTitle: "Detailed Study Cost Calculator",
      calcOfficialNote: "Planning example using Tel Aviv University’s 2026/27 undergraduate base, subject to eligibility and excluding extra fees. Rates vary by school, year and program. Check each stage of medicine separately.",
      calcMode: "Tuition Type",
      calcModeFunded: "Funded example (₪12,168/year)",
      calcModeCustom: "Custom / Private institution (enter annual amount)",
      calcAnnualTuition: "Annual tuition (₪)",
      calcYears: "Years of study",
      calcMonths: "Study/living months per year",
      calcTravel: "Monthly commute / travel (₪)",
      calcHousing: "Monthly housing / dorms (₪)",
      calcLiving: "Monthly living expenses (₪)",
      calcEquip: "Annual study equipment & books (₪)",
      calcExtra: "Other annual fees (registration, exams) (₪)",
      calcScholar: "Estimated annual scholarships (₪)",
      tagOfficial: "Estimate",
      tagEstimate: "Your estimate",
      tagConditional: "Conditional estimate",
      bdTuition: "Total tuition",
      bdTravel: "Total travel",
      bdHousing: "Total housing / dorms",
      bdLiving: "Total living expenses",
      bdEquipExtra: "Total equipment & extra fees",
      bdGross: "Gross total before grants",
      bdScholar: "Estimated scholarship offset",
      bdNet: "Estimated net degree cost",
      bdMonthly: "Estimated monthly average",
      cmpCriteria: ["Comparison Axis", "Study Duration", "Difficulty & Load", "Admissions", "Israeli Institutions", "Estimated Costs", "Careers & Job Market", "Advanced Study", "Pros & Cons", "Fit With Your Answers"],
      cmpSummaryTitle: "Key Trade-Offs Between Your Two Selected Paths",
      cmpBackDoors: "← Back to Two Doors",
      cmpExploreA: "Deep-dive into:",
      cmpBackRec: "← Change Two Tracks"
    }
  };

  const css = `
    #pm-allmajors { margin: 18px 0 26px; color: #eaf4ed; text-align: start; }
    #pm-allmajors .pmf-title { color: #f4d69a; font-weight: 800; font-size: clamp(21px, 3vw, 31px); margin: 0 0 16px; }
    #pm-allmajors .pmf-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
    #pm-allmajors .pmf-card {
      border: 1px solid #90dab766;
      border-radius: 18px;
      background: linear-gradient(145deg, #154539ee, #0b2c28ee);
      padding: clamp(16px, 2.5vw, 23px);
      box-shadow: 0 12px 30px #030f0b40;
    }
    #pm-allmajors .pmf-wide { grid-column: 1 / -1; }
    #pm-allmajors h3 { font-size: clamp(16px, 2vw, 20px); color: #efd18e; margin: 0 0 10px; }
    #pm-allmajors h4 { font-size: 14px; color: #90f2ce; margin: 8px 0 6px; }
    #pm-allmajors p, #pm-allmajors li { color: #e0f2e8; font-size: clamp(13.5px, 1.45vw, 15.5px); line-height: 1.75; margin: 4px 0; }
    #pm-allmajors ul { padding-inline-start: 20px; margin: 6px 0; }
    #pm-allmajors a { color: #ffdda0; text-decoration: underline; text-underline-offset: 3px; overflow-wrap: anywhere; }
    .pmf-pros-cons { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
    .pmf-pros-cons > div { background: #0a2a24; border: 1px solid #6be7bd33; border-radius: 12px; padding: 12px 14px; }
    .pmf-schools { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 12px; margin-top: 10px; }
    .pmf-school {
      padding: 15px;
      border-radius: 14px;
      border: 1px solid #a0d4ad70;
      background: #0d332b;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .pmf-school.match { border: 2px solid #ebc783; box-shadow: 0 0 18px #ebc7832a; }
    .pmf-match-badge {
      display: inline-block;
      align-self: flex-start;
      background: #235847;
      color: #f6dc9b;
      border: 1px solid #ebc78388;
      border-radius: 999px;
      padding: 3px 10px;
      font-size: 11.5px;
      font-weight: 700;
    }
    .pmf-school-links { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 6px; padding-top: 8px; border-top: 1px solid #6be7bd24; font-size: 13px; }
    .pmf-fields { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; margin-top: 10px; align-items: end; }
    #pm-allmajors label { display: flex; flex-direction: column; justify-content: space-between; height: 100%; gap: 6px; color: #d4eadc; font-size: 13px; }
    #pm-allmajors input, #pm-allmajors select {
      width: 100%;
      min-height: 42px;
      border: 1px solid #8cceac;
      border-radius: 10px;
      background: #082923;
      color: #fff;
      padding: 9px 11px;
      font-size: 15px;
    }
    .pmf-badge {
      display: inline-block;
      font-size: 11px;
      padding: 2px 7px;
      border-radius: 999px;
      margin-inline-start: 4px;
      align-self: flex-start;
    }
    .pmf-badge.official { background: #175443; color: #90f3cf; border: 1px solid #6be7bd66; }
    .pmf-badge.est { background: #2c2d1c; color: #f6dc9b; border: 1px solid #ebc78366; }
    .pmf-breakdown {
      margin-top: 14px;
      background: #08241f;
      border: 1px solid #76cca755;
      border-radius: 14px;
      padding: 14px 16px;
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 8px 18px;
      font-size: 14px;
    }
    .pmf-breakdown-row { display: flex; justify-content: space-between; gap: 8px; border-bottom: 1px solid #6be7bd1c; padding-bottom: 5px; }
    .pmf-total-box {
      margin-top: 12px;
      padding: 14px;
      border-radius: 14px;
      background: #103b31;
      border: 1px solid #ebc78388;
      text-align: center;
    }
    .pmf-total-box strong { display: block; font-size: clamp(22px, 3.6vw, 34px); color: #f6d792; }
    .pmf-note { font-size: 13px; color: #b6d5c7; }
    /* Comparison Table */
    .pm-cmp-table { display: grid; grid-template-columns: 1fr; gap: 12px; }
    .pm-cmp-row {
      display: grid;
      grid-template-columns: 190px 1fr 1fr;
      gap: 12px;
      background: #0a2a24;
      border: 1px solid #72cca74a;
      border-radius: 16px;
      padding: 14px;
    }
    .pm-cmp-row.head { background: #14483b; border-color: #ebc78388; font-weight: 800; color: #f5d896; font-size: 17px; }
    .pm-cmp-axis { font-weight: 800; color: #90f2ce; font-size: 14px; }
    .pm-cmp-cell { font-size: 14px; line-height: 1.65; color: #e2f3ea; }
    .pm-cmp-cell ul { margin: 4px 0; padding-inline-start: 18px; }
    .pm-cmp-summary {
      margin-top: 18px;
      background: #123e34;
      border: 1px solid #ebc78388;
      border-radius: 16px;
      padding: 16px 18px;
      line-height: 1.75;
    }
    .pm-cmp-summary h3 { margin: 0 0 8px; color: #f5d592; }
    @media (max-width: 780px) {
      #pm-allmajors .pmf-grid, .pmf-pros-cons, .pmf-fields, .pmf-breakdown, .pm-cmp-row { grid-template-columns: 1fr; }
      #pm-allmajors .pmf-wide { grid-column: auto; }
      .pm-cmp-row.head { display: none; }
      .pm-cmp-cell[data-label]::before { content: attr(data-label); display: block; font-weight: 800; color: #f5d896; margin-bottom: 4px; font-size: 13px; }
    }
  `;
  const style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  const E = s => String(s ?? "").replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  const section = (title, contents, wide = false) => `<section class="pmf-card ${wide ? "pmf-wide" : ""}"><h3>${E(title)}</h3>${contents}</section>`;
  const p = s => `<p>${E(s)}</p>`;
  const ul = items => `<ul>${items.map(v => `<li>${E(v)}</li>`).join("")}</ul>`;

  const guestCosts = {};
  function loadCalcMap() {
    if (window.pmIsGuest?.()) return guestCosts;
    try { return JSON.parse(localStorage.getItem(CALC_STORAGE_KEY) || "{}"); } catch (_) { return {}; }
  }
  function saveCalcFor(id, vals) {
    if (window.pmIsGuest?.()) { guestCosts[id] = vals; return; }
    try {
      const all = loadCalcMap();
      all[id] = vals;
      localStorage.setItem(CALC_STORAGE_KEY, JSON.stringify(all));
    } catch (_) {}
  }
  window.pmSimulationData = (id, lang) => {
    const track = DATA[id]?.[lang];
    if (!track) return null;
    return {courses:track.subjects.slice(0, 3), job:track.careers[0], studentDay:track.studentDay, workday:track.workday};
  };
  function defaultCalc(major) {
    return {
      mode: "funded",
      tuition: 12168,
      years: Number(major?.years) || 3,
      months: 10,
      travel: 300,
      housing: 0,
      living: 1500,
      equip: 1200,
      extra: 800,
      scholar: 0
    };
  }
  function getCalcState(major) {
    const saved = loadCalcMap()[major.id];
    return { ...defaultCalc(major), ...(saved || {}) };
  }
  function budgetGap(cost, lang) {
    const raw = window.pmGetUserProfile?.()?.profile?.yearlyBudget;
    if (raw == null || raw === "" || !Number.isFinite(Number(raw))) return "";
    const gap = cost.net / cost.years - Number(raw);
    const label = gap > 0
      ? {ar:"فوق الميزانية السنوية",he:"מעל התקציב השנתי",en:"Above annual budget"}
      : {ar:"المتبقي من الميزانية السنوية",he:"יתרה בתקציב השנתי",en:"Annual budget left"};
    return "<br>" + label[lang] + " · " + Math.round(Math.abs(gap)).toLocaleString("en-US") + " ₪";
  }
  function computeCosts(v) {
    const years = Math.max(1, Math.min(8, Number(v.years) || 3));
    const months = Math.max(0, Math.min(12, Number(v.months) || 0));
    const annualTuition = v.mode === "funded" ? 12168 : Math.max(0, Number(v.tuition) || 0);
    const totalTuition = annualTuition * years;
    const totalTravel = Math.max(0, Number(v.travel) || 0) * months * years;
    const totalHousing = Math.max(0, Number(v.housing) || 0) * months * years;
    const totalLiving = Math.max(0, Number(v.living) || 0) * months * years;
    const totalEquipExtra = (Math.max(0, Number(v.equip) || 0) + Math.max(0, Number(v.extra) || 0)) * years;
    const gross = totalTuition + totalTravel + totalHousing + totalLiving + totalEquipExtra;
    const totalScholar = Math.max(0, Number(v.scholar) || 0) * years;
    const net = Math.max(0, gross - totalScholar);
    const totalMonths = Math.max(1, years * (months || 12));
    return { annualTuition, years, months, totalTuition, totalTravel, totalHousing, totalLiving, totalEquipExtra, gross, totalScholar, net, monthlyAvg: Math.round(net / totalMonths) };
  }

  function sortedInstitutions(majorId) {
    const list = [...(INSTITUTIONS_BY_MAJOR[majorId] || [])];
    const up = typeof window.pmGetUserProfile === "function" ? window.pmGetUserProfile() : null;
    const prefRegion = up?.profile?.region || "all";
    const picks = up?.picks || [];
    const prefType = picks.includes("prefer_uni") && !picks.includes("prefer_college")
      ? "university"
      : picks.includes("prefer_college") && !picks.includes("prefer_uni")
        ? "college"
        : null;
    const preferFunded = picks.includes("funded") && !picks.includes("private_ok");

    return list.map(inst => {
      let score = 0;
      const matchesPref = (prefRegion !== "all" && inst.region === prefRegion) || (prefType && inst.type === prefType);
      if (prefRegion !== "all" && inst.region === prefRegion) score += 3;
      if (prefType && inst.type === prefType) score += 2;
      if (preferFunded && inst.funded) score += 1;
      return { ...inst, _score: score, _matchesPref: matchesPref };
    }).sort((a, b) => b._score - a._score);
  }

  function renderExploreExtras() {
    const id = typeof activeMajor !== "undefined" && activeMajor?.id;
    if (!id || !DATA[id]) return;
    const lang = ["ar", "he", "en"].includes(language) ? language : "he";
    const l = LABELS[lang];
    const d = DATA[id][lang];
    const root = document.getElementById("pm-allmajors");
    if (!root) return;

    const schools = sortedInstitutions(id);
    const schoolCards = schools.map(s => `
      <div class="pmf-school ${s._matchesPref ? "match" : ""}">
        ${s._matchesPref ? `<span class="pmf-match-badge">${E(l.matchBadge)}</span>` : ""}
        <strong>${E(s.name[lang])}</strong>
        <p><b>${E(l.progLbl)}</b> ${E(s.program[lang])}</p>
        <p><b>${E(l.locLbl)}</b> ${E(s.city[lang])} · <b>${E(l.durLbl)}</b> ${E(s.duration[lang])}</p>
        <p><b>${E(l.admLbl)}</b> ${E(s.admission[lang])}</p>
        <p><b>${E(l.psyLbl)}</b> ${E(s.psychoBagrut[lang])}</p>
        <p><b>${E(l.langLbl)}</b> ${E(s.languageReq[lang])}</p>
        <p><b>${E(l.tuiLbl)}</b> ${E(s.tuition[lang])}</p>
        <p><b>${E(l.schLbl)}</b> ${E(s.scholarships[lang])}</p>
        <p><b>${E(l.dormLbl)}</b> ${E(s.dorms[lang])}</p>
        <div class="pmf-school-links">
          <a href="${E(s.url)}" target="_blank" rel="noopener noreferrer">${E(l.officialLink)}</a>
          ${s.dormUrl ? `<a href="${E(s.dormUrl)}" target="_blank" rel="noopener noreferrer">${E(l.dormLink)}</a>` : ""}
        </div>
      </div>
    `).join("");

    const c = getCalcState(activeMajor);

    root.innerHTML = `
      <h2 class="pmf-title">✦ ${E(l.heading)} — ${E(activeMajor.name[lang])}</h2>
      <div class="pmf-grid">
        ${section("🔎 " + l.about, p(d.about))}
        ${section("📚 " + l.subjects, ul(d.subjects))}
        ${section("⏳ " + l.duration, p(d.duration))}
        ${section("⚡ " + l.difficulty, p(d.difficulty))}
        ${section("🎓 " + l.studentDay, p(d.studentDay))}
        ${section("💼 " + l.workday, p(d.workday))}
        ${section("🧭 " + l.careers, ul(d.careers))}
        ${section("🚀 " + l.continuation, p(d.continuation))}
        ${section("⚖️ " + l.prosCons, `
          <div class="pmf-pros-cons">
            <div><h4>✓ ${E(l.prosTitle)}</h4>${ul(d.pros)}</div>
            <div><h4>! ${E(l.consTitle)}</h4>${ul(d.cons)}</div>
          </div>
        `, true)}
        ${section("🎯 " + l.idealFor, p(d.idealFor))}
        ${section("🛠️ " + l.skillsToBuild, p(d.skillsToBuild))}
        ${section("🏛️ " + l.schoolsTitle, `<p class="pmf-note">${E(l.schoolsSub)}</p><div class="pmf-schools">${schoolCards}</div>`, true)}
        ${section("💰 " + l.calcTitle, `
          <p class="pmf-note">${E(l.calcOfficialNote)}
            <a href="https://www.tau.ac.il/tuition-booklet-2/?tab=0" target="_blank" rel="noopener noreferrer">${E({ar:"المصدر · جامعة تل أبيب",he:"מקור · אוניברסיטת תל אביב",en:"Source · Tel Aviv University"}[lang])}</a></p>
          <div class="pmf-fields">
            <label>
              <span>${E(l.calcMode)} <span class="pmf-badge official">${E(l.tagOfficial)}</span></span>
              <select id="pmf-mode">
                <option value="funded" ${c.mode === "funded" ? "selected" : ""}>${E(l.calcModeFunded)}</option>
                <option value="custom" ${c.mode === "custom" ? "selected" : ""}>${E(l.calcModeCustom)}</option>
              </select>
            </label>
            <label>
              <span>${E(l.calcAnnualTuition)}</span>
              <input id="pmf-tuition" type="number" min="0" max="200000" value="${c.mode === "funded" ? 12168 : c.tuition}" ${c.mode === "funded" ? "disabled" : ""} />
            </label>
            <label>
              <span>${E(l.calcYears)}</span>
              <input id="pmf-years" type="number" min="1" max="8" step="0.5" value="${c.years}" />
            </label>
            <label>
              <span>${E(l.calcMonths)}</span>
              <input id="pmf-months" type="number" min="1" max="12" value="${c.months}" />
            </label>
            <label>
              <span>${E(l.calcTravel)} <span class="pmf-badge est">${E(l.tagEstimate)}</span></span>
              <input id="pmf-travel" type="number" min="0" max="20000" value="${c.travel}" />
            </label>
            <label>
              <span>${E(l.calcHousing)} <span class="pmf-badge est">${E(l.tagEstimate)}</span></span>
              <input id="pmf-housing" type="number" min="0" max="20000" value="${c.housing}" />
            </label>
            <label>
              <span>${E(l.calcLiving)} <span class="pmf-badge est">${E(l.tagEstimate)}</span></span>
              <input id="pmf-living" type="number" min="0" max="30000" value="${c.living}" />
            </label>
            <label>
              <span>${E(l.calcEquip)} <span class="pmf-badge est">${E(l.tagEstimate)}</span></span>
              <input id="pmf-equip" type="number" min="0" max="50000" value="${c.equip}" />
            </label>
            <label>
              <span>${E(l.calcExtra)} <span class="pmf-badge est">${E(l.tagEstimate)}</span></span>
              <input id="pmf-extra" type="number" min="0" max="50000" value="${c.extra}" />
            </label>
            <label>
              <span>${E(l.calcScholar)} <span class="pmf-badge est">${E(l.tagConditional)}</span></span>
              <input id="pmf-scholar" type="number" min="0" max="100000" value="${c.scholar}" />
            </label>
          </div>
          <div class="pmf-breakdown" id="pmf-breakdown"></div>
          <div class="pmf-total-box" id="pmf-total-box"></div>
        `, true)}
      </div>
    `;

    const updateCalc = () => {
      const modeSel = root.querySelector("#pmf-mode");
      const tuiInp = root.querySelector("#pmf-tuition");
      if (modeSel.value === "funded") {
        tuiInp.value = "12168";
        tuiInp.disabled = true;
      } else {
        tuiInp.disabled = false;
      }
      const inputs = Array.from(root.querySelectorAll('input[type="number"][id^="pmf-"]'));
      let invalid = false;
      for (const field of inputs) {
        field.required = true;
        const bad = !field.disabled && !field.validity.valid;
        field.setAttribute("aria-invalid", String(bad));
        if (bad) invalid = true;
      }
      if (invalid) {
        root.querySelector("#pmf-breakdown").replaceChildren();
        const box = root.querySelector("#pmf-total-box");
        box.setAttribute("role","alert");
        box.textContent = {ar:"تحقّق من الأرقام. المدة من سنة إلى 8 سنوات، والأشهر من 1 إلى 12. المقارنة تستخدم آخر قيم صحيحة.",
          en:"Check values. Use 1–8 years and 1–12 months. Comparison uses the last valid amounts.",
          he:"בדקו את הסכומים. יש להזין 1–8 שנים ו-1–12 חודשים. ההשוואה משתמשת בערכים התקינים האחרונים."}[lang];
        return;
      }
      const nextVals = {
        mode: modeSel.value,
        tuition: Number(tuiInp.value) || 0,
        years: Number(root.querySelector("#pmf-years").value) || 3,
        months: Number(root.querySelector("#pmf-months").value) || 10,
        travel: Number(root.querySelector("#pmf-travel").value) || 0,
        housing: Number(root.querySelector("#pmf-housing").value) || 0,
        living: Number(root.querySelector("#pmf-living").value) || 0,
        equip: Number(root.querySelector("#pmf-equip").value) || 0,
        extra: Number(root.querySelector("#pmf-extra").value) || 0,
        scholar: Number(root.querySelector("#pmf-scholar").value) || 0
      };
      saveCalcFor(id, nextVals);
      const res = computeCosts(nextVals);
      const fmt = n => n.toLocaleString("en-US") + " ₪";
      root.querySelector("#pmf-breakdown").innerHTML = `
        <div class="pmf-breakdown-row"><span>${E(l.bdTuition)}</span><strong>${fmt(res.totalTuition)}</strong></div>
        <div class="pmf-breakdown-row"><span>${E(l.bdTravel)}</span><strong>${fmt(res.totalTravel)}</strong></div>
        <div class="pmf-breakdown-row"><span>${E(l.bdHousing)}</span><strong>${fmt(res.totalHousing)}</strong></div>
        <div class="pmf-breakdown-row"><span>${E(l.bdLiving)}</span><strong>${fmt(res.totalLiving)}</strong></div>
        <div class="pmf-breakdown-row"><span>${E(l.bdEquipExtra)}</span><strong>${fmt(res.totalEquipExtra)}</strong></div>
        <div class="pmf-breakdown-row"><span>${E(l.bdGross)}</span><strong>${fmt(res.gross)}</strong></div>
        <div class="pmf-breakdown-row"><span>${E(l.bdScholar)}</span><strong>- ${fmt(res.totalScholar)}</strong></div>
        <div class="pmf-breakdown-row"><span>${E(l.bdMonthly)}</span><strong>${fmt(res.monthlyAvg)}</strong></div>
      `;
      root.querySelector("#pmf-total-box").innerHTML = `
        <span>${E(l.bdNet)}</span>
        <strong>${fmt(res.net)}</strong>${budgetGap(res,lang)}
      `;
    };

    root.querySelectorAll("input, select").forEach(inp => {
      inp.addEventListener("input", updateCalc);
      inp.addEventListener("change", updateCalc);
    });
    updateCalc();
  }

  // --- SIDE-BY-SIDE COMPARISON SCREEN ---
  function renderCompare() {
    const root = document.getElementById("compareContainer");
    if (!root || typeof selected === "undefined" || selected.length !== 2) return;
    const lang = ["ar", "he", "en"].includes(language) ? language : "he";
    const l = LABELS[lang];
    const mA = majors.find(x => x.id === selected[0]);
    const mB = majors.find(x => x.id === selected[1]);
    if (!mA || !mB) return;

    const dA = DATA[mA.id][lang], dB = DATA[mB.id][lang];
    const sA = sortedInstitutions(mA.id), sB = sortedInstitutions(mB.id);
    const cA = computeCosts(getCalcState(mA)), cB = computeCosts(getCalcState(mB));
    const fmt = n => n.toLocaleString("en-US") + " ₪";
    const rA = typeof ranked === "function" ? ranked().find(x => x.id === mA.id) : null;
    const rB = typeof ranked === "function" ? ranked().find(x => x.id === mB.id) : null;

    const instSummary = (list) => `<ul>${list.map(s => `<li><strong>${E(s.name[lang])}</strong> (${E(s.city[lang])}) — ${E(s.tuition[lang])}</li>`).join("")}</ul>`;
    const prosConsHtml = (d) => `<strong>✓</strong> ${E(d.pros.join(" · "))}<br><strong>!</strong> ${E(d.cons.join(" · "))}`;
    const fitHtml = (m, r) => {
      if (!r) return E(typeof reason === "function" ? reason(m) : "");
      return `${E(typeof reason === "function" ? reason(m) : "")}<br><em>${E(r.challenges?.[0]?.[lang] || "")}</em>`;
    };

    const rows = [
      [l.cmpCriteria[1], E(dA.duration), E(dB.duration)],
      [l.cmpCriteria[2], E(dA.difficulty), E(dB.difficulty)],
      [l.cmpCriteria[3], ...[sA[0], sB[0]].map(school =>
        E(school?.admission[lang] || "") + (school?.showAdmissionRoutes ? "<br>" + E(school.psychoBagrut[lang]) : "")
      )],
      [l.cmpCriteria[4], instSummary(sA), instSummary(sB)],
      [l.cmpCriteria[5], `${fmt(cA.net)} (${E(l.bdTuition)}: ${fmt(cA.totalTuition)})${budgetGap(cA,lang)}`, `${fmt(cB.net)} (${E(l.bdTuition)}: ${fmt(cB.totalTuition)})${budgetGap(cB,lang)}`],
      [l.cmpCriteria[6], `<ul>${dA.careers.map(x => `<li>${E(x)}</li>`).join("")}</ul>`, `<ul>${dB.careers.map(x => `<li>${E(x)}</li>`).join("")}</ul>`],
      [l.cmpCriteria[7], E(dA.continuation), E(dB.continuation)],
      [l.cmpCriteria[8], prosConsHtml(dA), prosConsHtml(dB)],
      [l.cmpCriteria[9], fitHtml(mA, rA), fitHtml(mB, rB)]
    ];

    const durDiff = Math.abs((mA.years || 3) - (mB.years || 3));
    const costDiff = Math.abs(cA.net - cB.net);
    const cheaper = cA.net <= cB.net ? mA.name[lang] : mB.name[lang];
    const durLabelHe = durDiff === 0 ? "זהה (0 שנים)" : durDiff === 1 ? "שנה אחת" : `${durDiff} שנים`;
    const durLabelAr = durDiff === 0 ? "متطابق (0 سنوات)" : durDiff === 1 ? "سنة واحدة" : `${durDiff} سنوات`;
    const summaryText = lang === "he"
      ? `הפער המשוער בעלות הכוללת בין המסלולים (לפי הגדרות המחשבון הנוכחיות) הוא כ־${fmt(costDiff)} (${cheaper} זול יותר בהערכה זו). מבחינת משך הלימודים ההפרש הוא ${durLabelHe}. כדאי לבחון מה חשוב לך יותר כעת: סביבת העבודה היומיומית, הקושי המתמטי/הקליני, ודרישות ההמשך או הרישוי.`
      : lang === "ar"
        ? `الفرق التقديري في التكلفة الإجمالية حسب حاسبتك الحالية هو نحو ${fmt(costDiff)} (${cheaper} أقل كلفة حاليًا)، وفارق المدة هو ${durLabelAr}. فكّر أيهما يناسب يومك العملي وقدرتك على الالتزام ومتطلبات الترخيص.`
        : `Estimated total cost difference based on your calculator settings is ${fmt(costDiff)} (${cheaper} is lower here), with a ${durDiff}-year duration difference. Weigh daily work style, quantitative/clinical demands, and licensing requirements.`;

    root.innerHTML = `
      <div class="pm-cmp-table">
        <div class="pm-cmp-row head">
          <div>${E(l.cmpCriteria[0])}</div>
          <div>${mA.icon} ${E(mA.name[lang])}</div>
          <div>${mB.icon} ${E(mB.name[lang])}</div>
        </div>
        ${rows.map(([axis, valA, valB]) => `
          <div class="pm-cmp-row">
            <div class="pm-cmp-axis">${E(axis)}</div>
            <div class="pm-cmp-cell" data-label="${mA.icon} ${E(mA.name[lang])}">${valA}</div>
            <div class="pm-cmp-cell" data-label="${mB.icon} ${E(mB.name[lang])}">${valB}</div>
          </div>
        `).join("")}
      </div>
      <div class="pm-cmp-summary">
        <h3>⚖️ ${E(l.cmpSummaryTitle)}</h3>
        <p>${E(summaryText)}</p>
      </div>
      <div class="actions">
        <button type="button" class="button outline" id="cmpBackDoors">${E(l.cmpBackDoors)}</button>
        <button type="button" class="button" id="cmpExpA">${E(l.cmpExploreA)} ${E(mA.name[lang])}</button>
        <button type="button" class="button" id="cmpExpB">${E(l.cmpExploreA)} ${E(mB.name[lang])}</button>
        <button type="button" class="button outline" id="cmpBackRec">${E(l.cmpBackRec)}</button>
      </div>
    `;

    root.querySelector("#cmpBackDoors").addEventListener("click", () => go("doors"));
    root.querySelector("#cmpExpA").addEventListener("click", () => { activeMajor = mA; go("explore"); });
    root.querySelector("#cmpExpB").addEventListener("click", () => { activeMajor = mB; go("explore"); });
    root.querySelector("#cmpBackRec").addEventListener("click", () => go("recommendations"));
    try { window.dispatchEvent(new CustomEvent("parallelme:compare-rendered")); } catch {}
  }
  window.renderCompare = renderCompare;

  if (typeof buildExplore === "function") {
    const baseExplore = buildExplore;
    buildExplore = function () {
      baseExplore();
      renderExploreExtras();
    };
  }
})();
