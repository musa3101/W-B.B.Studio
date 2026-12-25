# Resumen de la última sesión — 19–20/12/2026 (Planificación de dominio propio y migración a GitHub Pages)

**Proyecto:** Web oficial de **Blessed Barber Studio** (barbería de Gustavo, Palma de Mallorca), hecha con **Astro** (web estática, `11` páginas).
**Carpeta oficial:** `/Users/musa/Documents/W-B.B.Studio` (rama `dev` para trabajo, `main` para producción).
**Repositorio GitHub:** https://github.com/musa3101/W-B.B.Studio
**Hosting actual:** Cloudflare Pages (`https://bbstudio-y35.pages.dev/` — pendiente migrar a **GitHub Pages 24/7** al conectar el dominio propio).

---

## Qué se ha hecho hoy (19–20/12/2026)
1. **Planificación de migración a dominio propio (`.com`) + GitHub Pages 24/7:**
   - Revisión del estado actual de configuración (`astro.config.mjs`, `src/data/negocio.ts`, URLs hardcodeadas en `src/pages/equipo/gustavo.astro` y `src/pages/equipo/gustavo/reservar.astro`, ausencia aún de `public/CNAME` y `.github/workflows/deploy.yml`).
   - Confirmación técnica de que comprar el `.com` manteniendo Cloudflare Pages o el proxy de Cloudflare (nube naranja) seguiría sufriendo los bloqueos de LaLiga en días de partido; es necesario alojar en **GitHub Pages** y usar Cloudflare solo como DNS en **Solo DNS (nube gris)**.
   - Comparativa de registradores para el `.com` sin permanencias ni subidas trampa (Cloudflare Registrar ~$11,17/año directo, Spaceship ~$9,48 alta / ~$10,68 renovación, Porkbun ~$11,81/año).
2. **Sin cambios de código:** se pospone la preparación de archivos de GitHub Pages hasta comprar el dominio definitivo.

### Mini-merges a producción (`main`) realizados en esta sesión
- Ninguno en esta sesión (último mini-merge en producción: `16/12/2026` · `7c22ac3` / `docs: 16/12`).

---

## Archivos modificados hoy
- **Documentación:** `docs/SESSION_LATEST_ES.md`, `docs/ROADMAP.md`
- **Código:** ninguno (sesión de planificación).

## Problemas solucionados
- Aclarada la estrategia definitiva para evitar bloqueos de LaLiga al comprar el dominio `.com` y la mejor opción de registrador antes de la compra.

## Qué queda pendiente
- **Comprar dominio propio definitivo** (ej. `blessedbarberstudio12.com`) + **Migración a GitHub Pages 24/7** (Cloudflare en Solo DNS / Nube Gris, `public/CNAME`, `.github/workflows/deploy.yml`, `site` en `astro.config.mjs`, actualizar `src/data/negocio.ts`, `canonical`, `og:url` y JSON-LD).
- **Detalles menores opcionales:** revisar en Lighthouse los últimos micro-ajustes de accesibilidad (contraste del preloader y `aria-label` del selector de idioma y CTAs de Gustavo) y comprobar en móvil en producción los `poster` de «Sobre nosotros».
- **Futuro:** conectar el backend de **Next Tool** en `src/lib/content.ts`.

## Recomendado para la próxima sesión
1. Una vez comprado el **dominio `.com` definitivo**, crear `public/CNAME` y `.github/workflows/deploy.yml`, actualizar `astro.config.mjs` y `src/data/negocio.ts` (más las URLs de `gustavo.astro` y `reservar.astro`) y activar **GitHub Pages** con DNS en **Solo DNS (nube gris)**.
2. Comprobar en móvil en producción los `poster` de «Sobre nosotros» y, si procede, aplicar los micro-ajustes opcionales de accesibilidad Lighthouse.
