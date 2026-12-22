import { getCollection, type CollectionEntry } from 'astro:content';

export type Poem = CollectionEntry<'poems'>;

/**
 * Poemas publicados: los que ya tienen fecha de hoy o anterior.
 * Los poemas con fecha futura quedan ocultos hasta que llegue su día
 * (el sitio se reconstruye a diario con un cron).
 */
export async function getPublishedPoems(): Promise<Poem[]> {
  const now = new Date();
  const poems = await getCollection('poems', ({ data }) => data.date <= now);
  return poems.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('es-ES', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

/** Convierte una etiqueta en un slug seguro para la URL: "Día gris" -> "dia-gris". */
export function slugifyTag(tag: string): string {
  return tag
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}
