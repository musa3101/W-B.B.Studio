export interface Barbero {
  id: string;
  order: number;
  nombre: string;
  rol: string;
  foto: string;
  bio: string;
  especialidades: string[];
  instagram?: string;
  reservarUrl: string;
}

/**
 * Equipo de barberos (/equipo).
 * Preparado para gestión remota desde Next Tool / backend.
 */
export const EQUIPO: Barbero[] = [
  {
    id: 'gustavo',
    order: 1,
    nombre: 'Gustavo',
    rol: 'Fundador & Master Barber',
    foto: '/assets/img/opt/blessed/gus-900w.webp',
    bio: '',
    especialidades: [],
    reservarUrl: '/reservar',
  },
  {
    id: 'deiby-gomez',
    order: 2,
    nombre: 'Deiby Gómez',
    rol: 'Senior Barber',
    foto: '/assets/img/opt/blessed/deiby-900w.webp?v=20261212a',
    bio: 'Especialista en degradados limpios, asesoría de imagen y acabados al detalle.',
    especialidades: [
      'Fade al 0 / Skin Fade',
      'Corte a tijera y textura',
      'Barba moderna y perfilado',
      'Diseño y perfilado de cejas',
      'Mechas y coloración',
      'Asesoría de estilo',
      'Acabado a navaja',
    ],
    reservarUrl: '/reservar',
  },
];
