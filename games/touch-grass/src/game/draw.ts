// State -> instances. Reads the sim and the fx; writes stack slices, decals and glows. Never changes the state.
import type { View } from '../gfx/view.ts';
import type { Batch, SliceOpt } from '../gfx/stacks.ts';
import type { Strip } from '../gfx/atlas.ts';
import { pose, type Pose, type V3 } from '../sim/rig.ts';
import type { State, Critter } from '../sim/sim.ts';
import type { Park, Prop } from '../sim/park.ts';
import { CRITTERS } from '../sim/content.ts';
import { KIND_COL, type Fx } from './fx.ts';
import { okv } from '../gfx/color.ts';
import { TAU } from '../core/rng.ts';

const C = (L: number, Ch: number, H: number, a: number) => [...okv(L, Ch, H), a] as [number, number, number, number];
const WARM = C(0.92, 0.09, 85, 1), RED = C(0.62, 0.2, 27, 1), VIOLET = C(0.6, 0.16, 302, 1), GREEN = C(0.82, 0.17, 128, 1), CYAN = C(0.85, 0.11, 210, 1);

let S: (n: string) => Strip;

export function bindAtlas(v: View) { S = (n) => v.atlas.get(n); }

// ---------------------------------------------------------------- the park's props, once per stage
export function drawStatics(v: View, park: Park) {
  const b = v.statics; b.begin();
  for (const p of park.props) drawProp(b, p);
  // fence rails between posts
  for (const f of park.fences) {
    for (const z of [3.5, 7]) {
      const n = Math.ceil(Math.hypot(f.bx - f.ax, f.by - f.ay));
      b.limb(S('rail'), [f.ax, f.ay, z], [f.bx, f.by, z], n);
    }
  }
  b.end();
}
function drawProp(b: Batch, p: Prop) {
  switch (p.kind) {
    case 'tree': b.stack(S('tree' + (p.v % 3)), p.x, p.y, 0, p.rot); break;
    case 'duck': case 'feed': break;   // these move: drawn every frame
    default: b.stack(S(p.kind), p.x, p.y, 0, p.rot);
  }
}

// ---------------------------------------------------------------- the scroller
const flashOf = (s: State) => (s.me.inv > 0 && s.run.phase === 'play' && s.run.hits > 0 && s.st.t > 1.6 && Math.floor(s.me.inv * 12) % 2 === 0 ? 0.65 : 0);
export function drawHero(b: Batch, P: Pose, look: number, o: SliceOpt, gaze = P.heading, kneel = 0, suf = '') {
  const h = P.heading, fx = Math.cos(h), fy = Math.sin(h), down = 1 - look;
  for (let i = 0; i < 2; i++) {
    const L = P.legs[i];
    b.stack(S('boot' + suf), L.sole[0], L.sole[1], L.sole[2], L.rot, o);
    b.limb(S('shin' + suf), L.ankle, L.knee, 5, o); b.limb(S('thigh' + suf), L.knee, L.hip, 5, o);
  }
  const T = S('torso' + suf), z0 = P.pelvis[2] - 1;
  for (let i = 0; i < T.n; i++) {
    const t = Math.min(1, i / (T.n - 3));
    const lean = (down + kneel * 1.1) * t * 1.4;
    b.slice(T, i, P.x + fx * lean, P.y + fy * lean, z0 + i, P.hipsAngle + (P.shouldersAngle - P.hipsAngle) * t, 1, o);
  }
  const phone: V3 = [P.x + fx * 5.4, P.y + fy * 5.4, z0 + 8.2];
  for (let i = 0; i < 2; i++) {
    const A = P.arms[i], side = i ? 1 : -1;
    const grip: V3 = [phone[0] - fy * side * 1.3, phone[1] + fx * side * 1.3, phone[2]];
    let hand: V3 = [A.hand[0] * look + grip[0] * down, A.hand[1] * look + grip[1] * down, A.hand[2] * look + grip[2] * down];
    if (i === 1 && kneel > 0.05) {   // the right hand goes down flat on the grass
      const touch: V3 = [P.x + fx * 6 - fy * 3, P.y + fy * 6 + fx * 3, 1.2];
      hand = [hand[0] + (touch[0] - hand[0]) * kneel, hand[1] + (touch[1] - hand[1]) * kneel, hand[2] + (touch[2] - hand[2]) * kneel];
    }
    const elbow: V3 = [A.elbow[0] * look + (A.shoulder[0] + fx * 2 - fy * side * 1.5) * down, A.elbow[1] * look + (A.shoulder[1] + fy * 2 + fx * side * 1.5) * down, A.elbow[2] * look + (A.shoulder[2] - 4.2) * down];
    b.limb(S('arm' + suf), A.shoulder, elbow, 4, o); b.limb(S('arm' + suf), elbow, hand, 3, o);
    const cuff: V3 = [elbow[0] + (hand[0] - elbow[0]) * 0.85, elbow[1] + (hand[1] - elbow[1]) * 0.85, elbow[2] + (hand[2] - elbow[2]) * 0.85];
    b.limb(S('cuffd' + suf), cuff, cuff, 1, o); b.limb(S('hand' + suf), hand, hand, 1, o);
  }
  if (down > 0.3) b.stack(S('phone' + suf), phone[0], phone[1], phone[2], h, o);
  else b.stack(S('phone' + suf), P.x - fy * 3.6 + fx * 0.5, P.y + fx * 3.6 + fy * 0.5, z0 + 3.5, h + Math.PI / 2, o);   // in the hoodie pocket
  // the head turns toward the gaze, as far as a neck allows
  let dh = gaze - h; dh = Math.atan2(Math.sin(dh), Math.cos(dh)); const hh = h + Math.max(-1.3, Math.min(1.3, dh));
  b.stack(S((look > 0.5 ? 'head_up' : 'head_down') + suf), P.x + fx * (down * 2.6 + kneel * 1.2), P.y + fy * (down * 2.6 + kneel * 1.2), z0 + T.n - down * 1.6, hh, o);
}

