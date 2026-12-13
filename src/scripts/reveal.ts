/**
 * Arrival motion. Project images ([data-reveal="image"]) settle into their tiles,
 * and the few blocks marked [data-rise] lift into place, the first time each one
 * enters the viewport. Mosaic tiles ([data-reveal="tile"]) open out of a
 * rounded inset, staggered by their --i. Other [data-reveal] attributes are inert.
 */
export function initReveal() {
  const items = document.querySelectorAll<HTMLElement>('[data-reveal="image"], [data-reveal="tile"], [data-rise]');
  if (!items.length) return;

  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-in'));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
  );

  items.forEach((el) => io.observe(el));
}
