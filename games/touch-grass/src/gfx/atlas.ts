// Every slice of every stack in one texture. A part is described the way loktar's kit describes it
// (fn(x, y, z) -> material or null, +x forward) or arrives as a hand-made strip (bottom slice first).
// Shading is baked once, as in the kit: a pixel with nothing above it takes its material's top tone, the rest a
// side tone (the darker one low on the part).
import * as THREE from 'three';

export type Mats = Record<string, readonly string[]>;   // [side in shade, side, top]
export interface PartDef { name: string; w: number; h: number; layers: number; fn: (x: number, y: number, z: number) => string | null }
export interface Strip { name: string; cw: number; ch: number; n: number; uv: Float32Array /* 4 per slice */; solid: boolean[] }

const SIZE = 2048;

export class Atlas {
  canvas: HTMLCanvasElement | OffscreenCanvas;
  ctx: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D;
  tex: THREE.Texture;
  strips: Record<string, Strip> = {};
  private sx = 1; private sy = 1; private rowH = 0;

  constructor() {
    this.canvas = typeof document !== 'undefined' ? Object.assign(document.createElement('canvas'), { width: SIZE, height: SIZE }) : new OffscreenCanvas(SIZE, SIZE);
    this.ctx = this.canvas.getContext('2d', { willReadFrequently: false }) as CanvasRenderingContext2D;
    this.tex = new THREE.CanvasTexture(this.canvas as HTMLCanvasElement);
    this.tex.magFilter = THREE.NearestFilter; this.tex.minFilter = THREE.NearestFilter;
    this.tex.generateMipmaps = false; this.tex.flipY = false; this.tex.colorSpace = THREE.NoColorSpace;
    // slot 0: one white pixel, for particles and flat quads
    this.ctx.fillStyle = '#fff'; this.ctx.fillRect(0, 0, 1, 1);
  }

  private place(w: number, h: number): [number, number] {
    if (this.sx + w + 1 > SIZE) { this.sx = 1; this.sy += this.rowH + 1; this.rowH = 0; }
    if (this.sy + h + 1 > SIZE) throw new Error('atlas full');
    const at: [number, number] = [this.sx, this.sy];
    this.sx += w + 1; this.rowH = Math.max(this.rowH, h);
    return at;
  }

  // a strip from pixels: rgba is cw*n wide, ch tall, slices left to right, bottom first
  addPixels(name: string, cw: number, ch: number, n: number, rgba: Uint8ClampedArray): Strip {
    const uv = new Float32Array(n * 4), solid: boolean[] = [];
    const img = new ImageData(cw, ch);
    for (let i = 0; i < n; i++) {
      let any = false;
      for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) {
        const s = (y * cw * n + i * cw + x) * 4, d = (y * cw + x) * 4;
        img.data[d] = rgba[s]; img.data[d + 1] = rgba[s + 1]; img.data[d + 2] = rgba[s + 2]; img.data[d + 3] = rgba[s + 3];
        if (rgba[s + 3] > 127) any = true;
      }
      const [ax, ay] = this.place(cw, ch);
      this.ctx.putImageData(img, ax, ay);
      uv[i * 4] = ax / SIZE; uv[i * 4 + 1] = ay / SIZE; uv[i * 4 + 2] = cw / SIZE; uv[i * 4 + 3] = ch / SIZE;
      solid.push(any);
    }
    const st: Strip = { name, cw, ch, n, uv, solid };
    this.strips[name] = st; this.tex.needsUpdate = true;
    return st;
  }

  addPart(p: PartDef, mats: Mats): Strip {
    const W = p.w * p.layers, px = new Uint8ClampedArray(W * p.h * 4);
    const at = (x: number, y: number, z: number) => (x < 0 || y < 0 || x >= p.w || y >= p.h || z < 0 || z >= p.layers ? null : p.fn(x + 0.5 - p.w / 2, y + 0.5 - p.h / 2, z));
    for (let z = 0; z < p.layers; z++) for (let y = 0; y < p.h; y++) for (let x = 0; x < p.w; x++) {
      const m = at(x, y, z); if (!m) continue;
      const tones = mats[m]; if (!tones) throw new Error(p.name + ': no material ' + m);
      const tone = !at(x, y, z + 1) ? 2 : z < p.layers / 3 ? 0 : 1;
      const c = hex(tones[Math.min(tone, tones.length - 1)]), j = (y * W + z * p.w + x) * 4;
      px[j] = c[0]; px[j + 1] = c[1]; px[j + 2] = c[2]; px[j + 3] = 255;
    }
    return this.addPixels(p.name, p.w, p.h, p.layers, px);
  }

  get(name: string) { const s = this.strips[name]; if (!s) throw new Error('no strip ' + name); return s; }
}

const cache = new Map<string, [number, number, number]>();
export function hex(h: string): [number, number, number] {
  let c = cache.get(h);
  if (!c) { c = [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; cache.set(h, c); }
  return c;
}
