/**
 * Images fade in as they finish loading. Ones already decoded (from cache)
 * are marked loaded in the same frame, so they never blink.
 *
 * This is all the script motion there is, next to the arrivals in reveal.ts.
 * The rain in the hero is the site's one showpiece; keep the rest quiet.
 */
export function initMotion() {
  document.querySelectorAll<HTMLImageElement>('main img, footer img').forEach((img) => {
    img.dataset.fade = '';
    const done = () => img.classList.add('is-loaded');
    if (img.complete && img.naturalWidth) done();
    else {
      img.addEventListener('load', done, { once: true });
      img.addEventListener('error', done, { once: true });
    }
  });
}
