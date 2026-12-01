// Boot and the loop: a fixed 1/60 s simulation, drawn every animation frame, with the title, pause and the report
// around it. The title plays an attract run with the autopilot behind the menu.
import './ui/style.css';
import { View } from './gfx/view.ts';
import { MATS, LOOKS } from './gfx/palette.ts';
import { ALL_PARTS } from './gfx/parts.ts';
import { newRun, step, DT, NO_INPUT, streakMul, type State, type Input } from './sim/sim.ts';
import { botInput, newBotMem, setShowy, type BotMem } from './sim/bot.ts';
import { STAGES, CRITTERS } from './sim/content.ts';
import { hashSeed } from './core/rng.ts';
import { Controls } from './game/input.ts';
import { Fx } from './game/fx.ts';
import { bindAtlas, drawStatics, drawFrame } from './game/draw.ts';
import { loadMeta, saveMeta, recordRun, today } from './game/meta.ts';
import { UI } from './ui/ui.ts';
import { Sound, type SoundName } from './audio/audio.ts';
import { loadMeshStrips } from './gfx/meshstrips.ts';
import { PixFx, rampOf } from './game/pixfx.ts';

const Q = new URLSearchParams(location.search);
const CAPTURE = Q.has('capture');   // frames advance only through __tg.advance, for frame-exact capture
setShowy(Q.has('showy'));
const evlog: { f: number; e: string; k?: string; x?: number; small?: boolean; grass?: boolean; id?: string }[] = [];
const canvas = document.getElementById('game') as HTMLCanvasElement;
const view = new View(canvas);
for (const p of ALL_PARTS) view.atlas.addPart(p, MATS);
view.atlas.strips.white = { name: 'white', cw: 1, ch: 1, n: 1, uv: new Float32Array([0, 0, 1 / 2048, 1 / 2048]), solid: [true] };
bindAtlas(view);

const meta = loadMeta();
const sound = new Sound(import.meta.env.BASE_URL);
sound.setVolumes(meta.settings.music, meta.settings.sfx);
const controls = new Controls(document.getElementById('stick-zone')!);
const applyKeys = () => { controls.binds.look = [meta.settings.lookKey]; controls.binds.item = [meta.settings.itemKey, 'ShiftLeft', 'ShiftRight']; };
applyKeys();

type Mode = 'title' | 'play' | 'pause' | 'over';
let mode = 'title' as Mode;
let s!: State, fx!: Fx, bot: BotMem | null = null;
let camX = 0, camY = 0, camZ = 1, stageShown = -1, overAt = 0, speed = meta.settings.speed, snapAt = -1;
const snap = document.createElement('canvas');
const ALL_UNLOCKS = ['grass25', 'stage2', 'stage3', 'stage4', 'mute100', 'win1'];

const ui = new UI(document.getElementById('ui')!, {
  start(daily) { startRun(daily); },
  pick(i) { controls.pick = i; sound.play('ui_card', { gain: 0.6 }); },
  again() { startRun(s.run.daily); },
  title() { toTitle(); },
  resume() { mode = 'play'; ui.clear(); },
  pause() { pause(); },
  settings(st) { meta.settings = st; saveMeta(meta); sound.setVolumes(st.music, st.sfx); speed = st.speed; applyKeys(); ui.setKeys(st); },
  lookTouch(on) { controls.touchLook = on; sound.unlock(); },
  itemTouch(on) { controls.touchItem = on; },
});
ui.setKeys(meta.settings);
controls.onAny = () => sound.unlock();
controls.hitTest = (x, y, coarse) => {
  if (mode !== 'play' || s.run.phase !== 'play') return 0;
  let best = 0, bd = coarse ? 52 : 34;
  for (const c of s.st.critters) { const [cx, cy] = view.toScreen(c.x, c.y, 6); const d = Math.hypot(cx - x, cy - y); if (d < bd) { bd = d; best = c.id; } }
  return best;
};
addEventListener('pointerdown', () => sound.unlock(), { capture: true });
addEventListener('keydown', (e) => {
  if (e.code === 'Escape' || e.code === 'KeyP') { if (mode === 'play') pause(); else if (mode === 'pause') { mode = 'play'; ui.clear(); } }
  if (mode === 'over' && (e.code === 'KeyR' || e.code === 'Enter') && performance.now() - overAt > 800) startRun(s.run.daily);
});
document.addEventListener('visibilitychange', () => { if (document.hidden && mode === 'play') pause(); });

