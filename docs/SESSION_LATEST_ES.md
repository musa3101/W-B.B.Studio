# Resumen de la última sesión — 12/12/2026

**Proyecto:** Web de **Blessed Barber Studio** (barbería de Gustavo, Palma de Mallorca), hecha con **Astro** (web estática).
**Carpeta:** `/Users/musa/Documents/W-B.B.Studio` → esta es la carpeta **oficial y de producción**.
**Repositorio:** https://github.com/musa3101/W-B.B.Studio (`main` = producción, `dev` = trabajo diario).
**Hosting:** Cloudflare Pages conectado a `main` (build `npm run build`, salida `dist/`).

> [!NOTE]
> La carpeta `/Users/musa/Documents/w-Bleeseed-new` es el **boceto antiguo** (HTML estático). Se queda solo como archivo: **no se toca ni se borra**. Todo el trabajo nuevo se hace aquí.

---

## Cómo está organizado
- `src/pages/index.astro` → portada (`/`).
- `src/pages/*.astro` → 8 páginas con URLs limpias (sin `/secciones/`): `/equipo`, `/precios`, `/galeria`, `/reservar`, `/app`, `/aviso-legal`, `/privacidad`, `/cookies` (con `public/_redirects` 301 desde `/secciones/*`).
- `src/data/` + `src/lib/content.ts` → contratos de datos tipados (`galeria-1`, `galeria-2`, `galeria-3`, `precios`, `equipo`, `negocio`) preparados para conectar el futuro backend de Next Tool sin tocar las páginas.
- `public/assets/` → CSS, JS, fuentes locales, imágenes, vídeos y favicons (copiados tal cual del boceto).
- Los `<script>` y `<style>` llevan `is:inline` para que Astro no los toque (el comportamiento es idéntico al boceto).
- Si cambias un CSS/JS, sube su versión `?v=...` en las páginas para que Safari no use la copia antigua.

## Qué se hizo hoy
1. Migración 1:1 del boceto a Astro, sin cambiar el diseño (Móvil, iPad y Ordenador están cerrados y aprobados).
2. Arreglados los enlaces `.html` → rutas limpias `/secciones/...`, las rutas relativas de imágenes/favicons y `galeria3-data.js`.
3. **Arreglado el gesto de deslizar atrás en iPhone Safari** (`public/assets/js/nav-memory.js`, versión `?v=20261212astro3`): ahora vuelve al punto exacto de la portada (p. ej. *Nuestro trabajo*).
4. Auditoría completa (28 comprobaciones): 0 errores, 0 desbordamientos, 0 imágenes rotas, carga muy rápida.
5. Git iniciado, `dev` y `main` subidas a GitHub (`5f45393`).

## Qué queda pendiente
- **Datos fiscales** (`[Pendiente: NIF]` y `[Pendiente: Razón social]`) en `aviso-legal`, `privacidad` e `i18n/{es,en}.js` → Gustavo los pasará.
- **Dominio propio** (lunes): añadirlo en Cloudflare → *Custom domains*, y actualizar `canonical`/`og:url` (ahora apuntan a `blessedstudio.pages.dev`).
- Opcional: convertir `barbero-corte-precios.png` (494 KB) y `barbero-corte-reserva.jpg` (335 KB) a `.webp`.
- Descartado por ahora: logo 3D y bio/especialidades de Gustavo (se añadirán si él las pasa).

## Recomendado para la próxima sesión
1. Comprobar la web publicada en Cloudflare (y el gesto atrás en iPhone).
2. Conectar el dominio y actualizar `canonical`/`og:url`.
3. Poner los datos fiscales cuando lleguen.

## Comandos útiles
- `npm run dev -- --host` → servidor de desarrollo (se actualiza solo).
- `npm run build && npm run preview -- --host` → igual que Cloudflare (mejor para probar en iPhone).
