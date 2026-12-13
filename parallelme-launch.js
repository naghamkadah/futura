/* ParallelMe — mount cinematic journey seamlessly after the original opening film,
   or directly when opening an internal screen / returning from campus guide. */
(function () {
  'use strict';

  const INTERNAL_SCREENS = new Set([
    'questions', 'summary', 'recommendations', 'doors', 'explore', 'compare', 'simulation'
  ]);

  function getTargetContext() {
    const params = new URLSearchParams(window.location.search);
    const rawHash = (window.location.hash || '').replace(/^#/, '').toLowerCase();
    const rawScreen = (params.get('screen') || params.get('step') || '').toLowerCase();
    const major = params.get('major') || '';
    const campusRaw = sessionStorage.getItem('parallelme_campus_return');
    const skipIntro = params.get('skipIntro') === '1' || Boolean(window.__pmSkipIntro);

    let screen = '';
    if (INTERNAL_SCREENS.has(rawScreen)) screen = rawScreen;
    else if (INTERNAL_SCREENS.has(rawHash)) screen = rawHash;

    let campusData = null;
    if (campusRaw) {
      try {
        campusData = JSON.parse(campusRaw);
        if (campusData && INTERNAL_SCREENS.has(campusData.screen)) {
          screen = campusData.screen;
        }
      } catch (_) {}
    }

    const activeBtn = document.querySelector('.lang-btn.active');
    const lang = params.get('lang') ||
      (campusData && campusData.language) ||
      (activeBtn && activeBtn.dataset.lang) ||
      document.documentElement.lang ||
      'he';

    return { screen, major, lang, skipIntro, hasCampusReturn: Boolean(campusRaw) };
  }

  function launch(opts) {
    const ctx = getTargetContext();
    const lang = (opts && opts.lang) || ctx.lang || 'he';
    const screen = (opts && opts.screen) || ctx.screen || 'questions';
    const major = (opts && opts.major) || ctx.major || '';

    let frame = document.getElementById('pm-cinematic-frame');
    if (!frame) {
      frame = document.createElement('iframe');
      frame.id = 'pm-cinematic-frame';
      frame.title = 'ParallelMe AI — Future Journey';
      const url = new URL('parallelme-journey.html', window.location.href);
      url.searchParams.set('lang', lang);
      if (screen) url.searchParams.set('screen', screen);
      if (major) url.searchParams.set('major', major);
      frame.src = url.toString();
      frame.setAttribute('allow', 'autoplay; microphone');
      frame.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;border:0;background:#061b18;z-index:600;';
      document.body.appendChild(frame);
    }

    document.documentElement.classList.add('pm-cinematic-active');
    document.body.classList.add('pm-cinematic-active');

    if (ctx.hasCampusReturn) {
      sessionStorage.removeItem('parallelme_campus_return');
    }
  }

  // Pre-mount during intro fade-out or immediately on completion so transition has zero gap.
  window.addEventListener('parallelme:intro-closing', function (event) {
    launch({ lang: event.detail && event.detail.lang });
  });
  window.addEventListener('parallelme:intro-complete', function (event) {
    launch({ lang: event.detail && event.detail.lang });
  });

  // Fallback capture listener in case intro.js was cached without custom events.
  document.addEventListener('click', function (event) {
    if (event.target.closest('.pmi-start, .pmi-skip')) {
      requestAnimationFrame(() => requestAnimationFrame(() => launch()));
    }
  }, true);

  // Sync language/screen hash messages from iframe cleanly.
  window.addEventListener('message', function (event) {
    if (event.origin !== window.location.origin && window.location.protocol !== 'file:') return;
    const data = event.data;
    if (!data || typeof data !== 'object') return;
    if (data.type === 'parallelme:screen' && INTERNAL_SCREENS.has(data.screen)) {
      try {
        const nextHash = '#' + data.screen;
        if (window.location.hash !== nextHash) {
          history.replaceState(null, '', nextHash);
        }
      } catch (_) {}
    } else if (data.type === 'parallelme:lang' && ['he', 'ar', 'en'].includes(data.lang)) {
      try {
        if (typeof applyLanguage === 'function') applyLanguage(data.lang);
      } catch (_) {}
    } else if (data.type === 'parallelme:replay-intro') {
      if (typeof window.pmShowIntro === 'function') window.pmShowIntro();
    }
  });

  window.pmOpenCinematicJourney = launch;

  const style = document.createElement('style');
  style.textContent = `
    html.pm-cinematic-active,body.pm-cinematic-active{overflow:hidden!important}
    body.pm-cinematic-active .app-shell,body.pm-cinematic-active #future-doors-btn,
    body.pm-cinematic-active #future-portal{display:none!important}
    body.pm-cinematic-active #video-modal:not([hidden]){z-index:2000000!important}
    @media(max-width:700px){#pm-cinematic-frame{height:100dvh!important}}
  `;
  document.head.appendChild(style);

  // If this is a direct internal URL or campus return (intro skipped), launch journey right away.
  const initial = getTargetContext();
  if (initial.skipIntro || initial.screen || initial.major || initial.hasCampusReturn) {
    launch(initial);
  }
})();
