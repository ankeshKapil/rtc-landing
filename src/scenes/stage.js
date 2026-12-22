// Shared stage for every product scene: draws only when something changes. While things move it draws one quick
// frame at a time; once still, it averages many frames with the light moved a little each time, which gives the
// soft shadows and shading of a photo, and then stops.
import { Scene, PerspectiveCamera, CylinderGeometry, Float32BufferAttribute, WebGLRenderer, HemisphereLight, DirectionalLight, WebGLRenderTarget, HalfFloatType, ShaderMaterial, Mesh, PlaneGeometry, OrthographicCamera, NoBlending, NeutralToneMapping, PMREMGenerator, MeshBasicMaterial, SphereGeometry, Color, DepthTexture, AlwaysDepth, BackSide, DoubleSide, PCFShadowMap, Vector3, Vector2, Raycaster, ShadowMaterial } from 'three';

import { bell } from './surface.js';
import { scrolling } from './quiet.js';

export const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const halton = (i, b) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; };

export function makeStage({ canvas, box, sun = [6, 11, 7], size = 9, centre = [0, 1.6, 0], samples = 96, exposure = 1, alive = false }) {
  const gl = new WebGLRenderer({ canvas, alpha: true, antialias: alive, powerPreference: 'low-power' });
  // sharp on phone screens (up to 3x), but never more than about 1.3 million pixels, so big screens stay at 2x
  const sharpness = () => Math.min(devicePixelRatio, Math.max(2, Math.min(3, Math.sqrt(1.3e6 / Math.max(1, box.clientWidth * box.clientHeight)))));
  gl.setPixelRatio(sharpness()); gl.setClearColor(0, 0); gl.debug.checkShaderErrors = false;
  gl.toneMapping = NeutralToneMapping; gl.toneMappingExposure = exposure;
  gl.shadowMap.enabled = true; gl.shadowMap.type = PCFShadowMap; gl.shadowMap.autoUpdate = false;
  const scene = new Scene(), cam = new PerspectiveCamera(28, 1, .5, 120), mid = new Vector3(...centre);

  // light: a key light like a softbox, and a sky dome sampled one direction at a time
  const hemi = new HemisphereLight(0xffffff, 0xb9b4ac, 1), key = new DirectionalLight(0xfff1de, 3.3), dome = new DirectionalLight(0xf3f7ff, 1);
  for (const [l, px] of [[key, 2048], [dome, 1024]]) { l.castShadow = true; l.shadow.mapSize.set(px, px); Object.assign(l.shadow.camera, { left: -size, right: size, top: size, bottom: -size, near: 1, far: 50 }); l.shadow.bias = -.0004; l.shadow.normalBias = size * .0035; l.target.position.copy(mid); scene.add(l, l.target); }
  scene.add(hemi); let studio;
  // what polished steel mirrors: a table and walls that are not evenly bright, so round vessels show streaks
  let shine; const chrome = () => { if (shine) return shine; const s = new Scene(), n = 72, band = (y0, y1, r0, r1, f) => { const g = new CylinderGeometry(r1, r0, y1 - y0, n, 1, true).translate(0, (y0 + y1) / 2, 0), p = g.attributes.position, c = []; for (let i = 0; i < p.count; i++) { const k = f(Math.atan2(p.getX(i), p.getZ(i)), p.getY(i) > (y0 + y1) / 2); c.push(k, k, k * 1.02); } g.setAttribute('color', new Float32BufferAttribute(c, 3)); s.add(new Mesh(g, new MeshBasicMaterial({ vertexColors: true, side: DoubleSide }))); };
    const streak = (a) => .5 + .5 * Math.sin(a * 5 + 1.3 * Math.sin(a * 3 + 1)), lamp = (a, at, w) => bell(((a - at + 9.425) % 6.283 - 3.1416) / w);
    band(-12, 0, 5, 20, (a, top) => (top ? .5 : .85) * (.45 + .55 * streak(a)) + lamp(a, .75, .16) * 2.6 + lamp(a, -1.25, .1) * 1.5); band(0, 14, 20, 12, (a) => .22 + .3 * streak(a + 1) + lamp(a, .75, .3) * 4.5 + lamp(a, -1.25, .18) * 2.6); band(14, 14.1, 12, .01, () => 2.4); band(-12.1, -12, .01, 5, () => .75);
    return shine = new PMREMGenerator(gl).fromScene(s, .012).texture; };
  { const s = new Scene(), panel = (w, h, x, y, z, k) => { const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ color: new Color(k, k, k), side: DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
    s.add(new Mesh(new SphereGeometry(30, 24, 12), new MeshBasicMaterial({ color: new Color(.42, .43, .45), side: BackSide })));
    panel(26, 14, 0, 18, 2, 5); panel(9, 20, 17, 7, 9, 7); panel(5, 18, -19, 5, 3, 3.4); panel(14, 5, -4, 6, -20, 2.4); panel(40, 40, 0, -12, 0, .3);
    studio = new PMREMGenerator(gl).fromScene(s, .015).texture; }

  const target = (n) => new WebGLRenderTarget(4, 4, { type: HalfFloatType, samples: n }), live = target(4), shot = target(0); if (alive) live.depthTexture = new DepthTexture(4, 4); let sum = target(0), next = target(0);
  const quad = new Mesh(new PlaneGeometry(2, 2)), flat = new OrthographicCamera(-1, 1, 1, -1, 0, 1), vs = 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
  const mix2 = new ShaderMaterial({ vertexShader: vs, blending: NoBlending, depthTest: false, uniforms: { a: { value: null }, b: { value: null }, k: { value: 0 } }, fragmentShader: 'varying vec2 u;uniform sampler2D a,b;uniform float k;void main(){gl_FragColor=mix(texture2D(a,u),min(texture2D(b,u),vec4(40.)),k);}' });
  const out = new ShaderMaterial({ vertexShader: vs, blending: NoBlending, depthTest: alive, depthFunc: AlwaysDepth, uniforms: { a: { value: null }, b: { value: null }, k: { value: 0 }, d: { value: live.depthTexture } }, fragmentShader: 'varying vec2 u;uniform sampler2D a,b' + (alive ? ',d' : '') + ';uniform float k;void main(){vec4 c=mix(texture2D(a,u),texture2D(b,u),k);gl_FragColor=vec4(c.rgb/max(c.a,1e-4),1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n gl_FragColor=vec4(gl_FragColor.rgb*c.a,c.a);' + (alive ? 'gl_FragDepth=texture2D(d,u).r;' : '') + '}' });
  const pass = (m, to) => { quad.material = m; gl.setRenderTarget(to); gl.render(quad, flat); };
  const show = (k) => { out.uniforms.a.value = live.texture; out.uniforms.b.value = sum.texture; out.uniforms.k.value = k; pass(out, null); if (alive) { gl.autoClear = false; gl.render(movers, cam); gl.autoClear = true; } };

  // traffic and people never stop, so they are drawn over the finished still picture: only they cost anything each frame
  const movers = new Scene(); let life = () => {}, clock = 0; if (alive) { const sky = hemi.clone(), day = new DirectionalLight(key.color, 3.3); sky.intensity = 1.5; day.position.set(...sun); movers.add(sky, day); }

  const S = new Vector3(...sun).add(mid), side = new Vector3().crossVectors(new Vector3(...sun), new Vector3(0, 1, 0)).normalize(), up = new Vector3().crossVectors(side, new Vector3(...sun)).normalize();
  const moving = () => { key.position.copy(S); dome.position.copy(mid).add(new Vector3(-3, 18, 2)); dome.intensity = 1.3; hemi.intensity = 1.05; };
  const sampled = (i) => { const r = Math.sqrt(halton(i, 2)) * size * .2, a = halton(i, 3) * 6.2832; key.position.copy(S).addScaledVector(side, Math.cos(a) * r).addScaledVector(up, Math.sin(a) * r);
    const y = Math.sqrt(1 - halton(i, 5) * .9), q = Math.sqrt(1 - y * y), b = halton(i, 7) * 6.2832; dome.position.set(Math.cos(b) * q, y, Math.sin(b) * q).multiplyScalar(20).add(mid); dome.intensity = 3.1; hemi.intensity = .38; };

  let lite = false, raf = 0, last = 0, seen = false, shown = false, off = false, n = 0, stale = true, slow = 0, step = () => 0, framed = () => {}, w = 4, h = 4;
  // the light only has to be redone when a product moved, not when just the camera did
  function quick(what) { if (what > 1 || stale) { moving(); gl.shadowMap.needsUpdate = true; stale = false; } gl.setRenderTarget(live); gl.clear(); gl.render(scene, cam); n = 0; show(0); }
  function settle() { n++; stale = true; sampled(n); cam.setViewOffset(w, h, halton(n, 2) - .5, halton(n, 3) - .5, w, h); gl.shadowMap.needsUpdate = true; gl.setRenderTarget(shot); gl.clear(); gl.render(scene, cam); cam.clearViewOffset();
    mix2.uniforms.a.value = sum.texture; mix2.uniforms.b.value = shot.texture; mix2.uniforms.k.value = 1 / n; pass(mix2, next); [sum, next] = [next, sum]; const k = Math.min(1, Math.max(0, (n - 10) / 26)); show(k * k * (3 - 2 * k)); }
  // the shaders are compiled in the background before the first frame; compiling them while drawing freezes the page
  let compiled = null, ok; const ready = new Promise((r) => ok = r);
  const prepare = () => { gl.setRenderTarget(live); compiled = gl.compileAsync(scene, cam).then(() => { gl.setRenderTarget(null); return alive && gl.compileAsync(movers, cam); }).catch(() => {}).then(() => { compiled = true; wake(); }); };
  function tick(now) { raf = 0; if (!seen || off) return; if (compiled !== true) { compiled ?? prepare(); return; } const gap = now - last, dt = Math.min(.1, gap / 1000); last = now; slow += (Math.min(gap, 200) - slow) * .06;
    if (slow > 34 && !lite) { lite = true; samples = 48; gl.setPixelRatio(Math.min(devicePixelRatio, 2)); fit(); } // slower phone: fewer frames, and no sharper than 2x
    if (slow > 110) { off = true; gl.forceContextLoss(); return; } // far too slow: the page goes back to the picture
    const busy = step(dt); framed(cam, w, h); if (alive) life(clock += dt); if (busy || !n && !live.drawn) { live.drawn = true; quick(busy); ok(); raf = requestAnimationFrame(tick); } else if (n < samples && scrolling()) raf = requestAnimationFrame(tick); // the soft light waits while the page scrolls
    else if (n < samples) { settle(); raf = requestAnimationFrame(tick); } else if (alive && !still) { show(1); raf = requestAnimationFrame(tick); } }
  function wake() { live.drawn = false; n = 0; if (!raf && seen && !off) { last = performance.now(); raf = requestAnimationFrame(tick); } }
  // out of view a scene keeps only its last picture and gives the working memory back, so a page with many scenes fits on a phone
  const buffers = (a, b) => [live, shot, sum, next].forEach((t) => t.setSize(a, b)), release = () => { buffers(4, 4); for (const { shadow } of [key, dome]) { shadow.map?.dispose(); shadow.map = null; } stale = true; };
  const fit = () => { w = box.clientWidth; h = box.clientHeight; if (!lite) gl.setPixelRatio(sharpness()); gl.setSize(w, h, false); const r = gl.getPixelRatio(); if (seen) buffers(w * r, h * r); cam.aspect = w / h; cam.updateProjectionMatrix(); wake(); }; new ResizeObserver(fit).observe(box);
  new IntersectionObserver((all) => { const e = all.at(-1), was = shown; seen = e.isIntersecting; shown = e.intersectionRatio > .4; if (!seen) release(); else { const r = gl.getPixelRatio(); buffers(w * r, h * r); if (!was || !raf) wake(); } }, { threshold: [.02, .45] }).observe(box);

  // sideways drag turns the scene; up and down still scrolls the page
  let down = null; const ray = new Raycaster(), pt = new Vector2(), on = { drag() {}, tap() {} };
  canvas.addEventListener('pointerdown', e => { down = { x: e.clientX, y: e.clientY }; on.drag(0, true); });
  addEventListener('pointermove', e => { if (down && Math.abs(e.clientX - down.x) > 5) { on.drag(e.clientX - down.x); wake(); } });
  addEventListener('pointercancel', () => down = null);
  addEventListener('pointerup', e => { const d = down; down = null; if (!d || e.target !== canvas || Math.hypot(e.clientX - d.x, e.clientY - d.y) > 8) return; const r = canvas.getBoundingClientRect(); pt.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ray.setFromCamera(pt, cam); on.tap(ray); });
  const shade = new ShadowMaterial({ color: 0x1c222b, opacity: .5 });
  return { lights: { key, dome, hemi }, movers, studio, get chrome() { return chrome(); }, gl, scene, cam, wake, on, ready, shade, onStep: f => step = f, onFrame: f => framed = f, onLife: f => life = f, shown: () => shown, state: () => ({ n, samples, lite, slow }) };
}

// Camera, tapping and product buttons, shared by every scene. The animation plays by itself, once, when the scene comes into view; a `ready` scene starts complete.
export function rig({ st, root, views, distance, hit, change = () => {}, progress, seconds = 8, ready = still }) {
  const tau = Math.PI * 2, eye = [...views.none], goal = [...eye]; let sel = 'none', from = 0, prog = -1, aim = ready ? 1 : 0, auto = !ready;
  st.onFrame((cam) => { const r = distance(cam.aspect) * eye[2]; cam.position.set(eye[3] + Math.sin(eye[0]) * Math.sin(eye[1]) * r, eye[4] + Math.cos(eye[1]) * r, eye[5] + Math.cos(eye[0]) * Math.sin(eye[1]) * r); cam.lookAt(eye[3], eye[4], eye[5]); cam.updateMatrixWorld(); });
  function select(k) { sel = k === sel ? 'none' : k; views[sel].forEach((x, i) => goal[i] = i ? x : x + Math.round((eye[0] - x) / tau) * tau); if (sel !== 'none') { auto = false; aim = 1; } root.dispatchEvent(new CustomEvent('pick', { detail: sel })); st.wake(); }
  st.on.drag = (dx, start) => { if (start) from = goal[0]; else goal[0] = from - dx * .008; };
  st.on.tap = (ray) => { const k = hit(ray); if (k) select(k); else if (sel !== 'none') select(sel); };
  st.onStep((dt) => { let busy = 0; const k = still ? 1 : 1 - Math.exp(-dt * 5);
    if (auto) { if (!st.shown()) return 0; aim = Math.min(1, aim + dt / seconds); if (aim < 1) busy = 2; else auto = false; }
    const p = still || auto || prog < 0 ? aim : prog + (aim - prog) * (1 - Math.exp(-dt * 9)); if (Math.abs(p - prog) > 1e-4) { prog = Math.abs(aim - p) < .001 ? aim : p; progress(prog); busy = 2; }
    goal.forEach((g, i) => { const d = g - eye[i]; if (Math.abs(d) > .0006) { eye[i] += d * k; busy ||= 1; } });
    return change(sel, k) ? 2 : busy; });
  root.querySelectorAll('[data-kind]').forEach(b => b.addEventListener('click', () => select(b.dataset.kind)));
  progress(prog = still ? 1 : 0); st.wake();
  return { state: st.state, ready: st.ready, select, set: (p) => { auto = false; aim = p; st.wake(); } };
}
