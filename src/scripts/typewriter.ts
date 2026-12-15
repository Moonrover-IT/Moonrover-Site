/** Types out [data-typewriter] text. Shows full text at once under prefers-reduced-motion. */
export function mountTypewriter(el: HTMLElement, speedMs = 70): void {
  const text = el.dataset.typewriter ?? el.textContent ?? '';
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.textContent = text;
    return;
  }
  el.textContent = '';
  let i = 0;
  const tick = () => {
    el.textContent = text.slice(0, ++i);
    if (i < text.length) window.setTimeout(tick, speedMs);
  };
  window.setTimeout(tick, 400);
}
