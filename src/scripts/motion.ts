// Scroll reveal, chart drawing, headline and counter animation. See docs/DESIGN.md.
// Only ever hides content that is below the first screen, and does nothing when the
// reader asks for reduced motion, so the page is complete without it.

const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!still && 'IntersectionObserver' in window) {
  headline();
  counters();
  reveal();
}

function headline() {
  const h = document.querySelector<HTMLElement>('.hero h1');
  if (!h || h.children.length) return;
  const words = (h.textContent ?? '').trim().split(/\s+/);
  h.textContent = '';
  words.forEach((w, i) => {
    const s = document.createElement('span');
    s.className = 'mo-word';
    s.style.setProperty('--i', String(i));
    s.textContent = w;
    h.append(s, ' ');
  });
}

function counters() {
  document.querySelectorAll<HTMLElement>('.stat .v').forEach((el) => {
    const final = el.textContent ?? '';
    const n = Number(final.trim());
    if (!Number.isInteger(n) || n < 2) return;
    let t0 = 0;
    const step = (t: number) => {
      t0 ||= t;
      const k = Math.min(1, (t - t0) / 1200);
      el.textContent = k < 1 ? String(Math.round(n * (1 - (1 - k) ** 3))) : final;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}

function reveal() {
  const items = 'main .block-head, main .card, main .acard, main .empty, main .note, main .banner, main .crit, main section.block > h3, main .prose > h2';
  const charts = 'main .tl-card, main .table-wrap, main .balance, main .crit, main .dbar';

  const number = (root: Element, selector: string) =>
    root.querySelectorAll<HTMLElement>(selector).forEach((el, i) => el.style.setProperty('--i', String(Math.min(i, 24))));

  const io = new IntersectionObserver(
    (entries) => {
      let n = 0;
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const el = e.target as HTMLElement;
        io.unobserve(el);
        if (el.matches(charts)) el.classList.add('mo-draw');
        if (el.classList.contains('mo-wait')) {
          el.style.setProperty('--d', `${Math.min(n++, 6) * 70}ms`);
          el.classList.replace('mo-wait', 'mo-in');
          // drop the class afterwards so hover transforms work again
          el.addEventListener('animationend', (ev) => ev.target === el && el.classList.remove('mo-in'));
        }
      }
    },
    { rootMargin: '0px 0px -6% 0px' },
  );

  const fold = window.innerHeight;
  const all = new Set(document.querySelectorAll<HTMLElement>(`${items}, ${charts}`));
  all.forEach((el) => {
    if (el.matches(charts)) {
      number(el, '.tl-bar li');
      number(el, 'tbody tr');
      number(el, 'td.hm');
    }
    const below = el.getBoundingClientRect().top > fold;
    if (below && el.matches(items)) el.classList.add('mo-wait');
    if (below || el.matches(charts)) io.observe(el);
  });
}
