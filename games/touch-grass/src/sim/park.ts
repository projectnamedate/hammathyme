// A park from a seed: ground plan, grass, water, fences, props and the patches of grass you have to touch.
// Pure data, no drawing; the same seed always gives the same park.
import { rng, range, pick, int, TAU, type Rng } from '../core/rng.ts';
import type { Theme } from './content.ts';

export type PropKind = 'tree' | 'pine' | 'bench' | 'lamp' | 'bin' | 'fountain' | 'kiosk' | 'cart' | 'truck' | 'hedge'
  | 'rock' | 'flowers' | 'duck' | 'swing' | 'slide' | 'feed' | 'sign' | 'rack' | 'reeds' | 'post' | 'bollard';

export interface Prop { kind: PropKind; x: number; y: number; rot: number; v: number; cols: [number, number, number][] }
export interface Patch { x: number; y: number; fill: number; done: boolean; ring: boolean; r: number }
export interface Ellipse { x: number; y: number; rx: number; ry: number; rot: number }
export interface Seg { ax: number; ay: number; bx: number; by: number }
export interface Path { pts: [number, number][]; w: number }

export interface Park {
  theme: Theme; seed: number; w: number; h: number;
  spawn: [number, number];
  lawns: Ellipse[]; paths: Path[]; pond: Ellipse | null; plaza: Ellipse | null;
  fences: Seg[]; props: Prop[]; patches: Patch[];
  grid: Uint8Array; gw: number; gh: number;   // grass level 0..255 per CELL x CELL art px
  base: Uint8Array;                           // grass that was there from the start (lawns), for the look
  feed: [number, number] | null;
}
export const CELL = 4;

const SIZE: Record<Theme, [number, number]> = { plaza: [400, 290], park: [470, 330], pond: [490, 350], meadow: [520, 360], feed: [360, 300] };

export function inEllipse(e: Ellipse, x: number, y: number, pad = 0) {
  const c = Math.cos(-e.rot), s = Math.sin(-e.rot), dx = x - e.x, dy = y - e.y;
  const u = (dx * c - dy * s) / (e.rx + pad), v = (dx * s + dy * c) / (e.ry + pad);
  return u * u + v * v <= 1;
}

function propCols(kind: PropKind, x: number, y: number, rot: number): [number, number, number][] {
  const along = (n: number, len: number, r: number): [number, number, number][] => {
    const out: [number, number, number][] = [];
    for (let i = 0; i < n; i++) { const t = n === 1 ? 0 : (i / (n - 1) - 0.5) * len; out.push([x + Math.cos(rot) * t, y + Math.sin(rot) * t, r]); }
    return out;
  };
  switch (kind) {
    case 'tree': return [[x, y, 4]];
    case 'pine': return [[x, y, 3.5]];
    case 'bench': return along(3, 16, 4);
    case 'lamp': case 'post': case 'bollard': return [[x, y, 2]];
    case 'bin': return [[x, y, 3]];
    case 'fountain': return [[x, y, 21]];
    case 'kiosk': return along(2, 10, 13);
    case 'cart': return along(2, 8, 6);
    case 'truck': return along(4, 36, 12);
    case 'hedge': return along(4, 30, 5);
    case 'rock': return [[x, y, 5]];
    case 'swing': return along(2, 14, 6);
    case 'slide': return along(3, 20, 6);
    case 'feed': return [[x, y, 18]];
    case 'sign': return [[x, y, 1.5]];
    case 'rack': return along(2, 12, 3);
    default: return [];   // flowers, ducks, reeds: you walk through them
  }
}

