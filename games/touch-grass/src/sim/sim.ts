// The rules of Touch Grass. Pure: a state and an input go in, the next state comes out, on a fixed 1/60 s step.
// Nothing here draws, plays sound or touches the DOM; it pushes facts onto state.events for those layers to read.
import { rng, range, weighted, pick, angDiff, clamp, TAU, type Rng } from '../core/rng.ts';
import { CRITTERS, STAGES, ITEMS, ACTIVES, compileStats, type CritterKind, type Stats, type ActiveId, type StageDef } from './content.ts';
import { genPark, blocked, onGrass, inEllipse, CELL, type Park } from './park.ts';
import { createWalker, place, step as rigStep, type Walker, type RigCfg } from './rig.ts';

export const DT = 1 / 60;

// aim: where to look, radians on the ground; NaN = no aim (the gaze follows the walk, with a little aim-assist)
// dismiss: the id of a notification you flicked, tapped or clicked away (0 = none)
export interface Input { mx: number; my: number; look: boolean; item: boolean; pick: number; aim?: number; dismiss?: number }
export const NO_INPUT: Input = { mx: 0, my: 0, look: false, item: false, pick: -1, aim: NaN };

export interface Critter {
  id: number; kind: CritterKind; small: boolean;
  x: number; y: number; h: number; ph: number;
  mute: number; state: 'chase' | 'tele' | 'dash' | 'orbit' | 'lunge' | 'stun';
  t: number; cd: number; tx: number; ty: number; anchor: number; orbitA: number;
  kx: number; ky: number; born: number; dropCd: number;
}
export interface Zone { kind: 'meeting' | 'blanket'; x: number; y: number; r: number; tele: number; t: number }
export interface Dog { front: Walker; back: Walker; x: number; y: number; h: number; sit: boolean; barkCd: number; bark: number; target: number }

export type Ev =
  | { e: 'step'; x: number; y: number; grass: boolean } | { e: 'ping'; kind: CritterKind; x: number; y: number; id: number }
  | { e: 'mute'; kind: CritterKind; x: number; y: number; small: boolean; streak: number } | { e: 'hit'; kind: CritterKind; x: number; y: number }
  | { e: 'patch'; x: number; y: number; ring: boolean } | { e: 'fomo' } | { e: 'grace' } | { e: 'clear' } | { e: 'lose' } | { e: 'win' }
  | { e: 'tele'; kind: CritterKind; x: number; y: number } | { e: 'dash'; x: number; y: number } | { e: 'bark'; x: number; y: number }
  | { e: 'item'; id: ActiveId } | { e: 'feedhit'; left: number } | { e: 'wave' } | { e: 'sprout'; x: number; y: number }
  | { e: 'lookup' } | { e: 'lookdown' } | { e: 'swipe'; kind: CritterKind; x: number; y: number; dx: number; dy: number; small: boolean } | { e: 'swipemiss' } | { e: 'kneel'; x: number; y: number } | { e: 'mend' } | { e: 'battery'; dead: boolean } | { e: 'pick'; id: string } | { e: 'stage'; i: number };

export interface Stage {
  i: number; def: StageDef; park: Park; t: number; postIn: number; fallT: number;
  critters: Critter[]; zones: Zone[]; spawnIn: number; waveIn: number; touched: number; feedHp: number;
  graces: number; nextId: number;
}
export interface Player { x: number; y: number; h: number; walker: Walker; look: number; fomo: number; forced: number; inv: number; moving: number; battery: number; dead: boolean; meeting: number;
  gaze: number; streak: number; kneel: number; swipeCd: number }

export interface Run {
  seed: number; daily: boolean; day: number; items: string[]; stats: Stats; unlocked: string[];
  active: ActiveId | null; activeCd: number; activeT: number;
  cracks: number; minutes: number; muted: number; touchedTotal: number; lookTime: number; hits: number; bestStreak: number; swiped: number;
  phase: 'play' | 'clear' | 'draft' | 'lost' | 'won'; phaseT: number; draft: string[]; draftRng: Rng; time: number;
}
export interface State { run: Run; st: Stage; me: Player; dog: Dog | null; f: number; freeze: number; prevItem: boolean; events: Ev[]; r: Rng }

