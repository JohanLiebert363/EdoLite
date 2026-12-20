/**
 * Motion, third layer: the whole page moves.
 *
 *   1  Intro          first visit per session: "EdoLite." rises, the blue dot
 *                     pops, then the curtain lifts off the page
 *   2  Smooth scroll  inertial scrolling (Lenis), anchor links glide
 *   3  Velocity       cards and the footer wordmark lean with scroll speed
 *   4  Exit           sections sink back and dim as they leave the top
 *   5  Hero depth     the hero photo and copy shift apart under the cursor,
 *                     and the photo zooms out as you scroll away
 *   6  Follow-ups     the paragraph after a headline rises once its words have
 *   7  Lists          list items and grid cells arrive one after another
 *   8  Tilt           cards lean toward the cursor in 3D
 *   9  Text roll      pill labels roll up to a fresh copy on hover
 *  10  Cursor label   the cursor ring says "Otvori"/"Open" over project cards
 *
 * Nothing here runs with "reduce motion"; pointer effects never run on touch.
 */
import Lenis from 'lenis';

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));
const sr = () => document.documentElement.lang.startsWith('sr');

/* ---------- 1. Intro curtain ---------- */
function intro() {
  const el = document.querySelector<HTMLElement>('[data-intro]');
  if (!el) return;
  if (el.hidden) return;
  const done = () => {
    el.classList.add('is-out');
    document.documentElement.classList.remove('intro-on');
    setTimeout(() => el.remove(), 1200);
  };
  try { sessionStorage.setItem('intro-seen', '1'); } catch {}
  setTimeout(done, reduced() ? 300 : 1500);
}

/* ---------- 2. Smooth scroll ---------- */
let lenis: Lenis | null = null;
function smooth() {
  if (reduced()) return;
  lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
  const raf = (t: number) => { lenis?.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
  document.documentElement.classList.add('smooth-on');
  // Anchor links glide, with room for the header
  document.addEventListener('click', (e) => {
    const a = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href*="#"]');
    if (!a || !lenis) return;
    const url = new URL(a.href, location.href);
    if (url.pathname !== location.pathname || !url.hash) return;
    const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
    if (!target) return;
    e.preventDefault();
    lenis.scrollTo(target, { offset: -72 });
    history.pushState(null, '', url.hash);
  });
  // Pause while a modal or the mobile menu locks the page
  new MutationObserver(() => {
    const locked = document.documentElement.style.overflow === 'hidden' || document.body.style.overflow === 'hidden';
    locked ? lenis?.stop() : lenis?.start();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['style'], subtree: false });
}

/* ---------- 3–5. One scroll loop for velocity, exits and hero ---------- */
function scrollLoop() {
  if (reduced()) return;
  const root = document.documentElement;
  const exits = ['#work', '#services', '#compare', '#audit', '#faq', '#about']
    .map((s) => document.querySelector<HTMLElement>(s))
    .filter((el): el is HTMLElement => !!el && el.offsetHeight < innerHeight * 1.8);
  exits.forEach((el) => el.classList.add('mx-exit'));
  const heroPhoto = document.querySelector<HTMLElement>('.hero .scenes');
  const heroCopy = document.querySelector<HTMLElement>('.hero .hero__copy');
  document.querySelectorAll<HTMLElement>('.moments, footer [class*="wordmark"], .cs-gallery, [class*="gallery"]').forEach((el) => el.classList.add('mx-skew'));

  let lastY = scrollY;
  let vel = 0;
  const tick = () => {
    const y = scrollY;
    vel += ((y - lastY) - vel) * 0.18;
    lastY = y;
    root.style.setProperty('--skew', `${clamp(vel * -0.045, -3, 3).toFixed(2)}deg`);
    const vh = innerHeight;
    for (const el of exits) {
      const r = el.getBoundingClientRect();
      const p = clamp((vh * 0.4 - r.bottom) / (vh * 0.4), 0, 1);
      el.style.setProperty('--exit', p.toFixed(3));
    }
    if (heroPhoto) {
      const p = clamp(y / vh, 0, 1);
      heroPhoto.style.setProperty('--hz', p.toFixed(3));
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);

  // Hero depth under the cursor
  const stage = document.querySelector<HTMLElement>('.hero .stage');
  if (stage && heroPhoto && heroCopy) {
    stage.addEventListener('pointermove', (e) => {
      if (!fine()) return;
      const r = stage.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const yy = (e.clientY - r.top) / r.height - 0.5;
      stage.style.setProperty('--hx', x.toFixed(3));
      stage.style.setProperty('--hy', yy.toFixed(3));
    });
    stage.addEventListener('pointerleave', () => {
      stage.style.setProperty('--hx', '0');
      stage.style.setProperty('--hy', '0');
    });
  }
}

/* ---------- 6. The paragraph after a headline follows its words ---------- */
function followUps() {
  document.querySelectorAll<HTMLElement>('.mw-split').forEach((h) => {
    const words = h.querySelectorAll('.mw').length;
    let next = h.nextElementSibling as HTMLElement | null;
    let n = 0;
    while (next && n < 2 && /^(P|DIV)$/.test(next.tagName) && !next.matches('[data-reveal], [data-rise], .reveal') && next.offsetHeight < 260) {
      next.classList.add('mx-after');
      next.style.setProperty('--after', `${words * 55 + 150 + n * 120}ms`);
      next = next.nextElementSibling as HTMLElement | null;
      n++;
    }
    const sync = () => h.parentElement?.querySelectorAll<HTMLElement>('.mx-after').forEach((p) => p.classList.toggle('mx-after-in', h.classList.contains('mw-in')));
    new MutationObserver(sync).observe(h, { attributes: true, attributeFilter: ['class'] });
    sync();
  });
}

/* ---------- 7. Lists arrive one after another ---------- */
function lists() {
  const groups = [...document.querySelectorAll<HTMLElement>('main ul, main ol, main dl, footer ul')].filter(
    (g) => !g.closest('.hero, nav, form, [role="tablist"], [data-reveal], [data-rise], .reveal, .moments, [data-moments], [class*="marquee"], [class*="mq"]') && g.children.length > 1 && g.children.length < 16,
  );
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('mx-list-in'); io.unobserve(e.target); }
  }, { threshold: 0.15 });
  groups.forEach((g) => {
    g.classList.add('mx-list');
    [...g.children].forEach((c, i) => (c as HTMLElement).style.setProperty('--li', String(i)));
    io.observe(g);
  });
}

