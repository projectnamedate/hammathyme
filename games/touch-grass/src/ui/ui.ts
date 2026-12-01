// The DOM layer: HUD, notification banners, the title, stage cards, the draft, the report, pause and settings.
// It reads the state and calls back into the game; it never changes the state itself.
import type { State } from '../sim/sim.ts';
import { ITEMS, STAGES, type CritterKind } from '../sim/content.ts';
import type { Meta, Settings } from '../game/meta.ts';
import { milestoneLine, today } from '../game/meta.ts';
import { icon } from './icons.ts';
import { BANNERS, STAGE_LINES, LOSE_LINES, WIN_LINE, CREDIT, FEED } from './copy.ts';
import { shareCard } from './card.ts';

export interface UIHandlers {
  start(daily: boolean): void; pick(i: number): void; again(): void; title(): void; resume(): void; settings(s: Settings): void;
  lookTouch(on: boolean): void; itemTouch(on: boolean): void; pause(): void;
}

const h = (html: string) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild as HTMLElement; };
const CRACKS = [
  'M30 8 L24 22 L28 31 L19 44 M24 22 L13 18 M28 31 L38 36 L44 52',
  'M6 70 L17 62 L22 71 L34 66 L41 74 M17 62 L14 50 M34 66 L37 56 L50 49',
  'M44 96 L36 84 L40 76 L30 71 L27 58 M36 84 L22 90 L14 99 M40 76 L50 80',
  'M10 30 L20 37 L26 49 L22 60 M20 37 L30 38 M5 92 L15 86 L25 96',
];
const keyName = (code: string) => code.replace(/^Key/, '').replace(/^Digit/, '').replace('Space', 'space').replace('ShiftLeft', 'shift').replace('ShiftRight', 'shift').replace('Arrow', '').toLowerCase();

export class UI {
  root: HTMLElement; hud: HTMLElement; overlay: HTMLElement | null = null;
  private el: Record<string, HTMLElement> = {};
  private last: Record<string, string | number> = {};
  private bannerQ: HTMLElement[] = []; private bannerCd = 0;
  private hintDone = false; private arrows: HTMLElement[] = [];
  mode: 'title' | 'stage' | 'draft' | 'result' | 'pause' | 'none' = 'none';
  calm = false;

