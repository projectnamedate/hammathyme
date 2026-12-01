// Particles and ambient life that live only in the picture: bursts on events, pigeons that scatter when you look up,
// leaves. Seeded per stage, stepped with the sim's fixed step so a replay draws the same frames.
import { rng, range, type Rng, TAU } from '../core/rng.ts';
import type { State, Ev } from '../sim/sim.ts';
import type { Park } from '../sim/park.ts';
import { createWalker, place, step as rigStep, type Walker } from '../sim/rig.ts';
import { HERO_RIG } from '../sim/sim.ts';
import { okv } from '../gfx/color.ts';

export interface Particle { x: number; y: number; z: number; vx: number; vy: number; vz: number; life: number; max: number; col: [number, number, number]; size: number; grav: number; drag: number }
export interface Bird { x: number; y: number; z: number; h: number; vx: number; vy: number; vz: number; peck: number; flying: boolean; gone: boolean }
export interface Fauna { kind: 'bfly' | 'bird' | 'fly' | 'ghost'; mat: string; x: number; y: number; z: number; vx: number; vy: number; vz: number; t: number; hx: number; hy: number; ph: number; gone: boolean }
export interface Person { suf: string; walker: Walker; route: [number, number][]; at: number; dir: number; sit: boolean; x: number; y: number; h: number; speed: number }
export interface Ring { x: number; y: number; r: number; v: number; life: number; max: number; col: [number, number, number] }

export const KIND_COL: Record<string, [number, number, number]> = {
  ping: okv(0.6, 0.18, 27), dm: okv(0.6, 0.14, 252), group: okv(0.68, 0.14, 350), news: okv(0.86, 0.15, 98),
  streak: okv(0.7, 0.17, 52), invite: okv(0.56, 0.15, 302), post: okv(0.85, 0.1, 210),
};
const GRASS: [number, number, number][] = [okv(0.62, 0.15, 132), okv(0.72, 0.15, 124), okv(0.52, 0.12, 142)];
const PETAL: [number, number, number][] = [okv(0.95, 0.02, 95), okv(0.88, 0.15, 95), okv(0.76, 0.1, 340)];
const GLASS: [number, number, number][] = [okv(0.95, 0.03, 210), okv(0.82, 0.1, 215), okv(0.6, 0.18, 27)];
const WHITE: [number, number, number] = [1, 1, 1];

export class Fx {
  parts: Particle[] = []; birds: Bird[] = []; rings: Ring[] = []; fauna: Fauna[] = []; people: Person[] = []; theme = ''; leafT = 0; r: Rng;
  shake = 0; hurt = 0; white = 0; t = 0; calm = false;
  constructor(seed: number) { this.r = rng(seed ^ 0x77); }

  reset(park: Park, seed: number) {
    this.parts = []; this.rings = []; this.birds = []; this.fauna = []; this.people = []; this.r = rng(seed ^ 0x77); this.theme = park.theme;
    this.addPeople(park);
    if (park.theme === 'feed') {   // fireflies over the night plaza
      for (let k = 0; k < 12; k++) { const x = range(this.r, 30, park.w - 30), y = range(this.r, 30, park.h - 30); this.fauna.push({ kind: 'fly', mat: 'amb', x, y, z: 6, vx: 0, vy: 0, vz: 0, t: 0, hx: x, hy: y, ph: this.r() * TAU, gone: false }); }
      return;
    }
    const flocks = park.theme === 'plaza' ? 4 : park.theme === 'meadow' ? 2 : 3;
    for (let f = 0; f < flocks; f++) {
      const cx = range(this.r, 40, park.w - 40), cy = range(this.r, 40, park.h - 60);
      if (park.pond && Math.hypot(cx - park.pond.x, cy - park.pond.y) < park.pond.rx + 10) continue;
      const n = 3 + Math.floor(this.r() * 5);
      for (let k = 0; k < n; k++) this.birds.push({ x: cx + range(this.r, -14, 14), y: cy + range(this.r, -10, 10), z: 0, h: this.r() * TAU, vx: 0, vy: 0, vz: 0, peck: this.r() * 3, flying: false, gone: false });
    }
  }

