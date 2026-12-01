// Keyboard, gamepad and touch, folded into the sim's Input. Keys can be rebound (settings).
import type { Input } from '../sim/sim.ts';
import { ELEV } from '../gfx/view.ts';

export interface Binds { up: string[]; down: string[]; left: string[]; right: string[]; look: string[]; item: string[] }
export const DEFAULT_BINDS: Binds = {
  up: ['KeyW', 'ArrowUp'], down: ['KeyS', 'ArrowDown'], left: ['KeyA', 'ArrowLeft'], right: ['KeyD', 'ArrowRight'],
  look: ['Space'], item: ['KeyE', 'ShiftLeft', 'ShiftRight'],
};

export class Controls {
  keys = new Set<string>(); binds: Binds = structuredClone(DEFAULT_BINDS);
  stick = { id: -1, x0: 0, y0: 0, dx: 0, dy: 0 };
  touchLook = false; touchItem = false; pick = -1; usedTouch = false; usedPad = false;
  onAny: (() => void) | null = null;
  mouse = { x: 0, y: 0, t: -1e9 }; stickAim = NaN;
  hitTest: ((x: number, y: number, coarse: boolean) => number) | null = null; dismissId = 0;

  constructor(stickZone: HTMLElement) {
    addEventListener('keydown', (e) => {
      if (e.repeat && this.keys.has(e.code)) return;
      this.keys.add(e.code); this.onAny?.();
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
      if (e.code === 'Digit1' || e.code === 'Numpad1') this.pick = 0;
      if (e.code === 'Digit2' || e.code === 'Numpad2') this.pick = 1;
      if (e.code === 'Digit3' || e.code === 'Numpad3') this.pick = 2;
    });
    addEventListener('keyup', (e) => this.keys.delete(e.code));
    addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') this.mouse = { x: e.clientX, y: e.clientY, t: performance.now() }; });
    addEventListener('blur', () => this.keys.clear());
    stickZone.addEventListener('pointerdown', (e) => {
      // a tap, flick or click on a notification swipes it away instead of starting the stick
      const hit = this.hitTest?.(e.clientX, e.clientY, e.pointerType !== 'mouse') || 0;
      if (hit) { this.dismissId = hit; this.onAny?.(); return; }
      if (this.stick.id !== -1) return;
      this.usedTouch = e.pointerType === 'touch' || this.usedTouch;
      this.stick = { id: e.pointerId, x0: e.clientX, y0: e.clientY, dx: 0, dy: 0 };
      stickZone.setPointerCapture(e.pointerId); this.onAny?.();
    });
    stickZone.addEventListener('pointermove', (e) => {
      if (e.pointerId !== this.stick.id) return;
      const dx = e.clientX - this.stick.x0, dy = e.clientY - this.stick.y0, d = Math.hypot(dx, dy), max = 46;
      if (d > max) { this.stick.x0 += dx / d * (d - max); this.stick.y0 += dy / d * (d - max); }   // the stick follows the thumb
      this.stick.dx = (e.clientX - this.stick.x0) / max; this.stick.dy = (e.clientY - this.stick.y0) / max;
    });
    const end = (e: PointerEvent) => { if (e.pointerId === this.stick.id) this.stick = { id: -1, x0: 0, y0: 0, dx: 0, dy: 0 }; };
    stickZone.addEventListener('pointerup', end); stickZone.addEventListener('pointercancel', end);
  }

  private has(list: string[]) { return list.some((k) => this.keys.has(k)); }

  read(): Input {
    let mx = (this.has(this.binds.right) ? 1 : 0) - (this.has(this.binds.left) ? 1 : 0);
    let my = (this.has(this.binds.down) ? 1 : 0) - (this.has(this.binds.up) ? 1 : 0);
    let look = this.has(this.binds.look) || this.touchLook, item = this.has(this.binds.item) || this.touchItem;
    if (this.stick.id !== -1) { mx += this.stick.dx; my += this.stick.dy; }
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    for (const p of pads) {
      if (!p) continue;
      const ax = p.axes[0] || 0, ay = p.axes[1] || 0;
      if (Math.hypot(ax, ay) > 0.18) { mx += ax; my += ay; this.usedPad = true; }
      if (p.buttons[0]?.pressed || p.buttons[6]?.pressed || p.buttons[7]?.pressed) { look = true; this.usedPad = true; }
      const rx = p.axes[2] || 0, ry = p.axes[3] || 0;
      if (Math.hypot(rx, ry) > 0.35) { this.stickAim = Math.atan2(ry / Math.sin(ELEV), rx); this.usedPad = true; } else this.stickAim = NaN;
      if (p.buttons[2]?.pressed || p.buttons[1]?.pressed || p.buttons[5]?.pressed) { item = true; this.usedPad = true; }
      if (p.buttons[12]?.pressed) my -= 1; if (p.buttons[13]?.pressed) my += 1; if (p.buttons[14]?.pressed) mx -= 1; if (p.buttons[15]?.pressed) mx += 1;
    }
    const pick = this.pick; this.pick = -1;
    // screen up is the far side of the park: stretch y so a diagonal on screen is a diagonal on the ground
    const dismiss = this.dismissId; this.dismissId = 0;
    return { mx, my: my / Math.sin(ELEV), look, item, pick, aim: NaN, dismiss };
  }
  // the gaze from the mouse (if it moved in the last few seconds) or the right stick, given the player's screen point
  aimFrom(px: number, py: number): number {
    if (Number.isFinite(this.stickAim)) return this.stickAim;
    if (performance.now() - this.mouse.t > 2500) return NaN;
    const dx = this.mouse.x - px, dy = this.mouse.y - py;
    if (Math.hypot(dx, dy) < 18) return NaN;
    return Math.atan2(dy / Math.sin(ELEV), dx);
  }
}
