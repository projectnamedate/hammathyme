// An autopilot that plays like a decent first-time player: walks to the nearest grass, turns to face whatever is
// closing in and looks up at it, keeps an eye on FOMO, uses the item when crowded. Used for balance runs in Node,
// for the attract mode on the title screen and for capture.
import { angDiff } from '../core/rng.ts';
import { blocked } from './park.ts';
import type { State, Input } from './sim.ts';
import { CRITTERS } from './content.ts';

export interface BotMem { react: number; seen: number; face: number; pickBias: number; stuck: number; detour: number; lx: number; ly: number; field: Int32Array | null; fieldKey: string }
export const newBotMem = (): BotMem => ({ react: 0, seen: 0, face: 0, pickBias: 0, stuck: 0, detour: 0, lx: 0, ly: 0, field: null, fieldKey: '' });

// distance to the target on a coarse walkable grid, so the autopilot walks round benches, fences and the pond
const FS = 4;
function flowField(park: State['st']['park'], tx: number, ty: number): Int32Array {
  const gw = Math.ceil(park.w / FS), gh = Math.ceil(park.h / FS), d = new Int32Array(gw * gh).fill(-1), q: number[] = [];
  const free = new Uint8Array(gw * gh);
  for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) free[y * gw + x] = blocked(park, (x + 0.5) * FS, (y + 0.5) * FS, 4.5) ? 0 : 1;
  const sx = Math.min(gw - 1, Math.floor(tx / FS)), sy = Math.min(gh - 1, Math.floor(ty / FS));
  d[sy * gw + sx] = 0; q.push(sy * gw + sx);
  for (let h = 0; h < q.length; h++) {
    const i = q[h], x = i % gw, y = (i / gw) | 0;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= gw || ny >= gh) continue;
      const j = ny * gw + nx; if (d[j] >= 0 || !free[j]) continue;
      d[j] = d[i] + 1; q.push(j);
    }
  }
  return d;
}

