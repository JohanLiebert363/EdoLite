/**
 * Arrival motion: blocks fade in once, the first time they enter the viewport.
 *
 *   [data-reveal]          rises into place (also ="left", ="scale")
 *   [data-reveal="image"]  a project image settles into its tile
 *   [data-reveal="tile"]   a mosaic tile opens out of a rounded inset
 *   [data-rise]            older marker, same as [data-reveal]
 *   .reveal                added here to blocks the markup doesn't mark
 *
 * Neighbours that arrive together are staggered: [data-reveal-group="90"] spaces
 * its children 90ms apart, and auto-marked siblings get --i in order.
 */
const AUTO = [
  '.intro > *',
  '.about__letter > *',
  '.about__facts dl > div',
  '.about__sign',
  '.standards__lead',
  '.standard',
  '.contact__inner > *',
  '.footer__legal',
].join(',');

export function initReveal() {
  document.querySelectorAll<HTMLElement>(AUTO).forEach((el) => {
    if (el.closest('[data-reveal], [data-rise], .reveal') === null) el.classList.add('reveal');
  });

  // Stagger auto-marked siblings
  document.querySelectorAll<HTMLElement>('.reveal').forEach((el) => {
    let i = 0;
    for (let s = el.previousElementSibling; s; s = s.previousElementSibling) if (s.classList.contains('reveal')) i++;
    el.style.setProperty('--i', String(i % 6));
  });

  // Stagger declared groups
  document.querySelectorAll<HTMLElement>('[data-reveal-group]').forEach((group) => {
    const step = Number(group.dataset.revealGroup) || 80;
    group.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el, i) => {
      if (!el.style.getPropertyValue('--reveal-delay')) el.style.setProperty('--reveal-delay', String(i * step));
    });
  });

  const items = document.querySelectorAll<HTMLElement>('[data-reveal], [data-rise], .reveal');
  if (!items.length) return;

  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-in'));
    return;
  }

  // Arrive: once a sixth of the block is on screen. No shrunken root margin, so
  // the last lines of the page (which can never scroll higher) still appear.
  const arrive = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-in');
        arrive.unobserve(entry.target);
      }
    },
    { threshold: 0.16 },
  );
  items.forEach((el) => arrive.observe(el));
}