  // people: joggers along a path (round the fountain in the plaza), sitters on benches looking at their phones
  private addPeople(park: Park) {
    const want: Record<string, [number, number]> = { plaza: [1, 2], park: [2, 2], pond: [2, 1], meadow: [1, 0], feed: [0, 3] };
    const [nj, ns] = want[park.theme] || [0, 0];
    const sufs = ['_j1', '_j2'], sits = ['_s1', '_s2', '_j1'];
    for (let k = 0; k < nj; k++) {
      let route: [number, number][];
      if (park.paths.length) route = park.paths[k % park.paths.length].pts.map(([x, y]) => [x, y] as [number, number]);
      else { const c = park.plaza!, n = 24; route = Array.from({ length: n + 1 }, (_, i) => [c.x + Math.cos(i / n * TAU) * (c.rx - 8), c.y + Math.sin(i / n * TAU) * (c.ry - 8)] as [number, number]); }
      const walker = createWalker({ ...HERO_RIG, duty: 0.42, stride: 24, lift: 3.2, armSwing: 0.8, bob: 0.6 });
      const at = Math.floor(this.r() * (route.length - 1)), [x, y] = route[at];
      place(walker, x, y, 0);
      this.people.push({ suf: sufs[k % 2], walker, route, at, dir: 1, sit: false, x, y, h: 0, speed: 36 + this.r() * 8 });
    }
    const benches = park.props.filter((p) => p.kind === 'bench');
    for (let k = 0; k < ns && k < benches.length; k++) {
      const bn = benches[Math.floor(this.r() * benches.length)];
      if (this.people.some((p) => p.sit && Math.hypot(p.x - bn.x, p.y - bn.y) < 4)) continue;
      const h = bn.rot + Math.PI / 2, x = bn.x + Math.cos(h) * 1.5 + Math.cos(bn.rot) * (this.r() - 0.5) * 8, y = bn.y + Math.sin(h) * 1.5 + Math.sin(bn.rot) * (this.r() - 0.5) * 8;
      const walker = createWalker(HERO_RIG); place(walker, x + Math.cos(h) * 5, y + Math.sin(h) * 5, h);
      walker.crouch = 8.5;
      this.people.push({ suf: sits[k % 3], walker, route: [], at: 0, dir: 1, sit: true, x, y, h, speed: 0 });
    }
  }

  // an ignored notification turns into something alive: the park fills up with what you won back
  transform(kind: string, x: number, y: number, small: boolean) {
    const add = (k: Fauna['kind'], mat: string, z: number, vx = 0, vy = 0, vz = 0) => {
      if (this.fauna.filter((f) => !f.gone).length > 40) { const old = this.fauna.find((f) => f.kind === 'bfly' && !f.gone); if (old) { old.kind = 'bird'; old.vz = 30; } }
      this.fauna.push({ kind: k, mat, x, y, z, vx, vy, vz, t: 0, hx: x, hy: y, ph: this.r() * TAU, gone: false });
    };
    const MAT: Record<string, string> = { ping: 'red', dm: 'blue', group: 'pink', news: 'yellow', streak: 'flame', invite: 'violet', post: 'blue' };
    if (kind === 'ping' || kind === 'invite' || kind === 'post') add('bfly', MAT[kind], 6);
    else if (kind === 'dm') { const a = this.r() * TAU; add('bird', 'dog', 8, Math.cos(a) * 55, Math.sin(a) * 40, 34); }
    else if (kind === 'news') for (let k = 0; k < 3; k++) { const a = this.r() * TAU; add('bird', 'dog', 8 + k * 2, Math.cos(a) * 60, Math.sin(a) * 45, 30 + k * 6); }
    else if (kind === 'streak') for (let k = 0; k < 3; k++) add('fly', 'lamp', 4 + k * 3);
    else if (kind === 'group') {   // dandelion seeds drifting up
      for (let k = 0; k < (small ? 4 : 9); k++) this.parts.push({ x, y, z: 6, vx: (this.r() - 0.5) * 14, vy: (this.r() - 0.5) * 10, vz: 8 + this.r() * 10, life: 2.6, max: 2.6, col: WHITE, size: 1, grav: -2, drag: 0.985 });
      if (!small) add('bfly', 'pink', 6);
    }
  }

  burst(x: number, y: number, z: number, n: number, cols: [number, number, number][], speed: number, up: number, life: number, size = 1, grav = 60) {
    if (this.calm) n = Math.ceil(n * 0.45);
    for (let i = 0; i < n; i++) {
      const a = this.r() * TAU, s = speed * (0.35 + this.r() * 0.65);
      this.parts.push({ x, y, z, vx: Math.cos(a) * s, vy: Math.sin(a) * s, vz: up * (0.5 + this.r()), life: life * (0.6 + this.r() * 0.6), max: life, col: cols[Math.floor(this.r() * cols.length)], size, grav, drag: 0.94 });
    }
  }
  ring(x: number, y: number, v: number, life: number, col: [number, number, number], r0 = 2) { this.rings.push({ x, y, r: r0, v, life, max: life, col }); }

