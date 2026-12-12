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

  if (isSubpage(cur)) {
    try {
      sessionStorage.setItem(SUBPAGE_KEY, getSlug(cur));
    } catch (_) {}
  }

  /* 0. Rastrear scrollY real en portada (inmune a position:fixed del drawer móvil y smooth-scroll de iOS) */
  let lastKnownScrollY = Math.round(window.scrollY || window.pageYOffset || 0);
  if (cur === '/') {
    window.addEventListener(
      'scroll',
      () => {
        if (document.body && document.body.style.position === 'fixed') return;
        const y = Math.round(window.scrollY || window.pageYOffset || 0);
        if (y >= 0) lastKnownScrollY = y;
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
      const fromSubpage = sessionStorage.getItem(SUBPAGE_KEY);
      const isPending = sessionStorage.getItem(RESTORE_KEY) === '1' || Boolean(fromSubpage);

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
      } else {
        const reloadY = Number(sessionStorage.getItem(RELOAD_KEY) || 0);
        if (reloadY > 0) {
          pendingTargetY = reloadY;
          sessionStorage.removeItem(RELOAD_KEY);
        }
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

    // Guardar scroll real al recargar o salir para evitar salto desde Inicio en Safari
    window.addEventListener('pagehide', () => {
      try {
        const currentY =
          document.body && document.body.style.position === 'fixed' && document.body.style.top
            ? Math.abs(parseInt(document.body.style.top, 10)) || lastKnownScrollY
            : Math.round(window.scrollY || window.pageYOffset || 0) || lastKnownScrollY;

        if (currentY > 0) {
          sessionStorage.setItem(RELOAD_KEY, String(currentY));
        } else {
          sessionStorage.removeItem(RELOAD_KEY);
        }

        const raw = sessionStorage.getItem(ORIGIN_KEY);
        const origin = raw ? JSON.parse(raw) : null;
        if (origin && origin.file === cur && lastKnownScrollY > 0 && !(Number(origin.scrollY) > 0)) {
          origin.scrollY = lastKnownScrollY;
          sessionStorage.setItem(ORIGIN_KEY, JSON.stringify(origin));
        }
      } catch (_) {}
    });
    window.addEventListener('load', () => {
      restoreIfPending();
    }, { once: true });

    // Scroll suave solo al pulsar enlaces internos (#ancla)
    document.addEventListener('click', (e) => {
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

    // Botón explícito "← Volver atrás"
    if (link.hasAttribute('data-nav-back')) {
      try {
        const raw = sessionStorage.getItem(ORIGIN_KEY);
        if (raw) {
          const origin = JSON.parse(raw);
          if (origin && origin.url && origin.url !== window.location.href) {
            e.preventDefault();
            sessionStorage.setItem(RESTORE_KEY, '1');
            sessionStorage.removeItem(SUBPAGE_KEY);
            window.location.href = origin.url;
            return;
          }
        }
      } catch (_) {}
      // Sin origen guardado (entrada directa): deja seguir el href de respaldo (#ancla)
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
