# ROADMAP — Blessed Barber Studio (`W-B.B.Studio`, Astro) · Progreso: ~98 %

## Completado
- [x] Diseño completo y aprobado en Móvil, iPad y Ordenador.
- [x] Migración a Astro en carpeta independiente (`W-B.B.Studio`) y repo GitHub (`musa3101/W-B.B.Studio`).
- [x] URLs limpias sin `/secciones/` + redirecciones `301` (`public/_redirects`).
- [x] Capa de datos tipada en `src/data/` + `src/lib/content.ts` lista para Next Tool.
- [x] Nuevos botones de acción (`action-button.css`) y volver atrás (`back-button.css`) full responsive.
- [x] Menú StaggeredMenu pulido (rojo `#E1061B`, `1.`–`4.` delante, sin velo azul al cerrar).
- [x] Safari iOS: gesto atrás y recarga en sección sin saltos (`nav-memory.js`).
- [x] Mapa optimizado (`preconnect` + `loading="eager"`) y Lighthouse `97/100` Móvil · `99/100` Ordenador.

## Próximos pasos
- [ ] Conectar dominio propio el lunes y actualizar `canonical`/`og:url`.
- [ ] Añadir datos fiscales (NIF y razón social) cuando los pase Gustavo.
- [ ] Integración futura con backend de **Next Tool** en `src/lib/content.ts` (y bio/especialidades de Gustavo si las pasa).
