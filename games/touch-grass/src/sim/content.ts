// Content as data: notifications, stages of a day, and the things you can carry. The rules read these tables;
// nothing here runs on its own.

export type CritterKind = 'ping' | 'dm' | 'group' | 'news' | 'streak' | 'invite' | 'post';

export interface CritterDef {
  kind: CritterKind;
  label: string;        // what the banner calls it
  speed: number;        // art px per second
  mute: number;         // seconds of being looked at to mute it
  size: number;         // body radius in art px (hit test and look)
  minutes: number;      // minutes outside for muting one
}
export const CRITTERS: Record<CritterKind, CritterDef> = {
  ping:   { kind: 'ping',   label: 'ping',          speed: 30, mute: 0.75, size: 4.5, minutes: 2 },
  dm:     { kind: 'dm',     label: 'direct message', speed: 22, mute: 0.95, size: 4.5, minutes: 3 },
  group:  { kind: 'group',  label: 'group chat',    speed: 34, mute: 0.4,  size: 3.0, minutes: 1 },
  news:   { kind: 'news',   label: 'breaking news', speed: 20, mute: 1.5,  size: 6.0, minutes: 4 },
  streak: { kind: 'streak', label: 'streak',        speed: 26, mute: 1.2,  size: 4.5, minutes: 3 },
  invite: { kind: 'invite', label: 'invite',        speed: 17, mute: 1.15, size: 5.0, minutes: 3 },
  post:   { kind: 'post',   label: 'post',          speed: 0,  mute: 0.3,  size: 4.0, minutes: 1 },
};

export type Theme = 'plaza' | 'park' | 'pond' | 'meadow' | 'feed';
export interface StageDef {
  theme: Theme;
  title: string;
  clock: string;        // the time of day shown on the stage card
  sun: number;          // sun height above the horizon, degrees
  sunTurn: number;      // sun direction on the ground, radians (0 = from the east)
  need: number;         // grass patches to touch
  offer: number;        // patches placed
  spawn: number;        // seconds between notifications at the start
  spawnMin: number;     // ... and at the floor
  cap: number;          // notifications alive at once
  table: Partial<Record<CritterKind, number>>;  // spawn weights
}
export const STAGES: StageDef[] = [
  { theme: 'plaza', title: 'the plaza', clock: '8:40 am', sun: 24, sunTurn: -0.5, need: 5, offer: 7, spawn: 2.25, spawnMin: 1.27, cap: 7,
    table: { ping: 6, dm: 2 } },
  { theme: 'park', title: 'the park', clock: '12:15 pm', sun: 62, sunTurn: -1.2, need: 6, offer: 8, spawn: 1.88, spawnMin: 1.05, cap: 9,
    table: { ping: 5, dm: 3, group: 2, streak: 2 } },
  { theme: 'pond', title: 'the pond', clock: '3:30 pm', sun: 40, sunTurn: -2.1, need: 6, offer: 8, spawn: 1.72, spawnMin: 0.98, cap: 10,
    table: { ping: 5, dm: 3, group: 3, streak: 2, news: 1 } },
  { theme: 'meadow', title: 'the meadow', clock: '6:50 pm', sun: 11, sunTurn: -2.7, need: 7, offer: 9, spawn: 1.58, spawnMin: 0.9, cap: 12,
    table: { ping: 3, dm: 3, group: 3, streak: 3, news: 3, invite: 3 } },
  { theme: 'feed', title: 'the feed', clock: '9:20 pm', sun: 8, sunTurn: 2.6, need: 4, offer: 4, spawn: 2.17, spawnMin: 1.42, cap: 10,
    table: { ping: 4, dm: 3, group: 2, news: 2, invite: 2 } },
];

// ---------- things you carry
export type Rarity = 'common' | 'rare' | 'cursed';
export type ActiveId = 'airplane' | 'dnd' | 'blanket';

