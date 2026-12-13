/* ParallelMe AI — smart questions enhancement (v1)
   Load after the journey's inline script and after parallelme-all-majors.js.
   Preserves existing intro, major facts, portals and final simulation.
   Voice input requires browser support and explicit microphone permission.
*/
(function () {
  'use strict';
  if (typeof Q === 'undefined' || typeof drawQuestion !== 'function' ||
      typeof ranked !== 'function' || typeof reason !== 'function' ||
      !document.getElementById('qchoices')) return;

  const translations = {
    ar: {
      multiple:'بتقدر تختار أكثر من إجابة', single:'اختار جواب واحد',
      note:'بدك تضيف معلومة؟ اكتب أو احكي', placeholder:'مثال: بحب أشتغل مع الناس، بس ما بحب المناوبات...',
      mic:'🎙️ احكي بدل الكتابة', listening:'🔴 عم نسمعك... اضغط للإيقاف',
      stop:'إيقاف التسجيل', unsupported:'المتصفح ما بدعم تحويل الكلام لنص. بتقدر تكتب إجابتك.',
      denied:'ما قدرنا نستخدم الميكروفون. اسمح للمتصفح بالوصول إله أو اكتب إجابتك.',
      error:'ما قدرنا نفهم الصوت، جرب مرة ثانية أو اكتب.',
      first:'اختار إجابة واحدة على الأقل أو اكتب ملاحظة.',
      optional:'اختياري، وإذا مش عندك المعطيات اتركه فاضي.',
      academic:'شو معطياتك الدراسية الحالية؟',
      academicOptions:['3 وحدات رياضيات','4 وحدات رياضيات','5 وحدات رياضيات','مش متأكد/ة'],
      budget:'شو ظروفك خلال الدراسة؟',
      budgetOptions:['بفضّل مؤسسة ممولة','ممكن أدرس بمؤسسة خاصة','بحاجة لمنحة','لازم أشتغل خلال اللقب'],
      psych:'علامة البسيخومتري (200–800)', avg:'معدل البجروت مع الإضافات، إذا معروف',
      budgetNum:'ميزانيتك السنوية للقسط والمصاريف (₪)',
      stats:'المعطيات الشخصية بتساعدنا نعرض خيارات واقعية، لكنها ما بتضمن قبول بتخصص.',
      transcript:'الصوت رح يتحوّل لنص هون؛ راجعه قبل ما تكمل.',
      voiceUnavailable:'تعذر تشغيل التعرف على الصوت. تقدر تكمل بالكتابة.',
      noteBadge:'إضافة شخصية', suggestion:'اقتراح استكشافي بحسب اهتماماتك',
      basedOn:'لأنك اخترت ', more:'، وأخذنا بعين الاعتبار ملاحظاتك المكتوبة',
      previous:'السابق', next:'التالي ←', finish:'شوف التوصيات ←'
    },
    he: {
      multiple:'אפשר לבחור כמה תשובות',single:'יש לבחור תשובה אחת',
      note:'רוצה להוסיף מידע? הקלדה או דיבור',placeholder:'לדוגמה: אני אוהב/ת לעבוד עם אנשים, אבל לא במשמרות...',
      mic:'🎙️ לדבר במקום להקליד',listening:'🔴 מקשיבים... לחצו לעצירה',stop:'עצור הקלטה',
      unsupported:'הדפדפן אינו תומך בזיהוי דיבור. אפשר להקליד.',
      denied:'לא ניתן להפעיל מיקרופון. יש לאשר הרשאה או להקליד.',
      error:'לא זוהה דיבור. נסו שוב או הקלידו.',first:'בחרו לפחות אפשרות אחת או כתבו הערה.',
      optional:'רשות — אם אין נתון, השאירו ריק.',academic:'מה הנתונים הלימודיים שלך?',
      academicOptions:['3 יחידות מתמטיקה','4 יחידות מתמטיקה','5 יחידות מתמטיקה','לא בטוח/ה'],
      budget:'מהם האילוצים שלך בזמן התואר?',
      budgetOptions:['מעדיף/ה מוסד מתוקצב','אפשר גם מוסד פרטי','צריך/ה מלגה','חייב/ת לעבוד במהלך התואר'],
      psych:'ציון פסיכומטרי (200–800)',avg:'ממוצע בגרות כולל בונוסים, אם ידוע',
      budgetNum:'תקציב שנתי לשכר לימוד והוצאות (₪)',stats:'הנתונים עוזרים לבדוק מסלולים; אין הבטחת קבלה.',
      transcript:'הדיבור יופיע כאן כטקסט. בדקו אותו לפני ההמשך.',
      voiceUnavailable:'לא ניתן להפעיל זיהוי דיבור. אפשר להקליד.',
      noteBadge:'הערה אישית',suggestion:'הצעה ראשונית לפי תחומי העניין',
      basedOn:'כי בחרתם ',more:' ונלקחו בחשבון גם הערותיכם',
      previous:'הקודם',next:'הבא ←',finish:'צפייה בהמלצות ←'
    },
    en: {
      multiple:'Choose more than one answer',single:'Choose one answer',
      note:'Anything to add? Type or speak',placeholder:'For example: I enjoy helping people, but not shift work...',
      mic:'🎙️ Speak instead of typing',listening:'🔴 Listening... tap to stop',stop:'Stop recording',
      unsupported:'Speech recognition is not supported by this browser. You can type instead.',
      denied:'Microphone access was denied. Allow it in your browser or type.',
      error:'Could not recognize your speech. Try again or type.',first:'Choose at least one option or add a note.',
      optional:'Optional; leave empty if you do not know.',academic:'What is your academic background?',
      academicOptions:['3-unit math','4-unit math','5-unit math','Not sure'],
      budget:'What are your study constraints?',
      budgetOptions:['Prefer publicly funded tuition','Private institution may work','Need a scholarship','Must work during my degree'],
      psych:'Psychometric score (200–800)',avg:'Bagrut average including bonuses, if known',
      budgetNum:'Annual budget for tuition and expenses (₪)',stats:'These details can guide exploration but do not guarantee admission.',
      transcript:'Your speech will appear here as editable text. Review before continuing.',
      voiceUnavailable:'Speech recognition could not start. You can type instead.',
      noteBadge:'Personal note',suggestion:'An exploratory suggestion based on your interests',
      basedOn:'Because you selected ',more:' and we considered your written notes',
      previous:'Previous',next:'Next ←',finish:'See recommendations ←'
    }
  };
  const T = k => (translations[language] || translations.ar)[k];
  const extraQuestions = [
    {k:'academic',t:{ar:translations.ar.academic,he:translations.he.academic,en:translations.en.academic},
     o:['math3','math4','math5','unknown'].map((key,i)=>[key,{ar:translations.ar.academicOptions[i],he:translations.he.academicOptions[i],en:translations.en.academicOptions[i]}])},
    {k:'resources',t:{ar:translations.ar.budget,he:translations.he.budget,en:translations.en.budget},
     o:['funded','private','scholar','work'].map((key,i)=>[key,{ar:translations.ar.budgetOptions[i],he:translations.he.budgetOptions[i],en:translations.en.budgetOptions[i]}])}
  ];
  if (!Q.some(q=>q.k==='academic')) Q.push(...extraQuestions);
  const notes=Array(Q.length).fill('');
  let speech=null;
  let listening=false;
  const profile={psychometric:'',bagrut:'',yearlyBudget:''};
  const exclusiveKeys=new Set(['limits','academic']);
  const style=document.createElement('style');
  style.textContent=`
    #pm-smart-hint{color:#a8e8cc;margin:3px 0 15px;font-size:14px}
    #pm-smart-extras{margin-top:18px;padding:18px;border:1px solid #71d8b75c;background:#0b2d27;border-radius:18px}
    #pm-smart-extras label{display:block;color:#f2d79a;font-weight:700;margin-bottom:8px}
    #pm-smart-extras textarea{width:100%;min-height:86px;background:#08241f;color:#f5fff9;border:1px solid #8acaae;border-radius:12px;padding:12px;font:inherit;resize:vertical}
    #pm-smart-extras textarea:focus-visible,#pm-smart-extras input:focus-visible{outline:2px solid #e8cb88;outline-offset:2px}
    #pm-smart-extras .pm-voice{padding:10px 16px;margin-top:12px;background:#174f40;color:#f5e1b6;border:1px solid #deca8d;border-radius:12px;cursor:pointer}
    #pm-smart-extras .pm-voice[aria-pressed="true"]{background:#693a32;border-color:#ffb49f}
    #pm-smart-extras .pm-status{font-size:13px;color:#b6dfd0;margin:8px 0 0;min-height:18px}
    #pm-smart-extras .pm-numbers{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin-top:16px}
    #pm-smart-extras input[type=number]{width:100%;background:#08241f;color:white;border:1px solid #8acaae;border-radius:10px;padding:11px;font:inherit}
    #pm-smart-extras .pm-numbers p{color:#b6dfd0;grid-column:1/-1;margin:0;font-size:13px}
    @media(max-width:640px){#pm-smart-extras .pm-numbers{grid-template-columns:1fr}}
  `;
  document.head.appendChild(style);
  const choices=()=>Array.isArray(answers[qi])?answers[qi]:answers[qi]?[answers[qi]]:[];
  const syncNotes=()=>{const textarea=document.getElementById('pm-question-note');if(textarea)notes[qi]=textarea.value.trim();free=notes.filter(Boolean).join(' | ');};
  function saveNumbers(){for(const [k,id] of [['psychometric','pm-psych'],['bagrut','pm-bagrut'],['yearlyBudget','pm-year-budget']]){const input=document.getElementById(id);if(input)profile[k]=input.value.trim();}}
  let recognizeStatus = null;
  function stopListening(){if(speech){try{speech.stop()}catch{}}listening=false;const btn=document.getElementById('pm-voice-btn');if(btn){btn.setAttribute('aria-pressed','false');btn.textContent=T('mic');}}
  function voiceClick(){
    const status=document.getElementById('pm-voice-status');
    if(listening){stopListening();return;}
    const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
    if(!SR){if(status)status.textContent=T('unsupported');return;}
    let rec;try{rec=new SR()}catch{if(status)status.textContent=T('voiceUnavailable');return;}
    speech=rec;rec.lang=language==='he'?'he-IL':language==='en'?'en-US':'ar-IL';
    rec.continuous=false;rec.interimResults=false;rec.maxAlternatives=1;
    rec.onresult=(event)=>{
      if(!event.results||!event.results[0])return;
      const text=String(event.results[0][0]?.transcript||'').trim();
      const area=document.getElementById('pm-question-note');
      if(area&&text){area.value=[area.value.trim(),text].filter(Boolean).join(' ');syncNotes();}
    };
    rec.onerror=(event)=>{if(status)status.textContent=event.error==='not-allowed'?T('denied'):T('error');stopListening();};
    rec.onend=()=>stopListening();
    try{rec.start();listening=true;const btn=document.getElementById('pm-voice-btn');btn.setAttribute('aria-pressed','true');btn.textContent=T('listening');if(status)status.textContent=T('transcript')}
    catch{if(status)status.textContent=T('voiceUnavailable');stopListening();}
  }
  function numberFields(root){
    if(qi!==5&&qi!==6)return;
    const grid=document.createElement('div');grid.className='pm-numbers';
    const configs=qi===5?[['psychometric','pm-psych','psych',200,800],['bagrut','pm-bagrut','avg',0,140]]:[['yearlyBudget','pm-year-budget','budgetNum',0,1000000]];
    for(const [key,id,label,min,max] of configs){
      const wrapper=document.createElement('label');wrapper.textContent=T(label);
      const input=document.createElement('input');input.id=id;input.type='number';input.min=String(min);input.max=String(max);input.step='1';input.placeholder=T('optional');input.value=profile[key];
      input.addEventListener('input',()=>{saveNumbers();if(input.value&&(!input.validity.valid)){input.setCustomValidity('');}});
      wrapper.appendChild(input);grid.appendChild(wrapper);
    }
    const note=document.createElement('p');note.textContent=T('stats');grid.appendChild(note);root.appendChild(grid);
  }
  function draw(){
    stopListening();const q=Q[qi];if(!q)return;
    const single=exclusiveKeys.has(q.k);
    el('qcount').textContent=(language==='he'?'שאלה ':language==='en'?'Question ':'السؤال ')+(qi+1)+' / '+Q.length;
    el('qbar').style.width=((qi+1)*100/Q.length)+'%';el('qtext').textContent=t(q.t);
    el('qchoices').replaceChildren();
    for(const [key,label] of q.o){
      const b=document.createElement('button');b.type='button';b.className='pick'+(choices().includes(key)?' selected':'');
      b.textContent=(choices().includes(key)?'✓  ':'＋  ')+t(label);b.setAttribute('aria-pressed',String(choices().includes(key)));
      b.addEventListener('click',()=>{
        syncNotes();saveNumbers();const current=choices();
        answers[qi]=single?(current.includes(key)?[]:[key]):current.includes(key)?current.filter(k=>k!==key):[...current,key];
        draw();
      });el('qchoices').appendChild(b);
    }
    let hint=document.getElementById('pm-smart-hint');
    if(!hint){hint=document.createElement('p');hint.id='pm-smart-hint';el('qchoices').insertAdjacentElement('beforebegin',hint);}
    hint.textContent=single?T('single'):T('multiple');
    el('freeLabel').hidden=true;
    let extra=document.getElementById('pm-smart-extras');
    if(!extra){extra=document.createElement('div');extra.id='pm-smart-extras';el('qchoices').insertAdjacentElement('afterend',extra);}
    extra.replaceChildren();
    const label=document.createElement('label');label.htmlFor='pm-question-note';label.textContent=T('note');
    const area=document.createElement('textarea');area.id='pm-question-note';area.placeholder=T('placeholder');area.value=notes[qi];
    area.addEventListener('input',syncNotes);
    const mic=document.createElement('button');mic.type='button';mic.id='pm-voice-btn';mic.className='pm-voice';mic.textContent=T('mic');mic.setAttribute('aria-pressed','false');mic.addEventListener('click',voiceClick);
    const status=document.createElement('p');status.id='pm-voice-status';status.className='pm-status';status.setAttribute('role','status');
    extra.append(label,area,mic,status);numberFields(extra);
    el('qprev').textContent=T('previous');el('qnext').textContent=qi===Q.length-1?T('finish'):T('next');
  }
  function previous(){syncNotes();saveNumbers();stopListening();if(qi===0)go('intro');else{qi--;draw()}}
  function next(){syncNotes();saveNumbers();stopListening();const hasChoices=choices().length>0;
    if(!hasChoices&&!notes[qi]){alert(T('first'));return;}
    if(qi===5){const p=profile.psychometric,avg=profile.bagrut;if((p&&(+p<200||+p>800))||(avg&&(+avg<0||+avg>140))){alert(T('stats'));return;}}
    if(qi<Q.length-1){qi++;draw()}else go('recommendations');
  }
  const labels={people:{ar:'مساعدة الناس',he:'עזרה לאנשים',en:'helping people'},tech:{ar:'التكنولوجيا',he:'טכנולוגיה',en:'technology'},numbers:{ar:'تحليل الأرقام',he:'ניתוח מספרים',en:'analyzing numbers'},creative:{ar:'التصميم والإبداع',he:'עיצוב ויצירתיות',en:'design and creativity'},hands:{ar:'التطبيق العملي',he:'התנסות מעשית',en:'hands-on work'},science:{ar:'البحث العلمي',he:'מחקר מדעי',en:'scientific research'},talk:{ar:'التواصل',he:'תקשורת',en:'communication'},logic:{ar:'حلّ المشاكل',he:'פתרון בעיות',en:'problem-solving'},meaning:{ar:'مساعدة الآخرين',he:'עזרה לאחרים',en:'making a difference'},stability:{ar:'الاستقرار',he:'יציבות',en:'stability'},freedom:{ar:'المرونة',he:'גמישות',en:'flexibility'},lead:{ar:'الإدارة',he:'ניהול',en:'leadership'},bio:{ar:'الصحة والأحياء',he:'בריאות וביולוגיה',en:'biology and health'},math:{ar:'الرياضيات',he:'מתמטיקה',en:'mathematics'},society:{ar:'المجتمع',he:'חברה',en:'society'},art:{ar:'الفن',he:'אמנות',en:'art'}};
  const allPicks=()=>answers.flatMap(v=>Array.isArray(v)?v:v?[v]:[]);
  const noteKeywords={
    cs:['برمج','حاسوب','كود','software','coding','תכנות','מחשבים'],
    data:['بيانات','تحليل','إحصاء','data','analytics','נתונים','סטטיסטיקה'],
    psych:['نفس','سلوك','psych','פסיכולוג'],
    nursing:['تمريض','مرضى','مستشفى','nurs','סיעוד'],
    design:['تصميم','رسم','art','design','עיצוב'],
    business:['تسويق','اقتصاد','إدارة','business','management','ניהול'],
    biology:['أحياء','جينات','مختبر','biolog','ביולוגיה'],
    education:['تعليم','أطفال','معلم','teach','חינוך','הוראה']
  };
  function smartRank(){const picks=allPicks(),text=free.toLowerCase();return majors.map(m=>{
    const matched=[...new Set(picks.filter(key=>m.traits.includes(key)))];
    let score=matched.length*2;
    if((noteKeywords[m.id]||[]).some(word=>text.includes(word)))score+=2;
    const duration=Array.isArray(answers[4])?answers[4]:[answers[4]];
    if(duration.includes('short')&&m.years>3)score-=2;
    if(duration.includes('four')&&m.years>4)score-=1;
    if(allPicks().includes('work')&&m.years>=4)score-=1;
    return {...m,score};
  }).sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id))}
  function smartReason(m){const matches=[...new Set(allPicks().filter(k=>m.traits.includes(k)))].slice(0,3);
    if(!matches.length)return T('suggestion');
    return T('basedOn')+matches.map(key=>labels[key]?.[language]||key).join(' · ')+(notes.some(Boolean)?T('more'):'')+'.';
  }
  // Reassign original journey functions; keep all later steps and cards unchanged.
  drawQuestion=draw;prevQuestion=previous;nextQuestion=next;ranked=smartRank;reason=smartReason;
  drawQuestion();
})();
