export interface ServicioPrecio {
  id: string;
  numero: string;
  popular: boolean;
  nombre: string;
  precio: string;
  duracion: string;
  descripcion: string;
}

/**
 * Lista oficial de servicios y tarifas (/precios).
 * Preparado para gestión remota desde Next Tool / backend.
 */
export const PRECIOS: ServicioPrecio[] = [
  {
    id: 'corte-normal',
    numero: '01',
    popular: true,
    nombre: 'Corte Normal',
    precio: '14 €',
    duracion: '35 min',
    descripcion: 'Degradado super candela + corte a tijera.',
  },
  {
    id: 'corte-cejas',
    numero: '02',
    popular: true,
    nombre: 'Corte + Cejas',
    precio: '15 €',
    duracion: '40 min',
    descripcion: 'Degradado bien afeitado + perfilado de cejas.',
  },
  {
    id: 'corte-barba',
    numero: '03',
    popular: true,
    nombre: 'Corte + Barba',
    precio: '18 €',
    duracion: '50 min',
    descripcion: 'El combo de siempre. Corte completo + arreglo de barba.',
  },
  {
    id: 'corte-barba-cejas',
    numero: '04',
    popular: false,
    nombre: 'Corte + Barba + Cejas',
    precio: '20 €',
    duracion: '50 min',
    descripcion: 'El pack completo.',
  },
  {
    id: 'corte-nino',
    numero: '05',
    popular: false,
    nombre: 'Corte Niño',
    precio: 'desde 12 €',
    duracion: '30 min',
    descripcion: 'Para los pequeños. Hasta los 10 años.',
  },
  {
    id: 'barba-moderna',
    numero: '06',
    popular: false,
    nombre: 'Barba Moderna',
    precio: '8 €',
    duracion: '20 min',
    descripcion: 'Degradado de barba con perfilado.',
  },
  {
    id: 'cejas',
    numero: '07',
    popular: false,
    nombre: 'Cejas',
    precio: '3 €',
    duracion: '5 min',
    descripcion: 'Perfilado y definición de cejas.',
  },
  {
    id: 'mechas-rubias',
    numero: '08',
    popular: false,
    nombre: 'Mechas Rubias',
    precio: '30 €',
    duracion: '50 min',
    descripcion: 'Mechas con acabado natural.',
  },
  {
    id: 'mechas-tinte',
    numero: '09',
    popular: false,
    nombre: 'Mechas + Tinte',
    precio: '35 €',
    duracion: '1 h',
    descripcion: 'Mechas estructuradas tirando al blanco.',
  },
  {
    id: 'decoloracion-corte',
    numero: '10',
    popular: false,
    nombre: 'Decoloración + Corte',
    precio: '50 €',
    duracion: '1 h',
    descripcion: 'Decoloración completa + corte.',
  },
];