export interface Stats {
  speed: number;          // walking speed, art px/s
  lookSpeed: number;      // walking speed multiplier while looking up
  lookFull: boolean;      // walk at full speed while looking up
  lookTime: number;       // seconds of looking up before FOMO is full
  fomoDrain: number;      // FOMO per second while head down
  forced: number;         // seconds the head is forced down after FOMO
  graces: number;         // FOMO overflows per stage that don't force the head down
  range: number;          // how far you can mute
  cone: number;           // half-angle of the look, radians
  muteRate: number;
  slowLook: number;       // how much notifications slow while you look up (0..1)
  critterSpeed: number;
  spawnMul: number;       // seconds between spawns are multiplied by this
  capAdd: number;
  fillTime: number;       // seconds standing on a patch to touch it
  cracks: number;         // cracks before the screen goes
  sprout: number;         // radius of the grass you grow
  minutesMul: number;
  mendOnPatch: boolean;   // each patch touched mends a crack
  dog: boolean;
  lowBattery: boolean;
  noGroup: boolean;
  watch: boolean;
  mutedSplit: boolean;    // muted notifications give extra minutes (cursed read receipts)
}
export const BASE_STATS: Stats = {
  speed: 46, lookSpeed: 0.72, lookFull: false, lookTime: 3.2, fomoDrain: 1 / 4.5, forced: 1.6, graces: 0,
  range: 92, cone: 0.62, muteRate: 1, slowLook: 0.55, critterSpeed: 1, spawnMul: 1, capAdd: 0, fillTime: 1.5,
  cracks: 3, sprout: 9, minutesMul: 1, mendOnPatch: true, dog: false, lowBattery: false, noGroup: false, watch: false,
  mutedSplit: false,
};

type NumKey = { [K in keyof Stats]: Stats[K] extends number ? K : never }[keyof Stats];
type BoolKey = { [K in keyof Stats]: Stats[K] extends boolean ? K : never }[keyof Stats];
export type Effect = { add: NumKey; v: number } | { mul: NumKey; v: number } | { set: BoolKey };

export interface ItemDef {
  id: string;
  name: string;
  line: string;           // one line on the card
  rarity: Rarity;
  effects: Effect[];
  active?: ActiveId;      // takes the item slot
  unlock?: string;        // milestone id; absent = in the pool from the start
  stack?: boolean;        // can be picked more than once
}