function drawDog(b: Batch, s: State) {
  const d = s.dog!; const pf = pose(d.front), pb = pose(d.back);
  for (const P of [pf, pb]) for (const L of P.legs) {
    const sole: V3 = d.sit && P === pb ? [L.sole[0], L.sole[1], 0] : L.sole;
    b.stack(S('dog_paw'), sole[0], sole[1], sole[2], L.rot);
    b.limb(S('dog_leg'), L.ankle, L.knee, 3); b.limb(S('dog_leg'), L.knee, L.hip, 3);
  }
  const fx = Math.cos(d.h), fy = Math.sin(d.h);
  const hz = (pf.pelvis[2] + pb.pelvis[2]) / 2 - (d.sit ? 2.5 : 0.6);
  const body = S('dog_body');
  for (let i = 0; i < body.n; i++) b.slice(body, i, d.x, d.y, hz - 2 + i + (d.sit ? -i * 0.25 : 0), d.h + (d.sit ? 0 : Math.sin(d.front.phase * TAU) * 0.05), 1);
  const bark = d.bark > 0 ? 1.2 : 0;
  b.stack(S('dog_head'), d.x + fx * 7.6, d.y + fy * 7.6, hz + 2 + bark + (d.sit ? 1 : 0), d.h);
  const wag = Math.sin(s.f * 0.5) * 0.9;
  for (let k = 0; k < 4; k++) b.slice(S('dog_tail'), 0, d.x - fx * (7 + k * 1.1) - fy * wag * k * 0.5, d.y - fy * (7 + k * 1.1) + fx * wag * k * 0.5, hz + 3 + k * 0.9, 0, 1);
}

function drawCritter(b: Batch, c: Critter, s: State) {
  const def = CRITTERS[c.kind];
  const strip = S(c.kind === 'group' ? 'group' : c.kind);
  let hop = Math.abs(Math.sin(c.ph * Math.PI)) * (c.kind === 'news' ? 2 : 3.4);
  if (c.kind === 'streak') hop = Math.abs(Math.sin(c.ph * Math.PI * 2)) * 1.2;
  if (c.state === 'dash' || c.state === 'lunge') hop = 2;
  if (c.kind === 'post') hop = 7 + Math.sin(s.f * 0.3 + c.id) * 1.2;
  let z = hop, rot = c.h;
  if (c.born < 0.45) z += (0.45 - c.born) * 140;                // arriving: drops in from above
  if (c.state === 'stun') rot += s.f * 0.4;
  let jx = 0, jy = 0;
  if (c.mute > 0.05) { jx = Math.sin(s.f * 2.3 + c.id) * c.mute * 1.4; jy = Math.cos(s.f * 1.9 + c.id) * c.mute * 1.1; }
  const tele = c.state === 'tele' ? (Math.floor(s.f / 4) % 2 ? 0.55 : 0.15) : 0;
  const squash = hop < 0.6 && c.born > 0.45 ? 0.82 : 1;
  b.stack(strip, c.x + jx, c.y + jy, z, rot, { flash: Math.max(c.mute * 0.55, tele), alpha: 1 - Math.max(0, c.mute - 0.75) * 2.5 }, squash);
  void def;
}

