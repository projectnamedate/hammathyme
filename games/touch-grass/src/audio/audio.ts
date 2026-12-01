// Sound: recorded and AI-made files only (house rule: no sound is synthesised in code). Code places, filters,
// ducks and mixes them. Head down, the music comes through a phone speaker (band-passed, quiet) and the world
// goes muffled; look up and the full band and the park's ambience open out.
import type { Ev, State } from '../sim/sim.ts';
import LEVELS from './levels.json';

type Buf = AudioBuffer | null;
export const SOUND_FILES = [
  'ping_ping', 'ping_dm', 'ping_group', 'ping_news', 'ping_streak', 'ping_invite', 'mute', 'mute_small', 'hit', 'step_stone', 'step_grass',
  'patch', 'sprout', 'lookup', 'fomo', 'clear', 'lose', 'win', 'bark', 'dash', 'tele', 'item_airplane', 'item_dnd', 'item_blanket',
  'feedhit', 'wave', 'ui_click', 'ui_card', 'grace',
  'amb_city', 'amb_park', 'amb_pond', 'amb_meadow', 'amb_night', 'music_run', 'music_boss', 'music_title',
] as const;
export type SoundName = (typeof SOUND_FILES)[number];

export class Sound {
  ctx: AudioContext | null = null; bufs = new Map<string, Buf>(); base: string;
  master!: GainNode; sfx!: GainNode; musicBus!: GainNode; world!: BiquadFilterNode; phoneLP!: BiquadFilterNode; phoneHP!: BiquadFilterNode;
  ambGain!: GainNode; musicGain!: GainNode;
  music: { src: AudioBufferSourceNode; name: string } | null = null; amb: { src: AudioBufferSourceNode; name: string } | null = null;
  vol = { music: 0.7, sfx: 0.85 }; lastStep = 0; loading: Promise<void> | null = null; ready = false;
  want: { music: SoundName | null; amb: SoundName | null } = { music: null, amb: null };

  constructor(base: string) { this.base = base; }

  // browsers only start audio on a gesture
  unlock() {
    const ua = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation;
    if (ua && !ua.hasBeenActive) return;   // browsers refuse audio before a gesture; the next tap or key starts it
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    const c = new AC(); this.ctx = c;
    this.master = c.createGain(); this.master.connect(c.destination);
    this.sfx = c.createGain(); this.sfx.gain.value = this.vol.sfx; this.sfx.connect(this.master);
    // music: a phone speaker when head down (band-pass), the open air when looking up
    this.musicGain = c.createGain(); this.musicGain.gain.value = this.vol.music;
    this.phoneHP = c.createBiquadFilter(); this.phoneHP.type = 'highpass'; this.phoneHP.frequency.value = 380;
    this.phoneLP = c.createBiquadFilter(); this.phoneLP.type = 'lowpass'; this.phoneLP.frequency.value = 2600; this.phoneLP.Q.value = 1.2;
    this.musicBus = c.createGain(); this.musicBus.connect(this.phoneHP); this.phoneHP.connect(this.phoneLP); this.phoneLP.connect(this.musicGain); this.musicGain.connect(this.master);
    // ambience and the world's sounds go muffled when your head is down
    this.world = c.createBiquadFilter(); this.world.type = 'lowpass'; this.world.frequency.value = 1400;
    this.ambGain = c.createGain(); this.ambGain.gain.value = 0.3; this.ambGain.connect(this.world); this.world.connect(this.master);
    this.loading = this.loadAll().then(() => { this.ready = true; if (this.want.music) this.loop('music', this.want.music); if (this.want.amb) this.loop('amb', this.want.amb, 2); });
  }

  private async loadAll() {
    const c = this.ctx!;
    await Promise.all(SOUND_FILES.map(async (n) => {
      try {
        const r = await fetch(`${this.base}audio/${n}.mp3`);
        if (!r.ok) { this.bufs.set(n, null); return; }
        this.bufs.set(n, await c.decodeAudioData(await r.arrayBuffer()));
      } catch { this.bufs.set(n, null); }
    }));
  }

  setVolumes(music: number, sfx: number) {
    this.vol = { music, sfx };
    if (!this.ctx) return;
    this.sfx.gain.setTargetAtTime(sfx, this.ctx.currentTime, 0.05);
    this.musicGain.gain.setTargetAtTime(music, this.ctx.currentTime, 0.05);
  }

