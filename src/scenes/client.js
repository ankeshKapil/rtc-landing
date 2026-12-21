// Connects each scene section on the page to its 3D scene. The picture, texts and product buttons work without it.
const load = { store: () => import('./store.js'), pulses: () => import('./pulses.js'), spices: () => import('./spices.js'), feed: () => import('./feed.js'), steel: () => import('./steel.js'), cement: () => import('./cement.js'), dham: () => import('./dham.js') };
const canDraw = (() => { try { return !!document.createElement('canvas').getContext('webgl2') && !navigator.connection?.saveData; } catch { return false; } })();
let queue = Promise.resolve();

document.querySelectorAll('[data-scene]').forEach((root) => {
  const words = JSON.parse(root.dataset.say), box = root.querySelector('.say'), ask = root.querySelector('.ask:not([data-fixed])'), more = root.querySelector('.more'), buttons = [...root.querySelectorAll('[data-kind]')];
  let kind = 'none', live = false;
  function say(next) {
    kind = next; const [title, text, link, second, list] = words[kind];
    const h = document.createElement('p'), p = document.createElement('p'); h.className = 'what'; h.textContent = title; p.textContent = text;
    if (kind !== 'none' && !list) h.lang = 'hi'; if (second) { const s = document.createElement('span'); s.lang = 'en'; s.textContent = second; h.append(' ', s); }
    box.replaceChildren(h, p); if (ask) ask.href = link; if (list) { more.textContent = list.label; more.href = list.href; } buttons.forEach((b) => b.setAttribute('aria-pressed', b.dataset.kind === kind));
  }
  root.addEventListener('pick', (e) => say(e.detail));
  buttons.forEach((b) => b.addEventListener('click', () => { if (!live) say(b.dataset.kind === kind ? 'none' : b.dataset.kind); }));
  if (!canDraw) return;

  const start = async () => {
    try {
      const { mount } = await load[root.dataset.scene]();
      await new Promise((ok) => (window.requestIdleCallback ? requestIdleCallback(ok, { timeout: 600 }) : setTimeout(ok, 60)));
      const early = kind, scene = await mount(root); live = true; root.classList.add('live'); if (early !== 'none') scene.select(early);
      root.querySelector('canvas').addEventListener('webglcontextlost', () => { live = false; root.classList.remove('live'); });
    } catch (e) { console.warn('Showing the picture instead of the 3D scene:', e); }
  };
  // one at a time, a little before it scrolls into view
  new IntersectionObserver((seen, watch) => { if (seen.some((s) => s.isIntersecting)) { watch.disconnect(); queue = queue.then(start); } }, { rootMargin: '500px 0px' }).observe(root);
});
