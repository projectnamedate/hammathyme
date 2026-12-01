// Every stack in the game, written the way loktar's kit writes a part: fn(x, y, z) returns a material or null,
// x forward, y across, z up, measured from the middle of the cell. Long props run along x, the way their
// collision circles do in sim/park.ts.
import type { PartDef } from './atlas.ts';

const ell = (x: number, y: number, rx: number, ry: number) => (x * x) / (rx * rx) + (y * y) / (ry * ry) <= 1;
const hsh = (x: number, y: number, z: number, s = 0) => {
  let h = Math.imul((Math.floor(x) + 97) * 374761393 + (Math.floor(y) + 31) * 668265263 + (Math.floor(z) + 7) * 2147483647 + s * 1274126177, 1);
  h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};
const P = (name: string, w: number, h: number, layers: number, fn: PartDef['fn']): PartDef => ({ name, w, h, layers, fn });

// ------------------------------------------------------------------ the scroller
function head(up: boolean) {
  return (x: number, y: number, z: number) => {
    const zc = z + 0.5 - 4.8, r2 = 5.3 * 5.3 - zc * zc * 1.25;
    if (r2 <= 0 || x * x + y * y * 1.08 > r2) return null;
    if (z >= 7) return 'hair';
    if (z === 6) return x > 2.2 && Math.abs(y) < 3 && hsh(x, y, z) < 0.5 ? 'skin' : 'hair';    // a ragged fringe
    if (x < -1.4 && z >= 1) return 'hair';
    if (Math.abs(y) > 3.9 && z >= 5) return 'hair';
    if (Math.abs(y) > 4.4 && z >= 3 && z <= 4 && x > -1 && x < 1.5) return 'skin';           // ears
    const eyeZ = up ? 4 : 3;
    if (x > 3.0 && z === eyeZ && Math.abs(y) > 0.9 && Math.abs(y) < 2.5) return 'eye';
    if (up && x > 3.4 && z === 2 && Math.abs(y) < 1.1) return 'mouth';
    if (!up && x > 2.4 && z <= 5) return 'skinLit';                                        // the screen lights the face
    return 'skin';
  };
}
export const HERO: PartDef[] = [
  P('head_down', 12, 12, 10, head(false)),
  P('head_up', 12, 12, 10, head(true)),
  P('torso', 11, 16, 12, (x, y, z) => {
    if (z <= 1) return ell(x, y, 2.5, 4.2) ? 'jeans' : null;
    if (z === 11) return ell(x, y, 2.3, 2.8) ? 'hoodDark' : null;
    if (x < -2.0 && z >= 8 && Math.abs(y) < 3.2) return 'hoodDark';                          // the hood at the back
    const ry = z >= 8 ? 6.7 : 4.9 + 1.5 * Math.min(1, (z - 2) / 6), rx = z >= 8 ? 2.9 : 3.3;
    if (!ell(x, y, rx, ry)) return null;
    if (z === 2) return 'cuff';
    if (x > 2.3 && z >= 3 && z <= 5 && Math.abs(y) < 3.2) return 'hoodDark';                 // kangaroo pocket
    if (x > 2.2 && z >= 7 && z <= 9 && Math.abs(y) > 0.7 && Math.abs(y) < 1.7) return 'string';
    return 'hood';
  }),
  P('arm', 5, 5, 1, (x, y) => (ell(x, y, 1.9, 1.9) ? 'hood' : null)),
  P('cuffd', 5, 5, 1, (x, y) => (ell(x, y, 1.8, 1.8) ? 'cuff' : null)),
  P('hand', 5, 5, 1, (x, y) => (ell(x, y, 1.4, 1.4) ? 'skin' : null)),
  P('thigh', 5, 5, 1, (x, y) => (ell(x, y, 2.3, 2.3) ? 'jeans' : null)),
  P('shin', 5, 5, 1, (x, y) => (ell(x, y, 2.0, 2.0) ? 'jeans' : null)),
  P('boot', 8, 5, 3, (x, y, z) => {
    if (!(x > -2.6 && x < (z === 2 ? 1.2 : 3.4) && Math.abs(y) < 2.0)) return null;
    if (z === 0) return 'sole';
    if (z === 2 && x > -0.5 && Math.abs(y) < 0.8) return 'lace';
    return 'shoe';
  }),
  P('phone', 4, 7, 1, (x, y) => (Math.abs(x) < 1.6 && Math.abs(y) < 3 ? (Math.abs(x) < 1.1 && Math.abs(y) < 2.5 ? 'screen' : 'phone') : null)),
];

