# ROADMAP — Blessed Barber Studio (`W-B.B.Studio`, Astro) · Progreso: ~99,5 %

## Completado
- [x] Diseño completo y aprobado en Móvil, iPad y Ordenador (`11` páginas estáticas en Astro).
- [x] Migración a Astro en carpeta independiente (`W-B.B.Studio`) y repo GitHub (`musa3101/W-B.B.Studio`).
- [x] URLs limpias sin `/secciones/` + redirecciones `301` (`public/_redirects`).
- [x] Capa de datos tipada en `src/data/` + `src/lib/content.ts` lista para Next Tool.
- [x] Traducción 100 % en **ES / EN / DE** (`421` claves en paridad) verificada en Chrome real.
- [x] Hero SEO (`Barbería en Palma de Mallorca` en Clash Grotesk local) + cinta roja (`4 MIN DE PLAZA DE ESPAÑA`, `CORTES DESDE 14 €`).
- [x] Flujo exclusivo QR / Linktree de Gustavo (`/equipo/gustavo` + `/equipo/gustavo/reservar` en 1 toque a Setmore y Booksy) + botón Linktree en `/equipo`.
- [x] Sistema de 5 loadings *Weight Sweep Preloader* (`01-inicio` `6,5 s`; `02`–`05` y mini loading QR Gustavo `~3,3 s`) con fuentes locales sin parpadeo, recarga inteligente y vídeo Hero sincronizado en `0:00`.
- [x] Campaña navideña diciembre 2026: **2 flyers promocionales (`ES / EN / DE`)** a los 3 s en `#sobre-nosotros` con bloqueo de scroll de fondo y auto-cierre el `1/1/2027` + **gorro de Navidad** en los `11` footers (`15 nov – 15 ene`) + nieve estacional.
- [x] Auditoría completa (Funcional E2E, Responsive 55 pruebas, Lighthouse + Modern Web Guidance y Seguridad) + mejoras **P0** desplegadas (`8a82e38`).
- [x] **Proyecto vendido** en reunión con el cliente (15/12/2026).
- [x] **Datos fiscales de autónomo y textos legales (`ES / EN / DE`)** + mejoras de auditoría Media/Baja (`comico-400` preload, `hero-bn.webm`, `poster` WebP en «Sobre nosotros», `h3->h2`, `inert` en `/reservar/`, email `360px`, `SERVICIOS` móvil, `public/_headers`) desplegadas en `main` (`7c22ac3`).
- [x] **Actualización de equipo (`25/12/2026`):** reemplazo de Deiby por **Teo Peñaloza** (placeholder `TP`, Instagram `PRÓXIMAMENTE`, Setmore propio, 5 especialidades animadas) y bloque **LayeredText** añadido a **Gustavo Quiñónez** en `ES / EN / DE`, desplegado en `main` (`ebde140`).

## Próximos pasos
- [ ] **Teo Peñaloza:** añadir su foto real (AVIF/WebP) y activar su enlace de Instagram cuando los envíe.
- [ ] **Al comprar el dominio:** Conectar dominio `.com` definitivo + migrar a **GitHub Pages 24/7** (anti-bloqueos LaLiga, Cloudflare en Solo DNS / Nube Gris, `public/CNAME`, `.github/workflows/deploy.yml`, `astro.config.mjs` y `src/data/negocio.ts`) + actualizar `canonical`/`og:url`/JSON-LD en las `11` páginas.
- [ ] Micro-ajustes opcionales de accesibilidad Lighthouse (contraste del preloader y `aria-label` del selector de idioma y CTAs de Gustavo).
- [ ] Integración futura con backend de **Next Tool** en `src/lib/content.ts`.
