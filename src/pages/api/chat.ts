import type { APIRoute } from 'astro';
import { antworte, erlaubt, MAX_BODY, pruefe } from '../../lib/assistent';
export const prerender = false;

const json = (d: unknown, status = 200) =>
  new Response(JSON.stringify(d), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      'x-content-type-options': 'nosniff',
    },
  });

export const POST: APIRoute = async ({ request, url, clientAddress }) => {
  const herkunft = request.headers.get('origin');
  // Nur Anfragen von der eigenen Seite. Hinter Vercel steht der echte Name in x-forwarded-host.
  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host') ?? url.host;
  if (!herkunft || !URL.canParse(herkunft) || new URL(herkunft).host !== host) return json({ fehler: 'herkunft' }, 403);
  if (!request.headers.get('content-type')?.startsWith('application/json')) return json({ fehler: 'format' }, 415);
  if (Number(request.headers.get('content-length') ?? 0) > MAX_BODY * 4) return json({ fehler: 'zu lang' }, 413);
  if (!erlaubt(clientAddress)) return json({ fehler: 'limit' }, 429);
  const roh = await request.text();
  if (roh.length > MAX_BODY) return json({ fehler: 'zu lang' }, 413);
  let daten: unknown;
  try {
    daten = JSON.parse(roh);
  } catch {
    return json({ fehler: 'format' }, 400);
  }
  const e = pruefe(daten);
  if (!e) return json({ fehler: 'eingabe' }, 400);
  const key = process.env.GEMINI_API_KEY;
  if (!key) return json({ fehler: 'konfiguration' }, 503);
  const a = await antworte(e, key);
  return a ? json({ antwort: a.antwort }) : json({ fehler: 'modell' }, 502);
};
