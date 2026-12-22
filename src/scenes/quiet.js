// When the page was last scrolled. Heavy 3D work waits for scrolling to stop, so a phone keeps scrolling smoothly.
let at = -1e9;
addEventListener('scroll', () => { at = performance.now(); }, { passive: true, capture: true });
export const scrolling = () => performance.now() - at < 180;
export const settled = () => new Promise((ok) => { const check = () => (scrolling() ? setTimeout(check, 120) : ok()); check(); });
