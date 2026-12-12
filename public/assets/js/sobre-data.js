/**
 * Contrato de datos local para "Sobre nosotros" (Galería 1 + Equipo de 2 barberos).
 * Blessed Barber Studio · Palma de Mallorca
 */

export const GALERIA_1 = [
  {
    id: 'gal1-01',
    gallerySlug: 'galeria-1',
    order: 1,
    isPlaceholder: false,
    src: './assets/img/opt/blessed/trabajo-01-900w.webp',
    srcsetAvif:
      './assets/img/opt/blessed/trabajo-01-480w.avif 480w, ./assets/img/opt/blessed/trabajo-01-900w.avif 900w, ./assets/img/opt/blessed/trabajo-01-1400w.avif 1400w',
    srcsetWebp:
      './assets/img/opt/blessed/trabajo-01-480w.webp 480w, ./assets/img/opt/blessed/trabajo-01-900w.webp 900w, ./assets/img/opt/blessed/trabajo-01-1400w.webp 1400w',
    alt: 'Corte fade al 0 moderno en Blessed Barber Studio, Palma de Mallorca',
  },
  {
    id: 'gal1-02',
    gallerySlug: 'galeria-1',
    order: 2,
    isPlaceholder: false,
    src: './assets/img/opt/blessed/trabajo-02-900w.webp',
    srcsetAvif:
      './assets/img/opt/blessed/trabajo-02-480w.avif 480w, ./assets/img/opt/blessed/trabajo-02-900w.avif 900w, ./assets/img/opt/blessed/trabajo-02-1400w.avif 1400w',
    srcsetWebp:
      './assets/img/opt/blessed/trabajo-02-480w.webp 480w, ./assets/img/opt/blessed/trabajo-02-900w.webp 900w, ./assets/img/opt/blessed/trabajo-02-1400w.webp 1400w',
    alt: 'Corte completo y arreglo de barba en Blessed Barber Studio',
  },
  {
    id: 'gal1-03',
    gallerySlug: 'galeria-1',
    order: 3,
    isPlaceholder: false,
    src: './assets/img/opt/blessed/trabajo-03-900w.webp',
    srcsetAvif:
      './assets/img/opt/blessed/trabajo-03-480w.avif 480w, ./assets/img/opt/blessed/trabajo-03-900w.avif 900w, ./assets/img/opt/blessed/trabajo-03-1400w.avif 1400w',
    srcsetWebp:
      './assets/img/opt/blessed/trabajo-03-480w.webp 480w, ./assets/img/opt/blessed/trabajo-03-900w.webp 900w, ./assets/img/opt/blessed/trabajo-03-1400w.webp 1400w',
    alt: 'Degradado limpio y perfilado en Blessed Barber Studio',
  },
  {
    id: 'gal1-04',
    gallerySlug: 'galeria-1',
    order: 4,
    isPlaceholder: false,
    src: './assets/img/opt/blessed/trabajo-04-900w.webp',
    srcsetAvif:
      './assets/img/opt/blessed/trabajo-04-480w.avif 480w, ./assets/img/opt/blessed/trabajo-04-900w.avif 900w, ./assets/img/opt/blessed/trabajo-04-1400w.avif 1400w',
    srcsetWebp:
      './assets/img/opt/blessed/trabajo-04-480w.webp 480w, ./assets/img/opt/blessed/trabajo-04-900w.webp 900w, ./assets/img/opt/blessed/trabajo-04-1400w.webp 1400w',
    alt: 'Corte texturizado y degradado en Blessed Barber Studio',
  },
  {
    id: 'gal1-05',
    gallerySlug: 'galeria-1',
    order: 5,
    isPlaceholder: false,
    src: './assets/img/opt/blessed/trabajo-05-900w.webp',
    srcsetAvif:
      './assets/img/opt/blessed/trabajo-05-480w.avif 480w, ./assets/img/opt/blessed/trabajo-05-900w.avif 900w, ./assets/img/opt/blessed/trabajo-05-1400w.avif 1400w',
    srcsetWebp:
      './assets/img/opt/blessed/trabajo-05-480w.webp 480w, ./assets/img/opt/blessed/trabajo-05-900w.webp 900w, ./assets/img/opt/blessed/trabajo-05-1400w.webp 1400w',
    alt: 'Acabado profesional en Blessed Barber Studio, Palma',
  },
];

export const EQUIPO = [
  {
    id: 'barbero-01',
    name: 'Gustavo Quiñónez',
    fullName: 'Gustavo Coyo Quiñónez',
    role: 'Dueño y Barbero',
    instagram: 'https://www.instagram.com/gus_barbr04',
    bookingUrl: 'https://blessedbarberpalma.setmore.com/team/30359d69-58ee-4105-a3a2-b28deb2cb682',
    bio: 'Al frente de Blessed Barber Studio en Palma. Especialista en degradados al cero modernos, corte a tijera, barba y trabajos de coloración.',
    photo: {
      src: './assets/img/opt/blessed/gus-900w.webp',
      srcsetAvif:
        './assets/img/opt/blessed/gus-480w.avif 480w, ./assets/img/opt/blessed/gus-900w.avif 900w',
      srcsetWebp:
        './assets/img/opt/blessed/gus-480w.webp 480w, ./assets/img/opt/blessed/gus-900w.webp 900w',
      alt: 'Retrato de Gustavo Quiñónez, dueño y barbero de Blessed Barber Studio',
    },
    isPlaceholder: false,
  },
  {
    id: 'barbero-02',
    name: 'Deiby Gómez',
    fullName: 'Deiby Gómez',
    role: 'Barbero',
    instagram: 'https://www.instagram.com/deiby_gomez_23',
    bookingUrl: 'https://blessedbarberpalma.setmore.com/team/dScUTz2WI0rnIGGHDjkTJr5L9fe6Ahhl',
    bio: 'Especializado en degradados limpios, perfilado de cejas y barba, y cortes modernos adaptados a cada estilo.',
    photo: {
      src: './assets/img/opt/blessed/deiby-900w.webp',
      srcsetAvif:
        './assets/img/opt/blessed/deiby-480w.avif 480w, ./assets/img/opt/blessed/deiby-900w.avif 900w',
      srcsetWebp:
        './assets/img/opt/blessed/deiby-480w.webp 480w, ./assets/img/opt/blessed/deiby-900w.webp 900w',
      alt: 'Retrato de Deiby Gómez, barbero de Blessed Barber Studio',
    },
    isPlaceholder: false,
  },
];
