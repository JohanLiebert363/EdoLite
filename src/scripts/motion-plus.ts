/**
 * Motion, second layer: more life everywhere, added on top of the page
 * without touching any section's own markup.
 *
 *   1  Headlines      every h2/h3 in <main> splits into words that rise out of
 *                     a blur, staggered, when the heading scrolls into view
 *   2  Dark stages    rounded dark panels open out of a rounded inset as they
 *                     arrive, and carry a soft blue light that follows the
 *                     cursor
 *   3  Parallax       photos inside rounded frames drift against the scroll
 *   4  Ripples        buttons and pills ripple out from where you press
 *   5  Cursor ring    a soft ring trails the pointer and swells over anything
 *                     you can click (mouse/trackpad only)
 *   6  Numbers        small "01"-style numbers count up when they appear
 *
 * Mouse-only effects never run on touch. With "reduce motion" set, nothing
 * here moves: headings and panels simply appear.
 */
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;

const onEnter = (els: Element[], cb: (el: HTMLElement) => void, threshold = 0.2) => {
  if (!('IntersectionObserver' in window)) return els.forEach((el) => cb(el as HTMLElement));
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          cb(e.target as HTMLElement);
          io.unobserve(e.target);
        }
      }
    },
    { threshold },
  );
  els.forEach((el) => io.observe(el));
};

/* ---------- 1. Headlines: word by word ---------- */
function splitHeadings() {
  const heads = [...document.querySelectorAll<HTMLElement>('main h2, main h3')].filter(
    (h) =>
      !h.closest('.stage, .hero, [data-no-split], button, a, summary') &&
      !h.querySelector('button, a, input') &&
      (h.textContent ?? '').trim().length > 0 &&
      (h.textContent ?? '').length < 140,
  );
  for (const h of heads) {
    let i = 0;
    const walk = (node: Node) => {
      for (const child of [...node.childNodes]) {
        if (child.nodeType === Node.TEXT_NODE) {
          const parts = (child.textContent ?? '').split(/(\s+)/);
          const frag = document.createDocumentFragment();
          for (const part of parts) {
            if (!part) continue;
            if (/^\s+$/.test(part)) frag.append(document.createTextNode(part));
            else {
              const w = document.createElement('span');
              w.className = 'mw';
              w.style.setProperty('--wi', String(i++));
              w.textContent = part;
              frag.append(w);
            }
          }
          child.replaceWith(frag);
        } else if (child.nodeType === Node.ELEMENT_NODE && !(child as Element).matches('svg, br')) {
          walk(child);
        }
      }
    };
    walk(h);
    h.classList.add('mw-split');
  }
  onEnter(heads, (h) => h.classList.add('mw-in'), 0.35);
}

/* ---------- 2. Dark stages: open in, and a light that follows the cursor ---------- */
function findStages(): HTMLElement[] {
  const out: HTMLElement[] = [];
  document.querySelectorAll<HTMLElement>('main section, main section *, main > div, footer > div').forEach((el) => {
    if (el.closest('.stage') || el.matches('.stage')) return;
    const cs = getComputedStyle(el);
    const radius = parseFloat(cs.borderTopLeftRadius) || 0;
    const m = cs.backgroundColor.match(/\d+(\.\d+)?/g);
    if (!m || radius < 16) return;
    const [r, g, b, a = '1'] = m.map(Number) as unknown as [number, number, number, number];
    const dark = r < 40 && g < 40 && b < 45 && Number(a) > 0.8;
    const big = el.offsetWidth > 280 && el.offsetHeight > 220;
    if (dark && big && !out.some((o) => o.contains(el))) out.push(el);
  });
  return out;
}

function stages() {
  const list = findStages();
  for (const el of list) {
    el.classList.add('mp-stage');
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
    const light = document.createElement('span');
    light.className = 'mp-light';
    light.setAttribute('aria-hidden', 'true');
    el.append(light);
    el.addEventListener('pointermove', (e) => {
      if (!finePointer() || reduced()) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--lx', `${e.clientX - r.left}px`);
      el.style.setProperty('--ly', `${e.clientY - r.top}px`);
    });
  }
  // Open-in only for panels that don't already animate their own arrival
  const opening = list.filter((el) => !el.closest('[data-reveal], [data-rise], .reveal') && !el.matches('[data-reveal], [data-rise]'));
  opening.forEach((el) => el.classList.add('mp-open'));
  onEnter(opening, (el) => el.classList.add('mp-open-in'), 0.12);
}

