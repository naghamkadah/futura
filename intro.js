/* Isolated cinematic intro for ParallelMe AI. Preserves original film and transitions smoothly to questions. */
(() => {
  'use strict';
  const dictionary = {
    he: {
      titleA: 'שני מסלולים.', titleB: 'שני עתידים.',
      subtitle: 'איזה מסלול לימודים מתאים לעתיד שלכם?',
      start: 'התחילו את המסע', skip: 'דלגו על הפתיחה',
      kicker: 'PARALLELME AI · העתיד שלכם',
      playVideo: '▶ הפעל סרטון',
      muteLabel: 'הפעלה או השתקה של קול הסרטון',
      arrow: '←'
    },
    ar: {
      titleA: 'تخصصين.', titleB: 'مستقبلين.',
      subtitle: 'أي مسار دراسي ممكن يناسب مستقبلك؟',
      start: 'ابدأ رحلتك', skip: 'تخطَّ المقدمة',
      kicker: 'PARALLELME AI · مستقبلك',
      playVideo: '▶ تشغيل الفيديو',
      muteLabel: 'تشغيل أو كتم صوت الفيديو',
      arrow: '←'
    },
    en: {
      titleA: 'Two paths.', titleB: 'Two futures.',
      subtitle: 'Which field of study fits the future you want?',
      start: 'Begin your journey', skip: 'Skip intro',
      kicker: 'PARALLELME AI · YOUR FUTURE',
      playVideo: '▶ Play film',
      muteLabel: 'Toggle film sound',
      arrow: '→'
    }
  };
  const labels = { he: 'עברית', ar: 'العربية', en: 'English' };

  function detectInitialLang() {
    try {
      const saved = JSON.parse(localStorage.getItem('parallelme_journey_state_v2') || '{}');
      if (saved && ['he', 'ar', 'en'].includes(saved.language)) return saved.language;
    } catch (_) {}
    const paramLang = new URLSearchParams(window.location.search).get('lang');
    if (['he', 'ar', 'en'].includes(paramLang)) return paramLang;
    return ['he', 'ar', 'en'].includes(document.documentElement.lang) ? document.documentElement.lang : 'he';
  }

  let lang = detectInitialLang();
  let closing = false;

  function mount(forceReplay = false) {
    if (window.__pmSkipIntro && !forceReplay) return;
    let overlay = document.getElementById('parallelme-intro');
    if (overlay) {
      if (!forceReplay) return;
      closing = false;
      overlay.classList.remove('pmi-leaving');
      overlay.hidden = false;
      const vid = overlay.querySelector('video');
      if (vid) { vid.currentTime = 0; vid.play().catch(() => {}); }
      document.documentElement.classList.add('intro-is-visible');
      document.body.classList.add('intro-is-visible');
      return;
    }

    closing = false;
    overlay = document.createElement('section');
    overlay.id = 'parallelme-intro';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'ParallelMe AI opening video');
    overlay.innerHTML = `
      <video class="pmi-film" autoplay muted playsinline preload="auto" poster="assets/hero-future.jpg" aria-hidden="true">
        <source src="assets/intro-futures.mp4" type="video/mp4">
      </video>
      <div class="pmi-shade"></div><div class="pmi-glow"></div>
      <div class="pmi-header"><span class="pmi-logo">ParallelMe <span>AI</span></span><div class="pmi-langs" role="group" aria-label="Language">
      ${Object.entries(labels).map(([key, label]) => `<button type="button" class="pmi-lang" data-intro-lang="${key}" aria-pressed="${key === lang}">${label}</button>`).join('')}
      </div></div>
      <div class="pmi-content">
        <p class="pmi-label"></p>
        <h1 class="pmi-title"><span class="pmi-title-a"></span><br><span class="pmi-gold pmi-title-b"></span></h1>
        <p class="pmi-subtitle"></p>
        <div class="pmi-actions">
          <button type="button" class="pmi-start"><span class="pmi-start-text"></span><span class="pmi-arrow" aria-hidden="true">←</span></button>
          <button type="button" class="pmi-play-fallback" hidden></button>
        </div>
      </div>
      <button type="button" class="pmi-skip"></button>
      <button type="button" class="pmi-mute" aria-pressed="false">🔇</button>
      <div class="pmi-progress-track" aria-hidden="true"><div class="pmi-progress-fill"></div></div>`;

    document.body.appendChild(overlay);
    const video = overlay.querySelector('video');
    const contentEl = overlay.querySelector('.pmi-content');
    const buttons = overlay.querySelectorAll('[data-intro-lang]');
    const playFallback = overlay.querySelector('.pmi-play-fallback');
    const muteBtn = overlay.querySelector('.pmi-mute');
    const progressFill = overlay.querySelector('.pmi-progress-fill');

    const setText = () => {
      const t = dictionary[lang] || dictionary.he;
      const dir = lang === 'en' ? 'ltr' : 'rtl';
      overlay.lang = lang;
      overlay.dir = dir;
      contentEl.dir = dir;
      overlay.querySelector('.pmi-title-a').textContent = t.titleA;
      overlay.querySelector('.pmi-title-b').textContent = t.titleB;
      overlay.querySelector('.pmi-subtitle').textContent = t.subtitle;
      overlay.querySelector('.pmi-label').textContent = t.kicker;
      overlay.querySelector('.pmi-start-text').textContent = t.start;
      overlay.querySelector('.pmi-arrow').textContent = t.arrow;
      overlay.querySelector('.pmi-skip').textContent = t.skip;
      playFallback.textContent = t.playVideo;
      muteBtn.setAttribute('aria-label', t.muteLabel);
      muteBtn.title = t.muteLabel;
      buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.introLang === lang)));
    };

    buttons.forEach(button => button.addEventListener('click', () => {
      lang = button.dataset.introLang;
      const existing = document.querySelector(`.lang-btn[data-lang="${lang}"]`);
      if (existing) existing.click();
      else {
        document.documentElement.lang = lang;
        document.documentElement.dir = lang === 'en' ? 'ltr' : 'rtl';
      }
      setText();
    }));

    const finishClose = (reason) => {
      if (overlay.hidden) return;
      video.pause();
      document.documentElement.classList.remove('intro-is-visible');
      document.body.classList.remove('intro-is-visible');
      overlay.hidden = true;
      overlay.classList.remove('pmi-leaving');
      window.dispatchEvent(new CustomEvent('parallelme:intro-complete', {
        detail: { lang, reason: reason || 'done' }
      }));
    };

    const close = (reason = 'skip') => {
      if (closing || overlay.hidden) return;
      closing = true;
      window.dispatchEvent(new CustomEvent('parallelme:intro-closing', {
        detail: { lang, reason }
      }));
      overlay.classList.add('pmi-leaving');
      const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) {
        finishClose(reason);
      } else {
        setTimeout(() => finishClose(reason), 360);
      }
    };

    overlay.querySelector('.pmi-start').addEventListener('click', () => close('start'));
    overlay.querySelector('.pmi-skip').addEventListener('click', () => close('skip'));
    video.addEventListener('ended', () => close('ended'));
    video.addEventListener('timeupdate', () => {
      if (video.duration && Number.isFinite(video.duration)) {
        const pct = Math.min(100, (video.currentTime / video.duration) * 100);
        progressFill.style.width = pct.toFixed(1) + '%';
      }
    });
    video.addEventListener('error', () => {
      playFallback.hidden = true;
    });

    playFallback.addEventListener('click', () => {
      playFallback.hidden = true;
      video.play().catch(() => {});
    });

    muteBtn.addEventListener('click', e => {
      video.muted = !video.muted;
      e.currentTarget.textContent = video.muted ? '🔇' : '🔊';
      e.currentTarget.setAttribute('aria-pressed', String(!video.muted));
    });

    document.addEventListener('keydown', event => {
      if (!overlay.hidden && event.key === 'Escape') close('escape');
    });

    document.documentElement.classList.add('intro-is-visible');
    document.body.classList.add('intro-is-visible');
    setText();

    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.pause();
    } else {
      const p = video.play();
      if (p && p.catch) {
        p.catch(() => {
          playFallback.hidden = false;
        });
      }
    }
    overlay.querySelector('.pmi-start').focus({ preventScroll: true });
  }

  window.pmShowIntro = () => mount(true);

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => mount(false));
  else mount(false);
})();
