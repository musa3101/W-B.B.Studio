# Resumen de la última sesión — 12/12/2026

**Proyecto:** Web oficial de **Blessed Barber Studio** (barbería de Gustavo, Palma de Mallorca), hecha con **Astro** (web estática).
**Carpeta oficial:** `/Users/musa/Documents/W-B.B.Studio` (rama `dev` para trabajo, `main` para producción).
**Repositorio GitHub:** https://github.com/musa3101/W-B.B.Studio
**Hosting:** Cloudflare Pages (`https://bbstudio-y35.pages.dev/` — el lunes se conectará el dominio propio; si en España se quiere evitar cualquier bloqueo de IPs de Cloudflare durante partidos de fútbol, se recomienda Vercel o Netlify con este mismo repo).

> [!NOTE]
> La carpeta `/Users/musa/Documents/w-Bleeseed-new` queda únicamente como **boceto/archivo histórico** y **no se toca ni se borra**. Todo el desarrollo, mantenimiento y futuras mejoras se hacen aquí en **`W-B.B.Studio`**.

---

## Cómo está organizada la carpeta
- `src/pages/` → **9 páginas con URLs limpias (sin `/secciones/`)**:
  - `/` (`index.astro`), `/equipo`, `/galeria`, `/precios`, `/reservar`, `/app`, `/aviso-legal`, `/privacidad`, `/cookies`.
  - Redirecciones automáticas `301` en `public/_redirects` desde `/secciones/*` a `/*`.
- `src/data/` + `src/lib/content.ts` → **Capa de datos preparada para el futuro Backend / Next Tool**:
  - `galeria-1.ts` (carrusel *Sobre nosotros*), `galeria-2.ts` (*Nuestro trabajo*), `galeria-3.ts` (página `/galeria`), `precios.ts`, `equipo.ts` y `negocio.ts` (incluye datos fiscales y dominio).
- `public/assets/` → CSS, JS, fuentes locales (5 activas: `Fraunces`, `Switzer`, `IBM Plex Mono`, `Sentient`, `Cabinet Grotesk`), imágenes, vídeos y favicons.
- `scripts/` → Setup de Musa (`session-start.sh`, `session-end.sh`, `mini-merge.sh`).

---

## Todo lo que se ha hecho hoy en `W-B.B.Studio`
1. **Migración completa 1:1 a Astro:** portada y 8 subpáginas migradas con diseño intacto en Móvil, iPad y Ordenador.
2. **URLs limpias y redirecciones:** eliminada la subcarpeta `/secciones/` de las URLs y añadido `public/_redirects` (`301`).
3. **Capa de datos lista para Next Tool:** creados los 6 contratos en `src/data/*.ts` + puerta única `src/lib/content.ts`, y eliminados los antiguos sin uso (`sobre-data.js`, `trabajo-data.js`).
4. **Botones nuevos adaptados a la paleta Blessed (full responsive):**
   - **Botones de acción (`action-button.css`):** píldora con borde rojo puro (`#E1061B`), flecha azul estudio (`#3B6FD4`) y relleno azul deslizante (incluidos *Reservar cita* en Cita previa y *Blessed App*); en el **Hero** se mantuvo borde blanco sutil para dar prioridad al vídeo B/N.
   - **Botones de volver atrás (`back-button.css`):** sin recuadro rojo, flecha azul `←` animada, texto **`Atrás`** en móvil y **`Volver atrás`** en iPad/ordenador, y color automático según fondo (blanco en oscuro, negro en claro).
5. **Menú móvil / StaggeredMenu (`header.css`):**
   - Icono hamburguesa en rojo puro `#E1061B`.
   - Numeración roja delante de cada sección (`1.` `2.` `3.` `4.`) con mayor aire vertical y subsecciones alineadas.
   - **Corregido el velo azulado** al cerrar el menú (`background: transparent` en `.p7-drawer`).
6. **Navegación y recarga en iOS Safari (`nav-memory.js` + `site.css` + `index.astro`):**
   - Gesto de deslizar atrás desde subpáginas volviendo al punto exacto de la portada.
   - Recarga en cualquier sección sin mini-salto ni flash desde *Inicio*.
7. **Mapa más rápido (`index.astro` + `contacto.css`):** `preconnect` / `dns-prefetch` a Google Maps, `loading="eager"` y fondo oscuro `#1A1919` mientras carga.
8. **Auditoría + Google Lighthouse:**
   - **Móvil:** Performance `97/100` · Accessibility `100/100` · Best Practices `100/100` · SEO `100/100`.
   - **Ordenador:** Performance `99/100` · Accessibility `100/100` · Best Practices `100/100` · SEO `100/100`.

---

## Qué queda pendiente
- **Datos fiscales** (`[Pendiente: NIF]` y `[Pendiente: Razón social]`) en `src/data/negocio.ts`, `aviso-legal.astro`, `privacidad.astro` e `i18n/{es,en}.js`.
- **Dominio propio** (lunes): conectar dominio, actualizar `canonical`/`og:url` y `src/data/negocio.ts`.
- **Futuro:** conectar el backend de **Next Tool** en `src/lib/content.ts` (+ bio/especialidades de Gustavo en `equipo.ts` cuando las pase).

## Recomendado para la próxima sesión
1. Conectar el dominio propio (y valorar Vercel/Netlify si se quiere evitar 100 % el bloqueo de IPs de Cloudflare en España durante partidos).
2. Introducir los datos fiscales definitivos de Gustavo.
