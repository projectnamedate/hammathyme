// The ground: a painted texture at one texel per art pixel (paving, gravel, paths, the street or hedge beyond the
// park, the shore), with grass, water and shadows laid on top in the shader. Grass comes from the sim's grid, so the
// grass you grow by looking up appears where you stood, edge pixels picked by a fixed per-pixel noise.
import * as THREE from 'three';
import type { Park } from '../sim/park.ts';
import { CELL, inEllipse } from '../sim/park.ts';
import type { Look } from './palette.ts';
import { hex } from './atlas.ts';
import { ok } from './color.ts';

export const MARGIN = 110;

function hsh(x: number, y: number, s = 0) {
  let h = Math.imul(x * 374761393 + y * 668265263 + s * 1274126177, 1);
  h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

export function paintGround(park: Park, look: Look): HTMLCanvasElement {
  const W = park.w + MARGIN * 2, H = park.h + MARGIN * 2;
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const ctx = cv.getContext('2d')!;
  const img = ctx.createImageData(W, H), d = img.data;
  const A = hex(look.ground.a), B = hex(look.ground.b), C = hex(look.ground.c), D = hex(look.ground.d);
  const set = (x: number, y: number, c: readonly number[], a = 255) => { const i = (y * W + x) * 4; d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; d[i + 3] = a; };
  const theme = park.theme;
  const outside = theme === 'plaza' || theme === 'feed'
    ? { a: hex(theme === 'feed' ? ok(0.28, 0.02, 270) : ok(0.42, 0.012, 260)), b: hex(theme === 'feed' ? ok(0.25, 0.02, 270) : ok(0.39, 0.012, 260)), line: hex(theme === 'feed' ? ok(0.7, 0.05, 90) : ok(0.9, 0.04, 95)) }
    : { a: hex(ok(0.36, 0.07, 150)), b: hex(ok(0.31, 0.065, 155)), line: hex(ok(0.42, 0.08, 140)) };
  const kerb = hex(theme === 'feed' ? ok(0.4, 0.02, 270) : ok(0.68, 0.012, 80));

  // paths as distance fields (cheap enough at this size)
  const pathDist = (x: number, y: number) => {
    let best = 1e9, w = 0;
    for (const p of park.paths) for (let i = 0; i < p.pts.length - 1; i++) {
      const [ax, ay] = p.pts[i], [bx, by] = p.pts[i + 1], dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy;
      const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / L));
      const dd = Math.hypot(x - ax - dx * t, y - ay - dy * t) - p.w / 2;
      if (dd < best) { best = dd; w = p.w; }
    }
    return w ? best : 1e9;
  };
  const trees = park.props.filter((p) => p.kind === 'tree' || p.kind === 'pine');

  for (let Y = 0; Y < H; Y++) for (let X = 0; X < W; X++) {
    const x = X - MARGIN, y = Y - MARGIN, n = hsh(X, Y);
    // beyond the park
    if (x < 0 || y < 0 || x >= park.w || y >= park.h) {
      const e = Math.min(Math.abs(x < 0 ? x : x - park.w + 1), Math.abs(y < 0 ? y : y - park.h + 1));
      const inX = x >= 0 && x < park.w, inY = y >= 0 && y < park.h, edge = inX || inY ? e : Math.max(-x, x - park.w, -y, y - park.h);
      if (edge < 4) { set(X, Y, kerb); continue; }
      if (theme === 'plaza' || theme === 'feed') {
        // a street: asphalt speckle, a dashed centre line along the bottom road
        let c = n < 0.18 ? outside.b : outside.a;
        if (y > park.h && Math.abs(y - park.h - 34) < 1 && Math.floor(x / 10) % 2 === 0) c = outside.line;
        if (y > park.h + 6 && y < park.h + 60 && Math.abs(x - park.spawn[0]) < 22 && Math.floor((x - park.spawn[0] + 22) / 4) % 2 === 0 && y < park.h + 26) c = outside.line;
        set(X, Y, c);
      } else {
        // a dense hedge, then woods
        const k = hsh(X >> 1, Y >> 1, 3);
        set(X, Y, edge < 18 ? (k < 0.4 ? outside.line : k < 0.8 ? outside.a : outside.b) : (k < 0.5 ? outside.b : outside.a));
      }
      continue;
    }
    // water
    if (park.pond && inEllipse(park.pond, x, y)) { set(X, Y, [40, 80, 120], 0); continue; }
    let c: readonly number[] = A;
    if (theme === 'plaza' || theme === 'feed') {
      const S = theme === 'feed' ? 10 : 12, off = Math.floor(y / S) % 2 ? S / 2 : 0;
      const sx = Math.floor((x + off) / S), sy = Math.floor(y / S), jx = (x + off) % S, jy = y % S;
      const slab = hsh(sx, sy, 1);
      c = jx === 0 || jy === 0 ? C : slab < 0.42 ? B : slab > 0.94 ? D : A;
      if (theme === 'feed' && (jx === 0 || jy === 0) && hsh(sx, sy, 2) < 0.12) c = D;
      if (park.plaza && inEllipse(park.plaza, x, y)) {
        const pr = Math.hypot((x - park.plaza.x) / park.plaza.rx, (y - park.plaza.y) / park.plaza.ry);
        const ring = Math.floor(pr * 18), ang = Math.atan2(y - park.plaza.y, x - park.plaza.x);
        const seg = Math.floor((ang + Math.PI) * (6 + ring * 2.2) / (Math.PI * 2));
        const rr = (pr * 18) % 1;
        c = rr < 0.13 ? C : hsh(seg, ring, 4) < 0.5 ? B : A;
        if (ring === 17) c = theme === 'feed' ? D : C;
      }
    } else {
      // gravel / dry grass, with paths
      const dd = pathDist(x, y);
      if (theme === 'meadow') {
        const stroke = hsh(X, Y >> 1, 5);
        c = stroke < 0.22 ? B : stroke > 0.93 ? D : stroke > 0.86 ? C : A;
        if (dd < 0) c = n < 0.25 ? hex(ok(0.6, 0.05, 65)) : hex(ok(0.66, 0.05, 68));
        else if (dd < 1.5) c = C;
      } else {
        c = n < 0.16 ? B : n > 0.95 ? C : A;
        if (dd < 0) c = n < 0.2 ? C : n < 0.6 ? D : B;
        else if (dd < 1.2) c = C;
      }
      if (park.pond && inEllipse(park.pond, x, y, 5)) c = n < 0.3 ? hex(ok(0.7, 0.04, 80)) : n < 0.36 ? C : hex(ok(0.78, 0.035, 85));
      // soil under the lawns shows at their ragged rims
      const gx = Math.floor(x / CELL), gy = Math.floor(y / CELL);
      if (park.base[gy * park.gw + gx]) c = n < 0.4 ? hex(ok(0.46, 0.05, 55)) : hex(ok(0.5, 0.05, 58));
    }
    // tree pits in hard ground
    if (theme === 'plaza') for (const t of trees) if (Math.abs(x - t.x) < 7 && Math.abs(y - t.y) < 7) c = (Math.abs(x - t.x) < 6 && Math.abs(y - t.y) < 6) ? ((Math.floor(x - t.x + 7) % 3 === 0) ? C : hex(ok(0.35, 0.02, 260))) : C;
    set(X, Y, c);
  }
  ctx.putImageData(img, 0, 0);
  return cv;
}