// ------------------------------------------------------------------ a good dog (two walkers glued together)
export const DOG: PartDef[] = [
  P('dog_body', 15, 9, 6, (x, y, z) => {
    const zc = z - 2.6, k = 1 - (zc * zc) / 10; if (k <= 0) return null;
    if (!ell(x, y, 6.6 * Math.sqrt(k), 3.3 * Math.sqrt(k))) return null;
    if (x > 3.5 && z <= 2) return 'dogWhite';
    if (x > 4.6 && z >= 4) return 'collar';
    if (z >= 5 && x < 2 && x > -4) return hsh(x, y, 0) < 0.3 ? 'dogDark' : 'dog';
    return 'dog';
  }),
  P('dog_head', 9, 8, 7, (x, y, z) => {
    if (x > 1.6 && z >= 1 && z <= 3 && Math.abs(y) < 1.9 && x < 4.4) return x > 3.4 && z >= 2 ? 'nose' : z === 1 && x > 2.6 && Math.abs(y) < 0.8 ? 'tongue' : 'dogWhite';
    const zc = z - 3.2;
    if (Math.abs(y) > 2.2 && Math.abs(y) < 3.9 && z >= 2 && z <= 5 && x > -1.6 && x < 0.8) return 'dogDark';   // floppy ears
    if (!ell(x + 0.6, y, 2.9 - Math.abs(zc) * 0.25, 2.4 - Math.abs(zc) * 0.2) || z > 5 || z < 1) return null;
    if (x > 1.2 && z === 4 && Math.abs(y) > 0.7 && Math.abs(y) < 1.8) return 'eye';
    return 'dog';
  }),
  P('dog_leg', 3, 3, 1, (x, y) => (ell(x, y, 1.2, 1.2) ? 'dog' : null)),
  P('dog_paw', 4, 3, 1, (x, y) => (ell(x - 0.3, y, 1.6, 1.2) ? 'dogWhite' : null)),
  P('dog_tail', 3, 3, 1, (x, y) => (ell(x, y, 1.0, 1.0) ? 'dog' : null)),
];

