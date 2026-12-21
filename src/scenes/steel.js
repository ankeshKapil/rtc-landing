import { Group, Mesh, InstancedMesh, MeshStandardMaterial, BoxGeometry, CylinderGeometry, CircleGeometry, Matrix4, Quaternion } from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { makeStage, rig } from './stage.js';
import { concrete, concreteBump, metres } from './surface.js';
import { v, steelMaterials, flat, join, channelShape, ext, bar, pipe, hex, ring, RIB, rib, sheet } from './sections.js';

export function mount(root) {
const P = Math.PI, st = makeStage({ canvas: root.querySelector('canvas'), box: root.querySelector('.stage'), exposure: .88 }), { scene } = st, M = steelMaterials(st.studio);

// ---- slab on a studio floor
const slab = new Mesh(metres(new RoundedBoxGeometry(9.6, .26, 6.6, 3, .035), .36), new MeshStandardMaterial({ roughness: .92, envMap: st.studio, map: concrete(), bumpMap: concreteBump(), bumpScale: 1.1, envMapIntensity: .06 })); slab.position.y = -.13; slab.castShadow = slab.receiveShadow = true;
const floor = new Mesh(new CircleGeometry(40, 48), st.shade); floor.rotation.x = -Math.PI / 2; floor.position.y = -.21; floor.receiveShadow = true; scene.add(slab, floor);

const parts = [], shed = new Group(); scene.add(shed);
function part(kind, g, t0, t1, from) { const m = new Mesh(g, M[kind]); m.castShadow = m.receiveShadow = true; m.userData = { kind, t0, t1, from }; shed.add(m); parts.push(m); }
const X = [-4, -1.333, 1.333, 4], HZ = 2.5, EAVE = 3, RIDGE = 4.5, K = (RIDGE - EAVE) / HZ, tilt = Math.atan(K), chord = (z) => RIDGE - K * Math.abs(z);

X.forEach((x, i) => [-1, 1].forEach((s, j) => { // column, base plate, four anchor bolts
  const g = ext(channelShape(.13, .26, .017), EAVE - .03); g.translate(-.065, -.13, 0); g.rotateX(-P / 2); g.rotateY(s > 0 ? P / 2 : -P / 2); g.translate(x, .03, s * HZ);
  const base = metres(new BoxGeometry(.4, .03, .36)).translate(x, .015, s * HZ), bolts = [[-.15, -.13], [.15, -.13], [-.15, .13], [.15, .13]].map(([a, b]) => join([ring(.034, .006), hex(.024, .03), ring(.012, .055)]).translate(x + a, .03, s * HZ + b)), t = (i * 2 + j) * .022;
  part('channel', join([g, base, ...bolts]), t, t + .1, v(0, 6, 0)); }));
X.forEach((x, i) => { // truss with plates at every joint
  const sx = v(1, 0, 0), y = EAVE + .01, end = HZ + .3, g = [], plate = (z, py, w, h) => g.push(metres(new BoxGeometry(.012, h, w)).translate(x - .008, py, z));
  [-1, 1].forEach(s => { g.push(bar(v(x, chord(end), s * end), v(x, RIDGE, 0), sx)); const mz = s * HZ * .5; g.push(bar(v(x, y, 0), v(x, chord(mz), mz), sx), bar(v(x, y, mz), v(x, chord(mz), mz), sx)); plate(mz, chord(mz) - .02, .3, .2); plate(mz, y + .06, .24, .16); plate(s * (HZ - .06), y + .07, .42, .2); });
  g.push(bar(v(x, y, -HZ), v(x, y, HZ), sx), bar(v(x, y, 0), v(x, RIDGE, 0), sx)); plate(0, RIDGE - .08, .36, .24); plate(0, y + .07, .4, .2); part('angle', join(g), .26 + i * .05, .38 + i * .05, v(0, 4.5, 0)); });
const over = .19, lines = [.12, .85, 1.68, 2.52]; let n = 0; // purlins sit on the truss, sheets sit on the purlins
[-1, 1].forEach(s => lines.forEach(z => { const y = chord(z) + over; part('pipe', pipe(v(-4.45, y, s * z), v(4.45, y, s * z)), .5 + n * .013, .6 + n * .013, v(s * 10, 0, 0)); n++; }));
[.55, 1.6, 2.7].forEach(y => { part('pipe', pipe(v(-4.12, y, -HZ - .19), v(4.12, y, -HZ - .19), .04), .5 + n * .013, .6 + n * .013, v(-10, 0, 0)); n++; part('pipe', pipe(v(-4.12, y, -HZ - .15), v(-4.12, y, HZ), .04), .5 + n * .013, .6 + n * .013, v(0, 0, 10)); n++; });

const reach = HZ + .5, slant = Math.hypot(reach, K * reach), lift = over + .068; n = 0;
for (let c = 0; c < 9; c++) [-1, 1].forEach(s => { const g = sheet(5, slant); g.rotateX(s * tilt); g.translate(-4.5 + c + .5, chord(reach / 2) + lift + (c % 2) * .004, s * reach / 2); part('sheet', g, .7 + n * .009, .78 + n * .009, v(0, 3.2, s * 4)); n++; });
{ const cap = (s) => metres(new BoxGeometry(9.08, .006, .3)).translate(0, 0, .15).rotateX(tilt).rotateY(s > 0 ? 0 : P).translate(0, RIDGE + lift + rib + .015, 0); part('sheet', join([cap(1), cap(-1), new CylinderGeometry(.03, .03, 9.08, 12).rotateZ(P / 2).translate(0, RIDGE + lift + rib + .008, 0)]), .87, .92, v(0, 3, 0)); }
for (let c = 0; c < 8; c++) { const g = sheet(5, 2.86); g.rotateX(-P / 2); g.rotateY(P); g.translate(-3.5 + c, 1.46, -HZ - .235); part('sheet', g, .72 + c * .012, .8 + c * .012, v(0, 0, -6)); }
for (let c = 0; c < 3; c++) { const g = sheet(5, 2.86); g.rotateX(-P / 2); g.rotateY(-P / 2); g.translate(-4.165, 1.46, -2.1 + c); part('sheet', g, .8 + c * .015, .88 + c * .015, v(-6, 0, 0)); }

// ---- self-drilling screws: hex head on a washer, on the ribs, along every purlin
const spots = []; [-1, 1].forEach(s => lines.slice(1).forEach(z => { for (let c = 0; c < 22; c++) spots.push([v(-4.5 + RIB * (c * 2 + .71), chord(z) + lift + rib / Math.cos(tilt) + .002, s * z), s]); }));
const tone = (g, k) => { const c = g.attributes.normal.clone(); c.array.fill(k); return flat(g.setAttribute('color', c)); }; M.screw = M.screw.clone(); M.screw.vertexColors = true; // black rubber washer under a zinc one
const screws = new InstancedMesh(join([tone(ring(.034, .007), .03), tone(ring(.028, .004).translate(0, .007, 0), .8), tone(hex(.018, .022).translate(0, .011, 0), 1)]), M.screw, spots.length); screws.userData.kind = 'screw'; screws.castShadow = screws.receiveShadow = true; screws.frustumCulled = false; shed.add(screws);
const q = new Quaternion(), m4 = new Matrix4(), one = v(1.25, 1.25, 1.25), none = v(0, 0, 0), ax = v(1, 0, 0);
function placeScrews(p) { spots.forEach(([at, s], i) => { const t = Math.min(1, Math.max(0, (p - .9 - i / spots.length * .07) / .03)); q.setFromAxisAngle(ax, s * tilt); m4.compose(v(at.x, at.y + (1 - t) * 1.2, at.z), q, t > 0 ? one : none); screws.setMatrixAt(i, m4); }); screws.instanceMatrix.needsUpdate = true; }

// ---- building up, and fading the rest when one product is picked
const ease = (t) => 1 - Math.pow(1 - t, 4), kinds = Object.keys(M), op = Object.fromEntries(kinds.map(k => [k, 1]));
function progress(p) { parts.forEach(m => { const u = m.userData, t = Math.min(1, Math.max(0, (p - u.t0) / (u.t1 - u.t0))); m.visible = t > 0; m.position.copy(u.from).multiplyScalar(1 - ease(t)); }); placeScrews(p); }
function change(sel, k) { let busy = false; for (const m of kinds) { const to = sel === 'none' || sel === m || (sel === 'screw' && m === 'sheet') ? 1 : m === 'sheet' ? .05 : .13, d = to - op[m]; if (Math.abs(d) > .004) { op[m] += d * k; busy = true; } else op[m] = to; const thin = op[m] < .99, c = M[m]; if (c.transparent !== thin) { c.transparent = thin; c.depthWrite = !thin; c.needsUpdate = true; } c.opacity = op[m]; } shed.children.forEach(o => o.castShadow = op[o.userData.kind] > .6); return busy; }
// each view: turn, height, distance, look at x, y, z
return rig({ st, root, progress, change, distance: (a) => a < 1.25 ? 25.5 / Math.pow(a, .9) : 20.5,
  views: { none: [.62, 1.33, 1, 0, 1.75, 0], channel: [.5, 1.42, .55, 2.2, 1.5, 1.6], angle: [1.0, 1.5, .56, 2.6, 3.45, 0], pipe: [.66, 1.2, .62, 1.4, 3.2, .6], sheet: [.72, 1.12, .8, .4, 2.7, .2], screw: [1.05, 1.12, .15, 1.6, 3.72, 1.55] },
  hit: (ray) => ray.intersectObjects(shed.children).find(h => h.object.visible && op[h.object.userData.kind] > .5)?.object.userData.kind });
}