/* ---------- 8. Tilt ---------- */
function tilt() {
  const cards = document.querySelectorAll<HTMLElement>('.moment, .mp-stage:not(.mx-exit), [class*="tile"]:not(.mx-exit), [class*="card"]:not(.mx-exit)');
  cards.forEach((el) => {
    if (el.closest('.hero, .dock, [class*="spot"]') || el.offsetWidth > 900 || el.offsetWidth < 160) return;
    el.classList.add('mx-tilt');
    el.addEventListener('pointermove', (e) => {
      if (!fine() || reduced()) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--tx', (((e.clientX - r.left) / r.width - 0.5) * 6).toFixed(2) + 'deg');
      el.style.setProperty('--ty', ((-(e.clientY - r.top) / r.height + 0.5) * 6).toFixed(2) + 'deg');
    });
    el.addEventListener('pointerleave', () => { el.style.setProperty('--tx', '0deg'); el.style.setProperty('--ty', '0deg'); });
  });
}

/* ---------- 9. Text roll on pills ---------- */
function textRoll() {
  const targets = document.querySelectorAll<HTMLElement>('.btn__label, .hbtn, .get, .work__cta, .header .get');
  targets.forEach((el) => {
    const textNode = [...el.childNodes].find((n) => n.nodeType === Node.TEXT_NODE && n.textContent!.trim());
    if (!textNode) return;
    const text = textNode.textContent!.trim();
    const roll = document.createElement('span');
    roll.className = 'mx-roll';
    roll.innerHTML = `<span class="mx-roll__a"></span><span class="mx-roll__b" aria-hidden="true"></span>`;
    (roll.firstElementChild as HTMLElement).textContent = text;
    (roll.lastElementChild as HTMLElement).textContent = text;
    textNode.replaceWith(roll);
  });
}

/* ---------- 10. Cursor label ---------- */
function cursorLabel() {
  const ring = () => document.querySelector<HTMLElement>('.mp-cursor');
  document.addEventListener('pointerover', (e) => {
    const r = ring();
    if (!r) return;
    const hit = (e.target as Element | null)?.closest('[data-cursor], .moment__link, a[href*="/radovi/"], a[href*="/work/"]');
    if (hit) {
      r.dataset.label = (hit as HTMLElement).dataset.cursor ?? (sr() ? 'Otvori' : 'Open');
      r.classList.add('has-label');
    } else r.classList.remove('has-label');
  });
}

export function initMotionMax() {
  intro();
  if (reduced()) return;
  smooth();
  textRoll();
  lists();
  cursorLabel();
  const later = () => { scrollLoop(); followUps(); tilt(); };
  (document.fonts?.ready ?? Promise.resolve()).then(() => setTimeout(later, 120));
}
