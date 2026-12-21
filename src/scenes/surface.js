// Surfaces painted in code, so no image files have to load.
import { DataTexture, RepeatWrapping, SRGBColorSpace, LinearFilter, LinearMipmapLinearFilter, RGBAFormat } from 'three';
let s = 11; export const rnd = () => (s = (s * 48271) % 2147483647) / 2147483647;
// small screens get half the detail, which also halves the wait
const small = typeof innerWidth === 'number' && innerWidth < 800;
function image(n, f, srgb) { if (small && n > 128) n /= 2; const d = new Uint8Array(n * n * 4); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const c = f(x / n, y / n), i = (y * n + x) * 4; d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; d[i + 3] = 255; } const t = new DataTexture(d, n, n, RGBAFormat); t.wrapS = t.wrapT = RepeatWrapping; t.magFilter = LinearFilter; t.minFilter = LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 8; if (srgb) t.colorSpace = SRGBColorSpace; t.needsUpdate = true; return t; }
const lattice = Array.from({ length: 4096 }, rnd), at = (x, y, p, k) => lattice[(((y % p + p) % p) * 61 + ((x % p + p) % p) * 17 + k * 131) & 4095];
export function noise(u, v, p, k = 0) { const x = u * p, y = v * p, i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j, q = a * a * (3 - 2 * a), r = b * b * (3 - 2 * b); return (at(i, j, p, k) * (1 - q) + at(i + 1, j, p, k) * q) * (1 - r) + (at(i, j + 1, p, k) * (1 - q) + at(i + 1, j + 1, p, k) * q) * r; }
export const fbm = (u, v, p, k = 0, o = 5) => { let t = 0, a = .5, z = 0; for (let i = 0; i < o; i++) { t += noise(u, v, p << i, k + i) * a; z += a; a *= .55; } return t / z; };
export const bell = (x) => Math.exp(-x * x);
const clamp = (v) => Math.max(0, Math.min(255, v)), grey = (v) => [clamp(v), clamp(v), clamp(v)];
// zinc "spangle": flat crystals, each one catching the light a little differently
export function spangle() { const g = 14, p = Array.from({ length: g * g }, () => [rnd(), rnd(), rnd()]); return image(256, (u, v) => { const x = u * g, y = v * g, i = Math.floor(x), j = Math.floor(y); let m = 9, c = 0; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const q = p[((j + b + g) % g) * g + (i + a + g) % g], d = Math.hypot(i + a + q[0] - x, j + b + q[1] - y); if (d < m) { m = d; c = q[2]; } } return grey(118 + c * 96 + fbm(u, v, 16, 3, 3) * 24); }); }
export const concrete = () => image(512, (u, v) => { const f = fbm(u, v, 4, 1), g = fbm(u, v, 32, 7, 4), pit = noise(u, v, 128, 5) > .93 ? 26 : 0, l = 150 + f * 58 + g * 26 - pit; return [clamp(l), clamp(l * .988), clamp(l * .958)]; }, true);
export const concreteBump = () => image(512, (u, v) => grey(70 + fbm(u, v, 24, 7, 5) * 120 - (noise(u, v, 128, 5) > .93 ? 60 : 0)));
export const paint = () => image(256, (u, v) => grey(150 + fbm(u, v, 20, 9, 4) * 70)); // slight unevenness of a sprayed coat
// texture scale in metres, from whichever way each face looks
export function metres(g, k = 1) { const p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv; for (let i = 0; i < p.count; i++) { const x = Math.abs(n.getX(i)), y = Math.abs(n.getY(i)), z = Math.abs(n.getZ(i)); if (y >= x && y >= z) u.setXY(i, p.getX(i) * k, p.getZ(i) * k); else if (x >= z) u.setXY(i, p.getZ(i) * k, p.getY(i) * k); else u.setXY(i, p.getX(i) * k, p.getY(i) * k); } return g; }
let gritTex; export const grit = () => (gritTex ||= image(256, (u, v) => grey(60 + noise(u, v, 128, 3) * 110 + noise(u, v, 64, 8) * 60)));
const mixed = (a, b, t) => a.map((x, i) => clamp(x + (b[i] - x) * t));
/** Leaf skin with veins. Hue 0.1 is dry brown, 0.25 is green. */
export const leafMap = (hue, sat, light) => image(512, (u, v) => { const s = Math.abs(u * 2 - 1), f = (v * 11 + s * 2.3) % 1, vein = Math.max(bell((f > .5 ? f - 1 : f) / .05) * (1 - s * .7), bell(s / .035) * 1.3), l = light * (.72 + fbm(u, v, 6, 4) * .6), dry = Math.max(0, fbm(u, v, 5, 9) - .52) * 1.6, h = hue - dry * .35, k = (n) => { const q = (n + h * 12) % 12, a = sat * Math.min(l, 1 - l); return (l - a * Math.max(-1, Math.min(q - 3, 9 - q, 1))) * 255; }; return mixed([k(0), k(8), k(4)], [150, 150, 96], vein * .4); }, true);
export const bark = () => image(256, (u, v) => { const g = noise(u, v, 8, 2) * .4 + noise(u * 4 % 1, v, 128, 5) * .6; return mixed([82, 38, 18], [150, 88, 48], g); }, true);
/** Woven jute: threads over and under each other. */
export const jute = (bump) => image(512, (u, v) => { const n = 48, x = u * n, y = v * n, over = (Math.floor(x) + Math.floor(y)) % 2, a = Math.sin((x % 1) * Math.PI), b = Math.sin((y % 1) * Math.PI), h = over ? a * (.6 + .4 * b) : b * (.6 + .4 * a), fray = noise(u, v, 128, 3) * .35 + fbm(u, v, 6, 6) * .5; return bump ? grey(40 + h * 190) : mixed([96, 70, 40], [214, 182, 134], h * .72 + fray * .5); }, !bump);
export const hide = (bump) => image(256, (u, v) => { const n = noise(u * 2 % 1, v, 128, 4) * .5 + noise(u, v, 64, 6) * .5; return bump ? grey(90 + n * 120) : grey(205 + n * 50); }, !bump);
/** The slanting ribs rolled into a TMT bar. */
export const ribs = () => image(128, (u, v) => { const a = (v * 10 + (u < .5 ? u : 1 - u) * 2.2) % 1; return grey(70 + bell((a - .5) / .13) * 170); });
