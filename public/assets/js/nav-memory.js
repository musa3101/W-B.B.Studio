/**
 * nav-memory.js — Memoria de Navegación exacta (Regla UX MYNEXT)
 * - Guarda el scrollY exacto y la página de origen al entrar en páginas secundarias
 * - Al pulsar [data-nav-back] ("← Volver atrás") o al volver con el gesto de retroceso en Safari (bfcache),
 *   devuelve al usuario al píxel exacto donde estaba (sin mandarlo al inicio de la web)
 * - Si el usuario entró directo por enlace externo, usa el href de respaldo (#ancla)
 */
(() => {
  const ORIGIN_KEY = 'p7_nav_origin';
  const RESTORE_KEY = 'p7_nav_restore';
  const SUBPAGE_KEY = 'p7_nav_in_subpage';
  const RELOAD_KEY = 'p7_reload_scrollY';
  const SUBPAGES = ['galeria', 'equipo', 'app', 'precios', 'reservar', 'aviso-legal', 'privacidad', 'cookies'];

  const normalizePath = (p) => {
    const clean = String(p || '')
      .split('#')[0]
      .split('?')[0]
      .replace(/\/+$/, '')
      .replace(/\.html$/i, '');
    return clean === '' || clean === '/index' || clean === 'index' ? '/' : clean;
  };

  const getSlug = (p) => {
    const norm = normalizePath(p);
    return norm === '/' ? '' : norm.split('/').pop() || '';
  };

  const isSubpage = (p) => SUBPAGES.includes(getSlug(p));
  const cur = normalizePath(window.location.pathname);

  window.addEventListener('pageshow', () => {
    document.querySelectorAll('[data-nav-back].is-tapped, [data-nav-back][data-navigating]').forEach((el) => {
      el.classList.remove('is-tapped');
      delete el.dataset.navigating;
    });
  });

  if (isSubpage(cur)) {
    try {
      sessionStorage.setItem(SUBPAGE_KEY, getSlug(cur));
    } catch (_) {}
  }

  /* 0. Rastrear scrollY y sección activa en tiempo real en portada (inmune a position:fixed y Safari iOS) */
  let lastKnownScrollY = Math.round(window.scrollY || window.pageYOffset || 0);
  const getDocTop = (el) => {
    let top = 0;
    let node = el;
    while (node) {
      top += node.offsetTop || 0;
      node = node.offsetParent;
    }
    return top;
  };

  const detectSectionAtY = (y) => {
    const probeY = y + Math.round((window.innerHeight || 700) * 0.35);
    const sections = [
      ['descarga-app', 'nuestra-app'],
      ['contacto', 'contacto'],
      ['nuestro-trabajo', 'nuestro-trabajo'],
      ['sobre-nosotros', 'sobre-nosotros'],
    ];
    for (const [id, key] of sections) {
      const el = document.getElementById(id);
      if (el && probeY >= getDocTop(el)) {
        return key;
      }
    }
    return 'inicio';
  };

  const persistReloadState = (y) => {
    try {
      const cleanY = Math.max(0, Math.round(y || 0));
      const sec = cleanY > 0 ? detectSectionAtY(cleanY) : 'inicio';
      if (cleanY > 0) {
        sessionStorage.setItem(RELOAD_KEY, String(cleanY));
      } else {
        sessionStorage.removeItem(RELOAD_KEY);
      }
      sessionStorage.setItem('p7_active_section', sec);
      sessionStorage.setItem('p7_reload_section', sec);
    } catch (_) {}
  };

  if (cur === '/') {
    let scrollTrackRaf = 0;
    window.addEventListener(
      'scroll',
      () => {
        if (document.body && document.body.style.position === 'fixed') return;
        if (document.documentElement.classList.contains('wsp-scroll-locked')) return;
        const y = Math.round(window.scrollY || window.pageYOffset || 0);
        if (y >= 0) lastKnownScrollY = y;
        if (!scrollTrackRaf) {
          scrollTrackRaf = requestAnimationFrame(() => {
            scrollTrackRaf = 0;
            persistReloadState(lastKnownScrollY);
            /* Limpiar cualquier hash de sección pegajoso si el usuario se desplazó a otra sección */
            const currentHash = (window.location.hash || '').trim().toLowerCase();
            if (/^#(inicio|sobre-nosotros|nuestro-trabajo|contacto|reserva|descarga-app)$/.test(currentHash)) {
              const secNow = lastKnownScrollY > 0 ? detectSectionAtY(lastKnownScrollY) : 'inicio';
              const hashSec =
                currentHash === '#inicio'
                  ? 'inicio'
                  : currentHash === '#sobre-nosotros'
                    ? 'sobre-nosotros'
                    : currentHash === '#nuestro-trabajo'
                      ? 'nuestro-trabajo'
                      : currentHash === '#descarga-app'
                        ? 'nuestra-app'
                        : 'contacto';
              if (secNow !== hashSec) {
                try {
                  history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
                } catch (_) {}
              }
            }
          });
        }
      },
      { passive: true }
    );
  }

  /* 1. Restaurar posición exacta al volver (instantáneo, sin flash del Hero) */
  let pendingTargetY = null;

  const revealPage = () => {
    if (document.documentElement.style.visibility === 'hidden') {
      document.documentElement.style.visibility = '';
    }
  };

  // iOS Safari aplica el scroll-behavior:smooth del CSS de forma diferida: lo anulamos
  // durante toda la ventana de restauración (no solo un frame) para que el salto sea instantáneo.
  let behaviorTimer = 0;
  const applyScroll = (y) => {
    if (!(y > 0)) return; // nunca forzar la vuelta a Inicio
    const html = document.documentElement;
    html.style.scrollBehavior = 'auto';
    window.scrollTo(0, y);
    clearTimeout(behaviorTimer);
    behaviorTimer = setTimeout(() => {
      html.style.scrollBehavior = '';
    }, 900);
  };

  const restoreIfPending = () => {
    try {
      const navEntry =
        performance && typeof performance.getEntriesByType === 'function'
          ? performance.getEntriesByType('navigation')[0]
          : null;
      const isReload = Boolean(navEntry && navEntry.type === 'reload');
      const hasSectionHash = /^#(inicio|sobre-nosotros|nuestro-trabajo|contacto|reserva|descarga-app)$/i.test(
        (window.location.hash || '').trim()
      );
      const isExplicitBack = sessionStorage.getItem(RESTORE_KEY) === '1';
      if (hasSectionHash && !isExplicitBack && !isReload) {
        sessionStorage.removeItem(SUBPAGE_KEY);
        sessionStorage.removeItem(RELOAD_KEY);
        revealPage();
        return;
      }

      const fromSubpage = sessionStorage.getItem(SUBPAGE_KEY);
      const isPending = isExplicitBack || Boolean(fromSubpage);

      if (isPending) {
        sessionStorage.removeItem(RELOAD_KEY);
        const raw = sessionStorage.getItem(ORIGIN_KEY);
        if (raw) {
          const origin = JSON.parse(raw);
          if (origin && (origin.file === cur || (cur === '/' && origin.file === 'index.html'))) {
            pendingTargetY = Number(origin.scrollY) || 0;
          }
        }
        sessionStorage.removeItem(RESTORE_KEY);
        sessionStorage.removeItem(SUBPAGE_KEY);
      } else if (window.__wspSkipBoot === true) {
        const reloadY = Number(sessionStorage.getItem(RELOAD_KEY) || 0);
        if (reloadY > 0) {
          pendingTargetY = reloadY;
          sessionStorage.removeItem(RELOAD_KEY);
        }
      } else {
        sessionStorage.removeItem(RELOAD_KEY);
      }

      if (pendingTargetY === null) {
        revealPage();
        return;
      }

      if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
      }

      const targetY = pendingTargetY;
      applyScroll(targetY);
      revealPage();
      requestAnimationFrame(() => applyScroll(targetY));
      setTimeout(() => applyScroll(targetY), 60);
      setTimeout(() => applyScroll(targetY), 200);
      setTimeout(() => applyScroll(targetY), 500);
      setTimeout(() => applyScroll(targetY), 900);
    } catch (_) {
      revealPage();
    }
  };

  // Restaurar de inmediato si estamos en la portada (/)
  if (cur === '/') {
    restoreIfPending();
    document.addEventListener('DOMContentLoaded', restoreIfPending);
    window.addEventListener('pageshow', (event) => {
      // Vuelta desde bfcache (gesto de deslizar en Safari): la página conserva su scroll nativo.
      // Solo intervenimos si Safari la ha dejado arriba del todo.
      if (event.persisted) {
        pendingTargetY = null;
        if ((window.scrollY || 0) > 0) {
          try {
            sessionStorage.removeItem(RESTORE_KEY);
            sessionStorage.removeItem(SUBPAGE_KEY);
          } catch (_) {}
          revealPage();
          return;
        }
      }
      restoreIfPending();
    });

    // Guardar scroll real y sección activa al recargar o salir para evitar salto desde Inicio en Safari
    const saveStateOnLeave = () => {
      try {
        const isFixed = Boolean(document.body && document.body.style.position === 'fixed' && document.body.style.top);
        const currentY = isFixed
          ? Math.abs(parseInt(document.body.style.top, 10)) || lastKnownScrollY
          : Math.round(window.scrollY || window.pageYOffset || 0);

        persistReloadState(currentY);

        const raw = sessionStorage.getItem(ORIGIN_KEY);
        const origin = raw ? JSON.parse(raw) : null;
        if (origin && origin.file === cur && lastKnownScrollY > 0 && !(Number(origin.scrollY) > 0)) {
          origin.scrollY = lastKnownScrollY;
          sessionStorage.setItem(ORIGIN_KEY, JSON.stringify(origin));
        }
      } catch (_) {}
    };
    const cancelPendingRestore = () => {
      pendingTargetY = null;
    };
    window.addEventListener('wheel', cancelPendingRestore, { passive: true, once: true });
    window.addEventListener('touchstart', cancelPendingRestore, { passive: true, once: true });
    window.addEventListener('beforeunload', saveStateOnLeave);
    window.addEventListener('pagehide', saveStateOnLeave);
    window.addEventListener('load', () => {
      restoreIfPending();
      pendingTargetY = null;
    }, { once: true });

    // Scroll suave solo al pulsar enlaces internos (#ancla)
    document.addEventListener('click', (e) => {
      if (window.__wspHandledHashClick) return;
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const hash = a.getAttribute('href');
      if (!hash || hash === '#') return;
      const target = document.querySelector(hash);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      try {
        history.pushState(null, '', hash);
      } catch (_) {}
    });
  }

  /* 2. Guardar origen exacto al salir hacia una página secundaria interna */
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href]');
    if (!link) return;

    // Botón explícito "← Volver atrás" (reproduce la mini animación y navega al primer toque)
    if (link.hasAttribute('data-nav-back')) {
      e.preventDefault();
      if (link.dataset.navigating === '1') return;
      link.dataset.navigating = '1';

      let targetHref = link.getAttribute('href') || '/';
      let isOrigin = false;
      try {
        const raw = sessionStorage.getItem(ORIGIN_KEY);
        if (raw) {
          const origin = JSON.parse(raw);
          if (origin && origin.url && origin.url !== window.location.href) {
            targetHref = origin.url;
            isOrigin = true;
          }
        }
      } catch (_) {}

      const navigate = () => {
        if (isOrigin) {
          try {
            sessionStorage.setItem(RESTORE_KEY, '1');
            sessionStorage.removeItem(SUBPAGE_KEY);
          } catch (_) {}
        }
        window.location.href = targetHref;
      };

      const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) {
        navigate();
      } else {
        link.classList.add('is-tapped');
        window.setTimeout(navigate, 240);
      }
      return;
    }

    const href = link.getAttribute('href') || '';
    if (
      !href ||
      href.startsWith('#') ||
      href.startsWith('http') ||
      href.startsWith('mailto:') ||
      href.startsWith('tel:')
    ) {
      return;
    }

    const targetRoute = normalizePath(href);
    // Si estamos saltando entre páginas legales/secundarias entre sí, conservar el origen previo
    if (isSubpage(cur) && isSubpage(targetRoute)) {
      return;
    }

    // Si vamos de la portada a una subpágina, guardar origen exacto
    if (isSubpage(targetRoute)) {
      pendingTargetY = null;
      try {
        const currentScrollY =
          document.body.style.position === 'fixed' && document.body.style.top
            ? Math.abs(parseInt(document.body.style.top, 10)) || lastKnownScrollY
            : Math.round(window.scrollY || window.pageYOffset || 0) || lastKnownScrollY;
        const cleanUrl = `${window.location.pathname}${window.location.search}`;
        sessionStorage.setItem(
          ORIGIN_KEY,
          JSON.stringify({
            url: cleanUrl,
            file: cur,
            scrollY: currentScrollY,
          })
        );
      } catch (_) {}
    }
  });
})();
