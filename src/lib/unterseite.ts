// Filme laufen nur, solange man sie sieht. Bei reduzierter Bewegung starten sie erst auf Knopfdruck.
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll<HTMLElement>('[data-film]').forEach((rahmen) => {
  const film = rahmen.querySelector('video')!,
    knopf = rahmen.querySelector('button')!;
  let gewollt = !still;
  const zeige = () => {
    rahmen.classList.toggle('laeuft', !film.paused);
    knopf.setAttribute('aria-label', (film.paused ? knopf.dataset.an : knopf.dataset.aus)!);
  };
  film.addEventListener('play', zeige);
  film.addEventListener('pause', zeige);
  zeige();
  knopf.addEventListener('click', () => {
    gewollt = film.paused;
    if (gewollt) film.play().catch(() => {});
    else film.pause();
  });
  new IntersectionObserver(
    (e) => {
      if (e[0].isIntersecting && gewollt) film.play().catch(() => {});
      else film.pause();
    },
    { threshold: 0.35 },
  ).observe(film);
});

export {};
