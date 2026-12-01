// node tools/balance.ts [runs] [day]: the bot plays whole runs; prints how far it gets and how long it takes.
import { newRun, step } from '../src/sim/sim.ts';
import { botInput, newBotMem } from '../src/sim/bot.ts';
const N = Number(process.argv[2] || 200), day = Number(process.argv[3] || 1);
const ALL = ['grass25', 'stage2', 'stage3', 'stage4', 'mute100', 'win1'];
const reach = [0, 0, 0, 0, 0, 0], stageT = [[], [], [], [], []] as number[][], hitsAt = [0, 0, 0, 0, 0];
let wins = 0, totalT = 0, minutes = 0;
for (let k = 0; k < N; k++) {
  const s = newRun({ seed: 1000 + k, day, unlocked: ALL }), m = newBotMem(); m.pickBias = k;
  let lastStage = 0, stageStart = 0;
  for (let i = 0; i < 60 * 60 * 30; i++) {
    step(s, botInput(s, m));
    for (const e of s.events) if (e.e === 'hit') hitsAt[s.st.i]++;
    s.events.length = 0;
    if (s.st.i !== lastStage) { stageT[lastStage].push((s.f - stageStart) / 60); lastStage = s.st.i; stageStart = s.f; }
    if (s.run.phase === 'lost' || s.run.phase === 'won') break;
  }
  reach[s.st.i + (s.run.phase === 'won' ? 1 : 0)]++;
  if (s.run.phase === 'won') { wins++; stageT[4].push((s.f - stageStart) / 60); }
  totalT += s.f / 60; minutes += s.run.minutes;
}
const med = (a: number[]) => a.length ? a.slice().sort((x, y) => x - y)[a.length >> 1].toFixed(0) : '-';
console.log(`day ${day}, ${N} runs: ended in stage`, reach.slice(0, 5).map((n, i) => `${i + 1}:${n}`).join(' '), `won:${wins}`);
console.log('median seconds per stage', stageT.map(med).join(' '), '| hits per stage', hitsAt.join(' '));
console.log('mean run', (totalT / N / 60).toFixed(1), 'min | mean minutes outside', (minutes / N).toFixed(0));