const groundVert = /* glsl */ `
varying vec2 vG;
void main() { vec4 w = modelMatrix * vec4(position, 1.0); vG = w.xz; gl_Position = projectionMatrix * viewMatrix * w; }`;
const groundFrag = /* glsl */ `
uniform sampler2D tBase; uniform sampler2D tGrass; uniform sampler2D tShadow;
uniform vec2 parkSize; uniform vec2 gridSpan; uniform float margin; uniform vec2 resolution; uniform float time;
uniform vec3 g0; uniform vec3 g1; uniform vec3 g2; uniform vec3 g3;
uniform vec3 shade; uniform float shadowK; uniform vec4 pond; uniform float pondRot; uniform float hasPond;
uniform vec3 waterDeep; uniform vec3 waterShallow; uniform vec3 waterFoam; uniform float cloudK;
varying vec2 vG;
float cnoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5453), b = fract(sin(dot(i + vec2(1, 0), vec2(127.1, 311.7))) * 43758.5453);
  float c = fract(sin(dot(i + vec2(0, 1), vec2(127.1, 311.7))) * 43758.5453), d = fract(sin(dot(i + vec2(1, 1), vec2(127.1, 311.7))) * 43758.5453);
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }
float cloudAt(vec2 g, float t) { vec2 p = g * 0.0105 + vec2(t * 0.055, t * 0.022);
  float n = cnoise(p) * 0.65 + cnoise(p * 2.3 + 7.1) * 0.35; return smoothstep(0.56, 0.66, n); }
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vnoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
void main() {
  vec2 g = floor(vG) + 0.5;
  vec2 tsz = parkSize + 2.0 * margin;
  vec4 base = texture2D(tBase, (g + margin) / tsz);
  vec3 col = base.rgb;
  if (base.a < 0.5 && hasPond > 0.5) {
    vec2 d = g - pond.xy; float c = cos(-pondRot), s = sin(-pondRot);
    vec2 q = vec2(d.x * c - d.y * s, d.x * s + d.y * c) / pond.zw;
    float e = length(q);
    col = mix(waterDeep, waterShallow, smoothstep(0.35, 0.95, e));
    float w = sin(g.x * 0.31 + time * 1.1 + sin(g.y * 0.17 + time * 0.7) * 2.2) + sin(g.y * 0.43 - time * 0.9);
    if (w > 1.55 && hash(floor(g / vec2(3.0, 1.0)) + floor(time * 2.0)) > 0.4) col = mix(col, waterFoam, 0.55);
    if (e > 0.93 && hash(g + floor(time * 3.0)) > 0.55) col = waterFoam;
  } else if (vG.x >= 0.0 && vG.y >= 0.0 && vG.x < parkSize.x && vG.y < parkSize.y) {
    float lvl = texture2D(tGrass, g / gridSpan).r;
    float edge = 0.5 + (hash(g) - 0.5) * 0.34;
    if (lvl > edge) {
      float tone = hash(floor(g / vec2(1.0, 2.0)) + 3.1);
      vec3 gc = tone < 0.28 ? g0 : tone < 0.8 ? g1 : g2;
      float clump = vnoise(g * 0.09);
      gc = mix(gc, g0, smoothstep(0.6, 0.85, clump) * 0.55);
      gc = mix(gc, g2, smoothstep(0.72, 0.95, vnoise(g * 0.05 + 9.0)) * 0.35);
      if (lvl < edge + 0.1) gc = g0;
      if (hash(g + 7.0) < 0.007) gc = g3;
      col = gc;
    }
  }
  float sh = texture2D(tShadow, gl_FragCoord.xy / resolution).r;
  sh = max(sh, cloudAt(g, time) * cloudK);
  col = mix(col, col * shade * 1.55, sh * shadowK);
  gl_FragColor = vec4(col, 1.0);
}`;