export const HERO_RIG: Partial<RigCfg> = {
  thigh: 7, shin: 7, ankle: 1.5, hipHalf: 2.3, standHip: 13.0, kneeHint: 1, stride: 17, duty: 0.6, lift: 2.0, bob: 0.3, twist: 0.12,
  spine: 9.2, arms: true, shoulderHalf: 6.6, upperArm: 4.4, foreArm: 4.2, armSwing: 0.45,
};
export const DOG_RIG: Partial<RigCfg> = {
  thigh: 3.4, shin: 3.4, ankle: 0.8, hipHalf: 1.9, standHip: 6.2, kneeHint: -1, stride: 9, duty: 0.55, lift: 1.4, bob: 0.25, twist: 0.05, spine: 0, arms: false,
};

export interface RunOpts { seed: number; daily?: boolean; day?: number; unlocked?: string[]; items?: string[] }

export function newRun(o: RunOpts): State {
  const run: Run = {
    seed: o.seed >>> 0, daily: !!o.daily, day: o.day || 1, items: [...(o.items || [])], stats: compileStats(o.items || []), unlocked: o.unlocked || [],
    active: null, activeCd: 0, activeT: 0, cracks: 0, minutes: 0, muted: 0, touchedTotal: 0, lookTime: 0, hits: 0, bestStreak: 0, swiped: 0,
    phase: 'play', phaseT: 0, draft: [], draftRng: rng(o.seed ^ 0x51ed), time: 0,
  };
  for (const id of run.items) { const it = ITEMS.find((i) => i.id === id); if (it?.active) run.active = it.active; }
  const s = { run, f: 0, freeze: 0, prevItem: false, events: [], r: rng(o.seed ^ 0xa5a5) } as unknown as State;
  enterStage(s, 0);
  return s;
}

function enterStage(s: State, i: number) {
  const def = STAGES[i];
  const park = genPark(def.theme, (s.run.seed + i * 7919) >>> 0, def.offer);
  s.st = { i, def, park, t: 0, postIn: 5, fallT: 0, critters: [], zones: [], spawnIn: 2.2, waveIn: 4, touched: 0, feedHp: 4, graces: s.run.stats.graces, nextId: 1 };
  const walker = createWalker(HERO_RIG);
  const [x, y] = park.spawn, h = -Math.PI / 2;
  place(walker, x, y, h);
  s.me = { x, y, h, walker, look: 0, fomo: 0, forced: 0, inv: 1.5, moving: 0, battery: 0, dead: false, meeting: 0, gaze: h, streak: 0, kneel: 0, swipeCd: 0 };
  s.dog = null;
  if (s.run.stats.dog) {
    const front = createWalker(DOG_RIG), back = createWalker(DOG_RIG);
    const dx = x + 14, dy = y + 4;
    place(front, dx + 4, dy, h); place(back, dx - 4, dy, h); back.phase = 0.5;
    s.dog = { front, back, x: dx, y: dy, h, sit: false, barkCd: 1, bark: 0, target: -1 };
  }
  s.run.phase = 'play'; s.run.phaseT = 0;
  s.events.push({ e: 'stage', i });
}

// calm streak: each extra notification silenced in one look is worth more, up to triple
export const streakMul = (n: number) => Math.min(3, 1 + 0.4 * Math.max(0, n - 1));
const dayMul = (s: State) => Math.pow(0.92, s.run.day - 1);

function spawnCritter(s: State, kind: CritterKind, x: number, y: number, small = false): Critter {
  const c: Critter = { id: s.st.nextId++, kind, small, x, y, h: 0, ph: s.r(), mute: 0, state: 'chase', t: 0, cd: range(s.r, 0.5, 1.5), tx: 0, ty: 0, anchor: -1, orbitA: s.r() * TAU, kx: 0, ky: 0, born: 0, dropCd: 2 };
  if (kind === 'streak') { c.state = 'orbit'; c.anchor = nearestPatch(s, x, y); }
  s.st.critters.push(c);
  return c;
}
function nearestPatch(s: State, x: number, y: number) {
  let best = -1, bd = 1e9;
  s.st.park.patches.forEach((p, i) => { if (p.done) return; const d = Math.hypot(p.x - x, p.y - y); if (d < bd) { bd = d; best = i; } });
  return best;
}
function edgeSpot(s: State): [number, number] {
  const { park } = s.st, me = s.me;
  for (let k = 0; k < 30; k++) {
    const a = s.r() * TAU, d = range(s.r, 150, 200);
    const x = clamp(me.x + Math.cos(a) * d, 10, park.w - 10), y = clamp(me.y + Math.sin(a) * d * 0.8, 10, park.h - 10);
    if (Math.hypot(x - me.x, y - me.y) < 110) continue;
    if (park.pond && inEllipse(park.pond, x, y, 4)) continue;
    return [x, y];
  }
  return [clamp(me.x + 160, 10, park.w - 10), 10];
}