export function genPark(theme: Theme, seed: number, offer: number): Park {
  const r = rng(seed ^ 0x9e3779b9);
  const [w, h] = SIZE[theme];
  const gw = Math.ceil(w / CELL), gh = Math.ceil(h / CELL);
  const park: Park = { theme, seed, w, h, spawn: [w / 2, h - 34], lawns: [], paths: [], pond: null, plaza: null, fences: [], props: [], patches: [],
    grid: new Uint8Array(gw * gh), base: new Uint8Array(gw * gh), gw, gh, feed: null };

  const free = (x: number, y: number, pad: number) => {
    if (x < 16 + pad * 0.3 || y < 16 + pad * 0.3 || x > w - 16 - pad * 0.3 || y > h - 16 - pad * 0.3) return false;
    if (park.pond && inEllipse(park.pond, x, y, pad + 4)) return false;
    if (Math.hypot(x - park.spawn[0], y - park.spawn[1]) < 30 + pad) return false;
    for (const p of park.props) for (const c of p.cols) if (Math.hypot(x - c[0], y - c[1]) < c[2] + pad) return false;
    for (const q of park.patches) if (Math.hypot(x - q.x, y - q.y) < q.r + pad + 6) return false;
    for (const f of park.fences) if (segDist(f, x, y) < pad + 4) return false;
    return true;
  };
  const add = (kind: PropKind, x: number, y: number, rot = 0, v = 0) => { park.props.push({ kind, x, y, rot, v, cols: propCols(kind, x, y, rot) }); };
  const scatter = (kind: PropKind, n: number, pad: number, where: (x: number, y: number) => boolean = () => true, rotf: () => number = () => r() * TAU) => {
    let placed = 0;
    for (let tries = 0; tries < n * 40 && placed < n; tries++) {
      const x = range(r, 20, w - 20), y = range(r, 20, h - 20);
      if (!where(x, y) || !free(x, y, pad)) continue;
      add(kind, x, y, rotf(), int(r, 0, 3)); placed++;
    }
  };
  const onLawn = (x: number, y: number) => park.lawns.some((l) => inEllipse(l, x, y, -6));
  const offLawn = (x: number, y: number) => !park.lawns.some((l) => inEllipse(l, x, y, 4));

  // ---- the ground plan
  if (theme === 'plaza') {
    park.plaza = { x: w / 2, y: h / 2 - 10, rx: 70, ry: 58, rot: 0 };
    add('fountain', w / 2, h / 2 - 10);
  } else if (theme === 'feed') {
    park.plaza = { x: w / 2, y: h / 2 - 6, rx: 96, ry: 84, rot: 0 };
    park.feed = [w / 2, h / 2 - 10];
    add('feed', w / 2, h / 2 - 10);
  } else {
    const nl = theme === 'park' ? 4 : theme === 'pond' ? 4 : 5;
    for (let i = 0; i < nl; i++) {
      const big = theme === 'meadow' ? 1.25 : 1;
      park.lawns.push({ x: range(r, 70, w - 70), y: range(r, 60, h - 90), rx: range(r, 42, 70) * big, ry: range(r, 30, 52) * big, rot: range(r, -0.6, 0.6) });
    }
    if (theme === 'pond') park.pond = { x: range(r, w * 0.35, w * 0.65), y: range(r, h * 0.3, h * 0.45), rx: range(r, 62, 80), ry: range(r, 40, 52), rot: range(r, -0.3, 0.3) };
  }
  // winding paths from the entrance to the far edges
  const nPaths = theme === 'feed' ? 0 : theme === 'plaza' ? 0 : 3;
  for (let i = 0; i < nPaths; i++) {
    const pts: [number, number][] = [];
    let x = w / 2 + range(r, -20, 20), y = h - 4;
    const tx = pick(r, [range(r, 10, 60), range(r, w - 60, w - 10), range(r, w * 0.3, w * 0.7)]), ty = range(r, 4, 40);
    for (let k = 0; k <= 14; k++) {
      const t = k / 14;
      pts.push([x + (tx - x) * t + Math.sin(t * 5 + i * 2) * 26, y + (ty - y) * t]);
    }
    park.paths.push({ pts, w: theme === 'meadow' ? 10 : 14 });
  }

  // ---- dog run in the pond park: a fenced square with two gates
  if (theme === 'pond') {
    const fx = pick(r, [60, w - 150]), fy = h - 130, fw = 90, fh = 70;
    const gate = 16;
    park.fences.push({ ax: fx, ay: fy, bx: fx + fw / 2 - gate / 2, by: fy }, { ax: fx + fw / 2 + gate / 2, ay: fy, bx: fx + fw, by: fy });
    park.fences.push({ ax: fx + fw, ay: fy, bx: fx + fw, by: fy + fh });
    park.fences.push({ ax: fx, ay: fy + fh, bx: fx + fw / 2 - gate / 2, by: fy + fh }, { ax: fx + fw / 2 + gate / 2, ay: fy + fh, bx: fx + fw, by: fy + fh });
    park.fences.push({ ax: fx, ay: fy, bx: fx, by: fy + fh });
    for (const f of park.fences) {
      const n = Math.max(2, Math.round(Math.hypot(f.bx - f.ax, f.by - f.ay) / 12));
      for (let k = 0; k <= n; k++) add('post', f.ax + (f.bx - f.ax) * k / n, f.ay + (f.by - f.ay) * k / n);
    }
  }

  // ---- the patches of grass to touch
  if (theme === 'feed') {
    const [cx, cy] = park.feed!;
    for (let i = 0; i < 4; i++) { const a = i * TAU / 4 + Math.PI / 4; park.patches.push({ x: cx + Math.cos(a) * 78, y: cy + Math.sin(a) * 64, fill: 0, done: false, ring: true, r: 13 }); }
  } else {
    let tries = 0;
    while (park.patches.length < offer && tries++ < 4000) {
      const x = range(r, 36, w - 36), y = range(r, 30, h - 50);
      if (!free(x, y, 24)) continue;
      if (park.patches.some((q) => Math.hypot(q.x - x, q.y - y) < (tries < 2500 ? 95 : 70))) continue;
      park.patches.push({ x, y, fill: 0, done: false, ring: false, r: 10 });
    }
  }

  // ---- set dressing per theme
  if (theme === 'plaza') {
    for (let i = 0; i < 6; i++) { const a = i * TAU / 6 + 0.25; add('bench', w / 2 + Math.cos(a) * 44, h / 2 - 10 + Math.sin(a) * 36, a + Math.PI / 2); }
    for (let gx = 0; gx < 4; gx++) for (let gy = 0; gy < 3; gy++) {
      const x = 50 + gx * (w - 100) / 3, y = 40 + gy * (h - 100) / 2;
      if (free(x, y, 6)) add('lamp', x, y);
    }
    scatter('tree', 7, 16);
    scatter('kiosk', 1, 22, offLawn, () => pick(r, [0, Math.PI / 2]));
    scatter('bin', 5, 8);
    scatter('rack', 2, 12, offLawn, () => pick(r, [0, Math.PI / 2]));
    scatter('bollard', 8, 6);
  } else if (theme === 'park') {
    scatter('tree', 14, 14, onLawn);
    scatter('pine', 4, 12, onLawn);
    scatter('flowers', 8, 8, onLawn);
    scatter('truck', 1, 24, offLawn, () => pick(r, [0, Math.PI]));
    scatter('cart', 1, 16, offLawn);
    scatter('bench', 7, 10, offLawn);
    scatter('lamp', 7, 10, offLawn);
    scatter('bin', 4, 8, offLawn);
    scatter('sign', 4, 6, (x, y) => park.lawns.some((l) => inEllipse(l, x, y, 2) && !inEllipse(l, x, y, -6)));
    scatter('swing', 1, 22, offLawn, () => pick(r, [0, Math.PI / 2]));
    scatter('slide', 1, 20, offLawn);
  } else if (theme === 'pond') {
    const p = park.pond!;
    for (let i = 0; i < 5; i++) { const a = r() * TAU; add('duck', p.x + Math.cos(a) * p.rx * 0.55, p.y + Math.sin(a) * p.ry * 0.5, r() * TAU); }
    for (let i = 0; i < 9; i++) { const a = r() * TAU; add('reeds', p.x + Math.cos(a) * (p.rx + 2), p.y + Math.sin(a) * (p.ry + 2), r() * TAU, int(r, 0, 3)); }
    scatter('tree', 16, 14, onLawn);
    scatter('pine', 5, 12);
    scatter('bench', 6, 10, offLawn);
    scatter('lamp', 6, 10, offLawn);
    scatter('flowers', 6, 8, onLawn);
    scatter('rock', 4, 8);
    scatter('cart', 1, 16, offLawn);
  } else if (theme === 'meadow') {
    scatter('tree', 9, 16);
    scatter('rock', 9, 10);
    scatter('flowers', 18, 6);
    scatter('pine', 6, 14);
    scatter('bench', 3, 10);
    scatter('sign', 2, 6);
  } else {
    for (let i = 0; i < 8; i++) { const a = i * TAU / 8; const x = w / 2 + Math.cos(a) * 128, y = h / 2 - 10 + Math.sin(a) * 104; if (free(x, y, 6)) add('lamp', x, y); }
    scatter('bench', 4, 12);
    scatter('bin', 4, 8);
    scatter('bollard', 10, 6);
  }

  // ---- nothing may stand where you need to kneel
  park.props = park.props.filter((p) => !park.patches.some((q) => p.cols.some((c) => Math.hypot(q.x - c[0], q.y - c[1]) < c[2] + 4.5 + 3)));

  // ---- grass that was there from the start
  for (let gy = 0; gy < gh; gy++) for (let gx = 0; gx < gw; gx++) {
    const x = (gx + 0.5) * CELL, y = (gy + 0.5) * CELL;
    let lawn = park.lawns.some((l) => inEllipse(l, x, y));
    if (park.pond && inEllipse(park.pond, x, y, 3)) lawn = false;
    if (lawn) { park.grid[gy * gw + gx] = 255; park.base[gy * gw + gx] = 1; }
  }
  return park;
}