/* ---------- 3. Parallax on framed photos ---------- */
function parallax() {
  const imgs = [...document.querySelectorAll<HTMLImageElement>('main img')].filter((img) => {
    if (img.closest('.stage')) return false; // the hero has its own motion
    const p = img.parentElement;
    if (!p) return false;
    const cs = getComputedStyle(p);
    const framed = cs.overflow === 'hidden' || cs.overflow === 'clip' || getComputedStyle(p.parentElement ?? p).overflow === 'hidden';
    return framed && img.getBoundingClientRect().height > 160;
  });
  if (!imgs.length) return;
  imgs.forEach((img) => img.classList.add('mp-par'));
  const visible = new Set<HTMLImageElement>();
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) e.isIntersecting ? visible.add(e.target as HTMLImageElement) : visible.delete(e.target as HTMLImageElement);
  });
  imgs.forEach((img) => io.observe(img));
  let ticking = false;
  const update = () => {
    ticking = false;
    if (reduced()) return;
    const vh = innerHeight;
    visible.forEach((img) => {
      const r = img.getBoundingClientRect();
      const p = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2); // -1..1
      img.style.setProperty('--par', Math.max(-1, Math.min(1, p)).toFixed(3));
    });
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
}

/* ---------- 4. Ripples on press ---------- */
const PRESSABLE = '.btn, .pill, .hbtn, .get, .work__cta, .dock__btn, button[class*="pill"], a[class*="pill"], .chip > span, .qa__q';
function ripples() {
  document.addEventListener('pointerdown', (e) => {
    if (reduced()) return;
    const el = (e.target as Element | null)?.closest<HTMLElement>(PRESSABLE);
    if (!el) return;
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    if (cs.position === 'static') el.style.position = 'relative';
    if (cs.overflow !== 'hidden') el.style.overflow = 'hidden';
    const size = Math.max(r.width, r.height) * 2.2;
    const dot = document.createElement('span');
    dot.className = 'mp-ripple';
    dot.setAttribute('aria-hidden', 'true');
    dot.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - r.left - size / 2}px;top:${e.clientY - r.top - size / 2}px`;
    el.append(dot);
    dot.addEventListener('animationend', () => dot.remove(), { once: true });
  });
}

/* ---------- 5. Cursor ring ---------- */
function cursorRing() {
  if (!finePointer() || reduced()) return;
  const ring = document.createElement('div');
  ring.className = 'mp-cursor';
  ring.setAttribute('aria-hidden', 'true');
  document.body.append(ring);
  let x = -100, y = -100, cx = -100, cy = -100, shown = false, raf = 0;
  const loop = () => {
    cx += (x - cx) * 0.2;
    cy += (y - cy) * 0.2;
    ring.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
    raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.3 ? requestAnimationFrame(loop) : 0;
  };
  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    x = e.clientX; y = e.clientY;
    if (!shown) { shown = true; cx = x; cy = y; ring.classList.add('is-on'); }
    const hot = (e.target as Element | null)?.closest('a, button, [role="button"], input, label, summary, select, textarea');
    ring.classList.toggle('is-hot', !!hot);
    ring.classList.toggle('is-text', !!(e.target as Element | null)?.closest('input, textarea'));
    if (!raf) raf = requestAnimationFrame(loop);
  }, { passive: true });
  document.addEventListener('pointerleave', () => { shown = false; ring.classList.remove('is-on'); });
  addEventListener('pointerdown', () => ring.classList.add('is-down'));
  addEventListener('pointerup', () => ring.classList.remove('is-down'));
}

/* ---------- 6. Small numbers count up ---------- */
function counters() {
  const nums = [...document.querySelectorAll<HTMLElement>('main span, main p, main b, main strong')].filter(
    (el) => el.children.length === 0 && /^0\d$/.test((el.textContent ?? '').trim()) && !el.closest('.stage'),
  );
  onEnter(nums, (el) => {
    if (reduced()) return;
    const target = Number(el.textContent);
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 700);
      el.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3)))).padStart(2, '0');
      if (p < 1) requestAnimationFrame(tick);
    };
    el.textContent = '00';
    requestAnimationFrame(tick);
  }, 0.6);
}

export function initMotionPlus() {
  document.documentElement.classList.add('mp');
  splitHeadings();
  ripples();
  cursorRing();
  counters();
  // Measurements need layout and fonts in place
  const later = () => { stages(); parallax(); };
  if (document.fonts?.ready) document.fonts.ready.then(() => requestAnimationFrame(later));
  else requestAnimationFrame(later);
}
