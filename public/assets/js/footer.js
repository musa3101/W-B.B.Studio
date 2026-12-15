/**
 * footer.js — Halftone Wordmark Footer (21st.dev adaptado a JS puro para Blessed Barber Studio)
 * - Dibuja el wordmark gigante en puntos halftone sobre Canvas 2D
 * - Física de muelles al pasar el puntero (los puntos se apartan y se tiñen de oro)
 * - Onda expansiva al hacer clic/toque sobre el footer
 * - Grano fino editorial + ResizeObserver + IntersectionObserver + prefers-reduced-motion
 */
document.addEventListener('DOMContentLoaded', () => {
  const root = document.getElementById('p7-halftone-footer');
  const canvas = document.getElementById('p7-halftone-canvas');
  const backToTopBtn = document.getElementById('p7-back-to-top');

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  const decorateFooterAppLinks = () => {
    document.querySelectorAll('.hwf-app-link').forEach((el) => {
      const text = (el.textContent || '').replace(/\s+/g, ' ').trim();
      if (!text) return;
      el.setAttribute('aria-label', text);
      el.innerHTML = text
        .split(' ')
        .map((w) => `<span class="hwf-app-init" aria-hidden="true">${w.charAt(0)}</span><span aria-hidden="true">${w.slice(1)}</span>`)
        .join(' ');
    });
  };
  decorateFooterAppLinks();
  document.addEventListener('p7:langchange', decorateFooterAppLinks);

  if (!root || !canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const isSnowSeason = () => {
    try {
      const override = new URLSearchParams(window.location.search).get('snow');
      if (override === '1' || override === 'true') return true;
      if (override === '0' || override === 'false') return false;
    } catch (_) {}
    // Temporada automática de nieve: del 1 de noviembre al último día de febrero (nov, dic, ene, feb)
    const month = new Date().getMonth();
    return month === 10 || month === 11 || month === 0 || month === 1;
  };

  const isChristmasSeason = () => {
    try {
      const params = new URLSearchParams(window.location.search);
      const override = params.get('christmas') ?? params.get('xmas');
      if (override === '1' || override === 'true') return true;
      if (override === '0' || override === 'false') return false;
    } catch (_) {}
    // Temporada automática del gorro de Navidad: del 15 de noviembre al 15 de enero (el 15 de enero se quita)
    const now = new Date();
    const month = now.getMonth();
    const day = now.getDate();
    return (month === 10 && day >= 15) || month === 11 || (month === 0 && day < 15);
  };

  const config = {
    wordmark: root.dataset.wordmark || 'B.B.Studio',
    background: '#0A0909',
    ink: '#3B6FD4',
    warm: '#AC986C',
    crop: 0.2,
    grain: 0.45,
    snow: isSnowSeason(),
    christmas: isChristmasSeason(),
    fontWeight: 700,
    fontFamily: '"General Sans", "Inter", "Helvetica Neue", Arial, system-ui, sans-serif',
  };

  if (config.christmas) {
    root.classList.add('hwf-christmas');
  }

  const hexToRgb = (hex) => {
    const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((hex || '').trim());
    if (!m) return null;
    const h = m[1].length === 3 ? m[1].split('').map((c) => c + c).join('') : m[1];
    return [
      parseInt(h.slice(0, 2), 16),
      parseInt(h.slice(2, 4), 16),
      parseInt(h.slice(4, 6), 16),
    ];
  };

  const dotRadius = (coverage, gap) => {
    const c = coverage < 0 ? 0 : coverage > 1 ? 1 : coverage;
    return Math.sqrt(c) * gap * 0.56;
  };

  const stepDot = (x, y, vx, vy, hx, hy, px, py, r) => {
    const dx = x - px;
    const dy = y - py;
    const d2 = dx * dx + dy * dy;
    if (r > 0 && d2 < r * r) {
      const d = Math.sqrt(d2) + 0.001;
      const f = (1 - d / r) * 2.6;
      vx += (dx / d) * f;
      vy += (dy / d) * f;
    }
    vx = (vx + (hx - x) * 0.05) * 0.84;
    vy = (vy + (hy - y) * 0.05) * 0.84;
    return [x + vx, y + vy, vx, vy];
  };

  const dotWarmth = (x, y, hx, hy, span) => {
    const d = Math.hypot(x - hx, y - hy);
    return span > 0 ? Math.min(1, d / span) : 0;
  };

  const fitSize = (measured, width) => (measured > 0 ? (width / measured) * 100 : 0);

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ink = hexToRgb(config.ink) || [243, 234, 216];
  const warm = hexToRgb(config.warm) || [229, 193, 108];

  let w = 0;
  let h = 0;
  let dpr = 1;
  let px = -1e5;
  let py = -1e5;
  let raf = 0;
  let visible = true;
  let awake = true;
  let ring = { x: 0, y: 0, t: -1 };
  let dots = new Float32Array(0);
  let count = 0;
  let grainTile = null;
  let flakes = [];
  let snowTop = 0;
  let snowDrift = [];
  let hatSpec = null;
  let hatAngle = 0;
  let hatVel = 0;
  let santaHatReady = false;
  let santaHatImg = null;

  if (config.christmas) {
    santaHatImg = new Image();
    santaHatImg.decoding = 'async';
    santaHatImg.onload = () => {
      santaHatReady = true;
      wake();
    };
    santaHatImg.src = '/assets/img/santa-hat.svg?v=20261215b';
  }

  const getResponsiveGap = (width) => {
    if (width < 480) return 3.6;
    if (width < 768) return 4.8;
    return 6;
  };

  const getResponsiveCrop = (width) => (width < 480 ? 0.04 : 0.07);

  const getResponsiveScaleY = (width) => {
    if (width < 480) return 1.55;
    if (width < 768) return 1.35;
    return 1.22;
  };

  const getResponsiveRadius = (width) => (width < 640 ? 64 : 84);

  const layout = () => {
    const rect = root.getBoundingClientRect();
    w = Math.max(1, Math.round(rect.width));
    h = Math.max(1, Math.round(rect.height));
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);

    const mask = document.createElement('canvas');
    mask.width = w;
    mask.height = h;
    const m = mask.getContext('2d', { willReadFrequently: true });
    if (!m) return;

    const word = config.wordmark;
    m.font = `${config.fontWeight} 100px ${config.fontFamily}`;
    const fitRatio = config.christmas ? 0.935 : 0.96;
    const fit = fitSize(m.measureText(word).width, w * fitRatio);
    m.font = `${config.fontWeight} ${fit}px ${config.fontFamily}`;
    const box = m.measureText(word);
    const cap = box.actualBoundingBoxAscent || fit * 0.72;
    const c = Math.max(0, Math.min(0.6, getResponsiveCrop(w)));
    const scaleY = getResponsiveScaleY(w);
    const baselineY = h - 10 + cap * scaleY * c;
    snowTop = Math.max(0, h - cap * scaleY * (1 - c) - (config.christmas ? 78 : 56));

    m.fillStyle = '#000';
    m.textBaseline = 'alphabetic';
    m.save();
    m.translate(0, baselineY);
    m.scale(1, scaleY);
    const startX = (w - box.width) / 2;
    m.fillText(word, startX, 0);
    if (word.includes('.') || word.includes('i')) {
      m.globalCompositeOperation = 'source-atop';
      m.fillStyle = '#f00';
      for (let i = 0; i < word.length; i++) {
        if (word[i] === '.') {
          const offsetX = m.measureText(word.slice(0, i)).width;
          m.fillText('.', startX + offsetX, 0);
        } else if (word[i] === 'i') {
          const offsetX = m.measureText(word.slice(0, i)).width;
          const iWidth = m.measureText('i').width;
          m.fillRect(startX + offsetX, -cap * 1.15, iWidth, cap * 0.42);
        }
      }
    }
    m.restore();

    if (config.christmas) {
      const lastO = word.lastIndexOf('o');
      if (lastO !== -1) {
        const oOffsetX = m.measureText(word.slice(0, lastO)).width;
        const oMetrics = m.measureText('o');
        const oWidth = oMetrics.width;
        const oAscent = oMetrics.actualBoundingBoxAscent || fit * 0.54;
        const oTopY = baselineY - oAscent * scaleY;
        const oCenterX = startX + oOffsetX + oWidth / 2;
        const hatW = oWidth * 1.12;
        const hatH = hatW * (190 / 240);
        // El centro del borde blanco en el SVG (240x190) está en x≈96 (40%), y su base inferior en y≈150 (79%)
        const rawPivotX = oCenterX + oWidth * 0.04;
        const maxPivotX = w - hatW * 0.56 - 2;
        hatSpec = {
          pivotX: Math.min(rawPivotX, maxPivotX),
          pivotY: oTopY + oAscent * scaleY * 0.02,
          w: hatW,
          h: hatH,
          anchorX: 0.4,
          anchorY: 0.78,
          baseTilt: -0.02,
        };
      } else {
        hatSpec = null;
      }
    } else {
      hatSpec = null;
    }
    const img = m.getImageData(0, 0, w, h).data;

    const gap = Math.max(3, getResponsiveGap(w));
    const cols = Math.ceil(w / gap);
    const rows = Math.ceil(h / gap);
    const tmp = [];

    for (let gy = 0; gy < rows; gy++) {
      for (let gx = 0; gx < cols; gx++) {
        let sum = 0;
        let rSum = 0;
        for (let sy = 0; sy < 3; sy++) {
          for (let sx = 0; sx < 3; sx++) {
            const sxPos = Math.min(w - 1, Math.floor(gx * gap + ((sx + 0.5) * gap) / 3));
            const syPos = Math.min(h - 1, Math.floor(gy * gap + ((sy + 0.5) * gap) / 3));
            const idx = (syPos * w + sxPos) * 4;
            sum += img[idx + 3];
            rSum += img[idx];
          }
        }
        const cov = sum / (9 * 255);
        if (cov < 0.06) continue;
        const isRed = sum > 0 && rSum / sum > 0.45 ? 1 : 0;
        const hx = gx * gap + gap / 2;
        const hy = gy * gap + gap / 2;
        tmp.push(hx, hy, 0, 0, hx, hy, dotRadius(cov, gap), isRed);
      }
    }

    dots = new Float32Array(tmp);
    count = tmp.length / 8;

    if (config.snow && !reduced) {
      const flakeCount = w < 640 ? 22 : 38;
      const bandH = Math.max(80, h - snowTop);
      flakes = Array.from({ length: flakeCount }, () => ({
        x: Math.random() * w,
        y: snowTop + Math.random() * bandH,
        r: 4.5 + Math.random() * 4.8,
        vy: 0.3 + Math.random() * 0.42,
        phase: Math.random() * Math.PI * 2,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.014,
        alpha: 0.42 + Math.random() * 0.46,
      }));
      const step = 6;
      snowDrift = [];
      for (let x = 0; x <= w + step; x += step) {
        const wave =
          Math.sin(x * 0.016) * 2.1 +
          Math.sin(x * 0.043 + 1.4) * 1.25 +
          Math.sin(x * 0.095 + 2.7) * 0.6;
        snowDrift.push([x, h - Math.max(4, 7 + wave)]);
      }
    } else {
      flakes = [];
      snowDrift = [];
    }

    if (!grainTile) {
      grainTile = document.createElement('canvas');
      grainTile.width = 256;
      grainTile.height = 256;
      const g = grainTile.getContext('2d');
      if (g) {
        const id = g.createImageData(256, 256);
        for (let i = 0; i < id.data.length; i += 4) {
          const v = Math.random() * 255;
          id.data[i] = id.data[i + 1] = id.data[i + 2] = v;
          id.data[i + 3] = Math.random() < 0.5 ? 0 : 255;
        }
        g.putImageData(id, 0, 0);
      }
    }

    awake = true;
  };

  const draw = (now) => {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = config.background;
    ctx.fillRect(0, 0, w, h);

    const r = !reduced ? getResponsiveRadius(w) : 0;
    const ringAge = ring.t < 0 ? 1e9 : now - ring.t;
    const ringR = ringAge * 0.9;
    let moving = false;

    for (let i = 0; i < count; i++) {
      const j = i * 8;
      let x = dots[j];
      let y = dots[j + 1];
      let vx = dots[j + 2];
      let vy = dots[j + 3];
      const hx = dots[j + 4];
      const hy = dots[j + 5];

      if (!reduced) {
        if (ringAge < 900) {
          const dx = hx - ring.x;
          const dy = hy - ring.y;
          const d = Math.sqrt(dx * dx + dy * dy) + 0.001;
          const band = 1 - Math.min(1, Math.abs(d - ringR) / 26);
          if (band > 0) {
            const f = band * 3.2 * (1 - ringAge / 900);
            vx += (dx / d) * f;
            vy += (dy / d) * f;
          }
        }
        const s = stepDot(x, y, vx, vy, hx, hy, px, py, r);
        x = s[0];
        y = s[1];
        vx = s[2];
        vy = s[3];
        if (Math.abs(vx) + Math.abs(vy) > 0.02 || Math.abs(x - hx) + Math.abs(y - hy) > 0.05) {
          moving = true;
        } else {
          x = hx;
          y = hy;
          vx = 0;
          vy = 0;
        }
        dots[j] = x;
        dots[j + 1] = y;
        dots[j + 2] = vx;
        dots[j + 3] = vy;
      }

      const k = dotWarmth(x, y, hx, hy, 28);
      if (dots[j + 7] > 0.5) {
        ctx.fillStyle = '#E11D48';
      } else {
        ctx.fillStyle =
          k > 0.02
            ? `rgb(${Math.round(ink[0] + (warm[0] - ink[0]) * k)},${Math.round(
                ink[1] + (warm[1] - ink[1]) * k
              )},${Math.round(ink[2] + (warm[2] - ink[2]) * k)})`
            : config.ink;
      }
      ctx.beginPath();
      ctx.arc(x, y, dots[j + 6], 0, 6.2832);
      ctx.fill();
    }

    if (hatSpec && santaHatReady && santaHatImg) {
      let targetAngle = hatSpec.baseTilt;
      if (!reduced) {
        // Brisa navideña muy sutil
        targetAngle += Math.sin(now * 0.0014) * 0.018;
        // Reacción elástica suave cuando el puntero pasa cerca del gorro
        const hdx = px - hatSpec.pivotX;
        const hdy = py - (hatSpec.pivotY - hatSpec.h * 0.25);
        const hDist = Math.hypot(hdx, hdy);
        const hatRange = Math.max(r * 1.35, hatSpec.w * 0.9);
        if (hDist < hatRange) {
          const pull = (1 - hDist / hatRange) * 0.11;
          targetAngle += hdx >= 0 ? -pull : pull;
        }
        hatVel = (hatVel + (targetAngle - hatAngle) * 0.08) * 0.82;
        hatAngle += hatVel;
        if (Math.abs(hatVel) > 0.0005 || Math.abs(targetAngle - hatAngle) > 0.001) {
          moving = true;
        }
      } else {
        hatAngle = hatSpec.baseTilt;
      }

      ctx.save();
      ctx.translate(hatSpec.pivotX, hatSpec.pivotY);
      ctx.rotate(hatAngle);
      ctx.drawImage(
        santaHatImg,
        -hatSpec.w * hatSpec.anchorX,
        -hatSpec.h * hatSpec.anchorY,
        hatSpec.w,
        hatSpec.h
      );
      ctx.restore();
    }

    if (flakes.length > 0) {
      const t = now * 0.001;
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.vy;
        f.x += Math.sin(t + f.phase) * 0.24;
        f.angle += f.spin;
        if (f.y > h + f.r + 4) {
          f.y = snowTop;
          f.x = Math.random() * w;
        } else if (f.x < -f.r - 4) {
          f.x = w + f.r + 4;
        } else if (f.x > w + f.r + 4) {
          f.x = -f.r - 4;
        }
        const fadeIn = Math.min(1, Math.max(0, (f.y - snowTop) / 48));
        const fadeOut = Math.min(1, Math.max(0, (h - f.y) / 28));
        const a = (f.alpha * fadeIn * fadeOut).toFixed(3);
        const s = f.r;
        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.rotate(f.angle);
        ctx.strokeStyle = `rgba(253, 253, 252, ${a})`;
        ctx.fillStyle = `rgba(253, 253, 252, ${a})`;
        ctx.lineWidth = Math.max(1, s * 0.17);
        ctx.beginPath();
        for (let k = 0; k < 6; k++) {
          const ang = (k * Math.PI) / 3;
          const ca = Math.cos(ang);
          const sa = Math.sin(ang);
          const px1 = ca * s * 0.28;
          const py1 = sa * s * 0.28;
          const px2 = ca * s;
          const py2 = sa * s;
          ctx.moveTo(px1, py1);
          ctx.lineTo(px2, py2);
          const bx = ca * s * 0.64;
          const by = sa * s * 0.64;
          const bLen = s * 0.28;
          const aL = ang - 0.65;
          const aR = ang + 0.65;
          ctx.moveTo(bx, by);
          ctx.lineTo(bx + Math.cos(aL) * bLen, by + Math.sin(aL) * bLen);
          ctx.moveTo(bx, by);
          ctx.lineTo(bx + Math.cos(aR) * bLen, by + Math.sin(aR) * bLen);
        }
        for (let k = 0; k < 6; k++) {
          const ang1 = (k * Math.PI) / 3;
          const ang2 = ((k + 1) * Math.PI) / 3;
          ctx.moveTo(Math.cos(ang1) * s * 0.34, Math.sin(ang1) * s * 0.34);
          ctx.lineTo(Math.cos(ang2) * s * 0.34, Math.sin(ang2) * s * 0.34);
        }
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 0, Math.max(0.8, s * 0.12), 0, 6.2832);
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    }

    if (snowDrift.length > 1) {
      const grad = ctx.createLinearGradient(0, h - 11, 0, h);
      grad.addColorStop(0, 'rgba(238, 245, 255, 0.96)');
      grad.addColorStop(1, 'rgba(196, 216, 242, 0.92)');
      ctx.save();
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, h);
      for (let i = 0; i < snowDrift.length; i++) {
        ctx.lineTo(snowDrift[i][0], snowDrift[i][1]);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    if (grainTile && config.grain > 0) {
      ctx.globalAlpha = Math.min(1, config.grain) * 0.09;
      ctx.globalCompositeOperation = 'overlay';
      const pattern = ctx.createPattern(grainTile, 'repeat');
      if (pattern) {
        ctx.fillStyle = pattern;
        ctx.fillRect(0, 0, w, h);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
    }

    awake = moving || ringAge < 900 || px > -1e4 || flakes.length > 0;
  };

  const loop = (now) => {
    raf = 0;
    if (!visible) return;
    draw(now);
    if (awake) raf = requestAnimationFrame(loop);
  };

  const wake = () => {
    awake = true;
    if (!raf && visible) raf = requestAnimationFrame(loop);
  };

  const toLocal = (e) => {
    const b = canvas.getBoundingClientRect();
    return [e.clientX - b.left, e.clientY - b.top];
  };

  root.addEventListener('pointermove', (e) => {
    const p = toLocal(e);
    px = p[0];
    py = p[1];
    wake();
  });

  root.addEventListener('pointerleave', () => {
    px = -1e5;
    py = -1e5;
    wake();
  });

  root.addEventListener('pointerdown', (e) => {
    if (reduced) return;
    if (e.target.closest('a, button')) return;
    const p = toLocal(e);
    ring = { x: p[0], y: p[1], t: performance.now() };
    wake();
  });

  layout();
  draw(performance.now());
  wake();

  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(() => {
      layout();
      wake();
    });
    ro.observe(root);
  }

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      visible = entries[0] ? entries[0].isIntersecting : true;
      if (visible) wake();
    });
    io.observe(root);
  }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      layout();
      wake();
    });
  }
});