// ------------------------------------------------------------------ notifications
function eyes(x: number, y: number, z: number, front: number, ez: number) { return x > front && z === ez && Math.abs(y) > 0.7 && Math.abs(y) < 2.0; }
export const CRITTER_PARTS: PartDef[] = [
  P('ping', 10, 10, 9, (x, y, z) => {
    if (z <= 1) return Math.abs(y) > 1.0 && Math.abs(y) < 2.6 && Math.abs(x) < 1.4 ? 'feet' : null;
    const zc = z - 4.6, r2 = 4.4 * 4.4 - zc * zc * 1.15; if (r2 <= 0 || x * x + y * y > r2) return null;
    if (z >= 7 && ell(x - 0.6, y - 1.4, 1.9, 1.9)) return 'white';
    if (eyes(x, y, z, 3.0, 4)) return 'eye';
    return 'red';
  }),
  P('dm', 12, 11, 8, (x, y, z) => {
    if (z === 0) return Math.abs(y) > 1.2 && Math.abs(y) < 2.8 && Math.abs(x) < 1.5 ? 'feet' : null;
    if (x < -3.5 && y > 2 && y < 4.6 && z <= 2 && x > -6) return 'blue';                         // the bubble's tail
    const rx = 5.2, ry = 4.2, cr = 1.8;
    const qx = Math.max(Math.abs(x) - (rx - cr), 0), qy = Math.max(Math.abs(y) - (ry - cr), 0);
    if (qx * qx + qy * qy > cr * cr || z > 6) return null;
    if (z === 6 && Math.abs(x) < 0.6 && (Math.abs(y - 2.2) < 0.6 || Math.abs(y) < 0.6 || Math.abs(y + 2.2) < 0.6)) return 'white';  // typing...
    if (eyes(x, y, z, 4.2, 3)) return 'eye';
    if (z >= 5 && ell(x - 2.5, y - 3, 1.4, 1.4)) return 'badge';
    return 'blue';
  }),
  P('group', 8, 8, 6, (x, y, z) => {
    if (z === 0) return Math.abs(y) > 0.6 && Math.abs(y) < 1.8 && Math.abs(x) < 1 ? 'feet' : null;
    const zc = z - 3, r2 = 3.2 * 3.2 - zc * zc * 1.3; if (r2 <= 0 || x * x + y * y > r2) return null;
    if (z >= 4 && ell(x, y - 1.3, 1.1, 1.1)) return 'white';
    if (x > 2.0 && z === 3 && Math.abs(y) > 0.4 && Math.abs(y) < 1.6) return 'eye';
    return 'pink';
  }),
  P('news', 14, 12, 9, (x, y, z) => {
    if (z === 0) return Math.abs(y) > 1.5 && Math.abs(y) < 3.5 && Math.abs(x) < 1.6 ? 'feet' : null;
    if (!(Math.abs(x) < 6 && Math.abs(y) < 5) || z > 8) return null;
    if (z === 8) return Math.abs(x) < 5.5 && Math.abs(y) < 4.5 ? (Math.floor(y + 6) % 2 === 0 && Math.abs(x) < 4 ? 'ink' : 'paper') : null;
    if (z === 5 || z === 6) return 'ink';                                                       // the BREAKING band
    if (eyes(x, y, z, 5.0, 3)) return 'eye';
    return 'yellow';
  }),
  P('streak', 11, 11, 12, (x, y, z) => {
    if (z === 0) return Math.abs(y) > 1 && Math.abs(y) < 2.5 && Math.abs(x) < 1.3 ? 'feet' : null;
    const t = (z - 1) / 11, r = 4.6 * (1 - Math.pow(t, 1.4)) + 0.4, lean = t * t * 2.2;
    const d = Math.hypot(x + lean, y);
    if (d > r) return null;
    if (eyes(x, y, z, 2.4, 4)) return 'eye';
    if (d < r * 0.55 && z >= 3) return 'flameTip';
    return 'flame';
  }),
  P('post', 10, 13, 2, (x, y, z) => {
    if (!(Math.abs(x) < 4.6 && Math.abs(y) < 6)) return null;
    if (z === 0) return 'ink';
    if (x > 2.6) return 'blue';
    if (Math.abs(x + 2) < 1.4 && Math.abs(y + 3) < 1.6) return 'badge';
    return Math.abs(x) < 1.6 && Math.abs(y) < 4.6 && Math.floor(x + 4) % 2 === 0 ? 'feedGlass' : 'paper';
  }),
  P('invite', 12, 12, 10, (x, y, z) => {
    if (z === 0) return Math.abs(y) > 1.3 && Math.abs(y) < 3 && Math.abs(x) < 1.5 ? 'feet' : null;
    if (z === 9) return Math.abs(x) < 0.8 && (Math.abs(y - 2.5) < 0.8 || Math.abs(y + 2.5) < 0.8) ? 'ink' : null;   // binder rings
    if (!(Math.abs(x) < 5 && Math.abs(y) < 5)) return null;
    if (z >= 6) return z === 8 && Math.abs(x) < 3 && Math.abs(y) < 3 && hsh(x, y, 1) < 0.5 ? 'violet' : z >= 7 && x < -1.5 ? 'violet' : z === 8 ? 'paper' : 'violet';
    if (eyes(x, y, z, 4.2, 3)) return 'eye';
    return 'paper';
  }),
];

