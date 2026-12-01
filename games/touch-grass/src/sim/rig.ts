// The walking rig from loktar00/sprite-stack-animation (MIT), ported to TypeScript with the same behaviour.
// The step clock runs on distance, planted feet stay put in the world, knees and elbows come from two-bone IK,
// and the hip height is solved so a planted foot is always in reach. It returns plain joints; drawing is elsewhere.
import { TAU } from '../core/rng.ts';

export type V3 = [number, number, number];
const ease = (t: number) => t * t * (3 - 2 * t);
function turn(a: number, b: number, t: number) { let d = (b - a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return a + d * t; }

export function solveTwoBone(root: V3, target: V3, a: number, b: number, hint: V3): V3 {
  let dx = target[0] - root[0], dy = target[1] - root[1], dz = target[2] - root[2];
  const len = Math.hypot(dx, dy, dz) || 1e-6; dx /= len; dy /= len; dz /= len;
  const d = Math.min(Math.max(len, Math.abs(a - b) + 1e-3), a + b - 1e-3);
  const cosA = (a * a + d * d - b * b) / (2 * a * d), sinA = Math.sqrt(Math.max(0, 1 - cosA * cosA));
  const along = hint[0] * dx + hint[1] * dy + hint[2] * dz;
  let px = hint[0] - along * dx, py = hint[1] - along * dy, pz = hint[2] - along * dz;
  const pl = Math.hypot(px, py, pz);
  if (pl < 1e-6) { px = 0; py = 0; pz = 1; } else { px /= pl; py /= pl; pz /= pl; }
  return [root[0] + dx * a * cosA + px * a * sinA, root[1] + dy * a * cosA + py * a * sinA, root[2] + dz * a * cosA + pz * a * sinA];
}

export interface RigCfg {
  thigh: number; shin: number; ankle: number; hipHalf: number; kneeHint: number; standHip: number;
  stride: number; duty: number; lift: number; bob: number; twist: number; spine: number;
  arms: boolean; shoulderHalf: number; upperArm: number; foreArm: number; armSwing: number;
}
export const RIG_DEFAULTS: RigCfg = {
  thigh: 7, shin: 7, ankle: 1.5, hipHalf: 2.4, kneeHint: 1, standHip: 13.2, stride: 18, duty: 0.6, lift: 2.4,
  bob: 0.35, twist: 0.16, spine: 9.5, arms: true, shoulderHalf: 7.5, upperArm: 4.6, foreArm: 4.6, armSwing: 0.55,
};

interface Foot { x: number; y: number; z: number; rot: number; planted: boolean; fx: number; fy: number; frot: number }
export interface Walker { c: RigCfg; x: number; y: number; h: number; dx: number; dy: number; phase: number; hipZ: number; steps: number; feet: Foot[]; crouch: number }

export function createWalker(cfg: Partial<RigCfg>): Walker {
  const c = { ...RIG_DEFAULTS, ...cfg };
  const w: Walker = { c, x: 0, y: 0, h: 0, dx: 1, dy: 0, phase: 0, hipZ: c.standHip, steps: 0, feet: [], crouch: 0 };
  for (let i = 0; i < 2; i++) w.feet.push({ x: 0, y: 0, z: 0, rot: 0, planted: true, fx: 0, fy: 0, frot: 0 });
  place(w, 0, 0, 0);
  return w;
}
function hipGround(w: Walker, i: number, h: number): [number, number] {
  const side = i ? 1 : -1, c = w.c;
  return [w.x - Math.sin(h) * side * c.hipHalf, w.y + Math.cos(h) * side * c.hipHalf];
}
export function place(w: Walker, x: number, y: number, h: number) {
  w.x = x; w.y = y; w.h = h; w.dx = Math.cos(h); w.dy = Math.sin(h); w.hipZ = w.c.standHip;
  for (let i = 0; i < 2; i++) { const g = hipGround(w, i, h), f = w.feet[i]; f.x = g[0]; f.y = g[1]; f.z = 0; f.rot = h; f.planted = true; }
}

export function step(w: Walker, x: number, y: number, h: number, dt: number) {
  const c = w.c, mx = x - w.x, my = y - w.y, dist = Math.hypot(mx, my);
  w.x = x; w.y = y; w.h = h;
  if (dist > 1e-6) { w.dx = mx / dist; w.dy = my / dist; }
  w.phase = (w.phase + dist / c.stride) % 1;
  const stance = c.duty * c.stride;
  let far = 0;
  for (let i = 0; i < 2; i++) {
    const f = w.feet[i], g = hipGround(w, i, h), p = (w.phase + i * 0.5) % 1;
    if (p < c.duty) {
      if (!f.planted) {
        const ahead = stance / 2 - p * c.stride;
        f.planted = true; f.x = g[0] + w.dx * ahead; f.y = g[1] + w.dy * ahead; f.rot = h; w.steps++;
      }
      f.z = 0;
      far = Math.max(far, Math.hypot(f.x - g[0], f.y - g[1]));
    } else {
      if (f.planted) { f.planted = false; f.fx = f.x; f.fy = f.y; f.frot = f.rot; }
      const u = (p - c.duty) / (1 - c.duty), e = ease(u);
      const ahead = (1 - p) * c.stride + stance / 2;
      f.x = f.fx + (g[0] + w.dx * ahead - f.fx) * e; f.y = f.fy + (g[1] + w.dy * ahead - f.fy) * e;
      f.z = c.lift * Math.sin(Math.PI * u);
      f.rot = turn(f.frot, h, e);
    }
  }
  const reach = c.thigh + c.shin - 0.3, most = c.ankle + Math.sqrt(Math.max(1, reach * reach - far * far));
  const want = Math.min(c.standHip, most);
  w.hipZ += (want - w.hipZ) * Math.min(1, (dt || 1 / 60) * 14);
  if (w.hipZ > most) w.hipZ = most;
}

export interface Leg { hip: V3; knee: V3; ankle: V3; sole: V3; rot: number; planted: boolean }
export interface Arm { shoulder: V3; elbow: V3; hand: V3 }
export interface Pose { x: number; y: number; heading: number; phase: number; pelvis: V3; top: V3; hipsAngle: number; shouldersAngle: number; legs: Leg[]; arms: Arm[] }

export function pose(w: Walker): Pose {
  const c = w.c, ph = w.phase * TAU, fwd: V3 = [Math.cos(w.h), Math.sin(w.h), 0];
  const twist = c.twist * Math.cos(ph), hipsAngle = w.h + twist, shouldersAngle = w.h - twist * 1.2;
  const pz = w.hipZ - c.bob * Math.cos(2 * ph) - (w.crouch || 0);   // crouch: kneeling, the IK bends the knees
  const P: Pose = { x: w.x, y: w.y, heading: w.h, phase: w.phase, pelvis: [w.x, w.y, pz], top: [w.x, w.y, pz + c.spine], hipsAngle, shouldersAngle, legs: [], arms: [] };
  for (let i = 0; i < 2; i++) {
    const side = i ? 1 : -1, f = w.feet[i];
    const hip: V3 = [w.x - Math.sin(hipsAngle) * side * c.hipHalf, w.y + Math.cos(hipsAngle) * side * c.hipHalf, pz];
    const ankle: V3 = [f.x, f.y, f.z + c.ankle];
    P.legs.push({ hip, knee: solveTwoBone(hip, ankle, c.thigh, c.shin, [fwd[0] * c.kneeHint, fwd[1] * c.kneeHint, 0]), ankle, sole: [f.x, f.y, f.z], rot: f.rot, planted: f.planted });
    if (!c.arms) continue;
    const sh: V3 = [w.x - Math.sin(shouldersAngle) * side * c.shoulderHalf, w.y + Math.cos(shouldersAngle) * side * c.shoulderHalf, pz + c.spine];
    const a = side * c.armSwing * Math.cos(ph), L = (c.upperArm + c.foreArm) * 0.93;
    const hand: V3 = [sh[0] + fwd[0] * Math.sin(a) * L, sh[1] + fwd[1] * Math.sin(a) * L, sh[2] - Math.cos(a) * L];
    P.arms.push({ shoulder: sh, elbow: solveTwoBone(sh, hand, c.upperArm, c.foreArm, [-fwd[0], -fwd[1], 0]), hand });
  }
  return P;
}
