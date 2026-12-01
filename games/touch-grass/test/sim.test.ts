import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newRun, step, type State } from '../src/sim/sim.ts';
import { botInput, newBotMem } from '../src/sim/bot.ts';
import { genPark, reachable, blocked } from '../src/sim/park.ts';
import { STAGES, ITEMS, BASE_STATS, compileStats } from '../src/sim/content.ts';

function play(seed: number, frames: number) {
  const s = newRun({ seed, unlocked: ['grass25', 'stage2', 'stage3', 'stage4', 'mute100', 'win1'] }), m = newBotMem();
  for (let i = 0; i < frames; i++) { step(s, botInput(s, m)); s.events.length = 0; if (s.run.phase === 'lost' || s.run.phase === 'won') break; }
  return s;
}
const snap = (s: State) => JSON.stringify({ r: { ...s.run, draftRng: 0 }, me: { ...s.me, walker: s.me.walker.phase }, c: s.st.critters, i: s.st.i, f: s.f });

test('the same seed plays the same run', () => {
  assert.equal(snap(play(42, 4000)), snap(play(42, 4000)));
  assert.notEqual(snap(play(42, 4000)), snap(play(43, 4000)));
});

test('nothing goes NaN over long runs', () => {
  for (const seed of [1, 2, 3, 4, 5]) {
    const s = play(seed, 20000);
    const all = [s.me.x, s.me.y, s.me.h, s.me.fomo, s.run.minutes, ...s.st.critters.flatMap((c) => [c.x, c.y, c.mute])];
    assert.ok(all.every(Number.isFinite), 'seed ' + seed);
  }
});

test('every park has enough reachable grass and a free start', () => {
  for (const def of STAGES) for (let seed = 1; seed <= 300; seed++) {
    const p = genPark(def.theme, seed * 7919, def.offer);
    assert.ok(p.patches.length >= def.need, `${def.theme} ${seed}: ${p.patches.length} patches`);
    const ok = reachable(p).filter(Boolean).length;
    assert.ok(ok >= def.need, `${def.theme} ${seed}: only ${ok} reachable`);
    assert.ok(!blocked(p, p.spawn[0], p.spawn[1], 4.5), `${def.theme} ${seed}: spawn blocked`);
  }
});

test('every item does something', () => {
  for (const it of ITEMS) {
    const s = compileStats([it.id]);
    assert.ok(it.active || JSON.stringify(s) !== JSON.stringify(BASE_STATS), it.id);
  }
});
