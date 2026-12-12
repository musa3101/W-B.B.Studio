export interface DatosNegocio {
  marca: string;
  siglas: string;
  dominio: string;
  direccion: string;
  codigoPostal: string;
  ciudad: string;
  horario: string;
  fiscal: {
    razonSocial: string;
    nif: string;
  };
  rutas: {
    inicio: string;
    equipo: string;
    galeria: string;
    precios: string;
    reservar: string;
    app: string;
    avisoLegal: string;
    privacidad: string;
    cookies: string;
  };
}

/**
 * Datos maestros del negocio y datos fiscales.
 * Cuando Gustavo pase NIF y Razón social (o al conectar el dominio propio el lunes),
 * se actualiza aquí y en el futuro desde Next Tool.
 */
export const NEGOCIO: DatosNegocio = {
  marca: 'Blessed Barber Studio',
  siglas: 'B.B.Studio',
  dominio: 'https://bbstudio-y35.pages.dev',
  direccion: 'Carrer Miquel Marquès, 12',
  codigoPostal: '07005',
  ciudad: 'Palma de Mallorca',
  horario: 'L–S 10:00–20:00',
  fiscal: {
    razonSocial: '[Pendiente: Razón social]',
    nif: '[Pendiente: NIF]',
  },
  rutas: {
    inicio: '/',
    equipo: '/equipo',
    galeria: '/galeria',
    precios: '/precios',
    reservar: '/reservar',
    app: '/app',
    avisoLegal: '/aviso-legal',
    privacidad: '/privacidad',
    cookies: '/cookies',
  },
};
