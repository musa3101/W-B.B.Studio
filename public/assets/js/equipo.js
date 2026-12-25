/**
 * equipo.js — Carrusel editorial TeamMemberCard (Blessed Barber Studio)
 * Auto-rotación suave, selector numérico 01 · 02, flechas y swipe táctil.
 */
document.addEventListener('DOMContentLoaded', () => {
  const carousel = document.getElementById('tmc-carousel');
  if (!carousel) return;

  const slides = Array.from(carousel.querySelectorAll('.tmc-slide'));
  const dots = Array.from(carousel.querySelectorAll('[data-tmc-goto]'));
  const countEl = document.getElementById('tmc-count');
  const prevBtns = Array.from(carousel.querySelectorAll('[data-tmc-prev]'));
  const nextBtns = Array.from(carousel.querySelectorAll('[data-tmc-next]'));
  if (slides.length < 2) return;

  const pad = (num) => (num < 10 ? '0' + num : String(num));
  let current = 0;
  let timer = null;
  let userEngaged = false;
  const INTERVAL_MS = 7000;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const updateCount = (index) => {
    if (countEl) {
      countEl.textContent = `${pad(index + 1)} / ${pad(slides.length)}`;
    }
  };
  updateCount(0);

  const showSlide = (index) => {
    const next = (index + slides.length) % slides.length;
    if (next === current) return;

    slides.forEach((slide, i) => {
      const active = i === next;
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', active ? 'false' : 'true');
    });

    dots.forEach((dot, i) => {
      const active = i === next;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    updateCount(next);
    current = next;
  };

  const stopAuto = () => {
    if (timer) {
      window.clearInterval(timer);
      timer = null;
    }
  };

  const pauseForUser = () => {
    userEngaged = true;
    stopAuto();
  };

  const startAuto = () => {
    stopAuto();
    if (reducedMotion || userEngaged || window.scrollY > 40) return;
    timer = window.setInterval(() => {
      if (userEngaged || window.scrollY > 40 || document.hidden) {
        stopAuto();
        return;
      }
      showSlide(current + 1);
    }, INTERVAL_MS);
  };

  prevBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      showSlide(current - 1);
      pauseForUser();
    });
  });

  nextBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      showSlide(current + 1);
      pauseForUser();
    });
  });

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = Number(dot.dataset.tmcGoto);
      if (!Number.isNaN(idx)) {
        showSlide(idx);
        pauseForUser();
      }
    });
  });

  // Si el usuario hace scroll hacia abajo para leer la bio o especialidades, pausar autoplay
  window.addEventListener(
    'scroll',
    () => {
      if (window.scrollY > 40) {
        stopAuto();
      } else if (!userEngaged && !timer) {
        startAuto();
      }
    },
    { passive: true }
  );

  // Pausa al interactuar con ratón o foco
  carousel.addEventListener('mouseenter', stopAuto);
  carousel.addEventListener('mouseleave', () => {
    if (!userEngaged && window.scrollY <= 40) startAuto();
  });
  carousel.addEventListener('focusin', stopAuto);
  carousel.addEventListener('focusout', () => {
    if (!userEngaged && window.scrollY <= 40) startAuto();
  });

  // Soporte táctil swipe horizontal
  let startX = 0;
  let startY = 0;
  carousel.addEventListener(
    'touchstart',
    (e) => {
      const t = e.touches[0];
      startX = t.clientX;
      startY = t.clientY;
      stopAuto();
    },
    { passive: true }
  );

  carousel.addEventListener(
    'touchend',
    (e) => {
      const t = e.changedTouches[0];
      const dx = t.clientX - startX;
      const dy = t.clientY - startY;
      if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        showSlide(dx < 0 ? current + 1 : current - 1);
        pauseForUser();
      } else if (!userEngaged && window.scrollY <= 40) {
        startAuto();
      }
    },
    { passive: true }
  );

  startAuto();

  // LayeredText isométrico en especialidades de los barberos (hover en PC, tap + pulso automático en móvil)
  document.querySelectorAll('.tmc-layered-text').forEach((layeredEl) => {
    const slideEl = layeredEl.closest('.tmc-slide');
    const slideIdx = slideEl ? Number(slideEl.dataset.slide) : -1;
    let isHoveringLayered = false;

    const toggleLayered = (force) => {
      if (typeof force === 'boolean') {
        layeredEl.classList.toggle('is-shifted', force);
      } else {
        layeredEl.classList.toggle('is-shifted');
      }
    };

    layeredEl.addEventListener('mouseenter', () => {
      isHoveringLayered = true;
      pauseForUser();
      toggleLayered(true);
    });

    layeredEl.addEventListener('mouseleave', () => {
      isHoveringLayered = false;
      toggleLayered(false);
    });

    layeredEl.addEventListener('click', () => {
      pauseForUser();
      toggleLayered();
    });

    if (!reducedMotion) {
      window.setInterval(() => {
        if (!isHoveringLayered && current === slideIdx) {
          toggleLayered();
        }
      }, 2600);
    }
  });
});
