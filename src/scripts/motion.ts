/**
 * Pointer motion, for mouse and trackpad only (never on touch), and never with
 * "reduce motion" set.
 *
 *   [data-tilt]      leans toward the cursor in 3D, under a soft light
 *   [data-glow]      a soft light follows the cursor; the artwork inside
 *                    shifts slightly against it (--px/--py)
 *   [data-magnetic]  buttons drift a few pixels toward the cursor (--bx/--by)
 *                    and remember where it entered (--fx/--fy) so the
 *                    secondary button's paint floods in from that spot
 */
export function initMotion() {
  /* Images fade in as they finish loading. Ones already decoded (from cache)
     are marked loaded in the same frame, so they never blink. */
  document.querySelectorAll<HTMLImageElement>('main img, footer img').forEach((img) => {
    img.dataset.fade = '';
    const done = () => img.classList.add('is-loaded');
    if (img.complete && img.naturalWidth) done();
    else {
      img.addEventListener('load', done, { once: true });
      img.addEventListener('error', done, { once: true });
    }
  });

  const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const active = () => fine.matches && !reduced.matches;

  const local = (el: HTMLElement, e: PointerEvent) => {
    const r = el.getBoundingClientRect();
    return { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height };
  };
  const pct = (n: number) => `${(n * 100).toFixed(1)}%`;

  document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      if (!active()) return;
      const { x, y } = local(el, e);
      el.style.setProperty('--ry', `${((x - 0.5) * 7).toFixed(2)}deg`);
      el.style.setProperty('--rx', `${(-(y - 0.5) * 7).toFixed(2)}deg`);
      el.style.setProperty('--mx', pct(x));
      el.style.setProperty('--my', pct(y));
    });
    el.addEventListener('pointerleave', () => {
      el.style.removeProperty('--rx');
      el.style.removeProperty('--ry');
    });
  });

  document.querySelectorAll<HTMLElement>('[data-glow]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      if (!active()) return;
      const { x, y } = local(el, e);
      el.style.setProperty('--mx', pct(x));
      el.style.setProperty('--my', pct(y));
      el.style.setProperty('--px', (x - 0.5).toFixed(3));
      el.style.setProperty('--py', (y - 0.5).toFixed(3));
    });
    el.addEventListener('pointerleave', () => {
      el.style.removeProperty('--px');
      el.style.removeProperty('--py');
    });
  });

  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    const pull = el.classList.contains('btn--sm') ? 3 : 7;
    el.addEventListener('pointerenter', (e) => {
      const { x, y } = local(el, e);
      el.style.setProperty('--fx', pct(x));
      el.style.setProperty('--fy', pct(y));
    });
    el.addEventListener('pointermove', (e) => {
      if (!active()) return;
      const { x, y } = local(el, e);
      el.style.setProperty('--bx', `${((x - 0.5) * pull * 2).toFixed(1)}px`);
      el.style.setProperty('--by', `${((y - 0.5) * pull * 1.4).toFixed(1)}px`);
    });
    el.addEventListener('pointerleave', (e) => {
      const { x, y } = local(el, e);
      el.style.setProperty('--fx', pct(x));
      el.style.setProperty('--fy', pct(y));
      el.style.removeProperty('--bx');
      el.style.removeProperty('--by');
    });
  });
}
