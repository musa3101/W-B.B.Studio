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
    especialidades: [
      'Cortes de pelo',
      'Coloración y tintes',
      'Diseño de cejas',
      'Permanente y ondulado',
      'Asesoría de corte y estilo',
    ],
    reservarUrl: '/reservar',
  },
  {
    id: 'teo-penaloza',
    order: 2,
    nombre: 'Teo Peñaloza',
    rol: 'Barbero',
    foto: '',
    bio: 'Teo Peñaloza domina el corte clásico y el corte de mujer, y es especialista en color: tintes, mechas y reflejos, además de permanentes, siempre con un acabado natural y cuidado.',
    especialidades: [
      'Corte clásico',
      'Corte de mujer',
      'Mechas y reflejos',
      'Coloración y tintes',
      'Permanente',
    ],
    instagram: 'https://www.instagram.com/teo_barber.shop.7',
    reservarUrl: '/reservar',
  },
];