export function segDist(s: Seg, x: number, y: number) {
  const dx = s.bx - s.ax, dy = s.by - s.ay, L = dx * dx + dy * dy || 1;
  const t = Math.max(0, Math.min(1, ((x - s.ax) * dx + (y - s.ay) * dy) / L));
  return Math.hypot(x - (s.ax + dx * t), y - (s.ay + dy * t));
}

// Walkable for the player: inside the bounds, out of the water, clear of solid props and fences.
export function blocked(park: Park, x: number, y: number, rad: number) {
  if (x < rad || y < rad || x > park.w - rad || y > park.h - rad) return true;
  if (park.pond && inEllipse(park.pond, x, y, rad - 2)) return true;
  for (const p of park.props) for (const c of p.cols) if (Math.hypot(x - c[0], y - c[1]) < c[2] + rad) return true;
  for (const f of park.fences) if (segDist(f, x, y) < rad + 1) return true;
  return false;
}

// Flood fill on a coarse grid from the spawn: can every patch be reached on foot?
export function reachable(park: Park, rad = 4): boolean[] {
  const S = 4, gw = Math.ceil(park.w / S), gh = Math.ceil(park.h / S), seen = new Uint8Array(gw * gh);
  const q: number[] = [];
  const sx = Math.floor(park.spawn[0] / S), sy = Math.floor(park.spawn[1] / S);
  seen[sy * gw + sx] = 1; q.push(sy * gw + sx);
  while (q.length) {
    const i = q.pop()!, x = i % gw, y = (i / gw) | 0;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= gw || ny >= gh) continue;
      const j = ny * gw + nx; if (seen[j]) continue;
      if (blocked(park, (nx + 0.5) * S, (ny + 0.5) * S, rad)) continue;
      seen[j] = 1; q.push(j);
    }
  }
  // reachable means you can stand close enough to the middle to kneel on it
  return park.patches.map((p) => {
    for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) {
      const gx = Math.floor(p.x / S) + dx, gy = Math.floor(p.y / S) + dy;
      if (gx < 0 || gy < 0 || gx >= gw || gy >= gh || !seen[gy * gw + gx]) continue;
      if (Math.hypot((gx + 0.5) * S - p.x, (gy + 0.5) * S - p.y) < p.r * 0.7) return true;
    }
    return false;
  });
}

export function onGrass(park: Park, x: number, y: number) {
  const gx = Math.floor(x / CELL), gy = Math.floor(y / CELL);
  if (gx < 0 || gy < 0 || gx >= park.gw || gy >= park.gh) return false;
  return park.grid[gy * park.gw + gx] > 128;
}
export type { Rng };
