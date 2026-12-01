// Sprite stacks on the GPU. Each slice is one instanced horizontal quad at its height, seen by a tilted orthographic
// camera, so the depth buffer sorts every pixel: no ground-point sort, no height-sorted queue, arms cross the chest
// and props overlap correctly. A layer one art pixel thick is drawn SUB times (sub-quads) so no gaps show between
// layers, the same job loktar's kit does by repeating a slice one screen row at a time.
// The same instances, sheared to the ground along the sun, draw the shadows into their own target.
import * as THREE from 'three';
import type { Strip } from './atlas.ts';
import type { V3 } from '../sim/rig.ts';

export interface SliceOpt { tint?: readonly [number, number, number]; flash?: number; alpha?: number; noShadow?: boolean }
const NONE: SliceOpt = {};

const vert = /* glsl */ `
attribute vec2 corner;
attribute vec4 aPos;   // x, y (ground), z (height), turn
attribute vec4 aUV;    // u0, v0, du, dv
attribute vec4 aMisc;  // cell w, cell h, sub-layer thickness (negative: casts no shadow), flash
attribute vec4 aCol;   // tint, dissolve
varying vec2 vUv; varying vec4 vCol; varying float vFlash; varying vec2 vTex; varying vec3 vW;
void main() {
  vec2 local = corner * aMisc.xy;
  float c = cos(aPos.w), s = sin(aPos.w);
  vec2 d = vec2(local.x * c - local.y * s, local.x * s + local.y * c);
  vec3 world = vec3(aPos.x + d.x, aPos.z, aPos.y + d.y);
  vUv = aUV.xy + (corner + 0.5) * aUV.zw;
  vTex = (corner + 0.5) * aMisc.xy;
  vCol = aCol; vFlash = aMisc.w; vW = world;
  gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
}`;
const frag = /* glsl */ `
uniform sampler2D atlas; uniform vec3 cut; uniform float cloudK; uniform float time; uniform vec3 cloudShade;
varying vec2 vUv; varying vec4 vCol; varying float vFlash; varying vec2 vTex; varying vec3 vW;
float cnoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5453), b = fract(sin(dot(i + vec2(1, 0), vec2(127.1, 311.7))) * 43758.5453);
  float c = fract(sin(dot(i + vec2(0, 1), vec2(127.1, 311.7))) * 43758.5453), d = fract(sin(dot(i + vec2(1, 1), vec2(127.1, 311.7))) * 43758.5453);
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }
float cloudAt(vec2 g, float t) { vec2 p = g * 0.0105 + vec2(t * 0.055, t * 0.022);
  float n = cnoise(p) * 0.65 + cnoise(p * 2.3 + 7.1) * 0.35; return smoothstep(0.56, 0.66, n); }
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main() {
  vec4 t = texture2D(atlas, vUv);
  if (t.a < 0.5) discard;
#ifdef CUT
  // tall things between you and the camera open up in a dithered hole, so you never lose the player under a tree
  if (vW.y > 9.0 && vW.z > cut.y - 4.0) {
    float d = length(vec2(vW.x - cut.x, (vW.z - cut.y) * 0.8 - (vW.y - 16.0) * 0.55));
    if (d < cut.z && mod(floor(gl_FragCoord.x) + floor(gl_FragCoord.y), 2.0) < 1.0 + step(d, cut.z * 0.6)) discard;
  }
#endif
  if (vCol.a < 0.999 && hash(floor(vTex) + floor(vUv * 97.0)) > vCol.a) discard;
  vec3 col = t.rgb * vCol.rgb;
  if (cloudK > 0.0) col = mix(col, col * cloudShade, cloudAt(vW.xz, time) * cloudK * 0.55);
  col = mix(col, vec3(1.0), vFlash);
  gl_FragColor = vec4(col, 1.0);
}`;
const shadowVert = /* glsl */ `
attribute vec2 corner;
attribute vec4 aPos; attribute vec4 aUV; attribute vec4 aMisc; attribute vec4 aCol;
uniform vec2 sunDir;   // ground offset per unit of height, in game x/y
varying vec2 vP; varying vec2 vSmear; varying vec4 vUV; varying vec2 vSize; varying float vA;
void main() {
  if (aMisc.z < 0.0 || aCol.a < 0.5) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  float sub = aMisc.z;
  vec2 smear = sunDir * sub;
  float m = length(smear) + 0.5;
  vec2 local = corner * (aMisc.xy + vec2(2.0 * m));
  float c = cos(aPos.w), s = sin(aPos.w);
  vec2 d = vec2(local.x * c - local.y * s, local.x * s + local.y * c);
  vec2 off = sunDir * aPos.z;
  vec3 world = vec3(aPos.x + d.x + off.x, 0.02, aPos.y + d.y + off.y);
  vSmear = vec2(smear.x * c + smear.y * s, -smear.x * s + smear.y * c);
  vP = local; vUV = aUV; vSize = aMisc.xy; vA = aCol.a;
  gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
}`;
const shadowFrag = /* glsl */ `
uniform sampler2D atlas;
varying vec2 vP; varying vec2 vSmear; varying vec4 vUV; varying vec2 vSize; varying float vA;
void main() {
  float hit = 0.0;
  for (int j = 0; j < 4; j++) {
    vec2 p = vP - vSmear * (float(j) / 3.0);
    vec2 q = p / vSize + 0.5;
    if (q.x < 0.0 || q.y < 0.0 || q.x > 1.0 || q.y > 1.0) continue;
    if (texture2D(atlas, vUV.xy + q * vUV.zw).a > 0.5) { hit = 1.0; break; }
  }
  if (hit < 0.5) discard;
  gl_FragColor = vec4(1.0);
}`;