function pause() { if (mode !== 'play') return; mode = 'pause'; ui.settings(meta); }

function newState(seed: number, daily: boolean, attract: boolean) {
  s = newRun({ seed, daily, day: daily || attract ? 1 : meta.day, unlocked: attract ? ALL_UNLOCKS : meta.unlocked, items: !attract && Q.get('items') ? Q.get('items')!.split(',') : [] });
  fx = new Fx(seed); fx.calm = CALM;
  stageShown = -1;
  enterStageView();
}

function toTitle() {
  mode = 'title';
  bot = newBotMem();
  newState((Math.random() * 1e9) >>> 0, false, true);
  ui.setHud(false); ui.title(meta);
  sound.musicFor('music_title');
}

function startRun(daily: boolean) {
  sound.unlock(); sound.play('ui_click', { gain: 0.6 });
  bot = Q.has('bot') ? newBotMem() : null;
  mode = 'play';
  newState(daily ? hashSeed('touch-grass-' + today()) : (Math.random() * 1e9) >>> 0, daily, false);
  ui.clear(); ui.setHud(true); ui.stageCard(0); ui.resetCoach(meta.seenHelp || CAPTURE);
}

const AMB: Record<string, SoundName> = { plaza: 'amb_city', park: 'amb_park', pond: 'amb_pond', meadow: 'amb_meadow', feed: 'amb_night' };
function enterStageView() {
  const look = LOOKS[s.st.def.theme];
  view.setPark(s.st.park, look);
  view.setSun(s.st.def.sunTurn, s.st.def.sun);
  drawStatics(view, s.st.park);
  fx.reset(s.st.park, s.run.seed + s.st.i);
  camX = s.me.x; camY = s.me.y - 20;
  if (stageShown >= 0 && mode === 'play') ui.stageCard(s.st.i);
  stageShown = s.st.i;
  sound.ambience(AMB[s.st.def.theme]);
  if (mode !== 'title') sound.musicFor(s.st.def.theme === 'feed' ? 'music_boss' : 'music_run');
}

const pfx = new PixFx();
const HUE: Record<string, number> = { ping: 27, dm: 252, group: 350, news: 98, streak: 52, invite: 302, post: 215 };
// calm: the phone layout (touch screens and narrow windows): closer camera, less on screen at once
let CALM = false;
function resize() {
  CALM = matchMedia('(pointer: coarse)').matches || innerWidth < 700;
  view.calm = CALM; if (fx) fx.calm = CALM; ui.calm = CALM; document.body.classList.toggle('calm', CALM);
  view.resize(innerWidth, innerHeight, Math.min(devicePixelRatio || 1, 2)); pfx.resize(view);
}
addEventListener('resize', resize); resize();

