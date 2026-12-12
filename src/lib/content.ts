import { GALERIA_1, type Galeria1Item } from '../data/galeria-1';
import { GALERIA_2, type GaleriaTrabajoItem } from '../data/galeria-2';
import { GALERIA_3 } from '../data/galeria-3';
import { PRECIOS, type ServicioPrecio } from '../data/precios';
import { EQUIPO, type Barbero } from '../data/equipo';
import { NEGOCIO, type DatosNegocio } from '../data/negocio';

/**
 * Puerta única de contenido para Blessed Barber Studio.
 *
 * Hoy lee los contratos locales en `src/data/` (web estática instantánea).
 * Cuando conectes el backend de Next Tool (Supabase / Cloudflare D1 / API),
 * solo sustituyes el cuerpo de estas funciones por `fetch(...)` sin tocar las páginas.
 */
export async function getGaleria1(): Promise<Galeria1Item[]> {
  return GALERIA_1;
}

export async function getGaleria2(): Promise<GaleriaTrabajoItem[]> {
  return GALERIA_2;
}

export async function getGaleria3(): Promise<GaleriaTrabajoItem[]> {
  return GALERIA_3;
}

export async function getPrecios(): Promise<ServicioPrecio[]> {
  return PRECIOS;
}

export async function getEquipo(): Promise<Barbero[]> {
  return EQUIPO;
}

export async function getNegocio(): Promise<DatosNegocio> {
  return NEGOCIO;
}
