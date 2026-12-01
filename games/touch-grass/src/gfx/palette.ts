// The palette. Harmony: the world is a field of low-chroma warm neutrals; the player is the focal point, a burnt
// orange hoodie around a cold cyan phone (complementary, and the game's whole idea: warm outside, cold screen).
// Grass (yellow-green ~130) and the notifications' red badges (~25) are the complementary pair of the two forces.
// Shadows go cool (blue-violet) under the warm sun; at night the light flips: cool moon, warm lamp pools.
import { ramp, ok, okv } from './color.ts';
import type { Theme } from '../sim/content.ts';

export const MATS: Record<string, string[]> = {
  // the scroller
  hood: ramp(0.62, 0.12, 48), hoodDark: ramp(0.52, 0.11, 42), cuff: ramp(0.55, 0.1, 44), string: ramp(0.92, 0.015, 80, 0.4),
  jeans: ramp(0.45, 0.08, 262), skin: ramp(0.74, 0.07, 55), skinLit: ramp(0.76, 0.06, 215, 0.6), hair: ramp(0.3, 0.035, 40, 0.8),
  eye: ['#141016', '#1c161e', '#261e28'], mouth: ramp(0.5, 0.09, 25, 0.5),
  shoe: ramp(0.93, 0.01, 90, 0.5), sole: ramp(0.6, 0.02, 60, 0.5), lace: ramp(0.6, 0.12, 25, 0.5),
  phone: ramp(0.27, 0.02, 265, 0.6), screen: [ok(0.82, 0.12, 215), ok(0.88, 0.11, 210), ok(0.95, 0.07, 205)],
  // people in the park
  npcTeal: ramp(0.6, 0.08, 190), npcLilac: ramp(0.72, 0.07, 300), npcMustard: ramp(0.74, 0.11, 85), npcRed: ramp(0.55, 0.13, 20),
  npcBlack: ramp(0.3, 0.02, 270), hairBlond: ramp(0.8, 0.09, 85, 0.6), hairGrey: ramp(0.78, 0.01, 260, 0.5),
  skin2: ramp(0.55, 0.07, 50), skin3: ramp(0.66, 0.07, 45), skinLit2: ramp(0.58, 0.05, 215, 0.6),
  // the dog
  dog: ramp(0.68, 0.085, 62), dogWhite: ramp(0.92, 0.015, 80, 0.5), dogDark: ramp(0.36, 0.04, 45), nose: ramp(0.22, 0.02, 30, 0.5), collar: ramp(0.58, 0.16, 25, 0.6), tongue: ramp(0.68, 0.13, 10, 0.5),
  // notifications: one shared badge red; bodies by kind
  red: ramp(0.6, 0.18, 27), blue: ramp(0.6, 0.14, 252), pink: ramp(0.68, 0.14, 350), yellow: ramp(0.86, 0.15, 98),
  flame: ramp(0.7, 0.17, 52), flameTip: ramp(0.9, 0.14, 95, 0.5), violet: ramp(0.56, 0.15, 302), paper: ramp(0.94, 0.012, 90, 0.5),
  ink: ramp(0.26, 0.02, 270, 0.5), badge: ramp(0.6, 0.2, 27, 0.6), white: ramp(0.97, 0.01, 90, 0.3), feet: ramp(0.3, 0.02, 270, 0.6),
  // grass and plants
  grass: ramp(0.62, 0.14, 132), lush: ramp(0.7, 0.17, 128), lush2: ramp(0.6, 0.15, 138), soil: ramp(0.42, 0.05, 55),
  petalW: ramp(0.95, 0.02, 95, 0.4), petalY: ramp(0.88, 0.15, 95, 0.5), petalP: ramp(0.76, 0.1, 340, 0.5), petalB: ramp(0.7, 0.1, 255, 0.5),
  leaf: ramp(0.55, 0.12, 138), leaf2: ramp(0.6, 0.13, 128), leafDark: ramp(0.45, 0.1, 148), trunk: ramp(0.42, 0.05, 50),
  pine: ramp(0.47, 0.08, 165), reed: ramp(0.6, 0.09, 105), hedge: ramp(0.5, 0.1, 145),
  // built things
  stone: ramp(0.76, 0.018, 75), stoneDark: ramp(0.64, 0.02, 70), wood: ramp(0.58, 0.08, 55), iron: ramp(0.36, 0.02, 262),
  ironGreen: ramp(0.42, 0.05, 165), water: ramp(0.66, 0.08, 215), lamp: [ok(0.88, 0.09, 85), ok(0.93, 0.08, 90), ok(0.98, 0.05, 95)],
  canvasA: ramp(0.92, 0.02, 85, 0.5), canvasB: ramp(0.62, 0.15, 30), teal: ramp(0.7, 0.07, 185), cream: ramp(0.9, 0.03, 85),
  glass: ramp(0.5, 0.05, 230), tire: ramp(0.25, 0.01, 270, 0.5), pinkCart: ramp(0.82, 0.07, 355), rock: ramp(0.62, 0.015, 260),
  duck: ramp(0.93, 0.01, 90, 0.4), bill: ramp(0.72, 0.15, 60, 0.5), duckHead: ramp(0.45, 0.1, 160, 0.6), plastic: ramp(0.66, 0.15, 30), plastic2: ramp(0.7, 0.12, 240),
  feedGlass: ramp(0.3, 0.05, 260), feedLit: [ok(0.75, 0.12, 215), ok(0.85, 0.1, 210), ok(0.95, 0.06, 205)], feedHot: ramp(0.65, 0.2, 27),
  sign: ramp(0.9, 0.02, 85, 0.5), signRed: ramp(0.58, 0.17, 27, 0.6), pigeon: ramp(0.62, 0.02, 265), pigeonNeck: ramp(0.55, 0.06, 170, 0.6),
};

