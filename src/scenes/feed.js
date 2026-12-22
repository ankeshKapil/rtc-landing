// Cattle feed: six iron pans fill up, with an open jute sack behind them.
import { Group, Mesh, MeshStandardMaterial, DoubleSide } from 'three';
import { makeStage, rig } from './stage.js';
import { spangle, jute } from './surface.js';
import { KIND } from './grains.js';
import { heap, lathe, place, floor, span, sack } from './heap.js';

const P = Math.PI, PAN = [[0, .05], [.62, .05], [.9, .12], [1.12, .27], [1.24, .47], [1.27, .5], [1.31, .5], [1.325, .475], [1.31, .455], [1.275, .46], [1.15, .24], [.92, .08], [.64, .005], [0, 0]];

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
