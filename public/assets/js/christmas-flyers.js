/* ==========================================================================
   BLESSED BARBER STUDIO — CHRISTMAS FLYERS CONTROLLER (DICIEMBRE 2026) · v2
   - Ventana activa automática: 1 al 31 de diciembre de 2026
   - No aparece en Hero (#inicio); espera entrada en #sobre-nosotros + ~3.8s
   - Flyer 1 (Bienvenida ~3.8s) -> deslizamiento suave -> Flyer 2 (auto-cierre 60s)
   - Botón "Reservar ahora" lleva directamente a /reservar en la misma ventana
   - Cierre con X animada / Esc / backdrop preservando el scrollY exacto
   ========================================================================== */
(function () {
  'use strict';

  var STORAGE_KEY = 'bbs_xmas_2026_dismissed';
  var TRIGGER_DELAY_MS = 3000;
  var FLYER1_DURATION_MS = 3800;
  var FLYER2_AUTOCLOSE_MS = 60000;

  var I18N = {
    es: {
      dialogLabel: 'Comunicado navideño de Blessed Barber Studio',
      closeLabel: 'Cerrar aviso navideño',
      f1Title: 'Felices Fiestas',
      f1Wish: 'Gracias por confiar tu estilo este año.',
      f2Title: 'Reservas de<br>Navidad',
      f2Dates: 'Del <strong>18</strong> al <strong>31</strong> de diciembre',
      f2Supplement: 'Suplemento festivo de <strong>+3 €</strong> en cortes habituales',
      f2Copy: 'En estas fechas la agenda se llena rápido. Te recomendamos reservar con antelación para asegurar tu día y tu barbero.',
      f2Cta: 'Reservar ahora'
    },
    en: {
      dialogLabel: 'Holiday announcement from Blessed Barber Studio',
      closeLabel: 'Close holiday notice',
      f1Title: 'Happy Holidays',
      f1Wish: 'Thank you for trusting us with your style this year.',
      f2Title: 'Holiday<br>Bookings',
      f2Dates: 'December <strong>18</strong> – <strong>31</strong>',
      f2Supplement: '<strong>+3 €</strong> holiday supplement on regular haircuts',
      f2Copy: 'Year-end spots fill up quickly. We recommend booking in advance to secure your preferred day and barber.',
      f2Cta: 'Book now'
    },
    de: {
      dialogLabel: 'Weihnachtshinweis von Blessed Barber Studio',
      closeLabel: 'Weihnachtshinweis schließen',
      f1Title: 'Frohe Festtage',
      f1Wish: 'Danke für dein Vertrauen in deinen Style in diesem Jahr.',
      f2Title: 'Weihnachts-<br>termine',
      f2Dates: 'Vom <strong>18.</strong> bis <strong>31.</strong> Dezember',
      f2Supplement: '<strong>+3 €</strong> Feiertagszuschlag auf reguläre Haarschnitte',
      f2Copy: 'Vor den Feiertagen sind Termine schnell vergeben. Reserviere frühzeitig für deinen Wunschtag und Barber.',
      f2Cta: 'Jetzt buchen'
    }
  };

  function normalizeLang(raw) {
    var code = String(raw || '').toLowerCase().slice(0, 2);
    return I18N[code] ? code : 'es';
  }

  function detectLang() {
    if (state && state.overrideLang) return state.overrideLang;
    if (window.P7I18n && typeof window.P7I18n.getLang === 'function') {
      return normalizeLang(window.P7I18n.getLang());
    }
    try {
      var params = new URLSearchParams(window.location.search);
      if (params.get('lang')) return normalizeLang(params.get('lang'));
      var stored = window.localStorage.getItem('p7_lang');
      if (stored) return normalizeLang(stored);
    } catch (_) {}
    return normalizeLang(document.documentElement.getAttribute('lang') || 'es');
  }

  function getCopy() {
    return I18N[detectLang()] || I18N.es;
  }

  function getEffectiveDate() {
    if (window.__BBS_XMAS_TEST_DATE__ instanceof Date) {
      return window.__BBS_XMAS_TEST_DATE__;
    }
    return new Date();
  }

  function isDecember2026(dateObj) {
    var d = dateObj || getEffectiveDate();
    return d.getFullYear() === 2026 && d.getMonth() === 11;
  }

  // Si no es diciembre de 2026 (ej. a partir del 1 de enero de 2027), no hacer nada
  if (!isDecember2026() && !window.__BBS_XMAS_FORCE_INIT__) {
    return;
  }

  var state = {
    mounted: false,
    isOpen: false,
    currentSlide: 0,
    triggered: false,
    overrideLang: null,
    savedScrollY: 0,
    scrollLocked: false,
    triggerTimer: null,
    slideTimer: null,
    autoCloseTimer: null,
    observer: null,
    inHero: true,
    el: {}
  };

  function lockBackgroundScroll() {
    if (state.scrollLocked) return;
    state.savedScrollY = window.scrollY || window.pageYOffset || 0;
    var scrollbarW = Math.max(0, window.innerWidth - document.documentElement.clientWidth);
    document.documentElement.classList.add('bbs-xmas-scroll-lock');
    document.body.style.top = '-' + state.savedScrollY + 'px';
    if (scrollbarW > 0) {
      document.body.style.paddingRight = scrollbarW + 'px';
    }
    state.scrollLocked = true;
  }

  function unlockBackgroundScroll() {
    if (!state.scrollLocked) return;
    var y = state.savedScrollY;
    var html = document.documentElement;
    var prevBehavior = html.style.scrollBehavior;
    html.style.scrollBehavior = 'auto';
    html.classList.remove('bbs-xmas-scroll-lock');
    document.body.style.top = '';
    document.body.style.paddingRight = '';
    window.scrollTo(0, y);
    requestAnimationFrame(function () {
      html.style.scrollBehavior = prevBehavior;
    });
    state.scrollLocked = false;
  }

  function getLogoUrl() {
    return window.__BBS_XMAS_LOGO_URL__ || '/assets/img/opt/blessed/logo-blessed-256w.webp';
  }

  function getBookingUrl() {
    return window.__BBS_XMAS_BOOK_URL__ || '/reservar';
  }

  function buildMarkup() {
    var logoUrl = getLogoUrl();
    var bookingUrl = getBookingUrl();
    var t = getCopy();

    var wrapper = document.createElement('div');
    wrapper.id = 'bbs-xmas-overlay';
    wrapper.className = 'bbs-xmas-overlay';
    wrapper.setAttribute('role', 'dialog');
    wrapper.setAttribute('aria-modal', 'true');
    wrapper.setAttribute('aria-label', t.dialogLabel);
    wrapper.setAttribute('aria-hidden', 'true');

    wrapper.innerHTML =
      '<div class="bbs-xmas-backdrop" data-xmas-close="true"></div>' +
      '<div class="bbs-xmas-dialog">' +
        '<button type="button" class="bbs-xmas-close" data-xmas-close="true" aria-label="' + t.closeLabel + '">' +
          '<svg class="bbs-xmas-x" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
            '<path d="M18 6 6 18" pathLength="1"/>' +
            '<path d="m6 6 12 12" pathLength="1"/>' +
          '</svg>' +
        '</button>' +

        '<div class="bbs-xmas-stage">' +
          '<div class="bbs-xmas-track">' +

            '<!-- FLYER 1: Fusión 1.jpg (Barber Poles) + 2.jpg (Árbol de bigotes) + Rama pino -->' +
            '<article class="bbs-xmas-slide is-active" data-xmas-slide="0" aria-hidden="false">' +
              '<div class="bbs-xmas-flyer1">' +
                '<div class="bbs-xmas-pole bbs-xmas-pole--top" aria-hidden="true"></div>' +
                '<div class="bbs-xmas-flyer1-body">' +
                  '<h2 class="bbs-xmas-title1" data-xmas-t="f1Title">' + t.f1Title + '</h2>' +

                  '<div class="bbs-xmas-tree-wrap" aria-hidden="true">' +
                    '<svg class="bbs-xmas-tree-svg" viewBox="0 0 260 220" fill="none" xmlns="http://www.w3.org/2000/svg">' +
                      '<defs>' +
                        '<linearGradient id="bbsXmasChampagne" x1="0%" y1="0%" x2="100%" y2="100%">' +
                          '<stop offset="0%" stop-color="#FDFDFC"/>' +
                          '<stop offset="55%" stop-color="#ECE8E0"/>' +
                          '<stop offset="100%" stop-color="#AC986C"/>' +
                        '</linearGradient>' +
                        '<pattern id="bbsXmasBallHatch" width="5" height="5" patternTransform="rotate(42)" patternUnits="userSpaceOnUse">' +
                          '<line x1="0" y1="0" x2="0" y2="5" stroke="rgba(255,255,255,0.45)" stroke-width="1.4"/>' +
                        '</pattern>' +
                      '</defs>' +
                      '<circle cx="130" cy="18" r="11" fill="#C1091E"/>' +
                      '<path d="M122 14 A9 9 0 0 1 132 9 A9 9 0 0 1 124 21 Z" fill="url(#bbsXmasBallHatch)"/>' +
                      '<path d="M130 43 C124 34 114 37 110 44 C107 49 102 47 104 42 C100 47 104 54 113 53 C121 52 127 47 130 45 C133 47 139 52 147 53 C156 54 160 47 156 42 C158 47 153 49 150 44 C146 37 136 34 130 43 Z" fill="url(#bbsXmasChampagne)"/>' +
                      '<path d="M130 67 C121 56 107 60 100 69 C95 75 88 73 91 66 C85 73 91 82 103 80 C114 78 124 73 130 69 C136 73 146 78 157 80 C169 82 175 73 169 66 C172 73 165 75 160 69 C153 60 139 56 130 67 Z" fill="url(#bbsXmasChampagne)"/>' +
                      '<path d="M130 96 C118 82 99 87 89 98 C82 106 72 103 77 94 C69 103 77 115 93 112 C108 110 122 103 130 98 C138 103 152 110 167 112 C183 115 191 103 183 94 C188 103 178 106 171 98 C161 87 142 82 130 96 Z" fill="url(#bbsXmasChampagne)"/>' +
                      '<path d="M130 130 C115 113 90 119 76 133 C67 142 54 138 61 127 C50 139 61 154 81 150 C100 147 119 138 130 132 C141 138 160 147 179 150 C199 154 210 139 199 127 C206 138 193 142 184 133 C170 119 145 113 130 130 Z" fill="url(#bbsXmasChampagne)"/>' +
                      '<path d="M130 171 C111 149 78 156 59 175 C47 187 30 181 39 167 C25 182 39 203 66 198 C91 194 115 182 130 174 C145 182 169 194 194 198 C221 203 235 182 221 167 C230 181 213 187 201 175 C182 156 149 149 130 171 Z" fill="url(#bbsXmasChampagne)"/>' +
                    '</svg>' +
                  '</div>' +

                  '<!-- Rama sutil de pino bajo el árbol -->' +
                  '<div class="bbs-xmas-branch-wrap" aria-hidden="true">' +
                    '<svg class="bbs-xmas-branch-svg" viewBox="0 0 220 30" fill="none" xmlns="http://www.w3.org/2000/svg">' +
                      '<path d="M14 15 Q110 11 206 15" stroke="#5A7D5C" stroke-width="1.35" stroke-linecap="round"/>' +
                      '<g stroke="#6C926E" stroke-width="1.2" stroke-linecap="round">' +
                        '<path d="M36 14 L26 6"/><path d="M36 14 L27 22"/>' +
                        '<path d="M56 13.5 L45 5"/><path d="M56 13.5 L46 23"/>' +
                        '<path d="M78 13 L67 5"/><path d="M78 13 L68 23"/>' +
                        '<path d="M98 13 L89 6"/><path d="M98 13 L90 22"/>' +
                        '<path d="M122 13 L131 6"/><path d="M122 13 L130 22"/>' +
                        '<path d="M142 13 L153 5"/><path d="M142 13 L152 23"/>' +
                        '<path d="M164 13.5 L175 5"/><path d="M164 13.5 L174 23"/>' +
                        '<path d="M184 14 L194 6"/><path d="M184 14 L193 22"/>' +
                      '</g>' +
                      '<circle cx="110" cy="13.5" r="3.2" fill="#C1091E"/>' +
                      '<circle cx="104" cy="16.2" r="2.1" fill="#A00718"/>' +
                      '<circle cx="116" cy="16.2" r="2.1" fill="#A00718"/>' +
                    '</svg>' +
                  '</div>' +

                  '<div class="bbs-xmas-brand-block">' +
                    '<img class="bbs-xmas-logo" src="' + logoUrl + '" alt="Blessed Barber Studio" width="58" height="58">' +
                    '<p class="bbs-xmas-wish" data-xmas-t="f1Wish">' + t.f1Wish + '</p>' +
                    '<p class="bbs-xmas-signature">Blessed Barber Studio</p>' +
                  '</div>' +
                '</div>' +
                '<div class="bbs-xmas-pole bbs-xmas-pole--bottom" aria-hidden="true"></div>' +
              '</div>' +
            '</article>' +

            '<!-- FLYER 2: Ref 3 adaptada, multiidioma ES/EN/DE y con CTA directo a /reservar -->' +
            '<article class="bbs-xmas-slide" data-xmas-slide="1" aria-hidden="true">' +
              '<div class="bbs-xmas-flyer2">' +
                '<div class="bbs-xmas-ref3-layer bbs-xmas-ref3-layer--pine" aria-hidden="true"></div>' +
                '<div class="bbs-xmas-ref3-layer bbs-xmas-ref3-layer--tools" aria-hidden="true"></div>' +
                '<img class="bbs-xmas-flyer2-logo" src="' + logoUrl + '" alt="Blessed Barber Studio" width="66" height="66">' +

                '<div class="bbs-xmas-flyer2-content">' +
                  '<h2 class="bbs-xmas-title2" data-xmas-html="f2Title">' + t.f2Title + '</h2>' +

                  '<span class="bbs-xmas-hairline" aria-hidden="true"></span>' +

                  '<div class="bbs-xmas-rate-block">' +
                    '<p class="bbs-xmas-dates" data-xmas-html="f2Dates">' + t.f2Dates + '</p>' +
                    '<p class="bbs-xmas-supplement" data-xmas-html="f2Supplement">' + t.f2Supplement + '</p>' +
                  '</div>' +

                  '<p class="bbs-xmas-copy2" data-xmas-t="f2Copy">' + t.f2Copy + '</p>' +

                  '<a class="bbs-xmas-cta" href="' + bookingUrl + '">' +
                    '<span data-xmas-t="f2Cta">' + t.f2Cta + '</span>' +
                    '<span class="bbs-xmas-cta-arrow" aria-hidden="true">→</span>' +
                  '</a>' +

                  '<p class="bbs-xmas-mini-footer">Blessed Barber Studio</p>' +
                '</div>' +
              '</div>' +
            '</article>' +

          '</div>' +
        '</div>' +
      '</div>';

    return wrapper;
  }

  function applyTranslations() {
    if (!state.mounted || !state.el.overlay) return;
    var t = getCopy();
    state.el.overlay.setAttribute('aria-label', t.dialogLabel);
    var closeBtn = state.el.overlay.querySelector('.bbs-xmas-close');
    if (closeBtn) closeBtn.setAttribute('aria-label', t.closeLabel);

    var textNodes = state.el.overlay.querySelectorAll('[data-xmas-t]');
    for (var i = 0; i < textNodes.length; i++) {
      var key = textNodes[i].getAttribute('data-xmas-t');
      if (t[key]) textNodes[i].textContent = t[key];
    }

    var htmlNodes = state.el.overlay.querySelectorAll('[data-xmas-html]');
    for (var j = 0; j < htmlNodes.length; j++) {
      var hKey = htmlNodes[j].getAttribute('data-xmas-html');
      if (t[hKey]) htmlNodes[j].innerHTML = t[hKey];
    }
  }

  function ensureMounted() {
    if (state.mounted) return;
    var overlay = buildMarkup();
    document.body.appendChild(overlay);
    state.el.overlay = overlay;
    state.el.dialog = overlay.querySelector('.bbs-xmas-dialog');
    state.el.closeSvg = overlay.querySelector('.bbs-xmas-x');
    state.el.slides = Array.prototype.slice.call(overlay.querySelectorAll('.bbs-xmas-slide'));

    overlay.addEventListener('click', function (ev) {
      var target = ev.target;
      if (target && target.closest && target.closest('[data-xmas-close="true"]')) {
        closeFlyers(true);
        return;
      }
      if (target && target.closest && target.closest('.bbs-xmas-cta')) {
        try { sessionStorage.setItem(STORAGE_KEY, '1'); } catch (_) {}
      }
    });

    overlay.addEventListener('touchmove', function (ev) {
      if (!state.isOpen) return;
      var slide = ev.target && ev.target.closest ? ev.target.closest('.bbs-xmas-slide') : null;
      if (!slide || slide.scrollHeight <= slide.clientHeight + 1) {
        ev.preventDefault();
      }
    }, { passive: false });

    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && state.isOpen) {
        closeFlyers(true);
      }
    });

    state.mounted = true;
  }

  function clearTimers() {
    if (state.triggerTimer) {
      clearTimeout(state.triggerTimer);
      state.triggerTimer = null;
    }
    if (state.slideTimer) {
      clearTimeout(state.slideTimer);
      state.slideTimer = null;
    }
    if (state.autoCloseTimer) {
      clearTimeout(state.autoCloseTimer);
      state.autoCloseTimer = null;
    }
  }

  function restartCloseIconAnimation() {
    var svg = state.el.closeSvg;
    if (!svg) return;
    svg.classList.remove('is-drawing');
    void svg.offsetWidth;
    svg.classList.add('is-drawing');
  }

  function goToSlide(index) {
    if (!state.mounted) return;
    var nextIndex = Math.max(0, Math.min(index, state.el.slides.length - 1));
    var prevIndex = state.currentSlide;

    if (state.slideTimer) {
      clearTimeout(state.slideTimer);
      state.slideTimer = null;
    }
    if (state.autoCloseTimer) {
      clearTimeout(state.autoCloseTimer);
      state.autoCloseTimer = null;
    }

    state.el.slides.forEach(function (slide, i) {
      slide.classList.remove('is-active', 'is-exiting-left');
      if (i === nextIndex) {
        slide.classList.add('is-active');
        slide.setAttribute('aria-hidden', 'false');
      } else {
        if (i === prevIndex && nextIndex > prevIndex) {
          slide.classList.add('is-exiting-left');
        }
        slide.setAttribute('aria-hidden', 'true');
      }
    });

    state.currentSlide = nextIndex;
    if (state.el.dialog) {
      state.el.dialog.classList.toggle('is-slide-2', nextIndex === 1);
    }

    if (nextIndex === 0) {
      state.slideTimer = setTimeout(function () {
        if (state.isOpen) goToSlide(1);
      }, FLYER1_DURATION_MS);
    } else {
      state.autoCloseTimer = setTimeout(function () {
        if (state.isOpen) closeFlyers(true);
      }, FLYER2_AUTOCLOSE_MS);
    }
  }

  function openFlyers(startIndex) {
    if (!isDecember2026() && !window.__BBS_XMAS_FORCE_INIT__) return;
    ensureMounted();
    applyTranslations();
    clearTimers();

    state.el.overlay.classList.remove('is-closing');
    state.el.overlay.classList.add('is-open');
    state.el.overlay.setAttribute('aria-hidden', 'false');
    state.isOpen = true;
    state.triggered = true;
    lockBackgroundScroll();

    restartCloseIconAnimation();
    goToSlide(typeof startIndex === 'number' ? startIndex : 0);
  }

  function closeFlyers(persistDismiss) {
    if (!state.mounted || !state.isOpen) return;
    clearTimers();
    state.isOpen = false;

    if (persistDismiss) {
      try {
        sessionStorage.setItem(STORAGE_KEY, '1');
      } catch (_) {}
    }

    state.el.overlay.classList.add('is-closing');
    state.el.overlay.classList.remove('is-open');
    state.el.overlay.setAttribute('aria-hidden', 'true');
    unlockBackgroundScroll();

    setTimeout(function () {
      if (!state.isOpen && state.el.overlay) {
        state.el.overlay.classList.remove('is-closing');
      }
    }, 260);
  }

  function isInHero() {
    var heroEl = document.getElementById('inicio');
    if (!heroEl) return false;
    var rect = heroEl.getBoundingClientRect();
    // Solo se considera en Hero si el Hero ocupa más del 82% de la pantalla
    return rect.bottom > window.innerHeight * 0.82;
  }

  function hasReachedAboutOrBeyond() {
    var aboutEl = document.getElementById('sobre-nosotros');
    if (!aboutEl) return false;
    var rect = aboutEl.getBoundingClientRect();
    // Arranca el contador en cuanto Sobre nosotros asoma en pantalla
    return rect.top <= window.innerHeight * 0.82;
  }

  function scheduleTrigger() {
    if (state.triggered || state.isOpen || state.triggerTimer) return;
    try {
      if (sessionStorage.getItem(STORAGE_KEY) === '1') return;
    } catch (_) {}

    state.triggerTimer = setTimeout(function () {
      state.triggerTimer = null;
      var bootActive = document.documentElement.classList.contains('wsp-boot-active');
      if (isInHero() || !hasReachedAboutOrBeyond() || bootActive) return;
      openFlyers(0);
    }, TRIGGER_DELAY_MS);
  }

  function cancelPendingTrigger() {
    if (state.triggerTimer) {
      clearTimeout(state.triggerTimer);
      state.triggerTimer = null;
    }
  }

  function evaluateScrollState() {
    state.inHero = isInHero();
    if (state.inHero) {
      cancelPendingTrigger();
      return;
    }
    if (hasReachedAboutOrBeyond()) {
      scheduleTrigger();
    }
  }

  function setupScrollTrigger() {
    var heroEl = document.getElementById('inicio');
    var aboutEl = document.getElementById('sobre-nosotros');
    if (!aboutEl) return;

    if ('IntersectionObserver' in window) {
      state.observer = new IntersectionObserver(evaluateScrollState, {
        threshold: [0, 0.15, 0.35, 0.6]
      });
      if (heroEl) state.observer.observe(heroEl);
      state.observer.observe(aboutEl);
    }

    var scrollTick = false;
    window.addEventListener('scroll', function () {
      if (scrollTick) return;
      scrollTick = true;
      requestAnimationFrame(function () {
        scrollTick = false;
        evaluateScrollState();
      });
    }, { passive: true });

    evaluateScrollState();
  }

  function init() {
    if (!isDecember2026() && !window.__BBS_XMAS_FORCE_INIT__) return;
    document.addEventListener('p7:langchange', function (ev) {
      if (ev && ev.detail && ev.detail.lang) {
        state.overrideLang = normalizeLang(ev.detail.lang);
      }
      applyTranslations();
    });
    setupScrollTrigger();
  }

  window.BBSChristmasFlyers = {
    open: function (slideIndex) { openFlyers(slideIndex || 0); },
    close: function () { closeFlyers(false); },
    goTo: function (slideIndex) { goToSlide(slideIndex); },
    setLang: function (lang) {
      state.overrideLang = normalizeLang(lang);
      applyTranslations();
    },
    getLang: detectLang,
    isActiveWindow: isDecember2026,
    resetSession: function () {
      state.triggered = false;
      clearTimers();
      try { sessionStorage.removeItem(STORAGE_KEY); } catch (_) {}
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