  onEvent(e: Ev, s: State) {
    const me = s.me;
    switch (e.e) {
      case 'mute': {
        const col = KIND_COL[e.kind];
        this.burst(e.x, e.y, 5, e.small ? 4 : 8, [col, WHITE], 26, 34, 0.5, 1, 30);
        this.ring(e.x, e.y, 70, 0.35, WHITE);
        this.transform(e.kind, e.x, e.y, e.small);
        break;
      }
      case 'swipe':   // the notification slides off the way you flicked it and fades
        this.fauna.push({ kind: 'ghost', mat: e.kind, x: e.x, y: e.y, z: 3, vx: e.dx * 260, vy: e.dy * 200, vz: 20, t: 0, hx: e.x, hy: e.y, ph: (e.dx > 0 ? 1 : -1), gone: false });
        if (!e.small) this.ring(e.x, e.y, 50, 0.25, WHITE);
        break;
      case 'hit':
        this.burst(me.x, me.y, 16, 22, GLASS, 46, 50, 0.8, 1, 120);
        this.ring(me.x, me.y, 110, 0.3, KIND_COL[e.kind]);
        this.shake = Math.max(this.shake, 1); this.hurt = 1;
        break;
      case 'patch':
        this.burst(e.x, e.y, 3, 34, [...GRASS, ...PETAL], 44, 70, 1.0, 1, 110);
        this.ring(e.x, e.y, 95, 0.55, okv(0.8, 0.15, 120), 6);
        this.ring(e.x, e.y, 60, 0.7, WHITE, 3);
        this.white = 0.12;
        break;
      case 'sprout': this.burst(e.x + range(this.r, -6, 6), e.y + range(this.r, -6, 6), 1, 3, GRASS, 14, 26, 0.45, 1, 90); break;
      case 'step': if (e.grass) this.burst(e.x, e.y, 0.5, 2, GRASS, 10, 14, 0.3, 1, 80); break;
      case 'fomo': this.ring(me.x, me.y, 140, 0.4, okv(0.82, 0.12, 215)); this.shake = Math.max(this.shake, 0.4); break;
      case 'grace': this.ring(me.x, me.y, 90, 0.5, okv(0.9, 0.1, 95)); break;
      case 'bark': this.ring(e.x, e.y, 120, 0.35, okv(0.9, 0.12, 80)); break;
      case 'item':
        this.ring(me.x, me.y, e.id === 'dnd' ? 220 : 90, e.id === 'dnd' ? 0.4 : 0.6, e.id === 'dnd' ? okv(0.7, 0.14, 300) : okv(0.9, 0.08, 215), 4);
        if (e.id === 'dnd') this.shake = Math.max(this.shake, 0.5);
        break;
      case 'feedhit': {
        const f = s.st.park.feed!;
        if (e.left <= 0) {   // it comes down: dust, a long shake, and then the fireflies come out
          this.burst(f[0], f[1], 6, 60, [okv(0.5, 0.02, 270), okv(0.65, 0.02, 270), okv(0.8, 0.05, 210)], 90, 30, 2.2, 2, 40);
          this.shake = Math.max(this.shake, 2.2);
          for (let k = 0; k < 16; k++) this.fauna.push({ kind: 'fly', mat: 'lamp', x: f[0] + (this.r() - 0.5) * 120, y: f[1] + (this.r() - 0.5) * 90, z: 6, vx: 0, vy: 0, vz: 0, t: -k * 0.15, hx: f[0] + (this.r() - 0.5) * 140, hy: f[1] + (this.r() - 0.5) * 100, ph: this.r() * TAU, gone: false });
        }
        this.burst(f[0], f[1], 40, 40, [okv(0.85, 0.1, 210), WHITE, okv(0.6, 0.2, 27)], 70, 40, 1.2, 1, 90);
        this.shake = Math.max(this.shake, 1.2); this.white = 0.25;
        break;
      }
      case 'clear': this.white = 0.35; break;
      case 'lookup':
        for (const b of this.birds) if (!b.flying && Math.hypot(b.x - me.x, b.y - me.y) < 70) this.flush(b, me.x, me.y);
        break;
      default:
    }
  }
  private flush(b: Bird, fx: number, fy: number) {
    const a = Math.atan2(b.y - fy, b.x - fx) + range(this.r, -0.5, 0.5);
    b.flying = true; b.vx = Math.cos(a) * range(this.r, 50, 80); b.vy = Math.sin(a) * range(this.r, 40, 60); b.vz = range(this.r, 30, 45); b.h = a;
  }