export function botInput(s: State, m: BotMem, skill = 1): Input {
  const out = botCore(s, m, skill);
  return out;
}
function botCore(s: State, m: BotMem, skill: number): Input {
  const R = s.run, me = s.me, park = s.st.park, S = R.stats;
  if (R.phase === 'draft') return { mx: 0, my: 0, look: false, item: false, pick: (s.f + m.pickBias) % Math.max(1, R.draft.length) };
  if (R.phase !== 'play') return { mx: 0, my: 0, look: false, item: false, pick: -1 };

  // the closest threat
  let th = null as null | (typeof s.st.critters)[number], td = 1e9;
  for (const c of s.st.critters) {
    let d = Math.hypot(c.x - me.x, c.y - me.y);
    if (c.state === 'tele' || c.state === 'dash' || c.state === 'lunge') d *= 0.6;
    if (d < td) { td = d; th = c; }
  }
  const crowd = s.st.critters.filter((c) => Math.hypot(c.x - me.x, c.y - me.y) < 60).length;
  const item = !!R.active && R.activeCd <= 0 && (crowd >= 3 * skill || (td < 18 && me.inv <= 0));
  // swipe away whatever gets close, when the swipe is ready
  // a person needs a moment to notice and flick, and misses some (about 0.4 s to react, 1 in 4 swipes off target)
  if (th && td < 40) { if (m.seen !== th.id) { m.seen = th.id; m.react = 22 + ((th.id * 7 + s.f) % 14); } else m.react--; } else m.seen = 0;
  const dismiss = th && td < 40 && m.react <= 0 && me.swipeCd <= 0 ? ((s.f + th.id) % 4 === 0 ? -1 : th.id) : 0;

  // the target patch
  let best = -1, bd = 1e9;
  park.patches.forEach((p, i) => { if (p.done) return; const d = Math.hypot(p.x - me.x, p.y - me.y); if (d < bd) { bd = d; best = i; } });
  const p = best >= 0 ? park.patches[best] : null;
  const onPatch = !!p && bd < p.r * 0.6;

  // threat close and FOMO room: face it and look up
  const fomoRoom = me.fomo < 0.82 && me.forced <= 0;
  if (th && td < Math.min(S.range * 0.75, 70) && fomoRoom) {
    const a = Math.atan2(th.y - me.y, th.x - me.x), off = Math.abs(angDiff(me.h, a));
    void off;
    return { mx: 0, my: 0, look: true, item, pick: -1, aim: a, dismiss };
  }
  if (!p) return { mx: 0, my: 0, look: false, item, pick: -1 };
  if (onPatch) return { mx: 0, my: 0, look: p.ring || (me.fomo < 0.6 && !!th && td < 90), item, pick: -1, dismiss };

  // walk to it along the flow field, sliding round anything in the way
  let ax = (p.x - me.x) / bd, ay = (p.y - me.y) / bd;
  const key = s.st.i + ':' + best;
  if (m.fieldKey !== key) { m.field = flowField(park, p.x, p.y); m.fieldKey = key; }
  if (m.field && bd > 14) {
    const gw = Math.ceil(park.w / FS), gx = Math.floor(me.x / FS), gy = Math.floor(me.y / FS);
    let bestD = 1e9, bx = 0, by = 0;
    for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) {
      const nx = gx + dx, ny = gy + dy; if (nx < 0 || ny < 0 || nx >= gw) continue;
      const v = m.field[ny * gw + nx]; if (v === undefined || v < 0) continue;
      const score = v + Math.hypot(dx, dy) * 0.3;
      if (score < bestD) { bestD = score; bx = (nx + 0.5) * FS - me.x; by = (ny + 0.5) * FS - me.y; }
    }
    const bl = Math.hypot(bx, by);
    if (bl > 0.5 && bestD < 1e8) {
      ax = bx / bl; ay = by / bl;
      // wedged against something: side-step for a moment, alternating sides
      if (Math.hypot(me.x - m.lx, me.y - m.ly) < 0.2) m.stuck++; else m.stuck = Math.max(0, m.stuck - 2);
      m.lx = me.x; m.ly = me.y;
      if (m.stuck > 25) { m.detour = 22; m.stuck = 0; m.face = m.face === 1 ? -1 : 1; }
      if (m.detour > 0) { m.detour--; const sx = -ay * m.face, sy = ax * m.face; ax = sx * 0.8 + ax * 0.2; ay = sy * 0.8 + ay * 0.2; }
      return { ...threatSide(s, th, td, ax, ay, item), dismiss };
    }
  }
  if (Math.hypot(me.x - m.lx, me.y - m.ly) < 0.15) m.stuck++; else m.stuck = Math.max(0, m.stuck - 1);
  m.lx = me.x; m.ly = me.y;
  if (m.stuck > 20) { m.detour = 50; m.stuck = 0; m.face = m.face === 1 ? -1 : 1; }
  if (m.detour > 0 || blocked(park, me.x + ax * 8, me.y + ay * 8, 4.5)) {
    if (m.detour > 0) m.detour--;
    const side = m.face || 1;
    for (let k = 1; k <= 8; k++) {
      const rot = side * k * 0.35, rx = ax * Math.cos(rot) - ay * Math.sin(rot), ry = ax * Math.sin(rot) + ay * Math.cos(rot);
      if (!blocked(park, me.x + rx * 8, me.y + ry * 8, 4.5)) { ax = rx; ay = ry; break; }
    }
  }
  return { ...threatSide(s, th, td, ax, ay, item), dismiss };
}
// keep a little away from things that dash
let SHOWY = false;
export function setShowy(v: boolean) { SHOWY = v; }
function threatSide(s: State, th: State['st']['critters'][number] | null, td: number, ax: number, ay: number, item: boolean): Input {
  const me = s.me;
  // for the trailer: look up while walking whenever it's safe, so the warm world shows
  if (SHOWY && me.forced <= 0 && me.fomo < 0.55 && (!th || td > 45)) return { mx: ax, my: ay, look: true, item, pick: -1 };
  if (th && td < 40 && (th.state === 'tele' || th.state === 'dash')) { const a = Math.atan2(me.y - th.y, me.x - th.x) + Math.PI / 2; ax += Math.cos(a) * 0.8; ay += Math.sin(a) * 0.8; }
  return { mx: ax, my: ay, look: false, item, pick: -1 };
}

export const KINDS = Object.keys(CRITTERS);