  play(name: SoundName, o: { gain?: number; rate?: number; world?: boolean; pan?: number } = {}) {
    const c = this.ctx, b = this.bufs.get(name);
    if (!c || !b) return;
    const src = c.createBufferSource(); src.buffer = b; src.playbackRate.value = o.rate ?? 1;
    const g = c.createGain(); g.gain.value = (o.gain ?? 1) * ((LEVELS as Record<string, number>)[name] ?? 1);
    let node: AudioNode = g;
    if (o.pan) { const p = c.createStereoPanner(); p.pan.value = Math.max(-1, Math.min(1, o.pan)); g.connect(p); node = p; }
    src.connect(g); node.connect(o.world ? this.world : this.sfx);
    src.start();
  }

  private loop(kind: 'music' | 'amb', name: SoundName, fade = 1.2) {
    this.want[kind] = name;
    const c = this.ctx; if (!c || !this.ready) return;
    const cur = kind === 'music' ? this.music : this.amb;
    if (cur?.name === name) return;
    const b = this.bufs.get(name);
    if (cur) { const old = cur.src; const g = (old as unknown as { _g: GainNode })._g; g.gain.setTargetAtTime(0, c.currentTime, fade / 3); setTimeout(() => { try { old.stop(); } catch { /* already stopped */ } }, fade * 1500); }
    if (!b) { if (kind === 'music') this.music = null; else this.amb = null; return; }
    const src = c.createBufferSource(); src.buffer = b; src.loop = true;
    const g = c.createGain(); g.gain.value = 0; g.gain.setTargetAtTime(1, c.currentTime, fade / 3);
    (src as unknown as { _g: GainNode })._g = g;
    src.connect(g); g.connect(kind === 'music' ? this.musicBus : this.ambGain); src.start();
    if (kind === 'music') this.music = { src, name }; else this.amb = { src, name };
  }
  musicFor(name: SoundName) { this.loop('music', name); }
  ambience(name: SoundName) { this.loop('amb', name, 2); }

  // every frame: the look opens the sound up
  mix(look: number, playing: boolean) {
    const c = this.ctx; if (!c) return;
    const t = c.currentTime, open = playing ? look : 1;
    this.phoneLP.frequency.setTargetAtTime(2600 + open * 17000, t, 0.08);
    this.phoneHP.frequency.setTargetAtTime(380 * (1 - open) + 20, t, 0.08);
    this.world.frequency.setTargetAtTime(1400 + open * 18000, t, 0.08);
    this.ambGain.gain.setTargetAtTime(0.28 + open * 0.55, t, 0.15);
  }

  onEvent(e: Ev, s: State) {
    if (!this.ctx) return;
    const pan = (x: number) => (x - s.me.x) / 140;
    switch (e.e) {
      case 'ping': this.play(('ping_' + e.kind) as SoundName, { pan: pan(e.x) * 0.6 }); break;
      case 'mute': this.play(e.small ? 'mute_small' : 'mute', { gain: e.small ? 0.7 : 1, rate: e.small ? 1.15 + Math.random() * 0.15 : 0.85 + Math.random() * 0.1, pan: pan(e.x) }); break;
      case 'hit': this.play('hit'); break;
      case 'step': {
        const now = this.ctx.currentTime; if (now - this.lastStep < 0.12) break; this.lastStep = now;
        this.play(e.grass ? 'step_grass' : 'step_stone', { rate: 0.9 + Math.random() * 0.2, world: true });
        break;
      }
      case 'patch': this.play('patch', { pan: pan(e.x) }); break;
      case 'sprout': this.play('sprout', { rate: 0.9 + Math.random() * 0.25, world: true }); break;
      case 'lookup': this.play('lookup'); break;
      case 'swipe': if (!e.small) this.play('dash', { rate: 1.35, pan: pan(e.x) }); break;
      case 'swipemiss': this.play('ui_click', { gain: 0.5 }); break;
      case 'kneel': this.play('step_grass', { rate: 0.8, world: true }); this.play('grace', { gain: 0.7 }); break;
      case 'fomo': this.play('fomo'); break;
      case 'grace': this.play('grace'); break;
      case 'clear': this.play('clear'); break;
      case 'lose': this.play('lose'); break;
      case 'win': this.play('win'); break;
      case 'bark': this.play('bark', { rate: 0.95 + Math.random() * 0.1, pan: pan(e.x) }); break;
      case 'dash': this.play('dash', { pan: pan(e.x) }); break;
      case 'tele': this.play('tele', { pan: pan(e.x) }); break;
      case 'item': this.play(('item_' + e.id) as SoundName); break;
      case 'feedhit': this.play('feedhit'); break;
      case 'wave': this.play('wave'); break;
      case 'pick': this.play('ui_card'); break;
      default:
    }
  }
}