function tick(inp: Input) {
  const before = s.run.phase;
  step(s, inp);
  for (const e of s.events) {
    fx.onEvent(e, s);
    if (CAPTURE) evlog.push({ f: s.f, e: e.e, k: (e as { kind?: string }).kind, small: (e as { small?: boolean }).small, grass: (e as { grass?: boolean }).grass, id: (e as { id?: string }).id, x: ((e as { x?: number }).x ?? s.me.x) - s.me.x });
    if (e.e === 'mute' && !e.small && !CALM) pfx.spawn('collect', e.x, e.y, 6, { palette: rampOf(HUE[e.kind]), seed: e.x | 0 });
    if (e.e === 'patch') { pfx.spawn('bloom', e.x, e.y, 2, { seed: e.y | 0 }); if (mode === 'play') snapAt = s.f + 40; }
    if (e.e === 'hit') pfx.spawn('crit', s.me.x, s.me.y, 14, { palette: rampOf(27, 0.2) });
    if (e.e === 'feedhit' && s.st.park.feed) pfx.spawn('mana', s.st.park.feed[0], s.st.park.feed[1], 34, { palette: rampOf(215, 0.13) });
    if (e.e === 'clear') pfx.spawn('firework', s.me.x, s.me.y, 30, { seed: s.st.i + 1 });
    if (e.e === 'lose') pfx.spawn('shatter', 0, 0, 0, {}, true);
    if (mode === 'play') {
      sound.onEvent(e, s);
      if (e.e === 'ping') ui.banner(e.kind, e.id * 7 + s.run.seed);
      if (e.e === 'hit') ui.hitPhone();
      if (e.e === 'lookup') ui.hideHint();
      if (e.e === 'swipe' && !e.small) { const [fx2, fy2] = view.toScreen(e.x, e.y, 10); ui.float(fx2, fy2, 'swiped', 'swipe'); }
      if (e.e === 'mend') ui.toast('touching grass mends a crack');
      if (e.e === 'mute' && e.streak > 0) { const [fx2, fy2] = view.toScreen(e.x, e.y, 10); const v = CRITTERS[e.kind].minutes * s.run.stats.minutesMul * (s.run.stats.mutedSplit ? 3 : 1) * streakMul(e.streak); ui.float(fx2, fy2, '+' + Math.round(v) + (e.streak >= 2 ? ` <small>calm ×${streakMul(e.streak).toFixed(1).replace('.0', '')}</small>` : '')); }
      if (e.e === 'patch') { const [fx2, fy2] = view.toScreen(e.x, e.y, 14); ui.float(fx2, fy2, '+' + Math.round(10 * s.run.stats.minutesMul) + ' min', 'big'); }
      if (e.e === 'grace') ui.toast('deep breath');
    }
  }
  s.events.length = 0;
  if (!meta.settings.shake) fx.shake = 0;
  fx.step(DT, s);
  pfx.step(DT);
  if (s.st.i !== stageShown) enterStageView();
  const me = s.me, lead = 14 * me.moving;
  const zWant = (CALM ? 1.24 : 1) * (mode === 'title' ? 1 : 1.07 - 0.13 * me.look + 0.16 * me.kneel);
  if (s.f % 30 === 0) view.setSun(s.st.def.sunTurn + s.st.t * 0.004, s.st.def.sun);   // the sun moves on while you're in the park
  camZ += (zWant - camZ) * 0.05;
  const side = mode === 'title' && innerWidth > innerHeight ? -view.viewArt.w * 0.2 : 0;
  camX += (me.x + Math.cos(me.h) * lead + side - camX) * 0.08;
  camY += (me.y + Math.sin(me.h) * lead - 6 - camY) * 0.08;
  // keep the view on the park: a little of the street or hedge beyond, never a screen of it
  const va = view.viewArt, pk = s.st.park;
  // on a phone the player stays centred (the phone window is round them), so the view may show more beyond the edge
  const clampC = (v: number, half: number, size: number, mx: number) => (half * 2 > size + mx * 2 ? size / 2 : Math.max(half - mx, Math.min(size - half + mx, v)));
  camX = clampC(camX, va.w / 2, pk.w, CALM ? va.w * 0.42 : 26); camY = clampC(camY, va.h / 2, pk.h + 10, CALM ? va.h * 0.42 : 26);
  if (mode === 'title') {
    if (s.run.phase === 'draft') step(s, { ...NO_INPUT, pick: 0 });
    if ((s.run.phase === 'lost' || s.run.phase === 'won') && s.run.phaseT > 3) newState((Math.random() * 1e9) >>> 0, false, true);
    return;
  }
  coachTick();
  if (s.run.phase === 'draft' && before !== 'draft') ui.draft(s);
  if (s.run.phase !== 'draft' && ui.mode === 'draft') ui.clear();
  if ((s.run.phase === 'lost' || s.run.phase === 'won') && mode === 'play' && s.run.phaseT > 1.2) finish();
}