function spawnOne(s: State, kind: CritterKind, x: number, y: number) {
  if (kind === 'group') {
    for (let k = 0; k < 5; k++) { const c = spawnCritter(s, 'group', x + Math.cos(k * 1.3) * 7, y + Math.sin(k * 1.3) * 7, true); c.ph = k / 5; }
  } else spawnCritter(s, kind, x, y);
  const last = s.st.critters[s.st.critters.length - 1];
  s.events.push({ e: 'ping', kind, x, y, id: last.id });
  if (s.me.look > 0.5 && !s.me.dead) s.me.fomo = Math.min(0.98, s.me.fomo + 0.05);
}

// ------------------------------------------------------------------ one fixed step
export function step(s: State, inp: Input) {
  s.f++;
  const R = s.run;
  const itemPressed = inp.item && !s.prevItem; s.prevItem = inp.item;
  if (s.freeze > 0) { s.freeze -= DT; return; }
  R.phaseT += DT;
  if (R.phase === 'clear') {
    if (R.phaseT > 2.6) {
      if (s.st.i >= STAGES.length - 1) { R.phase = 'won'; R.phaseT = 0; s.events.push({ e: 'win' }); }
      else { R.phase = 'draft'; R.phaseT = 0; R.draft = makeDraft(s); }
    }
    idle(s);
    return;
  }
  if (R.phase === 'draft') {
    if (inp.pick >= 0 && inp.pick < R.draft.length && R.phaseT > 0.4) takeItem(s, R.draft[inp.pick]);
    return;
  }
  if (R.phase !== 'play') { idle(s); return; }
  R.time += DT; s.st.t += DT;
  if (s.st.fallT > 0) s.st.fallT += DT;
  const S = R.stats, me = s.me, st = s.st, park = st.park;

  // ---- the phone, the look and FOMO
  if (S.lowBattery) {
    me.battery += DT;
    const dead = me.battery % 24 > 20;
    if (dead !== me.dead) { me.dead = dead; s.events.push({ e: 'battery', dead }); if (dead) me.forced = 0; }
  }
  const wantUp = (inp.look || me.dead) && me.forced <= 0;
  const before = me.look;
  me.look += ((wantUp ? 1 : 0) - me.look) * 0.1;
  if (before < 0.5 && me.look >= 0.5) s.events.push({ e: 'lookup' });
  if (before >= 0.5 && me.look < 0.5) { s.events.push({ e: 'lookdown' }); me.streak = 0; }
  const grassUnder = onGrass(park, me.x, me.y);
  if (wantUp && !me.dead) {
    me.fomo += DT / S.lookTime;
    if (me.fomo >= 1) {
      if (st.graces > 0) { st.graces--; me.fomo = 0.45; s.events.push({ e: 'grace' }); }
      else {
        me.fomo = 1; me.forced = S.forced; s.events.push({ e: 'fomo' });
        if (st.critters.length < st.def.cap + S.capAdd + 4) for (let k = 0; k < 2; k++) { const [x, y] = edgeSpot(s); spawnOne(s, 'ping', x, y); }
      }
    }
  } else me.fomo = Math.max(0, me.fomo - DT * S.fomoDrain * (grassUnder ? 1.5 : 1) * (me.forced > 0 ? 0.6 : 1));
  me.forced = Math.max(0, me.forced - DT);
  const up = me.look > 0.5;
  if (up) R.lookTime += DT;

  // ---- walking
  let zoneMul = 1; me.meeting = 0;
  for (const z of st.zones) if (z.kind === 'meeting' && z.tele <= 0 && Math.hypot(me.x - z.x, me.y - z.y) < z.r) { zoneMul = 0.45; me.meeting = 1; me.fomo = Math.min(0.99, me.fomo + DT * 0.12); }
  const len = Math.hypot(inp.mx, inp.my);
  me.moving = 0;
  if (len > 0.08) {
    const ux = inp.mx / Math.max(1, len), uy = inp.my / Math.max(1, len);
    const sp = S.speed * (up && !S.lookFull ? S.lookSpeed : 1) * zoneMul * Math.min(1, len);
    const nx = me.x + ux * sp * DT, ny = me.y + uy * sp * DT;
    if (!blocked(park, nx, me.y, 4.5)) me.x = nx;
    if (!blocked(park, me.x, ny, 4.5)) me.y = ny;
    const want = Math.atan2(uy, ux); me.h += angDiff(me.h, want) * 0.2;
    me.moving = Math.min(1, len);
  }
  // the gaze: aimed (mouse, right stick), or the walk direction pulled toward the nearest notification in front
  let gTarget = me.h;
  if (inp.aim !== undefined && Number.isFinite(inp.aim)) gTarget = inp.aim;
  else if (me.look > 0.3) {
    let bestA = 1e9;
    for (const c of st.critters) {
      const a = Math.atan2(c.y - me.y, c.x - me.x), off = Math.abs(angDiff(me.h, a)), d = Math.hypot(c.x - me.x, c.y - me.y);
      if (d < S.range * 1.1 && off < 1.1 && off + d / 200 < bestA) { bestA = off + d / 200; gTarget = a; }
    }
  }
  me.gaze += angDiff(me.gaze, gTarget) * 0.22;
  // kneel on grass you stand still on: that's what touching it is
  const onPatch = park.patches.some((p) => !p.done && Math.hypot(p.x - me.x, p.y - me.y) < p.r);
  const k0 = me.kneel;
  me.kneel += ((onPatch && me.moving < 0.1 ? 1 : 0) - me.kneel) * 0.14;
  if (k0 < 0.6 && me.kneel >= 0.6) s.events.push({ e: 'kneel', x: me.x, y: me.y });
  me.walker.crouch = me.kneel * 5.5;
  const ph0 = me.walker.phase;
  rigStep(me.walker, me.x, me.y, me.h, DT);
  if (Math.floor(me.walker.phase * 2) !== Math.floor(ph0 * 2)) s.events.push({ e: 'step', x: me.x, y: me.y, grass: grassUnder });

  // ---- grass grows where you look up
  if (up) {
    const rad = S.sprout, g0x = Math.floor((me.x - rad) / CELL), g1x = Math.floor((me.x + rad) / CELL);
    const g0y = Math.floor((me.y - rad) / CELL), g1y = Math.floor((me.y + rad) / CELL);
    let grew = false;
    for (let gy = g0y; gy <= g1y; gy++) for (let gx = g0x; gx <= g1x; gx++) {
      if (gx < 0 || gy < 0 || gx >= park.gw || gy >= park.gh) continue;
      const cx = (gx + 0.5) * CELL, cy = (gy + 0.5) * CELL, d = Math.hypot(cx - me.x, cy - me.y);
      if (d > rad) continue;
      if (park.pond && inEllipse(park.pond, cx, cy, 2)) continue;
      const k = gy * park.gw + gx, add = DT * 520 * (1 - d / rad * 0.6);
      if (park.grid[k] < 255) { const was = park.grid[k]; park.grid[k] = Math.min(255, was + add); if (was <= 128 && park.grid[k] > 128) grew = true; }
    }
    if (grew && s.f % 6 === 0) s.events.push({ e: 'sprout', x: me.x, y: me.y });
    R.minutes += DT * S.minutesMul * (grassUnder ? 1.5 : 1);
  }

  // ---- patches
  for (let i = 0; i < park.patches.length; i++) {
    const p = park.patches[i];
    if (p.done) continue;
    const on = Math.hypot(p.x - me.x, p.y - me.y) < p.r;
    if (on && me.kneel > 0.55 && (!p.ring || up)) {
      const dogHelp = s.dog && s.dog.sit && s.dog.target === i ? 1.5 : 1;
      p.fill += DT / (S.fillTime * (p.ring ? 1.4 : 1)) * dogHelp;
      if (p.fill >= 1) {
        p.done = true; p.fill = 1; st.touched++; R.touchedTotal++;
        R.minutes += 10 * S.minutesMul;
        s.events.push({ e: 'patch', x: p.x, y: p.y, ring: p.ring });
        if (S.mendOnPatch && R.cracks > 0) { R.cracks--; s.events.push({ e: 'mend' }); }
        if (p.ring) {
          st.feedHp--; if (st.feedHp <= 0) st.fallT = 0.001; s.events.push({ e: 'feedhit', left: st.feedHp }); s.freeze = 0.18; st.waveIn = Math.max(st.waveIn, 4);
          for (const c of st.critters) { const ex = c.x - me.x, ey = c.y - me.y, ed = Math.hypot(ex, ey) || 1; if (ed < 140) { c.kx = ex / ed * 240; c.ky = ey / ed * 240; c.state = 'stun'; c.t = 1.4; } }
        }
        else s.freeze = 0.08;
        // the dog moves on to the next one
        if (s.dog && s.dog.target === i) { s.dog.target = -1; s.dog.sit = false; }
      }
    } else if (!on) p.fill = Math.max(0, p.fill - DT / 3);   // a ring keeps its progress while you stand in it
  }
  if (st.touched >= st.def.need) {
    R.phase = 'clear'; R.phaseT = 0; R.minutes += (st.def.theme === 'feed' ? 60 : 15) * S.minutesMul;
    if (R.cracks > 0) { R.cracks--; s.events.push({ e: 'mend' }); }   // a minute sitting on the grass
    s.events.push({ e: 'clear' }); s.freeze = 0.25;
    st.critters.forEach((c) => { s.events.push({ e: 'mute', kind: c.kind, x: c.x, y: c.y, small: c.small, streak: 0 }); });
    st.critters.length = 0; st.zones = st.zones.filter((z) => z.kind === 'blanket');
    return;
  }

  // ---- notifications arrive
  const cap = st.def.cap + S.capAdd + Math.floor((R.day - 1) / 2);
  const ramp = Math.min(1, st.t / 80);
  st.spawnIn -= DT;
  if (st.spawnIn <= 0) {
    const interval = (st.def.spawn + (st.def.spawnMin - st.def.spawn) * ramp) * S.spawnMul * dayMul(s);
    st.spawnIn = interval;
    if (st.critters.length < cap) {
      const kinds = (Object.keys(st.def.table) as CritterKind[]).filter((k) => !(k === 'group' && S.noGroup));
      const kind = weighted(s.r, kinds, (k) => st.def.table[k] || 0);
      const [x, y] = edgeSpot(s);
      spawnOne(s, kind, x, y);
    }
  }
  if (park.feed && st.feedHp > 0) {
    // the feed fires posts at you: a telegraph line from its screen, then a card flying straight
    st.postIn -= DT;
    if (st.postIn <= 0) {
      st.postIn = (3.8 + st.feedHp * 0.5) * dayMul(s);
      const n = st.feedHp <= 2 ? 2 : 1;
      for (let k = 0; k < n; k++) {
        const c = spawnCritter(s, 'post', park.feed[0] + (k - (n - 1) / 2) * 10, park.feed[1] + 12);
        c.state = 'tele'; c.t = 0.8; c.tx = me.x + (k - (n - 1) / 2) * 14; c.ty = me.y; c.born = 0.5;
        s.events.push({ e: 'tele', kind: 'post', x: c.x, y: c.y });
      }
    }
  }
  if (park.feed) {
    st.waveIn -= DT;
    if (st.waveIn <= 0) {
      st.waveIn = 7.5 * S.spawnMul * dayMul(s);
      if (st.critters.length < cap + 3) {
        const n = 2 + Math.floor((4 - st.feedHp) / 2);
        for (let k = 0; k < n; k++) { const a = s.r() * TAU; spawnOne(s, pick(s.r, ['ping', 'ping', 'dm', 'news', 'invite'] as CritterKind[]), park.feed[0] + Math.cos(a) * 24, park.feed[1] + Math.sin(a) * 20); }
        s.events.push({ e: 'wave' });
      }
    }
  }

  // ---- the item slot
  if (R.active) {
    R.activeCd = Math.max(0, R.activeCd - DT); R.activeT = Math.max(0, R.activeT - DT);
    if (itemPressed && R.activeCd <= 0) {
      const A = ACTIVES[R.active];
      R.activeCd = A.cooldown; R.activeT = A.time;
      s.events.push({ e: 'item', id: R.active });
      if (R.active === 'dnd') for (const c of st.critters) {
        const dx = c.x - me.x, dy = c.y - me.y, d = Math.hypot(dx, dy) || 1;
        if (d < 80) { c.kx = dx / d * 190; c.ky = dy / d * 190; c.state = 'stun'; c.t = 0.9; }
      }
      if (R.active === 'blanket') st.zones.push({ kind: 'blanket', x: me.x, y: me.y, r: 22, tele: 0, t: A.time });
    }
  }
  const airplane = R.active === 'airplane' && R.activeT > 0;

  // ---- swiping a notification away: instant, but you're touching your phone again (a little FOMO, a cooldown)
  me.swipeCd = Math.max(0, me.swipeCd - DT);
  if (inp.dismiss && me.swipeCd <= 0) {
    const k = st.critters.findIndex((c) => c.id === inp.dismiss);
    const c = k >= 0 ? st.critters[k] : null;
    if (c && Math.hypot(c.x - me.x, c.y - me.y) < 170) {
      st.critters.splice(k, 1); R.swiped++;
      const dx = c.x - me.x, dy = c.y - me.y, dl = Math.hypot(dx, dy) || 1;
      s.events.push({ e: 'swipe', kind: c.kind, x: c.x, y: c.y, dx: dx / dl, dy: dy / dl, small: c.small });
      if (c.kind === 'group') for (let j = st.critters.length - 1; j >= 0; j--) {   // a group chat goes all at once
        const o = st.critters[j]; if (o.kind === 'group' && Math.hypot(o.x - c.x, o.y - c.y) < 22) { st.critters.splice(j, 1); s.events.push({ e: 'swipe', kind: o.kind, x: o.x, y: o.y, dx: dx / dl, dy: dy / dl, small: true }); }
      }
      me.swipeCd = 0.8; me.fomo = Math.min(0.95, me.fomo + (me.look > 0.5 ? 0.08 : 0));
    } else { me.swipeCd = 0.35; s.events.push({ e: 'swipemiss' }); }
  }

  // ---- notifications move
  const slow = 1 - S.slowLook * me.look;
  const speedMul = S.critterSpeed * (1 + 0.035 * (R.day - 1));
  for (let i = st.critters.length - 1; i >= 0; i--) {
    const c = st.critters[i], D = CRITTERS[c.kind];
    c.born += DT;
    let dx = me.x - c.x, dy = me.y - c.y; const d = Math.hypot(dx, dy) || 1; dx /= d; dy /= d;
    const grassMul = onGrass(park, c.x, c.y) ? 0.72 : 1;
    let sp = D.speed * speedMul * slow * grassMul;
    let vx = 0, vy = 0;
    c.cd -= DT; c.t -= DT; c.dropCd -= DT;
    if (c.state === 'stun') {
      if (c.t <= 0) c.state = c.kind === 'streak' ? 'orbit' : 'chase';
    } else if (c.kind === 'post') {
      if (c.state === 'tele') { if (c.t <= 0) { c.state = 'dash'; c.t = 2.2; const ax = c.tx - c.x, ay = c.ty - c.y, ad = Math.hypot(ax, ay) || 1; c.kx = 0; c.tx = ax / ad; c.ty = ay / ad; } }
      else { vx = c.tx * 105 * speedMul; vy = c.ty * 105 * speedMul; if (c.t <= 0) { st.critters.splice(i, 1); continue; } }
    } else if (c.kind === 'dm') {
      if (c.state === 'chase') { vx = dx * sp; vy = dy * sp; if (d < 76 && c.cd <= 0) { c.state = 'tele'; c.t = 0.75; c.tx = me.x; c.ty = me.y; s.events.push({ e: 'tele', kind: 'dm', x: c.x, y: c.y }); } }
      else if (c.state === 'tele') { if (c.t <= 0) { c.state = 'dash'; c.t = 0.5; s.events.push({ e: 'dash', x: c.x, y: c.y }); } }
      else if (c.state === 'dash') {
        const ax = c.tx - c.x, ay = c.ty - c.y, ad = Math.hypot(ax, ay) || 1;
        const dsp = 165 * speedMul * (0.6 + 0.4 * slow);
        vx = ax / ad * dsp; vy = ay / ad * dsp;
        if (c.t <= 0 || ad < 3) { c.state = 'chase'; c.cd = 2.2; }
      }
    } else if (c.kind === 'streak') {
      if (c.anchor < 0 || park.patches[c.anchor]?.done) c.anchor = nearestPatch(s, c.x, c.y);
      if (c.anchor < 0) c.state = c.state === 'orbit' ? 'chase' : c.state;
      if (c.state === 'orbit') {
        const p = park.patches[c.anchor]; c.orbitA += DT * 1.5 * slow;
        const ox = p.x + Math.cos(c.orbitA) * 26, oy = p.y + Math.sin(c.orbitA) * 22;
        const ax = ox - c.x, ay = oy - c.y, ad = Math.hypot(ax, ay) || 1;
        const osp = Math.min(ad * 4, sp * 2.2); vx = ax / ad * osp; vy = ay / ad * osp;
        if (d < 50 && c.cd <= 0) { c.state = 'tele'; c.t = 0.5; c.tx = me.x; c.ty = me.y; s.events.push({ e: 'tele', kind: 'streak', x: c.x, y: c.y }); }
      } else if (c.state === 'tele') { if (c.t <= 0) { c.state = 'lunge'; c.t = 0.55; } }
      else if (c.state === 'lunge') {
        const ax = c.tx - c.x, ay = c.ty - c.y, ad = Math.hypot(ax, ay) || 1;
        vx = ax / ad * 120 * speedMul; vy = ay / ad * 120 * speedMul;
        if (c.t <= 0 || ad < 3) { c.state = c.anchor >= 0 ? 'orbit' : 'chase'; c.cd = 2.4; }
      } else { vx = dx * sp; vy = dy * sp; }
    } else {
      if (c.kind === 'group') {
        // keep apart from the rest of the flock, swirl a little
        let sx = 0, sy = 0;
        for (const o of st.critters) { if (o === c || o.kind !== 'group') continue; const ex = c.x - o.x, ey = c.y - o.y, ed = Math.hypot(ex, ey); if (ed < 9 && ed > 0) { sx += ex / ed * (9 - ed); sy += ey / ed * (9 - ed); } }
        const sw = Math.sin(st.t * 3 + c.ph * TAU) * 0.6;
        vx = (dx - dy * sw) * sp + sx * 6; vy = (dy + dx * sw) * sp + sy * 6;
      } else { vx = dx * sp; vy = dy * sp; }
      if (c.kind === 'invite' && c.dropCd <= 0 && d < 105) {
        c.dropCd = 5; st.zones.push({ kind: 'meeting', x: me.x, y: me.y, r: 20, tele: 1.1, t: 3.2 });
        s.events.push({ e: 'tele', kind: 'invite', x: me.x, y: me.y });
      }
    }
    c.x += (vx + c.kx) * DT; c.y += (vy + c.ky) * DT;
    c.kx *= 0.9; c.ky *= 0.9;
    if (Math.abs(vx) + Math.abs(vy) > 1) c.h = Math.atan2(vy, vx);
    c.ph += DT * 2.4 * slow;
    // pushed out of solid things and blankets
    for (const p of park.props) for (const col of p.cols) {
      const ex = c.x - col[0], ey = c.y - col[1], ed = Math.hypot(ex, ey), mr = col[2] + D.size * 0.8;
      if (ed < mr && ed > 0) { c.x = col[0] + ex / ed * mr; c.y = col[1] + ey / ed * mr; }
    }
    for (const z of st.zones) if (z.kind === 'blanket') {
      const ex = c.x - z.x, ey = c.y - z.y, ed = Math.hypot(ex, ey) || 1, mr = z.r + D.size;
      if (ed < mr) { c.x = z.x + ex / ed * mr; c.y = z.y + ey / ed * mr; }
    }
    c.x = clamp(c.x, 4, park.w - 4); c.y = clamp(c.y, 4, park.h - 4);

    // muted by being looked at
    const ca = Math.atan2(c.y - me.y, c.x - me.x);
    const inLook = me.look > 0.6 && (d < S.range * 0.62 || (d < S.range && Math.abs(angDiff(me.gaze, ca)) < S.cone));
    if (inLook) c.mute += DT * S.muteRate / D.mute;
    else c.mute = Math.max(0, c.mute - DT * 0.7);
    if (c.mute >= 1) {
      st.critters.splice(i, 1); R.muted++;
      if (me.look > 0.5) me.streak++;
      R.minutes += D.minutes * S.minutesMul * (S.mutedSplit ? 3 : 1) * streakMul(me.streak);
      R.bestStreak = Math.max(R.bestStreak, me.streak);
      s.events.push({ e: 'mute', kind: c.kind, x: c.x, y: c.y, small: c.small, streak: me.streak });
      if (c.kind === 'news' && !c.small) for (let k = -1; k <= 1; k += 2) {
        const n = spawnCritter(s, 'ping', c.x - dy * 10 * k, c.y + dx * 10 * k); n.kx = -dy * k * 60; n.ky = dx * k * 60; n.mute = 0;
      }
      continue;
    }
    // reaches you
    const hitR = D.size * (c.small ? 0.8 : 1) + 3.5;
    if (d < hitR + 2 && airplane) { c.kx = -dx * 140; c.ky = -dy * 140; c.state = 'stun'; c.t = 0.5; continue; }
    if (d < hitR && me.inv <= 0 && c.born > 0.3) {
      st.critters.splice(i, 1);
      R.cracks++; R.hits++; me.inv = 1.4; s.freeze = 0.12;
      s.events.push({ e: 'hit', kind: c.kind, x: c.x, y: c.y });
      const nx = me.x - dx * 7, ny = me.y - dy * 7;
      if (!blocked(park, nx, ny, 4.5)) { me.x = nx; me.y = ny; }
      if (R.cracks >= S.cracks) { R.phase = 'lost'; R.phaseT = 0; s.events.push({ e: 'lose' }); s.freeze = 0.5; return; }
    }
  }
  me.inv = Math.max(0, me.inv - DT);

  // ---- zones
  for (let i = st.zones.length - 1; i >= 0; i--) {
    const z = st.zones[i];
    if (z.tele > 0) z.tele -= DT; else z.t -= DT;
    if (z.t <= 0) st.zones.splice(i, 1);
  }

  // ---- the dog
  if (s.dog) dogStep(s);
}

