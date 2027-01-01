// Alle Scroll- und Zeigerbewegungen. Eine Schleife, nur transform/opacity, keine Bibliothek.
const ruhig = matchMedia('(prefers-reduced-motion: reduce)');
const $ = <T extends HTMLElement>(q: string) => document.querySelector<T>(q);
const klemme = (v: number) => Math.min(1, Math.max(0, v));

const hero = $('.hero'),
  buehne = $('[data-buehne]'),
  pin = $('.pin'),
  laut = $('[data-laut]');
const saetze = [...document.querySelectorAll('.saetze li')],
  punkte = [...document.querySelectorAll('.punkte i')];
const worte = laut ? [...laut.querySelectorAll('span')] : [];
const karten = [...document.querySelectorAll<HTMLElement>('.projekt')];
let schritt = -1,
  geplant = false;

function zeichne() {
  geplant = false;
  const h = innerHeight;
  if (hero && !ruhig.matches && scrollY < h * 1.2) hero.style.setProperty('--s', klemme(scrollY / h).toFixed(3));
  if (buehne && pin) {
    const r = buehne.getBoundingClientRect(),
      n = saetze.length;
    pin.classList.toggle('fern', r.bottom < 0 || r.top > h);
    const s = Math.min(n - 1, Math.floor(klemme(-r.top / (r.height - h)) * n));
    if (s !== schritt) {
      schritt = s;
      pin.dataset.schritt = String(s);
      saetze.forEach((e, i) => {
        e.classList.toggle('an', i === s);
        e.classList.toggle('vorbei', i < s);
      });
      punkte.forEach((e, i) => e.classList.toggle('an', i <= s));
      pin.querySelector('.haupt .robo')?.classList.toggle('froh', s === n - 1);
    }
  }
  if (laut) {
    const r = laut.getBoundingClientRect();
    if (r.top < h && r.bottom > 0) {
      const k = klemme((h * 0.82 - r.top) / (r.height + h * 0.3)) * worte.length;
      worte.forEach((w, i) => w.classList.toggle('an', i < k));
    }
  }
  if (!ruhig.matches)
    karten.forEach((k, i) => {
      const n = karten[i + 1];
      if (!n) return;
      const a = k.getBoundingClientRect(),
        b = n.getBoundingClientRect();
      k.style.setProperty('--tief', klemme(1 - (b.top - a.top) / a.height).toFixed(3));
    });
}
const plane = () => {
  if (!geplant) {
    geplant = true;
    requestAnimationFrame(zeichne);
  }
};
addEventListener('scroll', plane, { passive: true });
addEventListener('resize', plane);
zeichne();

const io = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('da');
        io.unobserve(e.target);
      }
    }),
  { rootMargin: '0px 0px -12% 0px' },
);
document.querySelectorAll('.auf').forEach((e) => io.observe(e));

// Augen folgen dem Zeiger
if (matchMedia('(pointer: fine)').matches && !ruhig.matches) {
  const robos = [...document.querySelectorAll<SVGElement>('.robo')];
  let warte = false;
  addEventListener(
    'pointermove',
    (e) => {
      if (warte) return;
      warte = true;
      requestAnimationFrame(() => {
        warte = false;
        robos.forEach((r) => {
          const b = r.getBoundingClientRect();
          if (!b.width) return;
          const x = e.clientX - b.left - b.width / 2,
            y = e.clientY - b.top - b.height / 2,
            l = Math.hypot(x, y) || 1,
            k = Math.min(1, l / 160);
          r.style.setProperty('--ex', `${((x / l) * 5 * k).toFixed(1)}px`);
          r.style.setProperty('--ey', `${((y / l) * 4 * k).toFixed(1)}px`);
        });
        if (hero && scrollY < innerHeight) {
          hero.style.setProperty('--mx', (e.clientX / innerWidth - 0.5).toFixed(3));
        }
      });
    },
    { passive: true },
  );
}

export {};