export const ITEMS: ItemDef[] = [
  { id: 'sunglasses', name: 'sunglasses', line: 'look up 40% longer before the FOMO hits', rarity: 'common', effects: [{ mul: 'lookTime', v: 1.4 }], stack: true },
  { id: 'flip', name: 'flip phone', line: '30% fewer notifications', rarity: 'rare', effects: [{ mul: 'spawnMul', v: 1 / 0.7 }] },
  { id: 'dog', name: 'a good dog', line: 'finds the grass and barks off anything that gets close', rarity: 'rare', effects: [{ set: 'dog' }], unlock: 'grass25' },
  { id: 'airplane', name: 'airplane mode', line: 'nothing reaches you for 3 seconds', rarity: 'common', effects: [], active: 'airplane' },
  { id: 'dnd', name: 'do not disturb', line: 'a push that clears the space around you', rarity: 'common', effects: [], active: 'dnd' },
  { id: 'blanket', name: 'picnic blanket', line: 'lay it down: nothing can step on it', rarity: 'rare', effects: [], active: 'blanket', unlock: 'stage3' },
  { id: 'barefoot', name: 'barefoot', line: 'touch grass twice as fast, walk 10% slower', rarity: 'common', effects: [{ mul: 'fillTime', v: 0.5 }, { mul: 'speed', v: 0.9 }] },
  { id: 'earbuds', name: 'birdsong earbuds', line: 'FOMO drains twice as fast', rarity: 'common', effects: [{ mul: 'fomoDrain', v: 2 }], stack: true },
  { id: 'bike', name: 'bike', line: 'walk 30% faster', rarity: 'common', effects: [{ mul: 'speed', v: 1.3 }] },
  { id: 'protector', name: 'screen protector', line: 'one more crack before the screen goes', rarity: 'common', effects: [{ add: 'cracks', v: 1 }], stack: true },
  { id: 'hat', name: 'sun hat', line: 'your look is 35% wider', rarity: 'common', effects: [{ mul: 'cone', v: 1.35 }] },
  { id: 'thumb', name: 'green thumb', line: 'the grass you grow spreads 60% wider', rarity: 'common', effects: [{ mul: 'sprout', v: 1.6 }], stack: true },
  { id: 'harder', name: 'touch it harder', line: 'grass fills twice as fast', rarity: 'rare', effects: [{ mul: 'fillTime', v: 0.5 }], unlock: 'win1' },
  { id: 'grayscale', name: 'grayscale mode', line: 'notifications move 15% slower', rarity: 'common', effects: [{ mul: 'critterSpeed', v: 0.85 }], stack: true },
  { id: 'battery', name: 'low battery', line: 'every 20 s your phone dies for 4: free look, no FOMO', rarity: 'rare', effects: [{ set: 'lowBattery' }], unlock: 'mute100' },
  { id: 'mutegroups', name: 'mute group chats', line: 'group chats stop coming', rarity: 'common', effects: [{ set: 'noGroup' }], unlock: 'stage2' },
  { id: 'unsub', name: 'unsubscribe', line: 'mute things 35% faster', rarity: 'common', effects: [{ mul: 'muteRate', v: 1.35 }], stack: true },
  { id: 'watch', name: 'smartwatch', line: 'arrows show what is coming from off screen', rarity: 'common', effects: [{ set: 'watch' }] },
  { id: 'kite', name: 'kite', line: 'walk at full speed while you look up', rarity: 'rare', effects: [{ set: 'lookFull' }], unlock: 'stage4' },
  { id: 'breath', name: 'deep breath', line: 'once per park, FOMO doesn’t pull your head down', rarity: 'common', effects: [{ add: 'graces', v: 1 }], stack: true },
  { id: 'binoculars', name: 'binoculars', line: 'mute from 30% further away', rarity: 'common', effects: [{ mul: 'range', v: 1.3 }] },
  { id: 'golden', name: 'golden hour', line: '25% more minutes outside', rarity: 'common', effects: [{ mul: 'minutesMul', v: 1.25 }], stack: true },
  { id: 'doom', name: 'doomscroll deal', line: '+60% minutes outside, 40% more notifications', rarity: 'cursed', effects: [{ mul: 'minutesMul', v: 1.6 }, { mul: 'spawnMul', v: 1 / 1.4 }] },
  { id: 'receipts', name: 'read receipts', line: 'muted things are worth triple, two more come at once', rarity: 'cursed', effects: [{ set: 'mutedSplit' }, { add: 'capAdd', v: 2 }] },
];

export const MILESTONES: { id: string; line: string }[] = [
  { id: 'stage2', line: 'reach the park' },
  { id: 'stage3', line: 'reach the pond' },
  { id: 'stage4', line: 'reach the meadow' },
  { id: 'grass25', line: 'touch 25 patches of grass' },
  { id: 'mute100', line: 'mute 100 notifications' },
  { id: 'win1', line: 'make it through a whole day' },
];

export function compileStats(items: string[]): Stats {
  const s: Stats = { ...BASE_STATS };
  for (const id of items) {
    const it = ITEMS.find((i) => i.id === id);
    if (!it) continue;
    for (const e of it.effects) {
      if ('add' in e) (s[e.add] as number) += e.v;
      else if ('mul' in e) (s[e.mul] as number) *= e.v;
      else (s[e.set] as boolean) = true;
    }
  }
  return s;
}

export const ACTIVES: Record<ActiveId, { cooldown: number; time: number }> = {
  airplane: { cooldown: 16, time: 3 },
  dnd: { cooldown: 9, time: 0.35 },
  blanket: { cooldown: 18, time: 8 },
};