function idle(s: State) {
  // after the stage: the walker settles, the dog sits
  rigStep(s.me.walker, s.me.x, s.me.y, s.me.h, DT);
  s.me.look += (1 - s.me.look) * 0.06;
}

function dogStep(s: State) {
  const dg = s.dog!, me = s.me, park = s.st.park;
  if (dg.target < 0 || park.patches[dg.target]?.done) {
    let best = -1, bd = 1e9;
    park.patches.forEach((p, i) => { if (p.done) return; const d = Math.hypot(p.x - me.x, p.y - me.y); if (d < bd) { bd = d; best = i; } });
    dg.target = best; dg.sit = false;
  }
  let tx = me.x + 12, ty = me.y + 6;
  const tp = dg.target >= 0 ? park.patches[dg.target] : null;
  if (tp && Math.hypot(tp.x - me.x, tp.y - me.y) < 170) { tx = tp.x + 6; ty = tp.y + 2; }
  const ax = tx - dg.x, ay = ty - dg.y, ad = Math.hypot(ax, ay);
  dg.sit = !!tp && Math.hypot(tp.x - dg.x, tp.y - dg.y) < 12;
  if (ad > 4) {
    const sp = Math.min(70, 20 + ad * 1.2);
    const nx = dg.x + ax / ad * sp * DT, ny = dg.y + ay / ad * sp * DT;
    if (!blocked(park, nx, dg.y, 3)) dg.x = nx;
    if (!blocked(park, dg.x, ny, 3)) dg.y = ny;
    dg.h += angDiff(dg.h, Math.atan2(ay, ax)) * 0.15;
  }
  const fx = Math.cos(dg.h), fy = Math.sin(dg.h);
  rigStep(dg.front, dg.x + fx * 4, dg.y + fy * 4, dg.h, DT);
  rigStep(dg.back, dg.x - fx * 4, dg.y - fy * 4, dg.h, DT);
  dg.barkCd -= DT; dg.bark = Math.max(0, dg.bark - DT);
  if (dg.barkCd <= 0) {
    const near = s.st.critters.filter((c) => Math.hypot(c.x - dg.x, c.y - dg.y) < 44 || Math.hypot(c.x - me.x, c.y - me.y) < 26);
    if (near.length) {
      dg.barkCd = 3.2; dg.bark = 0.4; s.events.push({ e: 'bark', x: dg.x, y: dg.y });
      for (const c of s.st.critters) {
        const ex = c.x - dg.x, ey = c.y - dg.y, ed = Math.hypot(ex, ey) || 1;
        if (ed < 54) { c.kx = ex / ed * 150; c.ky = ey / ed * 150; c.state = 'stun'; c.t = 0.9; }
      }
    }
  }
}