function drawPatch(b: Batch, v: View, s: State, i: number) {
  const p = s.st.park.patches[i], theme = s.st.park.theme;
  const name = p.ring ? 'ring' : theme === 'plaza' ? 'planter' : 'bed';
  const pulse = 0.5 + 0.5 * Math.sin(s.f / 18 + i);
  b.stack(S(name), p.x, p.y, 0, i * 0.7, { flash: p.done ? 0 : p.fill * 0.25 });
  if (!p.done) {
    v.glows.disc(p.x, p.y, p.r * 2.6, [0.25 * (0.6 + 0.4 * pulse), 0.5 * (0.6 + 0.4 * pulse), 0.12, 1]);
    if (p.fill > 0) v.decals.ring(p.x, p.y, p.r + 5, 2, p.fill, [...GREEN.slice(0, 3), 0.95] as [number, number, number, number]);
    else v.decals.ring(p.x, p.y, p.r + 5, 1, 1, [...GREEN.slice(0, 3), 0.35 + 0.25 * pulse] as [number, number, number, number], 10);
  }
}

const tuftHash = (x: number, y: number) => { let h = Math.imul(x * 374761393 + y * 668265263, 1); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
function drawTufts(b: Batch, v: View, park: Park, t: number) {
  const va = v.viewArt, x0 = Math.max(0, Math.floor((v.cx - va.w / 2 - 8) / 4)), x1 = Math.min(park.gw - 1, Math.ceil((v.cx + va.w / 2 + 8) / 4));
  const y0 = Math.max(0, Math.floor((v.cy - va.h / 2 - 20) / 4)), y1 = Math.min(park.gh - 1, Math.ceil((v.cy + va.h / 2 + 30) / 4));
  const strips = [S('tuft0'), S('tuft1'), S('tuft2')];
  for (let gy = y0; gy <= y1; gy++) for (let gx = x0; gx <= x1; gx++) {
    const lv = park.grid[gy * park.gw + gx]; if (lv < 150) continue;
    const hsh = tuftHash(gx, gy); if (hsh > 0.3) continue;
    const st = strips[Math.floor(hsh * 10) % 3];
    const x = gx * 4 + 0.5 + hsh * 9 % 3, y = gy * 4 + 0.5 + hsh * 37 % 3, grow = Math.min(1, (lv - 150) / 90);
    const sway = Math.sin(t * 1.7 + x * 0.21 + y * 0.13) * 0.6;
    for (let i = 0; i < st.n; i++) { if (i > grow * st.n) break; b.slice(st, i, x + sway * i * 0.35, y, i, hsh * 6.28, 1, { noShadow: true }); }
  }
}

// ---------------------------------------------------------------- one frame
export function drawFrame(v: View, s: State, fx: Fx, t: number, calm = false) {
  const b = v.dyn, me = s.me, park = s.st.park, st = s.st, R = s.run;
  b.begin(); v.decals.begin(); v.glows.begin();

  // grass tufts on lawns and grown grass near the camera, swaying
  drawTufts(b, v, park, t);
  // patches
  for (let i = 0; i < park.patches.length; i++) drawPatch(b, v, s, i);

  // the look: a warm cone on the ground showing what you can mute
  if (!calm && me.look > 0.05 && R.phase === 'play') v.decals.cone(me.x, me.y, me.gaze, R.stats.range, R.stats.cone, me.look * 0.9, [...WARM.slice(0, 3), 0.55] as [number, number, number, number]);

  // zones
  for (const z of st.zones) {
    if (z.kind === 'meeting') {
      if (z.tele > 0) { v.decals.ring(z.x, z.y, z.r, 2, 1 - z.tele / 1.1, VIOLET); v.decals.ring(z.x, z.y, z.r, 1, 1, [...VIOLET.slice(0, 3), 0.4] as [number, number, number, number], 16); }
      else { v.decals.disc(z.x, z.y, z.r * 2.2, [...VIOLET.slice(0, 3), 0.35] as [number, number, number, number]); v.decals.ring(z.x, z.y, z.r, 2, z.t / 3.2, VIOLET); }
    } else {
      b.stack(S('blanket'), z.x, z.y, 0, 0.3, { noShadow: true });
      v.decals.ring(z.x, z.y, z.r + 2, 1, z.t / 8, WARM, 0);
    }
  }

  // critters and their telegraphs
  for (const c of st.critters) {
    drawCritter(b, c, s);
    if (c.state === 'tele' && (c.kind === 'dm' || c.kind === 'streak' || c.kind === 'post')) {
      const a = Math.atan2(c.ty - c.y, c.tx - c.x), L = Math.hypot(c.tx - c.x, c.ty - c.y) + 12;
      v.decals.line(c.x, c.y, a, c.kind === 'post' ? 260 : L, 3, [...KIND_COL[c.kind], 0.85] as [number, number, number, number], 5, s.f * 0.6);
    }
    if (c.mute > 0.02) v.decals.ring(c.x, c.y, CRITTERS[c.kind].size + 5, 2, c.mute, WARM);
    if (c.born < 0.45) v.decals.ring(c.x, c.y, 6 + (0.45 - c.born) * 20, 1, 1, [...KIND_COL[c.kind], 0.7] as [number, number, number, number]);
  }

  // the feed: a phone the size of a building. Each ring you touch breaks it at a seam (the part above slips
  // sideways); at zero it crumbles from the top, layer by layer, into a heap.
  if (park.feed) {
    const [fx0, fy0] = park.feed, strip = S('feed');
    const hp = st.feedHp, scroll = Math.floor(s.f / 5), lost = 4 - hp;
    const seams = [50, 38, 26, 14];
    const tt = hp <= 0 ? (R.phase === 'play' ? 0 : R.phaseT) : 0;
    const hz = (z: number) => { const h = Math.sin(z * 12.9898) * 43758.5453; return h - Math.floor(h); };
    for (let z = 0; z < strip.n; z++) {
      let i = z;
      if (z >= 5 && z < 50) i = 5 + ((z - 5 + (hp > 0 ? scroll : 0)) % 45);
      let ox = 0, oy = 0, zz = z, rot = 0, tint: [number, number, number] | undefined;
      for (let k = 0; k < Math.min(lost, 4); k++) if (z > seams[k]) { ox += k % 2 ? 1.6 : -1.6; oy += k % 2 ? -0.8 : 0.8; }
      for (let k = 0; k < Math.min(lost, 4); k++) if (Math.abs(z - seams[k]) <= 0.5) tint = [0.3, 0.3, 0.36];
      if (hp <= 0) {
        const local = tt - (61 - z) * 0.014;
        if (local > 0) {
          const rest = z * 0.12 + hz(z) * 3;
          zz = Math.max(rest, z - 0.5 * 160 * local * local);
          const t2 = Math.min(local, 0.9);
          ox += (hz(z) - 0.5) * 70 * t2; oy += (hz(z + 7) - 0.3) * 40 * t2; rot = (hz(z + 3) - 0.5) * 3 * t2;
        }
      }
      b.slice(strip, i, fx0 + ox, fy0 + oy, zz, rot, 1, { tint, flash: hp > 0 && hp < 4 && s.f % 40 < 3 ? 0.25 : 0 });
    }
    const top = 62 - lost * 12;
    if (hp > 0) b.stack(S('badgeBall'), fx0 + 13 + lost * 0.8, fy0 + 1, top + 2 + Math.sin(s.f / 14) * 1.5, 0);
    if (hp > 0) v.glows.disc(fx0, fy0 + 20, 110, [0.05, 0.12, 0.2, 1]);
  }
  // ducks bob on the pond
  for (const p of park.props) if (p.kind === 'duck') {
    const a = p.rot + s.f * 0.004, dx = Math.cos(a) * 0.12 * s.f % 1;
    void dx;
    b.stack(S('duck'), p.x + Math.cos(p.rot + s.f * 0.003) * 6, p.y + Math.sin(p.rot + s.f * 0.003) * 4, -1.2 + Math.sin(s.f * 0.05 + p.v) * 0.4, p.rot + s.f * 0.003 + Math.PI / 2, { noShadow: true });
  }
  // lamps glow at night and at dusk
  const night = park.theme === 'feed' ? 1 : park.theme === 'meadow' ? 0.35 : 0;
  if (night > 0) for (const p of park.props) if (p.kind === 'lamp') {
    v.glows.disc(p.x, p.y, 54, [0.32 * night, 0.22 * night, 0.08 * night, 1]);
    v.glows.disc(p.x, p.y, 10, [0.5 * night, 0.4 * night, 0.2 * night, 1], 21.5);
  }

  // the dog
  if (s.dog) drawDog(b, s);

  // the scroller
  const P = pose(me.walker);
  drawHero(b, P, me.look, { flash: flashOf(s) }, me.gaze, me.kneel);
  // the phone's glow on the ground in front of you
  if (me.look < 0.6) v.glows.disc(me.x + Math.cos(me.h) * 7, me.y + Math.sin(me.h) * 7, 26, [0.05 * (1 - me.look), 0.16 * (1 - me.look), 0.22 * (1 - me.look), 1]);
  if (R.active === 'airplane' && R.activeT > 0) v.decals.ring(me.x, me.y, 16, 1, 1, CYAN, 12);

  // pigeons
  for (const bd of fx.birds) {
    if (bd.gone) continue;
    const hopz = bd.flying ? bd.z + Math.abs(Math.sin(fx.t * 18 + bd.x)) * 1.2 : (bd.peck < 0.2 ? -0.5 : 0);
    b.stack(S('pigeon'), bd.x, bd.y, hopz, bd.h, { noShadow: bd.flying && bd.z > 40 });
  }
  // people in the park
  for (const p of fx.people) {
    const P = pose(p.walker);
    drawHero(b, P, p.sit ? 0 : 1, {}, p.h, 0, p.suf);
    if (p.sit && park.theme === 'feed') v.glows.disc(P.x + Math.cos(p.h) * 5, P.y + Math.sin(p.h) * 5, 14, [0.06, 0.16, 0.24, 1], 10);
  }
  // what ignored notifications turned into
  for (const f of fx.fauna) {
    if (f.gone) continue;
    if (f.kind === 'ghost') { b.stack(S(f.mat), f.x, f.y, f.z, f.ph * f.t * 14, { alpha: Math.max(0, 1 - f.t / 0.35), flash: 0.5, noShadow: true }); continue; }
    if (f.kind === 'bfly') {
      const open = Math.sin(f.ph * 26) > -0.2, h = Math.atan2(Math.cos(f.ph * 0.7 + f.hy), Math.sin(f.ph * 0.9 + f.hx)) + Math.PI / 2;
      b.stack(S((open ? 'bfly_open_' : 'bfly_shut_') + f.mat), f.x, f.y, f.z, h, { noShadow: false });
    } else if (f.kind === 'bird') {
      b.stack(S(Math.sin(f.ph * 30) > 0 ? 'bird_up' : 'bird_down'), f.x, f.y, f.z, Math.atan2(f.vy, f.vx), { noShadow: f.z > 60 });
    } else {
      const k = 0.55 + 0.45 * Math.sin(f.ph * 5);
      b.dot(S('white'), f.x, f.y, f.z, 1, [1, 0.95, 0.55], { noShadow: true });
      v.glows.disc(f.x, f.y, 9, [0.35 * k, 0.3 * k, 0.08 * k, 1], f.z);
    }
  }
  // particles
  const white = S('white');
  for (const p of fx.parts) b.dot(white, p.x, p.y, p.z, p.size, p.col, { alpha: Math.min(1, p.life / p.max * 2), noShadow: p.z > 30 });
  for (const g of fx.rings) v.decals.ring(g.x, g.y, g.r, 1.5, 1, [...g.col, Math.min(1, g.life / g.max * 1.5)] as [number, number, number, number]);

  b.end(); v.decals.end(); v.glows.end();
  void t; void RED;
}