export interface Look {
  sky: [number, number, number];        // the clear colour beyond the park
  light: [number, number, number];      // sunlight multiplier (post)
  shade: [number, number, number];      // what a shadow on the ground turns toward
  shadow: number;                       // shadow strength
  lift: [number, number, number];       // added to the darks (post)
  sat: number;                          // saturation (post)
  night: number;                        // 0 day, 1 night (lamp pools, phone glow stronger)
  ground: { a: string; b: string; c: string; d: string };   // base, alternate, joint, accent
  dry: boolean;                         // golden meadow ground
  grass: [string, string, string, string];                   // dark, mid, light, flower speck
  clouds: number;                       // how much drifting cloud shadow
}

export const LOOKS: Record<Theme, Look> = {
  plaza: { sky: okv(0.3, 0.03, 250), light: okv(0.99, 0.03, 75), shade: okv(0.5, 0.07, 265), shadow: 0.5, lift: okv(0.06, 0.02, 265), sat: 1.0, night: 0,
    ground: { a: ok(0.77, 0.016, 75), b: ok(0.73, 0.018, 72), c: ok(0.64, 0.02, 65), d: ok(0.7, 0.035, 55) }, dry: false,
    grass: [ok(0.5, 0.12, 142), ok(0.62, 0.14, 132), ok(0.72, 0.14, 124), ok(0.95, 0.03, 95)], clouds: 0.45 },
  park: { sky: okv(0.3, 0.03, 240), light: okv(1.0, 0.012, 95), shade: okv(0.52, 0.06, 255), shadow: 0.45, lift: okv(0.05, 0.015, 250), sat: 1.06, night: 0,
    ground: { a: ok(0.8, 0.02, 80), b: ok(0.76, 0.024, 78), c: ok(0.68, 0.03, 70), d: ok(0.74, 0.05, 75) }, dry: false,
    grass: [ok(0.5, 0.12, 145), ok(0.63, 0.15, 134), ok(0.74, 0.15, 125), ok(0.94, 0.06, 95)], clouds: 0.55 },
  pond: { sky: okv(0.3, 0.035, 230), light: okv(0.99, 0.045, 85), shade: okv(0.48, 0.07, 270), shadow: 0.5, lift: okv(0.06, 0.02, 270), sat: 1.04, night: 0,
    ground: { a: ok(0.76, 0.035, 78), b: ok(0.72, 0.038, 75), c: ok(0.63, 0.04, 65), d: ok(0.7, 0.05, 70) }, dry: false,
    grass: [ok(0.48, 0.11, 148), ok(0.61, 0.14, 136), ok(0.71, 0.14, 126), ok(0.9, 0.1, 340)], clouds: 0.5 },
  meadow: { sky: okv(0.32, 0.06, 35), light: okv(0.97, 0.09, 65), shade: okv(0.45, 0.09, 290), shadow: 0.55, lift: okv(0.08, 0.035, 300), sat: 1.08, night: 0,
    ground: { a: ok(0.78, 0.08, 88), b: ok(0.73, 0.085, 82), c: ok(0.64, 0.07, 70), d: ok(0.82, 0.09, 95) }, dry: true,
    grass: [ok(0.5, 0.12, 140), ok(0.62, 0.15, 128), ok(0.74, 0.16, 115), ok(0.9, 0.15, 95)], clouds: 0.3 },
  feed: { sky: okv(0.14, 0.04, 270), light: okv(0.62, 0.06, 255), shade: okv(0.2, 0.06, 285), shadow: 0.35, lift: okv(0.08, 0.04, 280), sat: 0.95, night: 1,
    ground: { a: ok(0.5, 0.02, 265), b: ok(0.46, 0.022, 268), c: ok(0.36, 0.03, 270), d: ok(0.56, 0.06, 215) }, dry: false,
    grass: [ok(0.42, 0.1, 150), ok(0.55, 0.13, 138), ok(0.67, 0.14, 128), ok(0.9, 0.08, 210)], clouds: 0 },
};