  step(dt: number, s: State) {
    this.t += dt;
    this.shake = Math.max(0, this.shake - dt * 3); this.hurt = Math.max(0, this.hurt - dt * 2.5); this.white = Math.max(0, this.white - dt * 2);
    for (let i = this.parts.length - 1; i >= 0; i--) {
      const p = this.parts[i];
      p.life -= dt; if (p.life <= 0) { this.parts.splice(i, 1); continue; }
      p.vx *= p.drag; p.vy *= p.drag; p.vz -= p.grav * dt;
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      if (p.z < 0) { p.z = 0; p.vz *= -0.3; p.vx *= 0.7; p.vy *= 0.7; }
    }
    for (let i = this.rings.length - 1; i >= 0; i--) { const g = this.rings[i]; g.life -= dt; g.r += g.v * dt; if (g.life <= 0) this.rings.splice(i, 1); }
    for (const f of this.fauna) {
      if (f.gone) continue;
      f.t += dt; f.ph += dt;
      if (f.kind === 'ghost') { f.x += f.vx * dt; f.y += f.vy * dt; f.z += f.vz * dt; if (f.t > 0.35) f.gone = true; continue; }
      if (f.kind === 'bird') { f.x += f.vx * dt; f.y += f.vy * dt; f.z += f.vz * dt; f.vz += 12 * dt; if (f.z > 170) f.gone = true; continue; }
      // butterflies and fireflies wander round where they were born, drifting slowly
      const wx = Math.sin(f.ph * 0.9 + f.hx) * 22 + Math.sin(f.ph * 2.3) * 6, wy = Math.cos(f.ph * 0.7 + f.hy) * 16 + Math.sin(f.ph * 1.9) * 4;
      f.hx += Math.sin(f.ph * 0.13) * dt * 4; f.hy += Math.cos(f.ph * 0.11) * dt * 3;
      const tx = f.hx + wx, ty = f.hy + wy;
      f.x += (tx - f.x) * Math.min(1, dt * 1.6); f.y += (ty - f.y) * Math.min(1, dt * 1.6);
      f.z = (f.kind === 'fly' ? 5 : 9) + Math.sin(f.ph * 1.3) * 4 + Math.min(1, f.t) * 4;
      if (f.kind === 'fly' && f.mat !== 'amb' && f.t > 9) f.gone = true;
    }
    if (this.fauna.length > 80) this.fauna = this.fauna.filter((f) => !f.gone);
    for (const p of this.people) {
      if (p.sit) continue;
      const [tx, ty] = p.route[p.at], dx = tx - p.x, dy = ty - p.y, d = Math.hypot(dx, dy);
      if (d < 3) { p.at += p.dir; if (p.at >= p.route.length || p.at < 0) { p.dir = -p.dir; p.at += p.dir * 2; } continue; }
      p.x += dx / d * p.speed * dt; p.y += dy / d * p.speed * dt;
      p.h += Math.atan2(Math.sin(Math.atan2(dy, dx) - p.h), Math.cos(Math.atan2(dy, dx) - p.h)) * 0.15;
      rigStep(p.walker, p.x, p.y, p.h, dt);
    }
    // golden hour: leaves come down across the view
    if (this.theme === 'meadow') {
      this.leafT -= dt;
      if (this.leafT <= 0) {
        this.leafT = 0.18;
        const LEAF: [number, number, number][] = [okv(0.72, 0.14, 60), okv(0.65, 0.15, 45), okv(0.8, 0.13, 85)];
        this.parts.push({ x: s.me.x + range(this.r, -150, 150), y: s.me.y + range(this.r, -140, 60), z: 70, vx: range(this.r, 6, 16), vy: range(this.r, -4, 4), vz: -10, life: 5, max: 5, col: LEAF[Math.floor(this.r() * 3)], size: 1.5, grav: 1.5, drag: 0.995 });
      }
    }
    const me = s.me;
    for (const b of this.birds) {
      if (b.gone) continue;
      if (!b.flying) {
        b.peck -= dt; if (b.peck < 0) { b.peck = range(this.r, 0.6, 2.4); b.h += range(this.r, -1, 1); }
        if (Math.hypot(b.x - me.x, b.y - me.y) < 26 && me.moving > 0.2) this.flush(b, me.x, me.y);
        for (const c of s.st.critters) if (Math.hypot(b.x - c.x, b.y - c.y) < 16) { this.flush(b, c.x, c.y); break; }
      } else {
        b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt; b.vz += 10 * dt;
        if (b.z > 160) b.gone = true;
      }
    }
  }
}
