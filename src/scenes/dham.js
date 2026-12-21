// Himachali dham: dish by dish on a pattal of leaves, with the brass pots it is cooked in behind.
import { Group, Mesh, MeshStandardMaterial, MeshPhysicalMaterial, DoubleSide, Color, SphereGeometry, BufferGeometry, Float32BufferAttribute } from 'three';
import { makeStage, rig } from './stage.js';
import { leafMap, fbm, noise, rnd, grit } from './surface.js';
import { KIND } from './grains.js';
import { heap, lathe, leaf, metal, place, floor, span, smooth } from './heap.js';

const P = Math.PI;
/** A dona: a small bowl folded from a leaf, with an uneven edge. */
function dona(r, o) { const rows = 16, seg = 64, p = [], uv = [], ix = []; for (let i = 0; i <= rows; i++) for (let j = 0; j <= seg; j++) { const t = i / rows, a = j / seg * P * 2, fold = Math.abs(Math.sin(a * 2 + o)) ** 6, q = r * (.5 + .5 * t ** .7) * (t ? 1 : 0) * (1 - fold * .06 * t), y = .34 * t ** 1.8 + (noise(j / seg, .4, 9, 3 + o) - .5) * .07 * t; p.push(Math.cos(a) * q, .03 + y, Math.sin(a) * q); uv.push(.5 + Math.cos(a) * t * .48, .5 + Math.sin(a) * t * .3); if (i < rows && j < seg) { const k = i * (seg + 1) + j; ix.push(k, k + 1, k + seg + 1, k + 1, k + seg + 2, k + seg + 1); } } const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(p, 3)); g.setAttribute('uv', new Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); return g; }
/** The top of a curry: uneven, with oil that catches the light. */
function gravy(r, colour, oil, env) { const n = 40, seg = 72, p = [], c = [], ix = [], a0 = rnd() * 9, one = new Color(colour), two = new Color(oil), k = new Color(); for (let i = 0; i <= n; i++) for (let j = 0; j <= seg; j++) { const t = i / n, a = j / seg * P * 2, x = Math.cos(a) * t, z = Math.sin(a) * t, f = fbm(x * .5 + .5 + a0, z * .5 + .5 + a0, 7, 3, 4); p.push(x * r, (f - .5) * .1 * (1 - t ** 8), z * r); k.copy(one).lerp(two, Math.min(1, Math.max(0, f - .52) * 7)); c.push(k.r, k.g, k.b); if (i < n && j < seg) { const q = i * (seg + 1) + j; ix.push(q, q + 1, q + seg + 1, q + 1, q + seg + 2, q + seg + 1); } } const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(p, 3)); g.setAttribute('color', new Float32BufferAttribute(c, 3)); g.setIndex(ix); g.computeVertexNormals(); return new Mesh(g, new MeshPhysicalMaterial({ vertexColors: true, roughness: .42, clearcoat: .8, clearcoatRoughness: .16, envMap: env, envMapIntensity: .55 })); }

const POT = [[0, .02], [.55, .02], [.95, .16], [1.22, .5], [1.3, .85], [1.2, 1.2], [.94, 1.5], [.78, 1.66], [.76, 1.78], [.86, 1.9], [1.0, 1.96], [1.02, 1.93], [.88, 1.86], [.72, 1.76], [.72, 1.64], [.88, 1.46], [1.12, 1.18], [1.2, .85], [0, .3]];