function coachTick() {
  if (s.run.phase !== 'play' || s.st.t < 2.8) return;
  const me = s.me, lk = '<b>' + meta.settings.lookKey.replace('Key', '').replace('Space', 'space').toLowerCase() + '</b>';
  if (s.st.i === 0 && s.st.t < 4) ui.coach('look', `the green glow is grass. walk to it, and hold ${lk} to look up from your phone.`, 'the green glow is grass. drag anywhere to walk, hold <b>look up</b> to look up from your phone.');
  const near = s.st.critters.find((c) => Math.hypot(c.x - me.x, c.y - me.y) < 70 && c.born > 0.5);
  if (near) ui.coach('face', `a notification. <b>click it</b> to swipe it away, or hold ${lk}: look at it long enough and it turns into something nicer.`, 'a notification. <b>tap it</b> to swipe it away, or hold <b>look up</b> near it and it turns into something nicer.');
  if (s.st.touched === 0 && s.st.park.patches.some((p) => Math.hypot(p.x - me.x, p.y - me.y) < p.r)) ui.coach('kneel', 'stand still on the grass to kneel and touch it.', 'let go of the stick on the grass to kneel and touch it.');
  if (me.streak >= 2) ui.coach('calm', 'two in one look: a calm streak. each one in a row is worth more.', 'two in one look: a calm streak. each one in a row is worth more.');
  if (me.fomo > 0.6) ui.coach('fomo', 'careful: look up too long and the fomo pulls your head back down.', 'careful: look up too long and the fomo pulls your head back down.');
  if (s.st.touched >= 1) ui.coach('grow', 'grass grows wherever you look up. notifications slow down on it.', 'grass grows wherever you look up. notifications slow down on it.');
  if (s.run.touchedTotal >= 2 && !meta.seenHelp) { meta.seenHelp = true; saveMeta(meta); }
}

function finish() {
  mode = 'over'; overAt = performance.now(); ui.setHud(false);
  const R = s.run, prevBest = meta.best;
  const unlocked = recordRun(meta, { minutes: R.minutes, touched: R.touchedTotal, muted: R.muted, stage: s.st.i, won: R.phase === 'won', daily: R.daily, date: today() });
  ui.result(s, meta, unlocked, !R.daily && Math.round(R.minutes) > prevBest && meta.runs > 1);
  sound.musicFor('music_title');
}

function offscreenArrows(): [number, number, number][] {
  if (!s.run.stats.watch) return [];
  const out: [number, number, number][] = [], W = innerWidth, H = innerHeight, m = 26;
  for (const c of s.st.critters) {
    const [x, y] = view.toScreen(c.x, c.y, 4);
    if (x > 0 && y > 0 && x < W && y < H) continue;
    const cx = Math.max(m, Math.min(W - m, x)), cy = Math.max(m, Math.min(H - m, y));
    out.push([cx, cy, Math.atan2(y - H / 2, x - W / 2)]);
    if (out.length >= 8) break;
  }
  return out;
}

