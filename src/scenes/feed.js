// Cattle feed: six iron pans fill up, with an open jute sack behind them.
import { Group, Mesh, MeshStandardMaterial, BufferGeometry, Float32BufferAttribute, DoubleSide } from 'three';
import { makeStage, rig } from './stage.js';
import { spangle, jute, fbm, noise } from './surface.js';
import { KIND } from './grains.js';
import { heap, lathe, place, floor, span } from './heap.js';

const P = Math.PI, PAN = [[0, .05], [.62, .05], [.9, .12], [1.12, .27], [1.24, .47], [1.27, .5], [1.31, .5], [1.325, .475], [1.31, .455], [1.275, .46], [1.15, .24], [.92, .08], [.64, .005], [0, 0]];

/** An open jute sack: full below, creased towards the mouth, the edge rolled outward so its inside shows. */
function sack(r, high) {
  const rows = 64, turn = 50, seg = 120, spot = (i, j) => { const t = i / rows, body = Math.min(1, t / (turn / rows)), roll = Math.max(0, (i - turn) / (rows - turn)), a0 = roll * P * 1.7, a = j / seg * P * 2, u = j / seg;
    const belly = .8 + .26 * Math.sin(Math.min(1, body * 1.16) * P * .62) - .1 * body ** 5, foot = Math.min(1, .72 + body * 3.2), sq = 1 + .07 * Math.cos(a * 4 + .5), crease = (fbm(u, .3 + t * .12, 10, 3, 3) - .5) * .2 * body ** 1.5 + (noise(u, t * .6, 6, 8) - .5) * .12;
    const q = r * belly * foot * sq * (1 + crease * (1 - roll * .4)) + (roll ? .13 - Math.cos(a0) * .13 : 0); return [Math.cos(a) * q, Math.max(.01, body * high + Math.sin(a0) * .13 + (noise(u, .5, 7, 5) - .5) * .12 * body), Math.sin(a) * q * .86]; };
  return [[0, turn, false], [turn, rows, true]].map(([from, to, inside]) => { const p = [], uv = [], ix = []; for (let i = from; i <= to; i++) for (let j = 0; j <= seg; j++) { p.push(...spot(i, j)); uv.push(j / seg * 5, i / rows * 2.6); if (i < to && j < seg) { const k = (i - from) * (seg + 1) + j, d = k + seg + 1; ix.push(...(inside ? [k, k + 1, d, k + 1, d + 1, d] : [k, d, k + 1, k + 1, d, d + 1])); } }
    const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(p, 3)); g.setAttribute('uv', new Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals();
    const n = g.attributes.normal; for (let i = 0; i <= to - from; i++) { const a = i * (seg + 1), b = a + seg, x = n.getX(a) + n.getX(b), y = n.getY(a) + n.getY(b), z = n.getZ(a) + n.getZ(b), l = Math.hypot(x, y, z); n.setXYZ(a, x / l, y / l, z / l); n.setXYZ(b, x / l, y / l, z / l); } return g; });
}

export function mount(root) {
  const st = makeStage({ canvas: root.querySelector('canvas'), box: root.querySelector('.stage'), sun: [-6, 10, 4], size: 6, centre: [0, .5, -.8], exposure: .82 }), all = new Group(), heaps = []; st.scene.add(all); floor(st, 24);
  const iron = new MeshStandardMaterial({ color: 0xa4a9ac, metalness: .9, roughness: .62, roughnessMap: spangle(), envMap: st.chrome, envMapIntensity: .85, side: DoubleSide }), pan = lathe(PAN, 80), at = { khal: [-2.72, 1.25], binola: [0, 1.25], sarson: [2.72, 1.25], chokar: [-2.72, -1.45], churi: [0, -1.45], pellet: [2.72, -1.45] };
  Object.entries(at).forEach(([k, [x, z]], i) => { all.add(place(new Mesh(pan, iron), k, x, 0, z)); const o = KIND[k], h = heap(k, o, { x, z, y: .42, radius: 1.2, dome: .34, count: o.n * 1.5, env: st.studio, wall: .06 }); all.add(...h.add); heaps.push([h, i * .11, i * .11 + .4]); });
  const cloth = new MeshStandardMaterial({ map: jute(), bumpMap: jute(true), bumpScale: 2.4, roughness: 1, side: DoubleSide });
  [[-1.55, -4.0, 1.12, 1.75, 'churi'], [1.5, -4.15, 1.18, 1.95, 'pellet']].forEach(([x, z, r, high, k]) => { sack(r, high).forEach((g) => all.add(place(new Mesh(g, cloth), k, x, 0, z))); const o = KIND[k], h = heap(k, o, { x, z, y: high - .2, radius: r * .86, dome: .3, count: o.n * 1.1, env: st.studio }); all.add(...h.add); h.set(1); });
  const near = (k) => [at[k][0] * -.06, .84, .36, at[k][0], .45, at[k][1]];
  return rig({ st, root, seconds: 6, progress: (p) => heaps.forEach(([h, a, b]) => h.set(span(p, a, b))), distance: (a) => a < 1.25 ? 18.6 / Math.pow(a, .9) : 16.2, hit: (ray) => ray.intersectObjects(all.children)[0]?.object.userData.kind,
    views: { none: [0, .86, 1, 0, .5, -1.0], ...Object.fromEntries(Object.keys(at).map((k) => [k, near(k)])) } });
}
