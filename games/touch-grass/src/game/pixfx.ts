// Hand-animated pixel effects from pixelfx (MIT, vendored at src/vendor/pixelfx), drawn into a frame at the game's
// art-pixel density (one effect pixel = one art pixel = PX_PER_ART render pixels) and blended in the post pass.
// Effects sit on world points and follow them as the camera moves.
import * as THREE from 'three';
import { createFrame, clearFrame, createFx } from '../vendor/pixelfx/core/index.js';
import * as collect from '../vendor/pixelfx/fx/pickups/collect-burst.js';
import * as bloom from '../vendor/pixelfx/fx/nature/healing-bloom.js';
import * as firework from '../vendor/pixelfx/fx/explosions/firework-burst.js';
import * as shatter from '../vendor/pixelfx/fx/transitions/shatter-wipe.js';
import * as mana from '../vendor/pixelfx/fx/arcane/mana-burst.js';
import * as crit from '../vendor/pixelfx/fx/impacts/crit-hit.js';
import type { View } from '../gfx/view.ts';
import { PX_PER_ART } from '../gfx/view.ts';
import { oklchToRgb, toHex } from '../gfx/color.ts';

type Fx = { update(dt: number): void; draw(f: unknown, layer?: string): void; done(): boolean; options: Record<string, unknown> };
interface Live { fx: Fx; x: number; y: number; z: number; screen: boolean }
export const MODS = { collect, bloom, firework, shatter, mana, crit };

// a dark-to-white ramp through one hue, the way pixelfx palettes run
export function rampOf(H: number, C = 0.17): string[] {
  return [0.16, 0.26, 0.38, 0.5, 0.62, 0.75, 0.88, 0.99].map((L, i) => toHex(oklchToRgb(L, i > 5 ? C * 0.5 : C, H)));
}

export class PixFx {
  frame: ReturnType<typeof createFrame> | null = null;
  color: THREE.DataTexture | null = null; light: THREE.DataTexture | null = null;
  live: Live[] = []; w = 0; h = 0;

  resize(view: View) {
    const w = Math.ceil(view.rtW / PX_PER_ART), h = Math.ceil(view.rtH / PX_PER_ART);
    if (w === this.w && h === this.h) return;
    this.w = w; this.h = h;
    this.frame = createFrame(w, h);
    const mk = (buf: Uint32Array) => {
      const t = new THREE.DataTexture(new Uint8Array(buf.buffer), w, h, THREE.RGBAFormat);
      t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.flipY = false; t.needsUpdate = true; return t;
    };
    this.color?.dispose(); this.light?.dispose();
    this.color = mk(this.frame.color); this.light = mk(this.frame.light);
    const u = view.post.uniforms;
    u.tFx.value = this.color; u.tFxL.value = this.light; u.fxSize.value.set(w, h);
  }

  spawn(mod: keyof typeof MODS, x: number, y: number, z: number, opts: Record<string, unknown> = {}, screen = false) {
    if (this.live.length > 24) this.live.shift();
    this.live.push({ fx: createFx(MODS[mod], { ...opts }) as Fx, x, y, z, screen });
  }

  step(dt: number) {
    for (const l of this.live) l.fx.update(dt);
    this.live = this.live.filter((l) => !l.fx.done());
  }

  draw(view: View) {
    if (!this.frame) return;
    clearFrame(this.frame);
    for (const l of this.live) {
      if (l.screen) { l.fx.options.x = Math.round(this.w / 2 - 160); l.fx.options.y = Math.round(this.h / 2 - 90); }
      else { const [rx, ry] = view.toRT(l.x, l.y, l.z); l.fx.options.x = Math.round(rx / PX_PER_ART); l.fx.options.y = Math.round((view.rtH - ry) / PX_PER_ART); }
      l.fx.draw(this.frame);
    }
    this.color!.needsUpdate = true; this.light!.needsUpdate = true;
  }
}