export function stackMaterials(atlas: THREE.Texture) {
  const shared = { cloudK: { value: 0 }, time: { value: 0 }, cloudShade: { value: new THREE.Vector3(0.7, 0.75, 0.9) } };
  const main = new THREE.ShaderMaterial({ vertexShader: vert, fragmentShader: frag, uniforms: { atlas: { value: atlas }, cut: { value: new THREE.Vector3(0, 0, 0) }, ...shared } });
  const cut = new THREE.ShaderMaterial({ vertexShader: vert, fragmentShader: frag, defines: { CUT: 1 }, uniforms: { atlas: { value: atlas }, cut: { value: new THREE.Vector3(0, 0, 0) }, ...shared } });
  const shadow = new THREE.ShaderMaterial({ vertexShader: shadowVert, fragmentShader: shadowFrag, depthTest: false, depthWrite: false,
    uniforms: { atlas: { value: atlas }, sunDir: { value: new THREE.Vector2(0.5, -0.5) } } });
  return { main, shadow, cut };
}

export class Batch {
  geo: THREE.InstancedBufferGeometry;
  mesh: THREE.Mesh; shadowMesh: THREE.Mesh;
  n = 0; cap: number;
  pos: Float32Array; uv: Float32Array; misc: Float32Array; col: Float32Array;
  attrs: THREE.InstancedBufferAttribute[];
  sub: number;

  constructor(cap: number, mats: { main: THREE.ShaderMaterial; shadow: THREE.ShaderMaterial; cut: THREE.ShaderMaterial }, sub: number, useCut = false) {
    this.cap = cap; this.sub = sub;
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute('corner', new THREE.BufferAttribute(new Float32Array([-0.5, -0.5, 0.5, -0.5, 0.5, 0.5, -0.5, 0.5]), 2));
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(12), 3));
    g.setIndex([0, 2, 1, 0, 3, 2]);
    this.pos = new Float32Array(cap * 4); this.uv = new Float32Array(cap * 4); this.misc = new Float32Array(cap * 4); this.col = new Float32Array(cap * 4);
    this.attrs = [
      new THREE.InstancedBufferAttribute(this.pos, 4), new THREE.InstancedBufferAttribute(this.uv, 4),
      new THREE.InstancedBufferAttribute(this.misc, 4), new THREE.InstancedBufferAttribute(this.col, 4),
    ];
    ['aPos', 'aUV', 'aMisc', 'aCol'].forEach((k, i) => { this.attrs[i].setUsage(THREE.DynamicDrawUsage); g.setAttribute(k, this.attrs[i]); });
    g.instanceCount = 0;
    this.geo = g;
    this.mesh = new THREE.Mesh(g, useCut ? mats.cut : mats.main); this.mesh.frustumCulled = false;
    this.shadowMesh = new THREE.Mesh(g, mats.shadow); this.shadowMesh.frustumCulled = false;
  }

  begin() { this.n = 0; }

  private push(st: Strip, i: number, x: number, y: number, z: number, rot: number, sub: number, o: SliceOpt) {
    if (this.n >= this.cap) return;
    const k = this.n++ * 4;
    this.pos[k] = x; this.pos[k + 1] = y; this.pos[k + 2] = z; this.pos[k + 3] = rot;
    this.uv[k] = st.uv[i * 4]; this.uv[k + 1] = st.uv[i * 4 + 1]; this.uv[k + 2] = st.uv[i * 4 + 2]; this.uv[k + 3] = st.uv[i * 4 + 3];
    this.misc[k] = st.cw; this.misc[k + 1] = st.ch; this.misc[k + 2] = o.noShadow ? -1 : sub; this.misc[k + 3] = o.flash || 0;
    const t = o.tint;
    this.col[k] = t ? t[0] : 1; this.col[k + 1] = t ? t[1] : 1; this.col[k + 2] = t ? t[2] : 1; this.col[k + 3] = o.alpha ?? 1;
  }

  // one slice of a stack, its underside at height z, `thick` layers thick
  slice(st: Strip, i: number, x: number, y: number, z: number, rot: number, thick = 1, o: SliceOpt = NONE) {
    if (!st.solid[i]) return;
    const n = Math.max(1, Math.ceil(thick * this.sub - 0.01)), d = thick / n;
    for (let k = 0; k < n; k++) this.push(st, i, x, y, z + k * d, rot, d, o);
  }
  stack(st: Strip, x: number, y: number, z: number, rot: number, o: SliceOpt = NONE, scaleZ = 1) {
    for (let i = 0; i < st.n; i++) this.slice(st, i, x, y, z + i * scaleZ, rot, scaleZ, o);
  }
  // a limb: one single-slice disc repeated n times along the bone, half a layer under it (as in the kit)
  limb(st: Strip, a: V3, b: V3, n: number, o: SliceOpt = NONE) {
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n;
      this.slice(st, 0, a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t - 0.5, 0, 1, o);
    }
  }
  // a flat coloured square (particles): uses the atlas' white pixel
  dot(white: Strip, x: number, y: number, z: number, size: number, tint: readonly [number, number, number], o: SliceOpt = NONE) {
    if (this.n >= this.cap) return;
    const k = this.n;
    this.push(white, 0, x, y, z, 0, 1, { ...o, tint });
    this.misc[k * 4] = size; this.misc[k * 4 + 1] = size;
  }

  end() {
    this.geo.instanceCount = this.n;
    for (const a of this.attrs) { a.clearUpdateRanges(); a.addUpdateRange(0, this.n * 4); a.needsUpdate = true; }
  }
}