  constructor(root: HTMLElement, private on: UIHandlers) {
    this.root = root;
    this.hud = h(`<div class="hud off">
      <div class="sign"><div class="where"></div><div class="tufts"></div><div class="minutes"><b>0</b>minutes outside</div></div>
      <div class="phone"><div class="glass"><div class="bar"><span class="clk"></span><span>5G</span></div>
        <div class="unread"><span class="un">0</span><small>unread</small></div>
        <svg class="cracks" viewBox="0 0 54 102" preserveAspectRatio="none">${CRACKS.map((d) => `<path d="${d}"/>`).join('')}</svg></div></div>
      <div class="feedui"><div class="fbar"><span class="fclk"></span><span>●●● 5G</span></div>
        <div class="fside"><span>${icon('heart', 2)}<b class="fl">12.4k</b></span><span>${icon('chat', 2)}<b>381</b></span><span>${icon('share', 2)}<b>share</b></span></div>
        <div class="fcap"><b class="fu"></b><span class="ft"></span></div><div class="fprog"><i></i></div></div>
      <div class="banners"></div>
      <svg class="fomo" viewBox="0 0 54 20"><path class="bg" d="M4 18 A23 14 0 0 1 50 18"/><path class="fg" d="M4 18 A23 14 0 0 1 50 18" pathLength="100" stroke-dasharray="0 100"/></svg>
      <div class="item" hidden><div class="slot"><span class="ii"></span><div class="cd"></div></div><div class="k"><b class="kk">e</b> to use</div></div>
      <div class="stickvis"><i></i></div>
      <div class="touch">
        <button class="tbtn look" aria-label="look up">look<br>up</button>
        <button class="tbtn use" aria-label="use item" hidden>use</button>
        <button class="tbtn pause" aria-label="pause">II</button>
      </div>
    </div>`);
    root.appendChild(this.hud);
    for (const k of ['where', 'tufts', 'minutes', 'phone', 'clk', 'un', 'banners', 'fomo', 'item', 'ii', 'cd', 'kk', 'stickvis']) this.el[k] = this.hud.querySelector('.' + k)!;
    const look = this.hud.querySelector('.tbtn.look') as HTMLElement, use = this.hud.querySelector('.tbtn.use') as HTMLElement;
    this.el.tlook = look; this.el.tuse = use;
    const hold = (b: HTMLElement, f: (on: boolean) => void) => {
      b.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); b.setPointerCapture(e.pointerId); b.classList.add('held'); f(true); });
      const up = () => { b.classList.remove('held'); f(false); };
      b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up); b.addEventListener('lostpointercapture', up);
    };
    hold(look, (v) => on.lookTouch(v)); hold(use, (v) => on.itemTouch(v));
    this.hud.querySelector('.tbtn.pause')!.addEventListener('pointerdown', (e) => { e.stopPropagation(); on.pause(); });
  }

  // ------------------------------------------------------------------ overlays
  private show(node: HTMLElement, mode: UI['mode'], cls = 'overlay dim') {
    this.clear();
    const o = h(`<div class="${cls}"></div>`); o.appendChild(node);
    this.root.appendChild(o); this.overlay = o; this.mode = mode;
    const first = o.querySelector('.btn.go, .card, button') as HTMLElement | null; first?.focus({ preventScroll: true });
    return o;
  }
  clear() { this.overlay?.remove(); this.overlay = null; this.mode = 'none'; }
  setHud(on: boolean) { this.hud.classList.toggle('off', !on); if (!on) this.phoneFrame(0, 0, 0, 0, 0); }

  title(meta: Meta) {
    const rec = meta.runs ? `best: <b>${meta.best}</b> minutes outside${meta.wins ? ` &nbsp;&nbsp; days outside: <b>${meta.wins}</b>` : ''}` : 'every run is a new park. every park has a little grass.';
    const daily = meta.daily && meta.daily.date === today() ? ` (today: ${meta.daily.minutes})` : '';
    const node = h(`<div class="title">
      <h1>touch <span>grass</span></h1>
      <div class="sub">look up from your phone long enough to find some.</div>
      <div class="btns">
        <button class="btn go" data-a="start">go outside${meta.day > 1 ? `, day ${meta.day}` : ''}</button>
        <button class="btn" data-a="daily">today’s park${daily}</button>
        <button class="btn small" data-a="settings">settings</button>
      </div>
      <div class="record">${rec}</div>
    </div>`);
    const o = this.show(node, 'title', 'overlay titlewrap');
    o.appendChild(h(`<div class="credit">${CREDIT}</div>`));
    node.querySelector('[data-a=start]')!.addEventListener('click', () => this.on.start(false));
    node.querySelector('[data-a=daily]')!.addEventListener('click', () => this.on.start(true));
    node.querySelector('[data-a=settings]')!.addEventListener('click', () => this.settings(meta, true));
  }

  stageCard(i: number) {
    const d = STAGES[i];
    const node = h(`<div class="stagecard"><div class="plate"><div class="n">${i < 4 ? `park ${i + 1} of 4` : 'last stop'}</div><h2>${d.title}</h2><div class="clock">${d.clock}</div></div><p>${STAGE_LINES[i]}</p></div>`);
    this.show(node, 'stage', 'overlay pass cardwrap');
    const o = this.overlay; setTimeout(() => { if (this.overlay === o) this.clear(); }, 2600);
  }

  draft(s: State) {
    const ids = s.run.draft, next = STAGES[s.st.i + 1];
    const cards = ids.map((id, i) => {
      const it = ITEMS.find((x) => x.id === id)!;
      const tag = it.active ? 'use it with ' + keyName(this.last.itemKey as string || 'KeyE') : it.rarity === 'cursed' ? 'a bad idea' : it.rarity === 'rare' ? 'rare' : '';
      return `<button class="card ${it.rarity}" data-i="${i}"><span class="key">${i + 1}</span><span class="ib">${icon(id, 4)}</span><span class="tx"><h3>${it.name}</h3><p>${it.line}</p>${tag ? `<span class="tag">${tag}</span>` : ''}</span></button>`;
    }).join('');
    const carry = s.run.items.length ? `<div class="carry">${s.run.items.map((id) => `<span class="ib" title="${ITEMS.find((x) => x.id === id)?.name}">${icon(id, 2)}</span>`).join('')}</div>` : '';
    const node = h(`<div class="draft"><h2>on the way to ${next.title}</h2><div class="lead">take one thing with you.</div><div class="cards">${cards}</div>${carry}</div>`);
    this.show(node, 'draft');
    node.querySelectorAll('.card').forEach((c) => c.addEventListener('click', () => this.on.pick(Number((c as HTMLElement).dataset.i))));
  }

  result(s: State, meta: Meta, unlocked: string[], newBest: boolean) {
    const R = s.run, won = R.phase === 'won';
    const line = won ? WIN_LINE : LOSE_LINES[R.seed % LOSE_LINES.length];
    const stage = STAGES[s.st.i];
    const rows = [
      ['grass touched', R.touchedTotal], ['notifications muted', R.muted], ['time spent looking up', `${Math.round(R.lookTime)} s`],
      ['made it to', won ? 'the end of the day' : stage.title], ['things carried', R.items.length || 'nothing'],
    ];
    const node = h(`<div class="report ${won ? 'win' : ''}">
      <div class="top"><span>${won ? 'day ' + R.day + ', done' : 'screen time report'}</span><span>${R.daily ? 'today’s park' : stage.clock}</span></div>
      <h2>${won ? line : 'screen time: 6 hrs'}</h2><div class="why">${won ? 'the whole day, outside. the phone can wait.' : line}</div>
      <div class="big">${Math.round(R.minutes)}<small>minutes outside</small></div>
      ${newBest ? '<div class="best">a new best</div>' : ''}
      <div class="rows">${rows.map(([a, b]) => `<div class="row"><span>${a}</span><b>${b}</b></div>`).join('')}</div>
      ${unlocked.map((u) => `<div class="new">new in the park: ${ITEMS.find((i) => i.unlock === u)?.name || u} (for ${milestoneLine(u)})</div>`).join('')}
      <div class="btns"><button class="btn go" data-a="again">go again</button><button class="btn" data-a="share">share</button><button class="btn" data-a="title">leave</button></div>
    </div>`);
    this.show(node, 'result');
    node.querySelector('[data-a=again]')!.addEventListener('click', () => this.on.again());
    node.querySelector('[data-a=title]')!.addEventListener('click', () => this.on.title());
    node.querySelector('[data-a=share]')!.addEventListener('click', () => shareCard(s));
    void meta;
  }

  settings(meta: Meta, fromTitle = false) {
    const S = meta.settings;
    const node = h(`<div class="pause">
      <h2>${fromTitle ? 'settings' : 'paused'}</h2>
      <label>music <input type="range" min="0" max="1" step="0.05" data-k="music" value="${S.music}"></label>
      <label>sound <input type="range" min="0" max="1" step="0.05" data-k="sfx" value="${S.sfx}"></label>
      <label>screen shake <input type="checkbox" data-k="shake" ${S.shake ? 'checked' : ''}></label>
      <label>slower game (75%) <input type="checkbox" data-k="slow" ${S.speed < 1 ? 'checked' : ''}></label>
      <label>look up key <button class="rebind" data-k="lookKey">${keyName(S.lookKey)}</button></label>
      <label>item key <button class="rebind" data-k="itemKey">${keyName(S.itemKey)}</button></label>
      <div class="btns">${fromTitle ? '' : '<button class="btn small" data-a="title">leave the park</button>'}<button class="btn small go" data-a="resume">${fromTitle ? 'done' : 'carry on'}</button></div>
    </div>`);
    this.show(node, 'pause');
    const emit = () => this.on.settings(S);
    node.querySelectorAll('input[type=range]').forEach((i) => i.addEventListener('input', () => { (S as unknown as Record<string, number>)[(i as HTMLInputElement).dataset.k!] = Number((i as HTMLInputElement).value); emit(); }));
    (node.querySelector('[data-k=shake]') as HTMLInputElement).addEventListener('change', (e) => { S.shake = (e.target as HTMLInputElement).checked; emit(); });
    (node.querySelector('[data-k=slow]') as HTMLInputElement).addEventListener('change', (e) => { S.speed = (e.target as HTMLInputElement).checked ? 0.75 : 1; emit(); });
    node.querySelectorAll('.rebind').forEach((b) => b.addEventListener('click', () => {
      const btn = b as HTMLElement; btn.textContent = 'press a key';
      const grab = (e: KeyboardEvent) => { e.preventDefault(); (S as unknown as Record<string, string>)[btn.dataset.k!] = e.code; btn.textContent = keyName(e.code); removeEventListener('keydown', grab, true); emit(); };
      addEventListener('keydown', grab, true);
    }));
    node.querySelector('[data-a=resume]')!.addEventListener('click', () => (fromTitle ? this.title(meta) : this.on.resume()));
    node.querySelector('[data-a=title]')?.addEventListener('click', () => this.on.title());
  }

  // ------------------------------------------------------------------ banners and toasts
  banner(kind: CritterKind, seed: number) {
    if (this.bannerCd > 0) return;
    this.bannerCd = this.calm ? 2.4 : 1.3;
    const b = BANNERS[kind], line = b.lines[seed % b.lines.length];
    const node = h(`<div class="banner"><span class="ic">${icon('app_' + kind, 3)}</span><span class="tx"><span class="ap"><span>${b.app}</span><span>now</span></span><span class="ln">${line}</span></span></div>`);
    const box = this.el.banners;
    box.prepend(node); this.bannerQ.push(node);
    while (this.bannerQ.length > (this.calm ? 1 : 2)) this.bannerQ.shift()!.remove();
    setTimeout(() => { node.classList.add('out'); setTimeout(() => { node.remove(); this.bannerQ = this.bannerQ.filter((x) => x !== node); }, 320); }, 2300);
  }
  toast(text: string) {
    const t = h(`<div class="toast">${text}</div>`); this.hud.appendChild(t); setTimeout(() => t.remove(), 1900);
  }
  float(x: number, y: number, text: string, cls = '') {
    const t = h(`<div class="float ${cls}">${text}</div>`); t.style.left = x + 'px'; t.style.top = y + 'px';
    this.hud.appendChild(t); setTimeout(() => t.remove(), 1100);
  }
  private feedT = 0; private feedI = 0;
  // the phone in your hands, drawn over the window the post pass cuts: the feed scrolls while your head is down
  phoneFrame(a: number, cx: number, cy: number, hw: number, hh: number) {
    const f = this.el.feedui || (this.el.feedui = this.hud.querySelector('.feedui') as HTMLElement);
    f.style.opacity = a.toFixed(3);
    if (a <= 0.01) return;
    f.style.transform = `translate(${(cx - hw).toFixed(1)}px, ${(cy - hh).toFixed(1)}px)`;
    f.style.width = (hw * 2).toFixed(1) + 'px'; f.style.height = (hh * 2).toFixed(1) + 'px';
    f.style.fontSize = Math.max(9, Math.min(15, hh * 0.055)).toFixed(1) + 'px';
    const now = performance.now();
    if (now - this.feedT > 2600) {
      this.feedT = now; this.feedI = (this.feedI + 1) % FEED.length;
      const [u, t] = FEED[this.feedI];
      (f.querySelector('.fu') as HTMLElement).textContent = u; (f.querySelector('.ft') as HTMLElement).textContent = t;
      (f.querySelector('.fl') as HTMLElement).textContent = (3 + ((this.feedI * 7919) % 97) / 3).toFixed(1) + 'k';
      const cap = f.querySelector('.fcap') as HTMLElement; cap.classList.remove('in'); void cap.offsetWidth; cap.classList.add('in');
      const bar = f.querySelector('.fprog i') as HTMLElement; bar.classList.remove('run'); void bar.offsetWidth; bar.classList.add('run');
    }
  }
  hitPhone() { this.el.phone.classList.remove('hit'); void this.el.phone.offsetWidth; this.el.phone.classList.add('hit'); }
  hideHint() { this.hintDone = true; }
  // one line of help at the moment it matters; the touch layout gets its own words
  private coachSeen = new Set<string>(); private coachT = 0;
  coach(id: string, keys: string, touch: string) {
    if (this.coachSeen.has(id)) return;
    this.coachSeen.add(id);
    const coarse = matchMedia('(pointer: coarse)').matches;
    const el = this.el.coach || (this.el.coach = this.hud.appendChild(h('<div class="coach"></div>')));
    el.innerHTML = coarse ? touch : keys; el.classList.remove('out'); void el.offsetWidth; el.classList.add('in');
    clearTimeout(this.coachT); this.coachT = window.setTimeout(() => el.classList.add('out'), 4200);
  }
  resetCoach(seen: boolean) { this.coachSeen = new Set(seen ? ['look', 'face', 'fomo', 'patch', 'grow', 'kneel', 'calm'] : []); }
  setKeys(s: Settings) { this.last.itemKey = s.itemKey; this.el.kk.textContent = keyName(s.itemKey); }
  stick(on: boolean, x = 0, y = 0, dx = 0, dy = 0) {
    const v = this.el.stickvis; v.classList.toggle('on', on);
    if (on) { v.style.transform = `translate(${x}px, ${y}px)`; (v.firstElementChild as HTMLElement).style.transform = `translate(${dx * 27}px, ${dy * 27}px)`; }
  }

  // ------------------------------------------------------------------ every frame
  frame(s: State, dt: number, head: [number, number], offscreen: [number, number, number][]) {
    this.bannerCd = Math.max(0, this.bannerCd - dt);
    const R = s.run, st = s.st, me = s.me;
    const set = (k: string, v: string | number, f: () => void) => { if (this.last[k] !== v) { this.last[k] = v; f(); } };
    set('where', st.i, () => { this.el.where.innerHTML = `<b>${st.def.title}</b>, ${st.def.clock}`; this.el.clk.textContent = st.def.clock.replace(/ (am|pm)/, ''); const fc = this.hud.querySelector('.fclk'); if (fc) fc.textContent = st.def.clock.replace(/ (am|pm)/, ''); });
    set('tufts', st.def.need * 100 + st.touched + st.i * 10000, () => {
      this.el.tufts.innerHTML = Array.from({ length: st.def.need }, (_, i) => `<span class="t ${i < st.touched ? 'on' : ''}">${icon('grass', 2)}</span>`).join('');
    });
    set('min', Math.floor(R.minutes), () => { this.el.minutes.firstElementChild!.textContent = String(Math.floor(R.minutes)); });
    set('unread', st.critters.length + R.hits * 7, () => { this.el.un.textContent = String(st.critters.length * 3 + R.hits * 7 + 12); });
    set('cracks', R.cracks * 10 + R.stats.cracks, () => {
      const paths = this.el.phone.querySelectorAll('svg.cracks path');
      const shown = Math.round((R.cracks / R.stats.cracks) * 4);
      paths.forEach((p, i) => p.classList.toggle('on', i < shown));
      this.el.phone.classList.toggle('dead', R.phase === 'lost');
    });
    // FOMO arc over the head while you look up
    const f = this.el.fomo, showF = me.look > 0.2 || me.forced > 0 || me.fomo > 0.05;
    f.classList.toggle('on', showF && R.phase === 'play');
    if (showF) {
      f.style.transform = `translate(${head[0] - 27}px, ${head[1] - 26}px)`;
      (f.querySelector('.fg') as SVGPathElement).setAttribute('stroke-dasharray', `${(me.fomo * 100).toFixed(1)} 100`);
      f.classList.toggle('hot', me.fomo > 0.75 || me.forced > 0);
    }
    // item slot
    const it = this.el.item;
    set('active', R.active || '', () => {
      it.hidden = !R.active; (this.el.tuse as HTMLButtonElement).hidden = !R.active;
      if (R.active) { const id = R.active; this.el.ii.innerHTML = icon(id, 3); this.el.tuse.innerHTML = icon(id, 3); }
    });
    if (R.active) {
      const A = { airplane: 16, dnd: 9, blanket: 18 }[R.active];
      this.el.cd.style.setProperty('--p', `${(R.activeCd / A) * 100}%`);
      it.classList.toggle('ready', R.activeCd <= 0);
    }
    // smartwatch arrows for notifications off screen
    while (this.arrows.length < offscreen.length) { const a = h('<div class="arrow"></div>'); this.hud.appendChild(a); this.arrows.push(a); }
    this.arrows.forEach((a, i) => {
      const o = offscreen[i];
      a.style.display = o ? 'block' : 'none';
      if (o) a.style.transform = `translate(${o[0] - 8}px, ${o[1] - 7}px) rotate(${o[2] + Math.PI / 2}rad)`;
    });
  }
}
