import type { APIRoute } from 'astro';
import { langs, pfad, type Lang } from '../content/texte';
import { slugs, wege } from '../content/seiten';
import { beitraege } from '../lib/gedanken';
export const GET: APIRoute = async ({ site }) => {
  const u = (p: string) => new URL(p, site).href;
  const gruppen: Record<Lang, string>[] = [
    pfad,
    wege('arbeit'),
    wege('projekte'),
    ...slugs.map((s) => wege('projekte', s)),
    wege('gedanken'),
    ...(await beitraege('de')).map((b) => wege('gedanken', b.slug)),
  ];
  const teile = gruppen.flatMap((g) =>
    langs.map(
      (l) =>
        `<url><loc>${u(g[l])}</loc>${langs.map((x) => `<xhtml:link rel="alternate" hreflang="${x}" href="${u(g[x])}"/>`).join('')}<xhtml:link rel="alternate" hreflang="x-default" href="${u(g.de)}"/>${g === pfad || g.de === wege('arbeit').de ? `<image:image><image:loc>${u('/bilder/yusef-bach.jpg')}</image:loc></image:image>` : ''}</url>`,
    ),
  );
  for (const p of ['/impressum/', '/datenschutz/']) teile.push(`<url><loc>${u(p)}</loc></url>`);
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${teile.join('\n')}\n</urlset>\n`,
    { headers: { 'content-type': 'application/xml; charset=utf-8' } },
  );
};
