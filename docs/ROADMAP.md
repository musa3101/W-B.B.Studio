# ROADMAP — Blessed Barber Studio (`W-B.B.Studio`, Astro) · Progreso: ~99 %

## Completado
- [x] Diseño completo y aprobado en Móvil, iPad y Ordenador (`11` páginas estáticas en Astro).
- [x] Migración a Astro en carpeta independiente (`W-B.B.Studio`) y repo GitHub (`musa3101/W-B.B.Studio`).
- [x] URLs limpias sin `/secciones/` + redirecciones `301` (`public/_redirects`).
- [x] Capa de datos tipada en `src/data/` + `src/lib/content.ts` lista para Next Tool.
- [x] Traducción 100 % en **ES / EN / DE** (`416+` claves en paridad) verificada en Chrome real.
- [x] Hero SEO (`Barbería en Palma de Mallorca` en Clash Grotesk local) + cinta roja (`4 MIN DE PLAZA DE ESPAÑA`, `CORTES DESDE 14 €`).
- [x] Flujo exclusivo QR / Linktree de Gustavo (`/equipo/gustavo` + `/equipo/gustavo/reservar` en 1 toque a Setmore y Booksy) + botón Linktree en `/equipo`.
- [x] Sistema de 5 loadings *Weight Sweep Preloader* (`01-inicio` `6,5 s`; `02`–`05` y mini loading QR Gustavo `~3,3 s`) con fuentes locales sin parpadeo, recarga inteligente y vídeo Hero sincronizado en `0:00`.
- [x] Campaña navideña diciembre 2026: **2 flyers promocionales (`ES / EN / DE`)** a los 3 s en `#sobre-nosotros` con bloqueo de scroll de fondo y auto-cierre el `1/1/2027` + **gorro de Navidad** en los `11` footers (`15 nov – 15 ene`) + nieve estacional.
- [x] Auditoría completa (Funcional E2E, Responsive 55 pruebas, Lighthouse + Modern Web Guidance y Seguridad) + mejoras **P0** desplegadas (`8a82e38`).
- [x] **Proyecto vendido** en reunión con el cliente (15/12/2026).

## Próximos pasos
- [ ] **Hoy (últimos retoques + producción):** pulir detalles finales solicitados por el cliente y subir a `main`.
- [ ] Conectar dominio propio + migrar a **GitHub Pages 24/7** (anti-bloqueos LaLiga, Cloudflare en Solo DNS / Nube Gris) + actualizar `canonical`/`og:url`/JSON-LD y textos legales en las `11` páginas.
- [ ] Añadir datos fiscales (NIF y razón social) cuando los pase Gustavo.
- [ ] Revisar mejoras opcionales de Prioridad Media/Baja (`public/_headers`, email `360px`, `SERVICIOS` en `/precios/` móvil, accesibilidad Lighthouse y `hidden` en acordeón `/reservar/`).
- [ ] Integración futura con backend de **Next Tool** en `src/lib/content.ts`.
