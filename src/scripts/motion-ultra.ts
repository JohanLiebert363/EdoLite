/**
 * Motion, fourth layer: everything you touch answers back.
 *
 *   1  Scramble       nav, footer and small pill labels decode on hover
 *   2  Wordmark       footer letters rise and stretch toward the cursor
 *   3  Marquee        the client strip speeds up and reverses with the scroll
 *   4  Border light   a blue light runs along card borders under the cursor
 *   5  Image wipe     framed photos are wiped open as they arrive
 *   6  Sparks         clicks on buttons throw out a few blue sparks
 *   7  Hero letters   hero title letters bob as the cursor passes over them
 *   8  Magnet         every pill button leans toward the cursor
 *   9  Section dots   a fixed side rail shows where you are on the homepage
 *  10  Heading drift  big headings slide a little sideways as you scroll
 *
 * Off with "reduce motion"; pointer effects only with a mouse.
 */
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));

/* ---------- 1. Scramble ---------- */
const GLYPHS = 'ABCDEFGHIJKLMNOPRSTUVZŠĐČĆŽ0123456789';
function scramble() {
  const els = document.querySelectorAll<HTMLElement>('.nav__link, .footer a:not(.to-top), .switch__now, [class*="chip"] > span, .mq__label');
  els.forEach((el) => {
    if (el.children.length > 0 && !el.matches('.nav__link')) return;
    const target = [...el.childNodes].find((n) => n.nodeType === Node.TEXT_NODE && n.textContent!.trim()) as Text | undefined;
    if (!target) return;
    const original = target.textContent!;
    let raf = 0;
    el.addEventListener('pointerenter', () => {
      if (!fine()) return;
      cancelAnimationFrame(raf);
      const start = performance.now();
      const dur = 420;
      const step = (now: number) => {
        const p = clamp((now - start) / dur, 0, 1);
        const shown = Math.floor(p * original.length);
        target.textContent = original
          .split('')
          .map((ch, i) => (i < shown || ch === ' ' ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0]))
          .join('');
        if (p < 1) raf = requestAnimationFrame(step);
        else target.textContent = original;
      };
      raf = requestAnimationFrame(step);
    });
  });
}

/* ---------- 2. Footer wordmark follows the cursor ---------- */
function wordmark() {
  const mark = document.querySelector<HTMLElement>('.footer__mark');
  if (!mark) return;
  const letters = [...mark.querySelectorAll<HTMLElement>('span')];
  let x = -9999;
  let y = -9999;
  let on = false;
  let raf = 0;
  const lift = letters.map(() => 0);
  const loop = () => {
    let busy = false;
    letters.forEach((l, i) => {
      const r = l.getBoundingClientRect();
      const d = Math.hypot(x - (r.left + r.width / 2), y - (r.top + r.height / 2));
      const want = on ? clamp(1 - d / 420, 0, 1) : 0;
      lift[i] += (want - lift[i]) * 0.14;
      if (Math.abs(want - lift[i]) > 0.002) busy = true;
      l.style.setProperty('--lift', lift[i].toFixed(3));
    });
    raf = busy ? requestAnimationFrame(loop) : 0;
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };
  window.addEventListener('pointermove', (e) => {
    if (!fine()) return;
    const r = mark.getBoundingClientRect();
    on = e.clientY > r.top - 200 && e.clientY < r.bottom + 120;
    x = e.clientX; y = e.clientY;
    kick();
  }, { passive: true });
  mark.classList.add('mu-mark');
}

/* ---------- 3. Marquee follows the scroll ---------- */
function marquee() {
  const track = document.querySelector<HTMLElement>('.mq__track');
  if (!track) return;
  let last = scrollY;
  let boost = 0;
  const tick = () => {
    const v = scrollY - last;
    last = scrollY;
    boost += (v * 0.25 - boost) * 0.1;
    const anims = track.getAnimations();
    for (const a of anims) a.playbackRate = clamp(1 + Math.abs(boost) * 1.4, 1, 9) * (boost < -0.4 ? -1 : 1);
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/* ---------- 4. Border light ---------- */
function borderLight() {
  const cards = document.querySelectorAll<HTMLElement>('.mx-tilt, .mp-stage, .qa, [class*="acc__item"], form [class*="panel"], .mq');
  cards.forEach((el) => {
    if (el.closest('.hero')) return;
    el.classList.add('mu-edge');
    el.addEventListener('pointermove', (e) => {
      if (!fine()) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--ex', `${e.clientX - r.left}px`);
      el.style.setProperty('--ey', `${e.clientY - r.top}px`);
    });
  });
}

/* ---------- 5. Image wipe ---------- */
function imageWipe() {
  const imgs = [...document.querySelectorAll<HTMLElement>('main img')];
  const targets = new Set<HTMLElement>();
  imgs.forEach((el) => {
    const box = (el.closest('picture') ?? el) as HTMLElement;
    if (box.closest('.hero, [class*="cover"], .edo-intro') || box.getBoundingClientRect().height < 140) return;
    if (box.getBoundingClientRect().top < innerHeight) return;
    targets.add(box);
  });
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('mu-wipe-in'); io.unobserve(e.target); }
  }, { threshold: 0.2 });
  targets.forEach((t) => { t.classList.add('mu-wipe'); io.observe(t); });
}