// ------------------------------------------------------------------ grass to touch
function tufts(x: number, y: number, z: number, base: number, top: number, seed: number) {
  const hgt = base + Math.floor(hsh(x * 0.5, y * 0.5, 0, seed) * (top - base + 1) + ((Math.sin(x * 0.9 + seed) + Math.sin(y * 1.1 - seed)) * 0.6));
  if (z > hgt) return null;
  if (z === hgt && hsh(x, y, 3, seed) < 0.06) return hsh(x, y, 4, seed) < 0.5 ? 'petalW' : 'petalY';
  return hsh(x * 0.7, y * 0.7, z, seed) < 0.55 ? 'lush' : 'lush2';
}
export const PATCH_PARTS: PartDef[] = [
  P('planter', 22, 22, 7, (x, y, z) => {
    const q = Math.max(Math.abs(x), Math.abs(y));
    if (q > 10.5) return null;
    if (q > 8.6) return z <= 2 ? (z === 2 ? 'stone' : 'stoneDark') : null;
    if (z === 0) return null;
    if (z === 1) return 'soil';
    return tufts(x, y, z, 3, 6, 1);
  }),
  P('bed', 22, 22, 6, (x, y, z) => {
    const r = Math.hypot(x, y) + (hsh(x, y, 9) - 0.5) * 1.6;
    if (r > 10) return null;
    if (z === 0) return 'soil';
    return tufts(x, y, z, r > 8 ? 1 : 2, r > 7 ? 4 : 5, 2);
  }),
  P('ring', 30, 30, 5, (x, y, z) => {
    const r = Math.hypot(x, y);
    if (r > 14.5 || r < 5) return null;
    if (r > 12.8 || r < 6.6) return z <= 1 ? (z === 1 ? 'stone' : 'stoneDark') : null;
    if (z === 0) return 'soil';
    return tufts(x, y, z, 2, 4, 3);
  }),
];

