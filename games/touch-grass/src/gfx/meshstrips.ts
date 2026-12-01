// Slice strips made from Hunyuan meshes (sprite-stacking's mesh route: mesh_views.py + views_to_slices.py).
// Those sheets face down (+y); our parts face +x, so each slice is turned a quarter on load. A loaded strip replaces
// the code-drawn part of the same name.
import type { Atlas } from './atlas.ts';

interface Meta { count: number; slice_w: number; slice_h: number }

async function img(url: string): Promise<ImageData> {
  const im = new Image(); im.src = url; await im.decode();
  const c = document.createElement('canvas'); c.width = im.width; c.height = im.height;
  const g = c.getContext('2d')!; g.drawImage(im, 0, 0);
  return g.getImageData(0, 0, im.width, im.height);
}

export async function loadMeshStrips(atlas: Atlas, base: string): Promise<string[]> {
  let list: string[] = [];
  try { const r = await fetch(`${base}art/strips.json`); if (r.ok) list = await r.json(); } catch { return []; }
  const done: string[] = [];
  await Promise.all(list.map(async (name) => {
    try {
      const meta: Meta = await (await fetch(`${base}art/${name}.json`)).json();
      const src = await img(`${base}art/${name}.png`);
      const sw = meta.slice_w, sh = meta.slice_h, n = meta.count;
      const cw = sh, ch = sw, out = new Uint8ClampedArray(cw * n * ch * 4);
      for (let i = 0; i < n; i++) for (let r = 0; r < sh; r++) for (let c = 0; c < sw; c++) {
        const s = (r * src.width + i * sw + c) * 4;
        const nc = r, nr = sw - 1 - c, d = (nr * cw * n + i * cw + nc) * 4;
        out[d] = src.data[s]; out[d + 1] = src.data[s + 1]; out[d + 2] = src.data[s + 2]; out[d + 3] = src.data[s + 3] > 127 ? 255 : 0;
      }
      atlas.addPixels(name, cw, ch, n, out);
      done.push(name);
    } catch { /* keep the code-drawn part */ }
  }));
  return done;
}
