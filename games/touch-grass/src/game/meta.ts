// What carries over between runs, kept in this browser only. Every read and write is wrapped: a private window or
// blocked storage just means a fresh start every time.
import { MILESTONES } from '../sim/content.ts';

export interface Settings { music: number; sfx: number; shake: boolean; speed: number; longTele: boolean; lookKey: string; itemKey: string }
export interface Meta {
  best: number; runs: number; wins: number; day: number; grass: number; muted: number; reached: number; unlocked: string[];
  daily: { date: string; minutes: number } | null; settings: Settings; seenHelp: boolean;
}
const KEY = 'touch-grass-v1';
export const DEFAULT_SETTINGS: Settings = { music: 0.7, sfx: 0.85, shake: true, speed: 1, longTele: false, lookKey: 'Space', itemKey: 'KeyE' };
const fresh = (): Meta => ({ best: 0, runs: 0, wins: 0, day: 1, grass: 0, muted: 0, reached: 0, unlocked: [], daily: null, settings: { ...DEFAULT_SETTINGS }, seenHelp: false });

export function loadMeta(): Meta {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return fresh();
    const m = { ...fresh(), ...JSON.parse(raw) } as Meta;
    m.settings = { ...DEFAULT_SETTINGS, ...m.settings };
    return m;
  } catch { return fresh(); }
}
export function saveMeta(m: Meta) { try { localStorage.setItem(KEY, JSON.stringify(m)); } catch { /* storage off: progress lives for this visit only */ } }

// fold a finished run into the record; returns the milestones it unlocked
export function recordRun(m: Meta, r: { minutes: number; touched: number; muted: number; stage: number; won: boolean; daily: boolean; date: string }): string[] {
  m.runs++; m.grass += r.touched; m.muted += r.muted; m.reached = Math.max(m.reached, r.stage);
  if (r.won) { m.wins++; m.day = Math.min(9, m.day + 1); }
  if (!r.daily) m.best = Math.max(m.best, Math.round(r.minutes));
  if (r.daily && (!m.daily || m.daily.date !== r.date || m.daily.minutes < r.minutes)) m.daily = { date: r.date, minutes: Math.round(r.minutes) };
  const had = new Set(m.unlocked), now: string[] = [];
  const check = (id: string, ok: boolean) => { if (ok && !had.has(id)) { m.unlocked.push(id); now.push(id); } };
  check('stage2', m.reached >= 1); check('stage3', m.reached >= 2); check('stage4', m.reached >= 3);
  check('grass25', m.grass >= 25); check('mute100', m.muted >= 100); check('win1', m.wins >= 1);
  saveMeta(m);
  return now;
}
export const milestoneLine = (id: string) => MILESTONES.find((x) => x.id === id)?.line || id;
export const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
