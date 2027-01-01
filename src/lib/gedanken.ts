import { getCollection } from 'astro:content';
import type { Lang } from '../content/texte';
export const beitraege = async (lang: Lang) =>
  (await getCollection('gedanken', (b) => b.id.endsWith(`.${lang}`)))
    .map((b) => ({ ...b, slug: b.id.slice(0, -3) }))
    .sort((a, b) => +b.data.datum - +a.data.datum);
export const datum = (d: Date, l: Lang) =>
  d.toLocaleDateString(l === 'ar' ? 'ar-u-nu-latn' : l === 'en' ? 'en-GB' : 'de-DE', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
