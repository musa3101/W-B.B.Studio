/**
 * preloader.js — Weight Sweep Preloader Engine (Blessed Barber Studio)
 * - Exact timing & weight-sweep math from the 5 reference drafts (non-loop real mode)
 * - Multiidioma Option B (ES / EN / DE) via window.P7_I18N_DICT + inline fallback
 * - Smart boot/reload detection (respects nav-memory return, hash, and p7_reload_section)
 * - Hamburger menu interception (#p7-mobile-drawer & #p7-curved-menu) for section transitions
 */
(() => {
  'use strict';

  /* Exact timing & weight constants from reference drafts */
  const TICKS = 40;
  const DURATION_MS = 3600;
  const PANEL_MS = 900;
  const HOLD_MS = 1300;
  const LIFT_MS = 700;
  const WEIGHT_LO = 100;
  const WEIGHT_HI = 900;

  const FALLBACK_I18N = {
    es: {
      'preloader.about': 'SOBRE NOSOTROS',
      'preloader.aboutMe': 'SOBRE MÍ',
      'preloader.work': 'NUESTRO TRABAJO',
      'preloader.contact': 'CONTACTO',
      'preloader.appPrefix': 'NUESTRA',
    },
    en: {
      'preloader.about': 'ABOUT US',
      'preloader.aboutMe': 'ABOUT ME',
      'preloader.work': 'OUR WORK',
      'preloader.contact': 'CONTACT',
      'preloader.appPrefix': 'OUR',
    },
    de: {
      'preloader.about': 'ÜBER UNS',
      'preloader.aboutMe': 'ÜBER MICH',
      'preloader.work': 'UNSERE ARBEIT',
      'preloader.contact': 'KONTAKT',
      'preloader.appPrefix': 'UNSERE',
    },
  };

  const VALID_RELOAD_SECTIONS = new Set([
    'sobre-nosotros',
    'nuestro-trabajo',
    'contacto',
    'nuestra-app',
  ]);

  const MENU_HASH_MAP = {
    '#sobre-nosotros': 'sobre-nosotros',
    '#nuestro-trabajo': 'nuestro-trabajo',
    '#contacto': 'contacto',
  };

  const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

  const simulated = (t) => {
    const k = clamp01(t);
    const ease = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
    const stall = 0.035 * Math.sin(k * Math.PI * 3) * Math.sin(k * Math.PI);
    return Math.max(0, Math.min(100, (ease - stall) * 100));
  };

  const calcWeight = (pct) =>
    Math.round(WEIGHT_LO + (WEIGHT_HI - WEIGHT_LO) * clamp01(pct / 100));

  const calcTracking = (w) => -0.02 - 0.06 * clamp01((w - 100) / 800);

  const pad = (pct) => {
    const n = Math.max(0, Math.min(100, Math.floor(pct)));
    return (n < 10 ? '00' : n < 100 ? '0' : '') + n;
  };

  const normalizePath = (p) => {
    const clean = String(p || '')
      .split('#')[0]
      .split('?')[0]
      .replace(/\/+$/, '')
      .replace(/\.html$/i, '');
    return clean === '' || clean === '/index' || clean === 'index' ? '/' : clean;
  };

  const escapeHtml = (str) =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const getLang = () => {
    let raw = '';
    try {
      if (window.P7I18n && typeof window.P7I18n.getLang === 'function') {
        raw = window.P7I18n.getLang() || '';
      }
    } catch (_) {}
    if (!raw) {
      try {
        raw = localStorage.getItem('p7_lang') || '';
      } catch (_) {}
    }
    if (!raw) {
      raw = document.documentElement.getAttribute('lang') || 'es';
    }
    const code = String(raw).toLowerCase().slice(0, 2);
    return code === 'en' || code === 'de' ? code : 'es';
  };

  const tr = (key, lang) => {
    const dict = window.P7_I18N_DICT && window.P7_I18N_DICT[lang];
    if (dict && typeof dict[key] === 'string') return dict[key];
    const fb = FALLBACK_I18N[lang] || FALLBACK_I18N.es;
    return fb[key] || FALLBACK_I18N.es[key] || '';
  };

  const getSectionFromHash = (hash) => {
    if (!hash) return null;
    const clean = String(hash).trim().toLowerCase();
    const h = clean.startsWith('#') ? clean : `#${clean}`;
    switch (h) {
      case '#inicio':
        return 'inicio';
      case '#sobre-nosotros':
        return 'sobre-nosotros';
      case '#nuestro-trabajo':
        return 'nuestro-trabajo';
      case '#contacto':
      case '#reserva':
        return 'contacto';
      case '#descarga-app':
        return 'nuestra-app';
      default:
        return null;
    }
  };

  const SECTION_TIMING = {
    durationMs: 1400,
    panelMs: 650,
    holdMs: 750,
    liftMs: 500,
  };

  const getSectionConfig = (sectionKey) => {
    const lang = getLang();
    switch (sectionKey) {
      case 'sobre-nosotros':
        return {
          key: 'sobre-nosotros',
          variant: 'section',
          aria: 'Studio Nº 12 — Sobre Nosotros',
          text: tr('preloader.about', lang),
          ...SECTION_TIMING,
        };
      case 'nuestro-trabajo':
        return {
          key: 'nuestro-trabajo',
          variant: 'section',
          aria: 'Studio Nº 12 — Nuestro Trabajo',
          text: tr('preloader.work', lang),
          ...SECTION_TIMING,
        };
      case 'contacto':
        return {
          key: 'contacto',
          variant: 'section',
          aria: 'Studio Nº 12 — Contacto',
          text: tr('preloader.contact', lang),
          ...SECTION_TIMING,
        };
      case 'sobre-mi':
        return {
          key: 'sobre-mi',
          variant: 'section',
          aria: 'Studio Nº 12 — Sobre Mí',
          text: tr('preloader.aboutMe', lang),
          ...SECTION_TIMING,
        };
      case 'nuestra-app':
        return {
          key: 'nuestra-app',
          variant: 'section',
          aria: 'Studio Nº 12 — Nuestra App',
          html: `${escapeHtml(tr('preloader.appPrefix', lang))} <span class="wsp-app-word">APP</span>`,
          ...SECTION_TIMING,
        };
      case 'inicio':
      default:
        return {
          key: 'inicio',
          variant: 'inicio',
          aria: 'Studio Nº 12 — B.B.Studio',
          html: '<span class="wsp-init-red">B</span>LESSED <span class="wsp-init-red">B</span>ARBER <span class="wsp-init-blue">S</span>TUDIO',
        };
    }
  };

  const scrollInstantTo = (el) => {
    if (!el) return;
    const html = document.documentElement;
    const prev = html.style.scrollBehavior;
    html.style.scrollBehavior = 'auto';
    el.scrollIntoView({ behavior: 'auto', block: 'start' });
    requestAnimationFrame(() => {
      html.style.scrollBehavior = prev;
    });
  };

  let root = null;
  let gate = null;
  let countEl = null;
  let syncValEl = null;
  let railEl = null;
  let lineEl = null;
  let ticks = [];

  let raf = 0;
  let midpointTimer = 0;
  let liftTimer = 0;
  let doneTimer = 0;
  let phase = 'done';

  const clearRunTimers = () => {
    cancelAnimationFrame(raf);
    clearTimeout(midpointTimer);
    clearTimeout(liftTimer);
    clearTimeout(doneTimer);
    raf = 0;
    midpointTimer = 0;
    liftTimer = 0;
    doneTimer = 0;
  };

  const ensureElements = () => {
    if (root && gate && countEl && syncValEl && railEl && lineEl) return true;
    root = document.getElementById('wsp-preloader');
    gate = document.getElementById('wsp-gate');
    countEl = document.getElementById('wsp-count');
    syncValEl = document.getElementById('wsp-sync-val');
    railEl = document.getElementById('wsp-rail');
    lineEl = document.getElementById('wsp-line');
    if (!root || !gate || !countEl || !syncValEl || !railEl || !lineEl) {
      return false;
    }

    if (ticks.length === 0) {
      const existing = railEl.querySelectorAll('.wsp-tick');
      if (existing.length === TICKS + 1) {
        ticks = Array.from(existing);
      } else {
        railEl.textContent = '';
        for (let i = 0; i <= TICKS; i++) {
          const el = document.createElement('i');
          el.className = 'wsp-tick';
          el.dataset.major = String(i % 10 === 0);
          el.dataset.on = 'false';
          railEl.appendChild(el);
          ticks.push(el);
        }
      }
    }
    return true;
  };

  const releaseHeroVideo = (restartFromZero = false) => {
    window.__wspHeroVideoLocked = false;
    window.__wspHeroStartFired = true;
    try {
      window.dispatchEvent(
        new CustomEvent('wsp:hero-start', { detail: { restart: Boolean(restartFromZero) } })
      );
    } catch (_) {}
  };

  const forceHide = () => {
    clearRunTimers();
    phase = 'done';
    if (gate) gate.dataset.phase = 'done';
    if (root) {
      root.dataset.active = 'false';
      root.setAttribute('aria-hidden', 'true');
    }
    document.documentElement.classList.remove('wsp-scroll-locked');
    document.documentElement.classList.remove('wsp-boot-active');
    releaseHeroVideo(false);
  };

  const render = (pct) => {
    const w = calcWeight(pct);
    const lit = Math.round(clamp01(pct / 100) * TICKS);
    const padded = pad(pct);
    countEl.textContent = padded;
    countEl.style.fontWeight = String(w);
    countEl.style.fontVariationSettings = `'wght' ${w}`;
    countEl.style.letterSpacing = `${calcTracking(w)}em`;
    syncValEl.textContent = padded;
    gate.setAttribute('aria-valuenow', String(Math.floor(pct)));
    for (let i = 0; i < ticks.length; i++) {
      ticks[i].dataset.on = String(i <= lit);
    }
  };

  const play = (sectionKey, options = {}) => {
    const { onMidpoint, onDone } = options || {};
    if (!ensureElements()) {
      document.documentElement.classList.remove('wsp-boot-active');
      document.documentElement.classList.remove('wsp-scroll-locked');
      if (typeof onMidpoint === 'function') onMidpoint();
      if (typeof onDone === 'function') onDone();
      return;
    }

    clearRunTimers();

    const cfg = getSectionConfig(sectionKey);
    const isInicioRun = cfg.key === 'inicio';
    if (isInicioRun) {
      window.__wspHeroVideoLocked = true;
    }
    root.dataset.variant = cfg.variant;
    gate.setAttribute('aria-label', cfg.aria);
    if (typeof cfg.html === 'string') {
      lineEl.innerHTML = cfg.html;
    } else {
      lineEl.textContent = cfg.text || '';
    }

    root.dataset.section = cfg.key;
    root.dataset.active = 'true';
    root.setAttribute('aria-hidden', 'false');
    document.documentElement.classList.add('wsp-scroll-locked');
    document.documentElement.classList.remove('wsp-boot-active');

    const reduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    phase = 'load';
    gate.dataset.phase = 'load';
    let shown = 0;
    const t0 = performance.now();
    render(0);

    const runDurationMs = cfg.durationMs || DURATION_MS;
    const runPanelMs = cfg.panelMs || PANEL_MS;
    const runHoldMs = cfg.holdMs || HOLD_MS;
    const runLiftMs = cfg.liftMs || LIFT_MS;

    const tick = (now) => {
      const target = simulated((now - t0) / runDurationMs);
      shown = reduced
        ? Math.max(shown, target)
        : Math.max(shown, shown + (target - shown) * 0.18);
      if (target >= 100 && shown > 99.6) shown = 100;
      render(shown);

      if (shown >= 100) {
        phase = 'panel';
        gate.dataset.phase = 'panel';

        midpointTimer = setTimeout(() => {
          if (typeof onMidpoint === 'function') onMidpoint();
        }, Math.round(runPanelMs * 0.65));

        liftTimer = setTimeout(() => {
          phase = 'lift';
          gate.dataset.phase = 'lift';

          /* Arrancar el vídeo Hero desde 0:00 exactamente al levantarse el telón negro */
          if (isInicioRun) {
            releaseHeroVideo(true);
          }

          doneTimer = setTimeout(() => {
            phase = 'done';
            gate.dataset.phase = 'done';
            root.dataset.active = 'false';
            root.setAttribute('aria-hidden', 'true');
            document.documentElement.classList.remove('wsp-scroll-locked');
            document.documentElement.classList.remove('wsp-boot-active');
            /* Red de seguridad: si el vídeo siguiera pausado al terminar el fade, re-emitir */
            if (isInicioRun) {
              const hv = document.getElementById('hero-video');
              if (hv && hv.paused) releaseHeroVideo(false);
            }
            if (typeof onDone === 'function') onDone();
          }, runLiftMs);
        }, runPanelMs + runHoldMs);
        return;
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
  };

  /* Expose public API */
  window.WSPPreloader = {
    play,
    getSectionFromHash,
  };

  /* Capture-phase hamburger menu interception on / */
  document.addEventListener(
    'click',
    (e) => {
      if (normalizePath(window.location.pathname) !== '/') return;
      const target = e.target;
      if (!target || typeof target.closest !== 'function') return;

      const link = target.closest(
        '#p7-mobile-drawer a[href], #p7-curved-menu a[href]'
      );
      if (!link) return;

      const rawHref = (link.getAttribute('href') || '').trim();
      let hash = '';
      if (rawHref.startsWith('#')) {
        hash = rawHref.toLowerCase();
      } else if (rawHref.startsWith('/#')) {
        hash = rawHref.slice(1).toLowerCase();
      } else {
        return;
      }

      const sectionKey = MENU_HASH_MAP[hash];
      if (!sectionKey) return;

      /* Prevent default jump & flag nav-memory.js, while letting header.js close the menu */
      e.preventDefault();
      window.__wspHandledHashClick = true;
      setTimeout(() => {
        window.__wspHandledHashClick = false;
      }, 0);

      play(sectionKey, {
        onMidpoint: () => {
          const targetEl = document.querySelector(hash);
          if (targetEl) scrollInstantTo(targetEl);
          try {
            history.pushState(null, '', hash);
          } catch (_) {}
        },
      });
    },
    true
  );

  /* Clean bfcache restore (Safari / mobile back gesture) */
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) {
      forceHide();
    }
  });

  /* Boot / Reload Detection */
  const boot = () => {
    if (!ensureElements()) {
      document.documentElement.classList.remove('wsp-boot-active');
      document.documentElement.classList.remove('wsp-scroll-locked');
      releaseHeroVideo(false);
      return;
    }

    if (window.__wspSkipBoot === true) {
      forceHide();
      return;
    }

    const initialSection = (root.dataset.initialSection || '').trim();

    if (initialSection === 'nuestra-app') {
      play('nuestra-app');
      return;
    }

    if (initialSection === 'sobre-mi') {
      play('sobre-mi');
      return;
    }

    if (initialSection === 'auto') {
      const navEntry =
        performance && typeof performance.getEntriesByType === 'function'
          ? performance.getEntriesByType('navigation')[0]
          : null;
      const isReload = Boolean(navEntry && navEntry.type === 'reload');

      const rawHash = (window.location.hash || '').trim();
      const hashSection = getSectionFromHash(rawHash);

      let explicitBackRestore = false;
      let fromSubpage = false;
      let activeSection = '';
      let reloadY = 0;
      try {
        explicitBackRestore = sessionStorage.getItem('p7_nav_restore') === '1';
        fromSubpage = Boolean(sessionStorage.getItem('p7_nav_in_subpage'));
        activeSection =
          sessionStorage.getItem('p7_active_section') ||
          sessionStorage.getItem('p7_reload_section') ||
          '';
        reloadY = Number(sessionStorage.getItem('p7_reload_scrollY') || 0);
      } catch (_) {}

      /* Recarga estando fuera de Inicio -> SIN loading (recarga limpia en la misma sección) */
      if (
        isReload &&
        (
          (activeSection && activeSection !== 'inicio') ||
          reloadY > 280 ||
          (hashSection && hashSection !== 'inicio')
        )
      ) {
        forceHide();
        return;
      }

      /* Navegación explícita por hash (ej. desde menú de subpágina -> /#contacto) */
      if (hashSection && !explicitBackRestore && !isReload) {
        try {
          sessionStorage.removeItem('p7_nav_in_subpage');
          sessionStorage.removeItem('p7_reload_section');
        } catch (_) {}
        if (hashSection === 'inicio') {
          play('inicio');
        } else {
          play(hashSection, {
            onMidpoint: () => {
              const targetEl = document.querySelector(rawHash);
              if (targetEl) scrollInstantTo(targetEl);
            },
          });
        }
        return;
      }

      if (explicitBackRestore || fromSubpage) {
        forceHide();
        return;
      }

      /* Primera entrada en / o recarga arriba en Inicio -> 01-inicio */
      play('inicio');
      return;
    }

    forceHide();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();
