import { MeshStandardMaterial, CylinderGeometry, ExtrudeGeometry, Shape, Vector3, Object3D, DoubleSide } from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { spangle, paint } from './surface.js';
export const v = (x, y, z) => new Vector3(x, y, z);
export function steelMaterials(envMap) { const zinc = spangle(), coat = paint(), mat = (color, roughness, metalness, more) => new MeshStandardMaterial({ color, roughness, metalness, envMap, ...more }); return {
  channel: mat(0x59636b, .6, .2, { roughnessMap: coat, bumpMap: coat, bumpScale: .25, envMapIntensity: .3 }),
  angle: mat(0x86301f, .78, .05, { roughnessMap: coat, bumpMap: coat, bumpScale: .3, envMapIntensity: .14 }),
  pipe: mat(0xc3c9cc, .52, .95, { roughnessMap: zinc, envMapIntensity: .75 }),
  sheet: mat(0x8e2015, .46, .05, { roughnessMap: coat, side: DoubleSide, envMapIntensity: .2 }),
  screw: mat(0x868c90, .42, .7, { envMapIntensity: .45 }) }; }
export const flat = (g) => (g.index ? g.toNonIndexed() : g); export const join = (a) => mergeGeometries(a.map(flat));

// ---- steel sections, extruded along +Z, with the rolled inner corners real sections have
export const poly = (p) => { const s = new Shape(); p.forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y)); s.closePath(); return s; };
const arc = (cx, cy, r, a, b, k = 4) => Array.from({ length: k + 1 }, (_, i) => { const t = a + (b - a) * i / k; return [cx + Math.cos(t) * r, cy + Math.sin(t) * r]; }), P = Math.PI;
export const angleShape = (w, t) => poly([[0, 0], [w, 0], ...arc(w - t * .5, t * .5, t * .5, 0, P / 2, 3), ...arc(t * 2, t * 2, t, -P / 2, -P, 4), ...arc(t * .5, w - t * .5, t * .5, 0, P / 2, 3), [0, w]]);
export const channelShape = (b, h, t) => poly([[0, 0], [b, 0], ...arc(b - t * .6, t * .6, t * .6, 0, P / 2, 3), ...arc(t * 2, t * 2.2, t, -P / 2, -P, 4), ...arc(t * 2, h - t * 2.2, t, P, P / 2, 4), ...arc(b - t * .6, h - t * .6, t * .6, -P / 2, 0, 3), [b, h], [0, h]]);
export const ext = (s, len) => new ExtrudeGeometry(s, { depth: len, bevelEnabled: false, curveSegments: 4 }), dummy = new Object3D();
export function between(g, a, b, up = v(0, 1, 0)) { dummy.position.copy(a); dummy.up.copy(up); dummy.lookAt(b); dummy.updateMatrix(); return g.applyMatrix4(dummy.matrix); }
const L = angleShape(.11, .014); export const bar = (a, b, up) => between(ext(L, a.distanceTo(b)), a, b, up);
export function pipe(a, b, r = .05) { const len = a.distanceTo(b), t = .008, g = join([new CylinderGeometry(r, r, len, 18, 1, true), new CylinderGeometry(r - t, r - t, len, 18, 1, true).scale(-1, 1, 1)]), u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * 7 * r, u.getY(i) * len * 1.1); g.translate(0, len / 2, 0); g.rotateX(P / 2); return between(g, a, b); }
export const hex = (r, h) => { const c = new CylinderGeometry(r * .94, r, h, 6); c.translate(0, h / 2, 0); return c; }; export const ring = (r, h) => { const c = new CylinderGeometry(r, r, h, 16); c.translate(0, h / 2, 0); return c; };

export const RIB = .2; export const rib = .036; // profile sheet: trapezoid ribs
export function sheet(ribs, len) { const w = ribs * RIB, up = [], t = .005; for (let i = 0; i < ribs; i++) { const x = -w / 2 + i * RIB; up.push([x, 0], [x + RIB * .46, 0], [x + RIB * .6, rib], [x + RIB * .82, rib], [x + RIB * .96, 0]); } up.push([w / 2 + .02, 0]); const g = ext(poly([...up, ...up.slice().reverse().map(([x, y]) => [x, y - t])]), len); return g.translate(0, 0, -len / 2); }