export function mount(root) {
  const st = makeStage({ canvas: root.querySelector('canvas'), box: root.querySelector('.stage'), sun: [-5, 9, 3], size: 5, centre: [0, .4, -.6], exposure: .84 }), all = new Group(), parts = []; st.scene.add(all); floor(st, 20);
  const green = [leafMap(.19, .36, .24), leafMap(.16, .36, .27)].map((map) => new MeshStandardMaterial({ map, roughness: .8, side: DoubleSide })), leaves = [];
  for (let i = 0; i < 10; i++) { const a = i / 10 * P * 2 + .1, m = place(new Mesh(leaf(2.35, .74), green[i % 2]), 'none', Math.sin(a) * 1.28, .012 + (i % 2) * .022 + i * .002, Math.cos(a) * 1.28); m.rotation.y = a; m.scale.y = .5; all.add(m); leaves.push(m); }
  const mid = place(new Mesh(leaf(2.5, 1.0), green[0]), 'none', 0, .05, 0); mid.scale.y = .3; mid.rotation.y = .5; all.add(mid); leaves.push(mid);

  const pour = (set, a, b) => parts.push((p) => set(span(p, a, b)));
  // rice in the middle, straight on the leaf
  { const o = { ...KIND.rice, tint: ['#f1eee4', '#e9e5d8', '#f5f3eb', '#e2ddce'], half: .1 }, h = heap('chawal', o, { x: 0, z: .05, y: .1, radius: 1.02, dome: .42, count: 2100, env: st.studio, wall: 0 }); all.add(...h.add); pour(h.set, .14, .38); }
  const curries = [['madra', -1.5, .75, 0xb9822c, 0xd9a63a, 'chana', .5, ['#cba55c', '#bf9549', '#d5b36e']], ['rajma', -1.42, -.75, 0x4a1a0c, 0x8a3412, 'rajma', .55, null], ['mah', 0, -1.62, 0x231610, 0x4d2c14, 'moong', .4, ['#2a1a12', '#1d120d', '#38241a']], ['khatta', 1.42, -.75, 0x3a180a, 0x742f10, 'chana', .16, ['#3b2414', '#2d1b10', '#4a2d18']]];
  curries.forEach(([kind, x, z, colour, oil, grain, much, tint], i) => { const a = .32 + i * .12, bowl = place(new Mesh(dona(.66, i), green[(i + 1) % 2]), kind, x, .05, z); all.add(bowl); parts.push((p) => { const t = span(p, a - .14, a - .04); bowl.visible = t > 0; bowl.position.y = .05 + (1 - t) ** 2 * 1.6; });
    const top = place(gravy(.52, colour, oil, st.chrome), kind, x, .26, z); all.add(top); parts.push((p) => { const t = smooth(span(p, a, a + .12)); top.visible = t > .02; top.scale.setScalar(.35 + .65 * t); top.position.y = .1 + .16 * t; });
    const o = { ...KIND[grain], rough: .38, coat: .5, ...(tint && { tint }) }, h = heap(kind, o, { x, z, y: .275, radius: .49, dome: .06, count: o.n * much, env: st.chrome, wall: 0 }); h.add[0].material.visible = false; all.add(h.add[1]); pour(h.set, a + .05, a + .2); });
  // meetha: sweet yellow rice with raisins
  { const x = 1.5, z = .75, a = .8, bowl = place(new Mesh(dona(.66, 5), green[0]), 'meetha', x, .05, z), o = { ...KIND.rice, tint: ['#e2a02a', '#d68f1c', '#ecb347', '#dc9826'], coat: .5, rough: .4 }, h = heap('meetha', o, { x, z, y: .25, radius: .53, dome: .15, count: 760, env: st.studio, wall: 0 }); all.add(bowl, ...h.add); parts.push((p) => { const t = span(p, a - .14, a - .04); bowl.visible = t > 0; bowl.position.y = .05 + (1 - t) ** 2 * 1.6; }); pour(h.set, a, a + .16);
    const wrinkled = new SphereGeometry(1, 16, 12), w = wrinkled.attributes.position; for (let i = 0; i < w.count; i++) { const k = 1 + (noise(w.getX(i) * .5 + 3, w.getY(i) * .5 + w.getZ(i) * .3 + 3, 9, 4) - .5) * .5; w.setXYZ(i, w.getX(i) * k * .075, w.getY(i) * k * .042, w.getZ(i) * k * .045); } wrinkled.computeVertexNormals(); const skin = new MeshPhysicalMaterial({ color: 0x3f1c0c, roughness: .5, clearcoat: .4 });
    const nuts = [[-.18, .12], [.2, .2], [.05, -.2], [.3, -.1], [-.32, -.12], [-.05, .36]].map(([dx, dz]) => { const m = place(new Mesh(wrinkled, skin), 'meetha', x + dx, .25 + .16 * (1 - (dx * dx + dz * dz) / .36) + .02, z + dz); m.rotation.y = rnd() * 6; all.add(m); return m; }); parts.push((p) => nuts.forEach((m, i) => { m.visible = p > a + .15 + i * .006; })); }
  // the pots
  const brass = metal(0xc79a4b, .3, st.chrome, .85), copper = metal(0xb4694a, .34, st.chrome, .85); brass.roughnessMap = copper.roughnessMap = grit(); brass.roughness = .5; copper.roughness = .52; const pot = lathe(POT, 96);
  [[-1.45, -3.75, .95, brass], [1.15, -3.95, 1.1, copper]].forEach(([x, z, k, mat]) => { const m = place(new Mesh(pot, mat), 'none', x, 0, z); m.scale.setScalar(k); all.add(m); });

  const near = (x, z) => [x * .1, .78, .34, x, .3, z];
  return rig({ st, root, seconds: 8, progress: (p) => { leaves.forEach((m, i) => { const t = span(p, i * .008, i * .008 + .07); m.visible = t > 0; m.scale.x = m.scale.z = .5 + .5 * smooth(t); }); parts.forEach((s) => s(p)); }, distance: (a) => a < 1.25 ? 15.4 / Math.pow(a, .88) : 13.4,
    hit: (ray) => { const k = ray.intersectObjects(all.children).map((h) => h.object.userData.kind)[0]; return k === 'none' ? undefined : k; }, views: { none: [0, .86, 1, 0, .3, -1.35], chawal: near(0, .05), madra: near(-1.5, .75), rajma: near(-1.42, -.75), mah: near(0, -1.62), khatta: near(1.42, -.75), meetha: near(1.5, .75) } });
}
