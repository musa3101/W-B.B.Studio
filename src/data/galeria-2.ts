export interface GaleriaTrabajoItem {
  id: string;
  gallerySlug: 'galeria-2' | 'galeria-3';
  order: number;
  type: 'image' | 'video';
  title: string;
  src: string;
  fullSrc: string;
  alt: string;
}

/**
 * Galería 2 — Sección "Nuestro trabajo" en portada.
 * Preparado para gestión remota desde Next Tool / backend.
 */
export const GALERIA_2: GaleriaTrabajoItem[] = [
  {
    id: 'gal2-01',
    gallerySlug: 'galeria-2',
    order: 1,
    type: 'image',
    title: 'Fade al 0 Moderno',
    src: '/assets/img/opt/blessed/trabajo-01-900w.webp',
    fullSrc: '/assets/img/opt/blessed/trabajo-01-1400w.webp',
    alt: 'Corte fade al 0 moderno en Blessed Barber Studio, Palma de Mallorca',
  },
  {
    id: 'gal2-02',
    gallerySlug: 'galeria-2',
    order: 2,
    type: 'image',
    title: 'Corte + Barba',
    src: '/assets/img/opt/blessed/trabajo-02-900w.webp',
    fullSrc: '/assets/img/opt/blessed/trabajo-02-1400w.webp',
    alt: 'Corte completo y arreglo de barba en Blessed Barber Studio',
  },
  {
    id: 'gal2-03',
    gallerySlug: 'galeria-2',
    order: 3,
    type: 'image',
    title: 'Degradado Limpio',
    src: '/assets/img/opt/blessed/trabajo-03-900w.webp',
    fullSrc: '/assets/img/opt/blessed/trabajo-03-1400w.webp',
    alt: 'Degradado limpio con transiciones suaves en Blessed Barber Studio',
  },
  {
    id: 'gal2-04',
    gallerySlug: 'galeria-2',
    order: 4,
    type: 'image',
    title: 'Perfilado y Cejas',
    src: '/assets/img/opt/blessed/trabajo-04-900w.webp',
    fullSrc: '/assets/img/opt/blessed/trabajo-04-1400w.webp',
    alt: 'Perfilado de contorno y cejas en Blessed Barber Studio',
  },
  {
    id: 'gal2-05',
    gallerySlug: 'galeria-2',
    order: 5,
    type: 'image',
    title: 'Corte + Textura',
    src: '/assets/img/opt/blessed/trabajo-05-900w.webp',
    fullSrc: '/assets/img/opt/blessed/trabajo-05-1400w.webp',
    alt: 'Corte con textura superior y degradado en Blessed Barber Studio',
  },
];