// ------------------------------------------------------------------ the park
function canopy(seed: number, lumps: [number, number, number, number][], autumn: boolean) {
  return (x: number, y: number, z: number) => {
    if (z < 17 && ell(x, y, z < 2 ? 2.6 : 1.8, z < 2 ? 2.6 : 1.8)) return 'trunk';
    for (const [cx, cy, cz, r] of lumps) {
      const dx = x - cx, dy = y - cy, dz = (z - cz) * 1.25;
      if (dx * dx + dy * dy + dz * dz <= r * r * (0.86 + 0.28 * hsh(x * 0.5, y * 0.5, z * 0.5, seed))) {
        const k = hsh(x / 3, y / 3, z / 3, seed);
        if (autumn && k > 0.86) return 'petalY';
        return k < 0.35 ? 'leafDark' : k < 0.7 ? 'leaf' : 'leaf2';
      }
    }
    return null;
  };
}
export const PROP_PARTS: PartDef[] = [
  P('tree0', 32, 32, 36, canopy(1, [[0, 0, 24, 12], [5, -4, 20, 9], [-5, 5, 21, 9], [2, 6, 28, 8]], false)),
  P('tree1', 32, 32, 36, canopy(2, [[0, 0, 26, 11], [-6, -3, 21, 8.5], [6, 4, 22, 8.5], [-2, 5, 30, 7]], false)),
  P('tree2', 32, 32, 36, canopy(3, [[1, -1, 23, 12.5], [-4, 6, 27, 8], [6, 2, 19, 8]], true)),
  P('pine', 22, 22, 34, (x, y, z) => {
    if (z < 6) return ell(x, y, 1.6, 1.6) ? 'trunk' : null;
    const t = (z - 6) / 27, tier = ((z - 6) % 7) / 7, r = 10 * (1 - t) * (0.7 + 0.3 * (1 - tier)) + 0.6;
    if (!ell(x, y, r, r)) return null;
    return hsh(x / 2, y / 2, z / 2, 5) < 0.3 ? 'leafDark' : 'pine';
  }),
  P('bench', 24, 10, 8, (x, y, z) => {
    if (z <= 2) return (Math.abs(x) > 8.5 && Math.abs(x) < 10.5 && Math.abs(y) < 3.2) ? 'iron' : null;
    if (z === 3) return Math.abs(x) < 11 && Math.abs(y) < 3.8 && Math.floor(y + 4) % 3 !== 2 ? 'wood' : (Math.abs(x) > 10.5 && Math.abs(x) < 11.5 && Math.abs(y) < 3.8 ? 'iron' : null);
    if (z >= 4 && z <= 7) return y < -3.2 && y > -4.9 && Math.abs(x) < 11 && z !== 5 ? 'wood' : (Math.abs(x) > 10.4 && Math.abs(x) < 11.6 && y < -2.8 && y > -4.9 ? 'iron' : null);
    return null;
  }),
  P('lamp', 6, 6, 24, (x, y, z) => {
    if (z < 2) return ell(x, y, 2.1, 2.1) ? 'iron' : null;
    if (z < 20) return ell(x, y, 0.85, 0.85) ? 'iron' : null;
    if (z === 20 || z === 23) return ell(x, y, 2.4, 2.4) ? 'iron' : null;
    return ell(x, y, 2.1, 2.1) ? 'lamp' : null;
  }),
  P('bin', 8, 8, 8, (x, y, z) => {
    if (!ell(x, y, 3, 3)) return null;
    if (z === 7) return ell(x, y, 2.2, 2.2) ? 'iron' : null;
    if (z === 6) return 'iron';
    return 'ironGreen';
  }),
  P('fountain', 46, 46, 11, (x, y, z) => {
    const r = Math.hypot(x, y);
    if (r > 22) return null;
    if (r > 18) return z <= 3 ? 'stone' : null;
    if (r > 3.2 && r <= 18) return z <= 1 ? (z === 1 ? 'water' : 'stoneDark') : null;
    if (z <= 7) return r <= 2.6 ? 'stone' : null;
    if (z === 8) return r < 8 ? (r < 6.5 ? 'water' : 'stone') : null;
    if (z === 7 && r < 8) return 'stone';
    return r < 1.2 ? 'stone' : null;
  }),
  P('kiosk', 26, 22, 21, (x, y, z) => {
    if (z >= 18) return Math.abs(x) < 12 && Math.abs(y) < 10 ? (z === 20 ? 'teal' : 'stoneDark') : null;
    if (z >= 15 && z <= 16 && y > 8 && y < 11 && Math.abs(x) < 11) return Math.floor(x + 12) % 4 < 2 ? 'canvasA' : 'canvasB';   // awning over the hatch
    if (!(Math.abs(x) < 10 && Math.abs(y) < 8) || z > 17) return null;
    if (y > 7 && Math.abs(x) < 7 && z >= 7 && z <= 12) return 'glass';
    if (z <= 1) return 'stoneDark';
    return 'cream';
  }),
  P('cart', 22, 22, 22, (x, y, z) => {
    if (z >= 18 && z <= 19) { const r = Math.hypot(x, y); if (r > 10.5 - (z - 18) * 3) return null; const a = Math.atan2(y, x); return Math.floor((a + Math.PI) / (Math.PI / 4)) % 2 ? 'canvasA' : 'pinkCart'; }
    if (z === 20) return Math.hypot(x, y) < 1.5 ? 'canvasB' : null;
    if (z > 8) return Math.hypot(x, y) < 0.8 ? 'iron' : null;
    if (Math.abs(y) > 6.5 && Math.abs(y) < 7.6 && (x * x + (z - 2) * (z - 2)) < 6.5) return 'tire';
    if (x < -5.5 && x > -8 && Math.abs(y) < 5 && z >= 5 && z <= 6) return 'iron';                  // handle
    if (!(Math.abs(x) < 5 && Math.abs(y) < 6.5) || z < 2) return null;
    if (z === 8) return 'cream';
    return Math.floor(z) % 3 === 0 ? 'cream' : 'pinkCart';
  }),
  P('truck', 50, 26, 20, (x, y, z) => {
    if (Math.abs(y) > 9.5 && Math.abs(y) < 11.5 && ((x - 14) ** 2 + (z - 2.5) ** 2 < 8 || (x + 14) ** 2 + (z - 2.5) ** 2 < 8)) return 'tire';
    if (y > 10 && y < 14 && x > -12 && x < 10 && z >= 13 && z <= 14) return Math.floor(x + 20) % 4 < 2 ? 'canvasA' : 'canvasB';
    if (!(Math.abs(x) < 22 && Math.abs(y) < 10) || z < 3 || z > 17) return null;
    if (z === 17) return 'cream';
    if (x > 18 && z >= 10 && z <= 15 && Math.abs(y) < 8.5) return 'glass';
    if (y > 9 && x > -11 && x < 9 && z >= 8 && z <= 12) return 'glass';
    return z <= 8 ? 'cream' : 'teal';
  }),
  P('hedge', 34, 12, 9, (x, y, z) => {
    const q = Math.max(Math.abs(x) / 16.5, Math.abs(y) / 5.4) + (z >= 7 ? (z - 6) * 0.04 : 0);
    if (q > 1 - hsh(x, y, z, 8) * 0.06) return null;
    return hsh(x / 2, y / 2, z / 2, 9) < 0.35 ? 'leafDark' : 'hedge';
  }),
  P('rock', 13, 11, 6, (x, y, z) => {
    const r = 5.6 - z * 0.55 + (hsh(x / 2, y / 2, z, 4) - 0.5) * 1.4;
    return ell(x, y, r, r * 0.8) ? 'rock' : null;
  }),
  P('flowers', 15, 15, 3, (x, y, z) => {
    if (Math.hypot(x, y) > 6.8 + hsh(x, y, 0, 6)) return null;
    const hgt = 1 + Math.floor(hsh(x, y, 1, 6) * 2.2);
    if (z > hgt) return null;
    if (z === hgt && hsh(x, y, 2, 6) < 0.28) { const k = hsh(x, y, 5, 6); return k < 0.35 ? 'petalP' : k < 0.7 ? 'petalY' : 'petalW'; }
    return 'grass';
  }),
  P('duck', 9, 6, 5, (x, y, z) => {
    if (z <= 2 && ell(x + 0.6, y, 3.4, 2.1) && !(z === 2 && x > 1.4)) return z === 2 && x < -1.6 ? 'duckHead' : 'duck';
    if (z >= 2 && z <= 4 && ell(x - 2.2, y, 1.2, 1.1)) return z === 3 && x > 2.6 && Math.abs(y) > 0.3 ? 'eye' : 'duckHead';
    if (z === 3 && x > 2.9 && x < 4.4 && Math.abs(y) < 0.6) return 'bill';
    return null;
  }),
  P('swing', 26, 14, 18, (x, y, z) => {
    if (z >= 16) return Math.abs(x) < 12 && Math.abs(y) < 0.8 ? 'iron' : null;
    const lean = (16 - z) / 16 * 4.5;
    if (Math.abs(Math.abs(x) - 11) < 0.8 && Math.abs(Math.abs(y) - lean) < 0.8) return 'iron';
    if (z >= 6 && Math.abs(Math.abs(x) - 4.5) < 2.2 && Math.abs(y) < 0.6 && (Math.abs(x - 4.5) < 0.6 || Math.abs(x + 4.5) < 0.6 || Math.abs(Math.abs(x) - 6.2) < 0.6 || Math.abs(Math.abs(x) - 2.8) < 0.6)) return 'iron';
    if (z === 5 && Math.abs(Math.abs(x) - 4.5) < 2.2 && Math.abs(y) < 1.4) return x > 0 ? 'plastic' : 'plastic2';
    return null;
  }),
  P('slide', 30, 12, 14, (x, y, z) => {
    if (x < -9 && x > -12 && Math.abs(Math.abs(y) - 3) < 0.8 && z <= 13) return 'iron';
    if (x < -9 && x > -12 && Math.abs(y) < 3 && z % 3 === 0 && z <= 11) return 'iron';
    if (x >= -9 && x < -5 && Math.abs(y) < 3.6 && (z === 11 || z === 12)) return z === 12 ? 'plastic2' : 'iron';
    const sz = 11 - (x + 5) * (10 / 17);
    if (x >= -5 && x < 12 && Math.abs(y) < 3.2 && z >= sz - 1 && z <= sz + (Math.abs(y) > 2.2 ? 1.5 : 0)) return Math.abs(y) > 2.2 ? 'plastic2' : 'plastic';
    return null;
  }),
  P('feed', 34, 10, 62, (x, y, z) => {
    // a phone the size of a building, screen to the camera (+y). The middle layers are identical in shape, so
    // drawing them with an offset scrolls the feed up the screen.
    const half = 15.5, r = 3;
    const qx = Math.max(Math.abs(x) - (half - r), 0), qz = Math.max(Math.abs(z - 31) - (31 - r), 0);
    if (qx * qx + qz * qz > r * r || Math.abs(y) > 3.6) return null;
    if (y > 2.6 && Math.abs(x) < 13.5 && z > 4 && z < 56) {
      const row = (z - 5) % 9, card = row >= 1 && row <= 7;
      if (card && Math.abs(x) < 12) {
        if (row >= 5 && x < -6) return 'feedHot';                      // a red like-heart
        return row === 7 || row === 1 ? 'feedLit' : (x < -6 ? 'paper' : (Math.abs(x + 1) < 4.5 && row >= 3 && row <= 5 ? 'feedLit' : 'paper'));
      }
      return 'feedGlass';
    }
    return y > 2.6 ? 'ink' : 'feedGlass';
  }),
  P('badgeBall', 12, 12, 11, (x, y, z) => {
    const zc = z - 5, r2 = 5.4 * 5.4 - zc * zc; if (r2 <= 0 || x * x + y * y > r2) return null;
    if (y > 3.4 && z >= 3 && z <= 7 && Math.abs(x) < 1.5 && !(z === 4)) return 'white';    // the "!"
    return 'badge';
  }),
  P('sign', 5, 12, 12, (x, y, z) => {
    if (z < 7) return ell(x, y, 0.8, 0.8) ? 'wood' : null;
    if (Math.abs(x) < 0.8 && Math.abs(y) < 5) return z === 7 || z === 11 || Math.abs(y) > 4.2 ? 'signRed' : 'sign';
    return null;
  }),
  P('rack', 18, 5, 7, (x, y, z) => {
    if (Math.abs(y) > 0.7) return null;
    for (const cx of [-5.5, 0, 5.5]) {
      const dx = x - cx;
      if (z < 4 && Math.abs(Math.abs(dx) - 2.5) < 0.6) return 'iron';
      if (z >= 4 && Math.abs(Math.hypot(dx, (z - 4) * 1.2) - 2.5) < 0.7) return 'iron';
    }
    return null;
  }),
  P('reeds', 7, 7, 11, (x, y, z) => {
    const h = 5 + Math.floor(hsh(x, y, 0, 11) * 6);
    if (hsh(x, y, 1, 11) > 0.42 || z > h) return null;
    return z >= h - 1 && hsh(x, y, 2, 11) < 0.35 ? 'trunk' : 'reed';
  }),
  P('post', 3, 3, 9, (x, y) => (ell(x, y, 1.1, 1.1) ? 'wood' : null)),
  P('rail', 2, 2, 1, (x, y) => (ell(x, y, 0.8, 0.8) ? 'wood' : null)),
  P('bollard', 4, 4, 7, (x, y, z) => (ell(x, y, 1.6, 1.6) ? (z >= 5 ? 'stone' : 'iron') : null)),
  P('pigeon', 7, 5, 4, (x, y, z) => {
    if (z === 0) return Math.abs(y) < 1 && Math.abs(x) < 0.6 ? 'bill' : null;
    if (z >= 1 && z <= 2 && ell(x + 0.5, y, 2.8, 1.6)) return z === 2 && x > 0.8 ? 'pigeonNeck' : 'pigeon';
    if (z >= 2 && ell(x - 2, y, 1, 1)) return z === 3 && x > 2.4 && Math.abs(y) > 0.3 ? 'eye' : 'pigeon';
    return null;
  }),
  P('blanket', 28, 28, 1, (x, y) => (Math.abs(x) < 13 && Math.abs(y) < 13 ? ((Math.floor(x / 3.25 + 8) + Math.floor(y / 3.25 + 8)) % 2 ? 'canvasB' : 'canvasA') : null)),
];
export const TUFTS: PartDef[] = [0, 1, 2].map((v) => P('tuft' + v, 5, 5, 4, (x, y, z) => {
  const blades = [[-1.2, 0.4, 3 + (v === 1 ? 1 : 0)], [0.6, -1.1, 2 + v % 2], [1.1, 1.0, 3], [-0.2, -0.1, 4 - (v === 2 ? 1 : 0)]];
  for (const [bx, by, bh] of blades) if (Math.abs(x - bx) < 0.6 && Math.abs(y - by) < 0.6 && z < bh) return z >= bh - 1 ? 'leaf2' : z === 0 ? 'leafDark' : 'grass';
  return null;
}));
// people: the scroller's parts recoloured. Each set gets a suffix (torso_j1, head_down_j1 ...)
export const NPCS: Record<string, Record<string, string>> = {
  _j1: { hood: 'npcTeal', hoodDark: 'npcTeal', cuff: 'npcTeal', jeans: 'npcBlack', skin: 'skin2', skinLit: 'skinLit2', hair: 'hair' },
  _j2: { hood: 'npcLilac', hoodDark: 'npcLilac', cuff: 'npcLilac', jeans: 'jeans', skin: 'skin', hair: 'hairBlond' },
  _s1: { hood: 'npcMustard', hoodDark: 'npcMustard', cuff: 'npcMustard', jeans: 'npcBlack', skin: 'skin3', hair: 'hairGrey' },
  _s2: { hood: 'npcRed', hoodDark: 'npcRed', cuff: 'npcRed', jeans: 'jeans', skin: 'skin2', skinLit: 'skinLit2', hair: 'hair' },
};
const PEOPLE: PartDef[] = Object.entries(NPCS).flatMap(([suf, map]) => HERO.map((p) => P(p.name + suf, p.w, p.h, p.layers, (x, y, z) => {
  const m = p.fn(x, y, z); return m ? map[m] ?? m : null;
})));