export class Ground {
  mesh: THREE.Mesh; mat: THREE.ShaderMaterial; base: THREE.CanvasTexture; grass: THREE.DataTexture; park: Park;
  grassData: Uint8Array;

  constructor(park: Park, look: Look, shadowTex: THREE.Texture) {
    this.park = park;
    const cv = paintGround(park, look);
    this.base = new THREE.CanvasTexture(cv);
    this.base.magFilter = THREE.NearestFilter; this.base.minFilter = THREE.NearestFilter; this.base.generateMipmaps = false;
    this.base.flipY = false; this.base.colorSpace = THREE.NoColorSpace;
    this.grassData = new Uint8Array(park.gw * park.gh * 4);
    this.grass = new THREE.DataTexture(this.grassData, park.gw, park.gh, THREE.RGBAFormat);
    this.grass.magFilter = THREE.LinearFilter; this.grass.minFilter = THREE.LinearFilter; this.grass.flipY = false;
    this.syncGrass();
    const v3 = (h: string) => { const c = hex(h); return new THREE.Vector3(c[0] / 255, c[1] / 255, c[2] / 255); };
    const pond = park.pond;
    this.mat = new THREE.ShaderMaterial({
      vertexShader: groundVert, fragmentShader: groundFrag,
      uniforms: {
        tBase: { value: this.base }, tGrass: { value: this.grass }, tShadow: { value: shadowTex },
        parkSize: { value: new THREE.Vector2(park.w, park.h) }, gridSpan: { value: new THREE.Vector2(park.gw * CELL, park.gh * CELL) }, margin: { value: MARGIN }, resolution: { value: new THREE.Vector2(1, 1) }, time: { value: 0 },
        g0: { value: v3(look.grass[0]) }, g1: { value: v3(look.grass[1]) }, g2: { value: v3(look.grass[2]) }, g3: { value: v3(look.grass[3]) },
        shade: { value: new THREE.Vector3(...look.shade) }, shadowK: { value: look.shadow },
        pond: { value: new THREE.Vector4(pond?.x || 0, pond?.y || 0, pond?.rx || 1, pond?.ry || 1) }, pondRot: { value: pond?.rot || 0 }, hasPond: { value: pond ? 1 : 0 },
        cloudK: { value: look.clouds }, waterDeep: { value: v3(ok(0.48, 0.08, 228)) }, waterShallow: { value: v3(ok(0.64, 0.08, 210)) }, waterFoam: { value: v3(ok(0.9, 0.03, 200)) },
      },
    });
    const W = park.w + MARGIN * 2, H = park.h + MARGIN * 2;
    const geo = new THREE.PlaneGeometry(W, H); geo.rotateX(-Math.PI / 2);
    this.mesh = new THREE.Mesh(geo, this.mat);
    this.mesh.position.set(park.w / 2, 0, park.h / 2);
  }

  syncGrass() {
    const g = this.park.grid, d = this.grassData;
    for (let i = 0; i < g.length; i++) { d[i * 4] = g[i]; d[i * 4 + 3] = 255; }
    this.grass.needsUpdate = true;
  }

  dispose() { this.mesh.geometry.dispose(); this.mat.dispose(); this.base.dispose(); this.grass.dispose(); }
}
