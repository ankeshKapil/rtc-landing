// Connects each scene section on the page to its 3D scene. The picture, texts and product buttons work without it.
import { settled } from './quiet.js';
const load = { store: () => import('./store.js'), pulses: () => import('./pulses.js'), spices: () => import('./spices.js'), feed: () => import('./feed.js'), steel: () => import('./steel.js'), cement: () => import('./cement.js'), dham: () => import('./dham.js') };
// Without a graphics chip the browser draws 3D on the processor, which freezes the page. Google's test machines are like that. They keep the picture.
const chip = (canvas) => { try { const gl = canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: true }), info = gl?.getExtension('WEBGL_debug_renderer_info'), name = gl ? String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER)) : 'none'; gl?.getExtension('WEBGL_lose_context')?.loseContext(); return name; } catch { return 'none'; } };
// asked in a worker, because the answer alone can take seconds on such a machine; older Safari cannot answer there and is asked directly
const askWorker = () => new Promise((ok) => { try { const url = URL.createObjectURL(new Blob([`postMessage((${chip})(new OffscreenCanvas(1, 1)))`])), w = new Worker(url); w.onmessage = (e) => { ok(e.data); w.terminate(); URL.revokeObjectURL(url); }; w.onerror = () => ok('none'); } catch { ok('none'); } });
let able;
const canDraw = () => able ??= (async () => {
  if (navigator.connection?.saveData) return false;
  let name = await askWorker(); if (name === 'none') name = chip(document.createElement('canvas'));
  return !/^none$|swiftshader|llvmpipe|softpipe|software|basic render/i.test(name);
})();
let queue = Promise.resolve();

document.querySelectorAll('[data-scene]').forEach((root) => {
  const words = JSON.parse(root.dataset.say), box = root.querySelector('.say'), ask = root.querySelector('.ask:not([data-fixed])'), more = root.querySelector('.more'), buttons = [...root.querySelectorAll('[data-kind]')];
  let kind = 'none', live = false;
  function say(next) {
    kind = next; const [title, text, link, second, list] = words[kind];
    const h = document.createElement('p'), p = document.createElement('p'); h.className = 'what'; h.textContent = title; p.textContent = text;
    if (second) { const s = document.createElement('span'); s.lang = 'hi'; s.className = 'also'; s.textContent = second; h.append(' ', s); }
    box.replaceChildren(h, p); if (ask) ask.href = link; if (list) { more.textContent = list.label; more.href = list.href; } buttons.forEach((b) => b.setAttribute('aria-pressed', b.dataset.kind === kind));
  }
  root.addEventListener('pick', (e) => say(e.detail));
  buttons.forEach((b) => b.addEventListener('click', () => { if (!live) say(b.dataset.kind === kind ? 'none' : b.dataset.kind); }));

  const start = async () => {
    if (!(await canDraw())) return;
    try {
      const { mount } = await load[root.dataset.scene]();
      await settled(); // building a scene takes a moment, so not in the middle of a scroll
      await new Promise((ok) => (window.requestIdleCallback ? requestIdleCallback(ok, { timeout: 600 }) : setTimeout(ok, 60)));
      const scene = await mount(root);
      // it shows once its first frame is drawn, which needs it in view; the next scene does not wait for that
      scene.ready.then(() => { live = true; root.classList.add('live'); if (kind !== 'none') scene.select(kind); });
      root.querySelector('canvas').addEventListener('webglcontextlost', () => { live = false; root.classList.remove('live'); });
    } catch (e) { console.warn('Showing the picture instead of the 3D scene:', e); }
  };
  // one at a time, a little before it scrolls into view
  new IntersectionObserver((seen, watch) => { if (seen.some((s) => s.isIntersecting)) { watch.disconnect(); queue = queue.then(start); } }, { rootMargin: '500px 0px' }).observe(root);
});
