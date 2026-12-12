export interface Galeria1Item {
  id: string;
  gallerySlug: 'galeria-1';
  order: number;
  type: 'image' | 'video';
  src: string;
  fullSrc: string;
  title: string;
  category: string;
  alt: string;
}

/**
 * Galería 1 — Carrusel "Sobre nosotros" (portada).
 * Preparado para gestión remota desde Next Tool / backend.
 */
export const GALERIA_1: Galeria1Item[] = [
  {
    id: 'gal1-01',
    gallerySlug: 'galeria-1',
    order: 1,
    type: 'image',
    src: '/assets/img/opt/blessed/sobre-nosotros-01-general.webp',
    fullSrc: '/assets/img/opt/blessed/sobre-nosotros-01-general.webp',
    title: 'Vista general · Blessed Barber Studio',
    category: 'Estudio',
    alt: 'Vista general del interior de Blessed Barber Studio en Palma de Mallorca',
  },
  {
    id: 'gal1-02',
    gallerySlug: 'galeria-1',
    order: 2,
    type: 'video',
    src: '/assets/video/sobre-nosotros/sobre-nosotros-02-clip-recorrido.mp4',
    fullSrc: '/assets/video/sobre-nosotros/sobre-nosotros-02-clip-recorrido.mp4',
    title: 'Recorrido por el estudio · Blessed Barber Studio',
    category: 'Estudio',
    alt: 'Clip recorrido por el interior de Blessed Barber Studio',
  },
  {
    id: 'gal1-03',
    gallerySlug: 'galeria-1',
    order: 3,
    type: 'image',
    src: '/assets/img/opt/blessed/sobre-nosotros-03-sillon-mural.webp',
    fullSrc: '/assets/img/opt/blessed/sobre-nosotros-03-sillon-mural.webp',
    title: 'Sillón y mural · Blessed Barber Studio',
    category: 'Estudio',
    alt: 'Sillón de barbería frente al mural principal de Blessed Barber Studio',
  },
  {
    id: 'gal1-04',
    gallerySlug: 'galeria-1',
    order: 4,
    type: 'image',
    src: '/assets/img/opt/blessed/sobre-nosotros-04-mostrador.webp',
    fullSrc: '/assets/img/opt/blessed/sobre-nosotros-04-mostrador.webp',
    title: 'Mostrador · Blessed Barber Studio',
    category: 'Estudio',
    alt: 'Mostrador y recepción de Blessed Barber Studio',
  },
  {
    id: 'gal1-05',
    gallerySlug: 'galeria-1',
    order: 5,
    type: 'video',
    src: '/assets/video/sobre-nosotros/sobre-nosotros-05-clip-mostrador.mp4',
    fullSrc: '/assets/video/sobre-nosotros/sobre-nosotros-05-clip-mostrador.mp4',
    title: 'Ambiente en el estudio · Blessed Barber Studio',
    category: 'Estudio',
    alt: 'Clip ambiente y mostrador de Blessed Barber Studio',
  },
  {
    id: 'gal1-06',
    gallerySlug: 'galeria-1',
    order: 6,
    type: 'image',
    src: '/assets/img/opt/blessed/sobre-nosotros-06-futbolin.webp',
    fullSrc: '/assets/img/opt/blessed/sobre-nosotros-06-futbolin.webp',
    title: 'Zona de espera y futbolín · Blessed Barber Studio',
    category: 'Estudio',
    alt: 'Zona de espera con futbolín en Blessed Barber Studio',
  },
  {
    id: 'gal1-07',
    gallerySlug: 'galeria-1',
    order: 7,
    type: 'image',
    src: '/assets/img/opt/blessed/trabajo-01-900w.webp',
    fullSrc: '/assets/img/opt/blessed/trabajo-01-1400w.webp',
    title: 'Gustavo en sesión · Blessed Barber Studio',
    category: 'Estudio',
    alt: 'Gustavo trabajando en Blessed Barber Studio',
  },
];
