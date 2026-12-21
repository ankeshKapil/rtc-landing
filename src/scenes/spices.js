// Spices: a masala dabba opens, its katoris fill, and whole spices lie beside it.
import { Group, Mesh, InstancedMesh, MeshStandardMaterial, ExtrudeGeometry, Shape, Object3D, DoubleSide } from 'three';
import { makeStage, rig } from './stage.js';
import { rnd, noise, leafMap, bark as barkMap } from './surface.js';
import { KIND, clove } from './grains.js';
import { heap, powder, lathe, leaf, metal, place, floor, span, smooth } from './heap.js';

const P = Math.PI;
const TIN = [[0, .03], [1.98, .03], [2.04, .06], [2.05, .74], [2.07, .76], [2.09, .74], [2.08, .05], [2.03, 0], [0, 0]];
const CUP = [[0, .05], [.5, .05], [.555, .09], [.575, .5], [.6, .515], [.612, .5], [.6, .48], [.592, .08], [.53, .02], [0, .02]];
const LID = [[0, .16], [1.7, .15], [2.02, .1], [2.12, .04], [2.13, -.16], [2.115, -.16], [2.1, .02], [2.0, .07], [1.7, .12], [0, .13]];

/** A curl of cinnamon bark: a spiral wall, a little uneven along its length. */
function quill(len) {
  const s = new Shape(), pts = [], turn = 4.6; for (let i = 0; i <= 40; i++) { const t = i / 40, a = t * turn * P * .62; pts.push([a, .135 - t * .075]); }
  pts.forEach(([a, r], i) => s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r)); pts.reverse().forEach(([a, r]) => s.lineTo(Math.cos(a) * (r - .017), Math.sin(a) * (r - .017)));
  const g = new ExtrudeGeometry(s, { depth: len, steps: 26, bevelEnabled: false }), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const z = p.getZ(i), k = 1 + (noise(z * .35 + 3, 3.2, 6, 2) - .5) * .28; p.setXYZ(i, p.getX(i) * k, p.getY(i) * k, z); } g.computeVertexNormals(); return g.translate(0, 0, -len / 2);
}

export function mount(root) {
  const st = makeStage({ canvas: root.querySelector('canvas'), box: root.querySelector('.stage'), sun: [-5, 9, 3], size: 4.6, centre: [0, .3, .2], exposure: .82 }), all = new Group(); st.scene.add(all); floor(st, 18);
  const steel = metal(0xc6c8c9, .2, st.chrome, .95), cupSteel = metal(0xcfd1d2, .16, st.chrome, .95), ring = 1.29, at = { haldi: [0, 0] }; ['mirch', 'dhania', 'jeera', 'kalimirch', 'elaichi', 'rai'].forEach((k, i) => { const a = i / 6 * P * 2 + P / 6; at[k] = [Math.sin(a) * ring, Math.cos(a) * ring]; });
  all.add(place(new Mesh(lathe(TIN, 96), steel), 'none', 0, 0, 0)); const cup = lathe(CUP, 56), parts = [];
  Object.entries(at).forEach(([k, [x, z]], i) => { all.add(place(new Mesh(cup, cupSteel), k, x, .03, z)); const y = .44, o = { x, z, y, radius: .575, env: st.studio };
    const h = k === 'haldi' ? powder(k, 0xb87905, { ...o, dome: .2 }) : k === 'mirch' ? powder(k, 0x7d1a0c, { ...o, dome: .2 }) : heap(k, KIND[k], { ...o, dome: .15, wall: .03, count: Math.round(KIND[k].n * .42) }); all.add(...h.add); parts.push([h, .3 + i * .075, .48 + i * .075]); });
  const lid = new Group(); lid.add(place(new Mesh(lathe(LID, 96), steel), 'none', 0, 0, 0), place(new Mesh(lathe([[0, .42], [.13, .41], [.19, .35], [.16, .27], [.09, .22], [.1, .15]], 40), steel), 'none', 0, 0, 0)); all.add(lid);
  // beside the tin: cinnamon, bay leaves, cloves
  const bark = new MeshStandardMaterial({ map: barkMap(), roughness: .95, side: DoubleSide }), sticks = [[-1.95, .14, 2.35, 1.2], [-1.62, .14, 2.62, 1.36], [-1.85, .37, 2.5, 1.0]].map(([x, y, z, a], i) => { const m = place(new Mesh(quill(1.5 - i * .12), bark), 'dalchini', x, y, z); m.rotation.set(0, a, 0); m.rotateZ(i * 2.1); return m; });
  const green = new MeshStandardMaterial({ map: leafMap(.2, .34, .3), roughness: .75, side: DoubleSide }), leaves = [[1.75, .0, 2.55, -1.1], [2.15, .05, 2.2, -.5], [1.5, .09, 2.35, -1.75]].map(([x, y, z, a], i) => { const m = place(new Mesh(leaf(1.45 - i * .1, .3), green), 'tejpatta', x, y, z); m.rotation.y = a; return m; });
  const buds = new InstancedMesh(clove(), new MeshStandardMaterial({ color: 0x3c2115, roughness: .85 }), 26), o = new Object3D(); for (let i = 0; i < 26; i++) { const a = rnd() * 6.3, r = Math.sqrt(rnd()) * .42; o.position.set(-.1 + Math.cos(a) * r, .03 + (i % 3 === 0 ? .035 : 0), 2.68 + Math.sin(a) * r * .55); o.rotation.set(P / 2 + rnd() * .2, 0, rnd() * 6.3); o.updateMatrix(); buds.setMatrixAt(i, o.matrix); } buds.castShadow = buds.receiveShadow = true; buds.frustumCulled = false; buds.userData.kind = 'laung'; const extras = [...sticks, ...leaves, buds]; all.add(...extras);
  // the lid lifts straight up and out of the picture
  function progress(p) { const t = smooth(span(p, 0, .3)); lid.position.set(.6 * t, .76 + t * 6.5, -1.5 * t); lid.rotation.set(-.5 * t, 0, .16 * t); lid.visible = t < 1; parts.forEach(([h, a, b]) => h.set(span(p, a, b))); extras.forEach((m, i) => { const k = 1 - (1 - span(p, .72 + i * .03, .82 + i * .03)) ** 3; m.visible = k > 0; m.userData.y ??= m.position.y; m.position.y = m.userData.y + (1 - k) * 1.4; }); }
  const near = (k, d = .3) => [at[k][0] * .22, .82, d, at[k][0], .45, at[k][1]];
  return rig({ st, root, seconds: 6, progress, distance: (a) => a < 1.25 ? 13.2 / Math.pow(a, .86) : 11.4, hit: (ray) => ray.intersectObjects(all.children, true).map(h => h.object.userData.kind).find(Boolean)?.replace('none', '') || undefined,
    views: { none: [0, .74, 1, 0, .2, .3], ...Object.fromEntries(Object.keys(at).map(k => [k, near(k)])), dalchini: [-.3, .85, .32, -1.8, .2, 2.45], tejpatta: [.3, .7, .34, 1.8, .1, 2.35], laung: [0, .75, .24, -.1, .05, 2.68] } });
}
