// Cement and TMT bars: tied cages stand up, concrete rises around them, and the roof slab is left partly open to show its mesh.
import { Group, Mesh, MeshStandardMaterial, BoxGeometry, CylinderGeometry, TorusGeometry, CircleGeometry, SphereGeometry, CatmullRomCurve3, TubeGeometry, Vector3 } from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { makeStage, rig } from './stage.js';
import { concrete, concreteBump, metres, rnd, fbm, ribs, grit } from './surface.js';
import { v, join, between } from './sections.js';
import { span, smooth } from './heap.js';

const P = Math.PI;
const bar = (a, b, r = .022, seg = 8) => { const len = a.distanceTo(b), g = new CylinderGeometry(r, r, len, seg, 1), u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i), u.getY(i) * len * 2.2); return between(g.translate(0, len / 2, 0).rotateX(P / 2), a, b); };
const stirrup = (w, d, y, x, z, r = .011) => { const p = [[-w, -d], [w, -d], [w, d], [-w, d]]; return p.map(([a, b], i) => { const [c, e] = p[(i + 1) % 4]; return bar(v(x + a, y, z + b), v(x + c, y, z + e), r, 6); }); };

export function mount(root) {
  const st = makeStage({ canvas: root.querySelector('canvas'), box: root.querySelector('.stage'), exposure: .88, size: 7, centre: [0, 1.3, 0] }), all = new Group(), parts = []; st.scene.add(all);
  const skin = concrete(), bump = concreteBump(), rib = ribs(), cast = (color, k = 1) => new MeshStandardMaterial({ color, map: skin, bumpMap: bump, bumpScale: k, roughness: .94, envMap: st.studio, envMapIntensity: .06 });
  const M = { slab: cast(0xffffff), cement: cast(0xd6d8da, .7), tmt: new MeshStandardMaterial({ color: 0x6b6764, metalness: .55, roughness: .55, bumpMap: rib, bumpScale: 1.3, envMap: st.studio, envMapIntensity: .5 }), wire: new MeshStandardMaterial({ color: 0x3a3838, metalness: .7, roughness: .5, envMap: st.studio, envMapIntensity: .5 }), cover: cast(0xc3bfb6, .6), bag: new MeshStandardMaterial({ color: 0xcfcabd, roughness: .8, bumpMap: grit(), bumpScale: .5 }) };
  const add = (kind, mat, g, set) => { const m = new Mesh(g, mat); m.castShadow = m.receiveShadow = true; m.userData.kind = kind; all.add(m); if (set) parts.push((p) => set(m, p)); return m; };
  const drop = (a, b, from = 3) => (m, p) => { const t = span(p, a, b), k = 1 - (1 - t) ** 3; m.visible = t > 0; m.position.y = (1 - k) * from; };

  const pad = add('none', M.slab, metres(new RoundedBoxGeometry(7.6, .24, 5.4, 3, .035), .36)); pad.position.y = -.12; const f = new Mesh(new CircleGeometry(30, 48), st.shade); f.rotation.x = -P / 2; f.position.y = -.2; f.receiveShadow = true; st.scene.add(f);
  const X = [-1.9, 1.9], Z = [-1.25, 1.25], H = 2.7, C = .21, T = .17, W = 2.35, D = 1.7;
  // column cages: eight long bars, rings every hand's width, free ends above the slab
  X.forEach((x, i) => Z.forEach((z, j) => { const c = C - .045, n = i * 2 + j, g = []; [[-c, -c], [0, -c], [c, -c], [c, 0], [c, c], [0, c], [-c, c], [-c, 0]].forEach(([a, b], q) => g.push(bar(v(x + a, 0, z + b), v(x + a + (rnd() - .5) * .02, H + .75 + (q % 2) * .12, z + b + (rnd() - .5) * .02)))); add('tmt', M.tmt, join(g), drop(n * .035, .12 + n * .035, 5));
    const rings = []; for (let y = .1; y < H + .55; y += .17) rings.push(...stirrup(c + .02, c + .02, y, x, z)); add('tmt', M.tmt, join(rings), drop(.1 + n * .03, .22 + n * .03, 4));
    const top = i === 1 && j === 1 ? H * .4 : H; // one column stays half poured
    add('cement', M.cement, metres(new BoxGeometry(C * 2, H, C * 2).translate(x, H / 2, z), .5), (m, p) => { const t = smooth(span(p, .3 + n * .04, .5 + n * .04)); m.visible = t > 0; m.scale.y = Math.max(.001, t * top / H); }); }));
  // beams
  const along = (a, b, side) => { const g = [], cut = side ? v(0, 0, 1) : v(1, 0, 0), up = v(0, 1, 0); for (const s of [-.08, .08]) for (const y of [H + .05, H + .24]) g.push(bar(a.clone().addScaledVector(cut, s).setY(y), b.clone().addScaledVector(cut, s).setY(y))); const len = a.distanceTo(b), dir = b.clone().sub(a).normalize();
    for (let q = .3; q < len; q += .2) { const c = a.clone().addScaledVector(dir, q), p = [[-.095, .03], [.095, .03], [.095, .26], [-.095, .26]].map(([k, y]) => c.clone().addScaledVector(cut, k).setY(H + y)); g.push(...p.map((q0, w) => bar(q0, p[(w + 1) % 4], .01, 6))); } return join(g); };
  [[v(-W, 0, Z[0]), v(W, 0, Z[0]), 1], [v(-W, 0, Z[1]), v(W, 0, Z[1]), 1], [v(X[0], 0, -D), v(X[0], 0, D), 0], [v(X[1], 0, -D), v(X[1], 0, D), 0]].forEach(([a, b, s], i) => add('tmt', M.tmt, along(a, b, s), drop(.48 + i * .02, .58 + i * .02, 3)));
  // shuttering board the slab is poured on, mesh on cover blocks, then the concrete, open at the front corner
  const Y = H + .3, ply = new MeshStandardMaterial({ color: 0x6b4a33, roughness: .7 }); add('none', ply, metres(new BoxGeometry(W * 2 + .3, .04, D * 2 + .3).translate(0, Y - .02, 0)), drop(.55, .63, 2.5));
  const mesh = []; for (let x = -W + .08; x <= W; x += .22) mesh.push(bar(v(x, Y + .07, -D + .02), v(x, Y + .07, D + .08), .016, 6)); for (let z = -D + .08; z <= D; z += .22) mesh.push(bar(v(-W + .02, Y + .1, z), v(W + .08, Y + .1, z), .016, 6)); add('tmt', M.tmt, join(mesh), drop(.63, .74, 2.5));
  const blocks = []; for (let x = -W + .3; x < W; x += .66) for (let z = -D + .19; z < D; z += .66) blocks.push(new BoxGeometry(.09, .055, .09).translate(x, Y + .0275, z)); add('cover', M.cover, join(blocks), drop(.6, .68, 2.5));
  const pour = new BoxGeometry(1, T, 1, 60, 1, 40), pp = pour.attributes.position, base = pp.array.slice(); // the wet edge is uneven
  add('cement', M.cement, pour, (m, p) => { const t = smooth(span(p, .76, .97)); m.visible = t > 0; for (let i = 0; i < pp.count; i++) { const a = base[i * 3] + .5, y = base[i * 3 + 1], b = base[i * 3 + 2] + .5, z = -D + b * D * 2, edge = -W + W * 2 * t * (.6 + .12 * Math.sin(z * 2.1 + 1) + .07 * Math.sin(z * 5.3) - z * .085), low = y < 0 ? .1 : 0; pp.setXYZ(i, -W + (edge + W + low) * a, Y + T / 2 + y, z); } pp.needsUpdate = true; pour.computeVertexNormals(); metres(pour, .5); pour.attributes.uv.needsUpdate = true; });

  // on the ground: bags, a bundle of bars, wire and cover blocks
  const bag = (x, y, z, a) => { const g = new RoundedBoxGeometry(.98, .24, .62, 14, .11), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const e = Math.max(Math.abs(p.getX(i)) / .49, Math.abs(p.getZ(i)) / .31), n = fbm(p.getX(i) * .5 + x + 3, p.getZ(i) * .3 + p.getY(i) + z + 3, 8, 2, 3) - .5; p.setX(i, p.getX(i) * (1 + n * .05)); p.setY(i, p.getY(i) * (1.04 - .42 * e ** 4) + n * .075); } metres(g, 1.4); const k = mergeVertices(g, 1e-4); k.computeVertexNormals(); return k.rotateY(a).translate(x, y, z); };
  const bags = []; [[0, 3], [1, 3], [2, 2]].forEach(([row, n]) => { for (let i = 0; i < n; i++) bags.push(bag(-3.05 + (rnd() - .5) * .06, .12 + row * .2, .35 + i * .67 + row * .06 + (n === 2 ? .3 : 0), (rnd() - .5) * .1)); }); add('bag', M.bag, join(bags), drop(.22, .34, 2));
  const heap = []; for (let r = 0, n = 6, i = 0; r < 4; r++, n--) for (i = 0; i < n; i++) heap.push(bar(v(-1.75 + rnd() * .1, .03 + r * .045, 2.02 + i * .056 + r * .028), v(1.6 + rnd() * .22, .03 + r * .045, 2.02 + i * .056 + r * .028), .027, 9)); add('tmt', M.tmt, join(heap), drop(0, .08, 1.5));
  [[-1.1], [.95]].forEach(([x]) => add('wire', M.wire, new TorusGeometry(.165, .011, 6, 28).scale(1, .62, 1).rotateY(P / 2).translate(x, .1, 2.18), drop(.02, .1, 1.5)));
  const loop = []; for (let i = 0; i <= 420; i++) { const a = i / 420 * P * 2 * 17, r = .25 + rnd() * .018 + Math.sin(i * .11) * .02; loop.push(new Vector3(2.75 + Math.cos(a) * r, .045 + (i % 60) / 60 * .07 + rnd() * .012, .9 + Math.sin(a) * r)); } add('wire', M.wire, new TubeGeometry(new CatmullRomCurve3(loop), 1300, .009, 5), drop(.16, .24, 1.5));
  const cubes = []; for (let i = 0; i < 9; i++) cubes.push(new BoxGeometry(.13, .09, .13).rotateY(rnd() * 3).translate(2.5 + (i % 3) * .22 + rnd() * .05, i > 6 ? .135 : .045, 1.75 + Math.floor(i / 3) % 2 * .24 + rnd() * .04)); add('cover', M.cover, join(cubes), drop(.2, .28, 1.5));

  return rig({ st, root, seconds: 9, progress: (p) => parts.forEach((s) => s(p)), distance: (a) => a < 1.25 ? 17.6 / Math.pow(a, .85) : 15.4, hit: (ray) => ray.intersectObjects(all.children).find((h) => h.object.visible && h.object.userData.kind !== 'none')?.object.userData.kind,
    views: { none: [.62, 1.08, 1, 0, 1.35, .1], tmt: [.72, 1.0, .42, 1.5, 2.6, .9], cement: [.3, 1.0, .55, .3, 2.6, .3], bag: [.25, 1.08, .32, -2.95, .28, 1.0], wire: [.5, .8, .2, 2.75, .1, .95], cover: [.9, .85, .3, 1.7, 3.05, .8] } });
}