function frameDraw(time: number, dt: number) {
  const me = s.me;
  const sh = fx.shake * 2.2;
  view.aim(camX + (Math.random() - 0.5) * sh, camY + (Math.random() - 0.5) * sh, camZ);
  if (s.f % 3 === 0) view.ground?.syncGrass();
  drawFrame(view, s, fx, time, CALM);
  pfx.draw(view);
  (view.mats.cut.uniforms.cut.value as { set: (a: number, b: number, c: number) => void }).set(me.x, me.y, mode === 'title' ? 0 : 26);
  const [px, py] = view.toRT(me.x, me.y, 18);
  const u = view.post.uniforms;
  u.player.value.set(px, py);
  { // the phone window: tall, rounded, round the player, a little above them the way a phone is held
    const hh = view.rtH > view.rtW ? Math.min(0.3 * view.rtH, view.rtW * 0.38 / 0.5) : Math.min(0.36 * view.rtH, view.rtW * 0.42 / 0.5), hw = hh * 0.5;
    u.phone.value.set(hw, hh, hw * 0.3); u.phoneC.value.set(px, py + hh * 0.12);
    ui.phoneFrame(mode === 'play' ? 1 - Math.min(1, me.look * 2.2) : 0, (px / view.rtW) * innerWidth, (1 - (py + hh * 0.12) / view.rtH) * innerHeight, (hw / view.rtW) * innerWidth, (hh / view.rtH) * innerHeight);
  } u.look.value = mode === 'title' ? Math.max(me.look, 0.15) : me.look; u.fomo.value = me.fomo; u.hurt.value = fx.hurt; u.white.value = fx.white;
  const bc = u.beacons.value as { set: (x: number, y: number, z: number) => void }[];
  let bi = 0;
  for (const p of s.st.park.patches) { if (bi >= 8) break; if (p.done) continue; const [bx, by] = view.toRT(p.x, p.y, 2); bc[bi++].set(bx, by, 1); }
  for (; bi < 8; bi++) bc[bi].set(0, 0, 0);
  u.dead.value = s.run.phase === 'lost' ? Math.min(1, s.run.phaseT) * 0.6 : 0; u.meeting.value = me.meeting;
  view.render(time);
  if (snapAt > 0 && s.f >= snapAt) {
    // the share card's picture: the moment after you last touched grass, copied before the buffer clears
    snapAt = -1; const W = 960, H = Math.round(W * canvas.height / canvas.width);
    snap.width = W; snap.height = H; snap.getContext('2d')!.drawImage(canvas, 0, 0, W, H);
    (window as unknown as Record<string, unknown>).__snap = snap;
  }
  if (mode !== 'title') ui.frame(s, dt, view.toScreen(me.x, me.y, 34) as [number, number], offscreenArrows());
  const st = controls.stick;
  ui.stick(st.id !== -1 && mode === 'play', st.x0, st.y0, st.dx, st.dy);
  sound.mix(me.look, mode === 'play');
}

let acc = 0, last = performance.now();
function loop(now: number) {
  const dt = Math.min(0.1, (now - last) / 1000); last = now;
  if (mode !== 'pause') {
    acc += dt * (mode === 'play' ? speed : 1);
    while (acc >= DT) {
      let inp = mode === 'title' ? botInput(s, bot!, 0.8) : mode === 'over' ? NO_INPUT : bot ? botInput(s, bot) : controls.read();
      if (mode === 'play' && !bot) { const [hx, hy] = view.toScreen(s.me.x, s.me.y, 18); inp = { ...inp, aim: controls.aimFrom(hx, hy) }; }
      tick(mode === 'title' ? { ...inp, look: inp.look && s.me.fomo < 0.5 } : inp);
      acc -= DT;
    }
  }
  frameDraw(now / 1000, dt);
  requestAnimationFrame(loop);
}

async function boot() {
  const swapped = await loadMeshStrips(view.atlas, import.meta.env.BASE_URL);
  (window as unknown as Record<string, unknown>).__meshStrips = swapped;
  if (Q.has('play')) startRun(false); else toTitle();
  // jump straight to a stage for testing: ?play&stage=3
  const startStage = Number(Q.get('stage') || 0);
  if (startStage && mode === 'play') {
    for (let k = 0; k < startStage; k++) {
      s.st.touched = s.st.def.need; step(s, NO_INPUT);
      for (let i = 0; i < 600 && !(s.run.phase === 'draft' && s.run.phaseT > 0.5); i++) step(s, NO_INPUT);
      step(s, { ...NO_INPUT, pick: 0 });
    }
    s.events.length = 0; ui.clear(); enterStageView();
  }
  if (!CAPTURE) requestAnimationFrame(loop); else frameDraw(0, 0);
}
boot();

// test hooks
(window as unknown as Record<string, unknown>).__tg = {
  get s() { return s; }, get fx() { return fx; }, view, ui, sound, meta, STAGES, evlog, get look() { return s.me.look; },
  advance(sec: number, inp: Input = NO_INPUT) { for (let i = 0; i < sec * 60; i++) tick(bot ? botInput(s, bot) : inp); frameDraw(performance.now() / 1000, sec); },
  get mode() { return mode; },
};