// what an ignored notification turns into: butterflies in its own colour, songbirds
const WINGS = ['red', 'blue', 'pink', 'yellow', 'flame', 'violet'];
export const FAUNA: PartDef[] = [
  ...WINGS.map((m) => P('bfly_open_' + m, 9, 14, 1, (x, y) => {
    if (Math.abs(y) < 0.6 && Math.abs(x) < 3.2) return 'feet';
    const ay = Math.abs(y);
    if (ell(x - 0.8, ay - 3.4, 3.0, 2.6)) return (ay > 5.2 && x > 0) || (x > 2.6 && ay > 4) ? 'white' : m;
    if (ell(x + 2.0, ay - 2.6, 1.9, 2.0)) return ay > 3.8 ? 'feet' : m;
    return null;
  })),
  ...WINGS.map((m) => P('bfly_shut_' + m, 9, 3, 4, (x, y, z) => {
    if (z === 0) return Math.abs(y) < 0.6 && Math.abs(x) < 3.2 ? 'feet' : null;
    return Math.abs(y) < 0.6 && ell(x - 0.3, (z - 1.5) * 0.6, 2.8, 1.6) ? m : null;
  })),
  P('bird_up', 9, 11, 3, (x, y, z) => {
    if (z === 0) return ell(x, y, 3, 1.4) ? 'pigeon' : null;
    if (z === 1) { if (ell(x - 2.6, y, 1.2, 1.1)) return x > 3.2 ? 'bill' : 'dogDark'; return ell(x, y, 2.6, 1.3) ? 'dog' : null; }
    return Math.abs(y) > 1 && Math.abs(y) < 5 && ell(x + 0.5, 0, 1.8, 3) ? 'dogDark' : null;
  }),
  P('bird_down', 9, 11, 2, (x, y, z) => {
    if (z === 0) return (Math.abs(y) > 1 && ell(x + 0.5, Math.abs(y) - 3.2, 1.6, 2.2)) || ell(x, y, 3, 1.4) ? (Math.abs(y) > 1 ? 'dogDark' : 'pigeon') : null;
    if (ell(x - 2.6, y, 1.2, 1.1)) return x > 3.2 ? 'bill' : 'dogDark';
    return ell(x, y, 2.6, 1.3) ? 'dog' : null;
  }),
];
export const ALL_PARTS = [...HERO, ...DOG, ...CRITTER_PARTS, ...PATCH_PARTS, ...PROP_PARTS, ...TUFTS, ...FAUNA, ...PEOPLE];