// ------------------------------------------------------------------ between parks
function makeDraft(s: State): string[] {
  const R = s.run, r = R.draftRng;
  const pool = ITEMS.filter((it) => (!it.unlock || R.unlocked.includes(it.unlock)) && (it.stack || !R.items.includes(it.id)) && !(it.id === 'mutegroups' && R.items.includes(it.id)));
  const out: string[] = [];
  let cursed = 0;
  for (let k = 0; k < 3 && pool.length; k++) {
    const cand = pool.filter((it) => !out.includes(it.id) && !(it.rarity === 'cursed' && (cursed || s.st.i < 1)));
    if (!cand.length) break;
    const it = weighted(r, cand, (i) => (i.rarity === 'common' ? 10 : i.rarity === 'rare' ? 4 : 2.5));
    if (it.rarity === 'cursed') cursed++;
    out.push(it.id);
  }
  return out;
}

export function takeItem(s: State, id: string) {
  const R = s.run, it = ITEMS.find((i) => i.id === id)!;
  R.items.push(id);
  R.stats = compileStats(R.items);
  if (it.active) { R.active = it.active; R.activeCd = 0; R.activeT = 0; }
  s.events.push({ e: 'pick', id });
  enterStage(s, s.st.i + 1);
}

export const stats = (s: State) => s.run.stats;
export { TAU };