/* ---------- 6. Sparks ---------- */
function sparks() {
  document.addEventListener('pointerdown', (e) => {
    const hit = (e.target as Element | null)?.closest('.btn, .hbtn, .get, .work__cta, button[class*="pill"], a[class*="pill"], .switch__arrow, .switch__dot');
    if (!hit) return;
    const n = 9;
    for (let i = 0; i < n; i++) {
      const s = document.createElement('span');
      s.className = 'mu-spark';
      const a = (i / n) * Math.PI * 2 + Math.random() * 0.5;
      const d = 28 + Math.random() * 26;
      s.style.left = `${e.clientX}px`;
      s.style.top = `${e.clientY}px`;
      s.style.setProperty('--dx', `${Math.cos(a) * d}px`);
      s.style.setProperty('--dy', `${Math.sin(a) * d}px`);
      document.body.append(s);
      s.addEventListener('animationend', () => s.remove());
    }
  });
}

/* ---------- 7. Hero title letters bob under the cursor ---------- */
function heroLetters() {
  const title = document.querySelector<HTMLElement>('.hero h1');
  if (!title) return;
  const walk = (node: Node) => {
    [...node.childNodes].forEach((c) => {
      if (c.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        for (const ch of c.textContent ?? '') {
          if (ch === ' ') { frag.append(' '); continue; }
          const s = document.createElement('span');
          s.className = 'mu-ch';
          s.textContent = ch;
          frag.append(s);
        }
        c.replaceWith(frag);
      } else if (c.nodeType === Node.ELEMENT_NODE) walk(c);
    });
  };
  // Keep the accessible name intact
  title.setAttribute('aria-label', title.innerText.replace(/\s+/g, ' ').trim());
  walk(title);
  title.querySelectorAll('.mu-ch').forEach((ch) => {
    (ch as HTMLElement).setAttribute('aria-hidden', 'true');
    ch.addEventListener('pointerenter', () => {
      if (!fine()) return;
      ch.classList.remove('is-bob');
      void (ch as HTMLElement).offsetWidth;
      ch.classList.add('is-bob');
    });
  });
}

/* ---------- 8. Magnet on every pill ---------- */
function magnet() {
  const els = document.querySelectorAll<HTMLElement>('.btn, .hbtn, .get, .work__cta, .switch__arrow, .to-top');
  els.forEach((el) => {
    if (el.hasAttribute('data-magnetic')) return;
    el.classList.add('mu-mag');
    el.addEventListener('pointermove', (e) => {
      if (!fine()) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mgx', `${((e.clientX - r.left) / r.width - 0.5) * 10}px`);
      el.style.setProperty('--mgy', `${((e.clientY - r.top) / r.height - 0.5) * 8}px`);
    });
    el.addEventListener('pointerleave', () => { el.style.setProperty('--mgx', '0px'); el.style.setProperty('--mgy', '0px'); });
  });
}

/* ---------- 9. Section rail ---------- */
function rail() {
  const ids = ['work', 'services', 'process', 'picker', 'compare', 'audit', 'faq', 'about', 'contact'];
  const secs = ids.map((id) => document.getElementById(id)).filter((s): s is HTMLElement => !!s);
  if (secs.length < 4) return;
  const nav = document.createElement('nav');
  nav.className = 'mu-rail';
  nav.setAttribute('aria-label', document.documentElement.lang.startsWith('sr') ? 'Delovi stranice' : 'Page sections');
  secs.forEach((s) => {
    const a = document.createElement('a');
    a.href = `#${s.id}`;
    const h = s.querySelector('h2');
    const label = (h?.getAttribute('aria-label') || h?.textContent || s.id).replace(/\s+/g, ' ').trim().split('.')[0];
    a.setAttribute('aria-label', label);
    a.innerHTML = `<span class="mu-rail__label"></span>`;
    (a.firstElementChild as HTMLElement).textContent = label;
    nav.append(a);
  });
  document.body.append(nav);
  const links = [...nav.querySelectorAll('a')];
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const i = secs.indexOf(e.target as HTMLElement);
      links.forEach((l, k) => l.classList.toggle('is-on', k === i));
    }
  }, { rootMargin: '-45% 0px -50% 0px' });
  secs.forEach((s) => io.observe(s));
  const hero = document.querySelector('.hero');
  if (hero) new IntersectionObserver(([e]) => nav.classList.toggle('is-shown', !e.isIntersecting)).observe(hero);
  else nav.classList.add('is-shown');
}

/* ---------- 10. Heading drift ---------- */
function headingDrift() {
  const hs = [...document.querySelectorAll<HTMLElement>('main h2')].filter((h) => !h.closest('.hero, .mp-stage, [class*="stage"]') && h.offsetWidth < innerWidth * 0.9);
  if (!hs.length) return;
  hs.forEach((h) => h.classList.add('mu-drift'));
  const tick = () => {
    const vh = innerHeight;
    for (const h of hs) {
      const r = h.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) continue;
      const p = clamp((r.top + r.height / 2) / vh, 0, 1) - 0.5;
      h.style.setProperty('--drift', `${(p * 40).toFixed(1)}px`);
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

export function initMotionUltra() {
  if (reduced()) return;
  heroLetters();
  sparks();
  rail();
  const later = () => { scramble(); wordmark(); marquee(); borderLight(); imageWipe(); magnet(); headingDrift(); };
  (document.fonts?.ready ?? Promise.resolve()).then(() => setTimeout(later, 200));
}
