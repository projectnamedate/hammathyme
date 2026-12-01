// The camera, the low-resolution render targets and the passes:
//   1. shadows: every stack instance sheared to the ground along the sun, into its own target;
//   2. the scene: ground (reads the shadow target), stacks with a depth buffer, ground decals on top;
//   3. post, straight to the screen: grade, the head-down tunnel, phone glow, flashes; the scene is sampled
//      nearest so each render pixel lands as a crisp block.
import * as THREE from 'three';
import { Atlas } from './atlas.ts';
import { Batch, stackMaterials } from './stacks.ts';
import { Ground } from './ground.ts';
import type { Park } from '../sim/park.ts';
import type { Look } from './palette.ts';

export const PX_PER_ART = 2;
export const ELEV = (42 * Math.PI) / 180;

// ---------------------------------------------------------------- ground decals (rings, telegraphs, the look cone)
const decalVert = /* glsl */ `
attribute vec2 corner; attribute vec4 aPos; attribute vec4 aSize; attribute vec4 aParam; attribute vec4 aCol;
varying vec2 vP; varying vec4 vParam; varying vec4 vCol; varying float vType; varying vec2 vSize;
void main() {
  vec2 local = corner * aSize.xy;
  float c = cos(aPos.z), s = sin(aPos.z);
  vec2 d = vec2(local.x * c - local.y * s, local.x * s + local.y * c);
  vP = local; vParam = aParam; vCol = aCol; vType = aPos.w; vSize = aSize.xy;
  gl_Position = projectionMatrix * viewMatrix * vec4(aPos.x + d.x, 0.05 + aSize.z, aPos.y + d.y, 1.0);
}`;
const decalFrag = /* glsl */ `
uniform float time;
varying vec2 vP; varying vec4 vParam; varying vec4 vCol; varying float vType; varying vec2 vSize;
const float PI = 3.14159265;
void main() {
  vec2 p = floor(vP + vSize * 0.5) + 0.5 - vSize * 0.5;   // snap to art pixels
  float a = 0.0;
  int t = int(vType + 0.5);
  if (t == 0) {            // ring: radius, thickness, progress (arc from the top), dashes
    float r = length(p);
    if (r <= vParam.x && r >= vParam.x - vParam.y) {
      float ang = atan(p.x, -p.y) / (2.0 * PI) + 0.5;
      a = ang <= vParam.z ? 1.0 : 0.0;
      if (vParam.w > 0.0 && fract(ang * vParam.w + time * 0.25) > 0.55) a = 0.0;
    }
  } else if (t == 1) {     // line forward: length, width, dash length, travel
    if (p.x >= -vSize.x * 0.5 && abs(p.y) <= vParam.y * 0.5) {
      float x = p.x + vSize.x * 0.5;
      a = vParam.z > 0.0 ? step(fract((x - vParam.w) / vParam.z), 0.55) : 1.0;
    }
  } else if (t == 2) {     // cone: range, half angle, strength
    float r = length(p), ang = abs(atan(p.y, p.x));
    if (r < vParam.x && ang < vParam.y) {
      float edge = (ang > vParam.y - 0.06 || r > vParam.x - 1.5) ? 1.0 : 0.0;
      a = mix(0.16 * (1.0 - r / vParam.x), 0.7, edge) * vParam.z;
    }
  } else {                 // soft disc
    float r = length(p) / (vSize.x * 0.5);
    a = clamp(1.0 - r, 0.0, 1.0); a = a * a;
  }
  if (a <= 0.001) discard;
  gl_FragColor = vec4(vCol.rgb, vCol.a * a);
}`;

export class Decals {
  geo: THREE.InstancedBufferGeometry; mesh: THREE.Mesh; n = 0; cap: number;
  pos: Float32Array; size: Float32Array; param: Float32Array; col: Float32Array; attrs: THREE.InstancedBufferAttribute[]; mat: THREE.ShaderMaterial;
  constructor(cap: number, additive: boolean) {
    this.cap = cap;
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute('corner', new THREE.BufferAttribute(new Float32Array([-0.5, -0.5, 0.5, -0.5, 0.5, 0.5, -0.5, 0.5]), 2));
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(12), 3));
    g.setIndex([0, 2, 1, 0, 3, 2]);
    this.pos = new Float32Array(cap * 4); this.size = new Float32Array(cap * 4); this.param = new Float32Array(cap * 4); this.col = new Float32Array(cap * 4);
    this.attrs = [this.pos, this.size, this.param, this.col].map((a) => new THREE.InstancedBufferAttribute(a, 4).setUsage(THREE.DynamicDrawUsage));
    ['aPos', 'aSize', 'aParam', 'aCol'].forEach((k, i) => g.setAttribute(k, this.attrs[i]));
    this.geo = g;
    this.mat = new THREE.ShaderMaterial({ vertexShader: decalVert, fragmentShader: decalFrag, transparent: true, depthWrite: false,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending, uniforms: { time: { value: 0 } } });
    this.mesh = new THREE.Mesh(g, this.mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = additive ? 2 : 1;
  }
  begin() { this.n = 0; }
  add(type: number, x: number, y: number, rot: number, sx: number, sy: number, p: [number, number, number, number], c: readonly [number, number, number, number], lift = 0) {
    if (this.n >= this.cap) return;
    const k = this.n++ * 4;
    this.pos.set([x, y, rot, type], k); this.size.set([sx, sy, lift, 0], k); this.param.set(p, k); this.col.set(c, k);
  }
  ring(x: number, y: number, r: number, thick: number, progress: number, c: readonly [number, number, number, number], dashes = 0) { this.add(0, x, y, 0, r * 2 + 2, r * 2 + 2, [r, thick, progress, dashes], c); }
  line(x: number, y: number, rot: number, len: number, w: number, c: readonly [number, number, number, number], dash = 0, travel = 0) {
    this.add(1, x + Math.cos(rot) * len / 2, y + Math.sin(rot) * len / 2, rot, len, w + 2, [len, w, dash, travel], c);
  }
  cone(x: number, y: number, rot: number, range: number, half: number, strength: number, c: readonly [number, number, number, number]) {
    this.add(2, x, y, rot, range * 2 + 2, range * 2 + 2, [range, half, strength, 0], c);
  }
  disc(x: number, y: number, r: number, c: readonly [number, number, number, number], lift = 0) { this.add(3, x, y, 0, r * 2, r * 2, [0, 0, 0, 0], c, lift); }
  end() { this.geo.instanceCount = this.n; for (const a of this.attrs) { a.clearUpdateRanges(); a.addUpdateRange(0, this.n * 4); a.needsUpdate = true; } }
}

// ---------------------------------------------------------------- post
const postVert = /* glsl */ `varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;
const postFrag = /* glsl */ `
uniform sampler2D tScene; uniform vec2 rtSize; uniform vec2 player; uniform float look; uniform float time;
uniform vec3 light; uniform vec3 lift; uniform float sat; uniform float night; uniform vec3 sky;
uniform float hurt; uniform float white; uniform float fomo; uniform float dead; uniform float meeting;
uniform vec3 beacons[8]; uniform vec3 beaconCol;
uniform sampler2D tFx; uniform sampler2D tFxL; uniform vec2 fxSize; uniform vec3 phone; uniform vec2 phoneC;
varying vec2 vUv;
float bayer(vec2 p) { vec2 q = mod(p, 4.0); int i = int(q.x) + int(q.y) * 4;
  float m[16]; m[0]=0.;m[1]=8.;m[2]=2.;m[3]=10.;m[4]=12.;m[5]=4.;m[6]=14.;m[7]=6.;m[8]=3.;m[9]=11.;m[10]=1.;m[11]=9.;m[12]=15.;m[13]=7.;m[14]=13.;m[15]=5.;
  for (int k = 0; k < 16; k++) if (k == i) return (m[k] + 0.5) / 16.0; return 0.5; }
void main() {
  vec2 px = floor(vUv * rtSize) + 0.5;
  vec3 c = texture2D(tScene, px / rtSize).rgb;
  c = c * light + lift;
  float l = dot(c, vec3(0.299, 0.587, 0.114));
  c = mix(vec3(l), c, sat);
  // head down, you see the world through your phone: a phone-shaped window round you, its bezel, and outside it the
  // park gone cold, dark and grey. Looking up, the phone grows past the edges of the screen and is gone.
  vec2 q = px - phoneC;
  float d = length((px - player) * vec2(1.0, 1.12)) / rtSize.y;
  float grow = 1.0 + look * look * 2.6;
  vec2 hb = phone.xy * grow; float rad = phone.z * grow;
  vec2 dq = abs(q) - hb + rad;
  float sd = length(max(dq, 0.0)) + min(max(dq.x, dq.y), 0.0) - rad;   // < 0 inside the screen
  float bez = phone.z * 0.55;
  float t = step(0.0, sd);
  vec3 cold = vec3(l) * vec3(0.42, 0.56, 0.78) * 0.58 + vec3(0.02, 0.035, 0.07);
  float fade = 1.0 - smoothstep(0.15, 0.7, look);
  c = mix(c, cold, t * (1.0 - smoothstep(0.0, 0.75, look)) * 0.9);
  if (sd > 0.0 && sd < bez) {
    // the phone body: dark, with a light rim on its outer edge and an inner shadow
    vec3 body = vec3(0.09, 0.1, 0.13) + vec3(0.06) * smoothstep(bez - 1.5, bez, sd) + vec3(0.04, 0.05, 0.07) * step(sd, 1.0);
    c = mix(c, body, fade);
  }
  // the island at the top of the screen, and the glass catching the light
  vec2 iq = q - vec2(0.0, hb.y - phone.z * 0.95);
  vec2 idq = abs(iq) - vec2(phone.x * 0.2, phone.z * 0.28) + phone.z * 0.28;
  if (length(max(idq, 0.0)) + min(max(idq.x, idq.y), 0.0) - phone.z * 0.28 < 0.0 && sd < 0.0) c = mix(c, vec3(0.03, 0.035, 0.05), fade);
  float glass = smoothstep(0.6, 1.0, (q.x / hb.x - q.y / hb.y) * 0.5 + 0.5);
  if (sd < 0.0) c = mix(c, c * vec3(0.9, 0.97, 1.08) + vec3(0.02, 0.04, 0.06) * glass, fade * 0.8);
  // grass still calls through the tunnel: a soft green pulse where each untouched patch is
  for (int i = 0; i < 8; i++) {
    vec3 b = beacons[i]; if (b.z <= 0.0) continue;
    float bd = length((px - b.xy) * vec2(1.0, 1.25)) / rtSize.y;
    c += beaconCol * exp(-bd * bd * 900.0) * b.z * t * (1.0 - look) * (0.75 + 0.25 * sin(time * 3.0 + float(i)));
  }
  // the phone's light in your face, and the warmth of being outside
  float pg = exp(-d * d * 110.0) * (1.0 - look);
  c += vec3(0.16, 0.46, 0.62) * pg * (0.3 + 0.25 * night);
  c = mix(c, c * vec3(1.07, 1.02, 0.93), look * 0.55 * (1.0 - night));
  // FOMO creeping in at the edges as the meter fills (while looking up)
  float edge = smoothstep(0.42, 0.75, length(vUv - 0.5));
  c = mix(c, c * vec3(0.55, 0.72, 1.0), edge * smoothstep(0.55, 1.0, fomo) * look * 0.8);
  c = mix(c, vec3(0.42, 0.28, 0.72), edge * meeting * 0.35);
  c *= 1.0 - edge * 0.22;
  // pixel effects, at art-pixel density, over everything in the world
  vec2 fi = floor(vec2(px.x - 0.5, rtSize.y - px.y - 0.5) / 2.0);
  vec4 fc = texture2D(tFx, (fi + 0.5) / fxSize); vec3 fl = texture2D(tFxL, (fi + 0.5) / fxSize).rgb;
  c = mix(c, fc.rgb, fc.a) + fl;
  c = mix(c, vec3(0.86, 0.16, 0.13), hurt * 0.38);
  c = mix(c, vec3(1.0), white);
  c = mix(c, vec3(l) * 0.35, dead);
  gl_FragColor = vec4(c, 1.0);
}`;

export class View {
  renderer: THREE.WebGLRenderer; camera: THREE.OrthographicCamera; scene = new THREE.Scene(); shadowScene = new THREE.Scene();
  rt!: THREE.WebGLRenderTarget; shadowRT!: THREE.WebGLRenderTarget;
  post: THREE.ShaderMaterial; postScene = new THREE.Scene(); postCam = new THREE.Camera();
  atlas = new Atlas(); mats: ReturnType<typeof stackMaterials>;
  statics: Batch; dyn: Batch; decals = new Decals(600, false); glows = new Decals(200, true);
  ground: Ground | null = null; sub: number;
  rtW = 0; rtH = 0; U = 1; cssW = 0; cssH = 0; calm = false;
  cx = 0; cy = 0;

  constructor(canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance', preserveDrawingBuffer: false });
    this.renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
    this.renderer.autoClear = true;
    this.camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 4000);
    this.mats = stackMaterials(this.atlas.tex);
    this.sub = Math.max(1, Math.ceil(PX_PER_ART * Math.cos(ELEV) - 0.05));
    this.statics = new Batch(60000, this.mats, this.sub, true);
    this.dyn = new Batch(20000, this.mats, this.sub);
    this.scene.add(this.statics.mesh, this.dyn.mesh, this.decals.mesh, this.glows.mesh);
    this.shadowScene.add(this.statics.shadowMesh, this.dyn.shadowMesh);
    this.post = new THREE.ShaderMaterial({ vertexShader: postVert, fragmentShader: postFrag, depthTest: false, depthWrite: false,
      uniforms: { tScene: { value: null }, rtSize: { value: new THREE.Vector2() }, player: { value: new THREE.Vector2() }, look: { value: 0 }, time: { value: 0 },
        light: { value: new THREE.Vector3(1, 1, 1) }, lift: { value: new THREE.Vector3() }, sat: { value: 1 }, night: { value: 0 }, sky: { value: new THREE.Vector3() },
        hurt: { value: 0 }, white: { value: 0 }, fomo: { value: 0 }, dead: { value: 0 }, meeting: { value: 0 },
        tFx: { value: null }, tFxL: { value: null }, fxSize: { value: new THREE.Vector2(1, 1) }, phone: { value: new THREE.Vector3(60, 120, 14) }, phoneC: { value: new THREE.Vector2() },
        beacons: { value: Array.from({ length: 8 }, () => new THREE.Vector3()) }, beaconCol: { value: new THREE.Vector3(0.35, 0.75, 0.2) } } });
    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.post); quad.frustumCulled = false;
    this.postScene.add(quad);
  }

  resize(cssW: number, cssH: number, dpr: number) {
    this.cssW = cssW; this.cssH = cssH;
    const devW = Math.max(1, Math.round(cssW * dpr)), devH = Math.max(1, Math.round(cssH * dpr));
    this.renderer.setPixelRatio(1);
    this.renderer.setSize(devW, devH, false);
    // the whole-number upscale that shows about 260 art pixels across a landscape screen (fewer on a phone held upright)
    // phones (calm) sit closer: fewer, bigger things on a small screen
    const targetArtW = cssW > cssH ? (this.calm ? 200 : 255) : (this.calm ? 122 : 150);
    this.U = Math.max(1, Math.round(devW / (targetArtW * PX_PER_ART)));
    this.rtW = Math.ceil(devW / this.U); this.rtH = Math.ceil(devH / this.U);
    const opts = { magFilter: THREE.NearestFilter, minFilter: THREE.NearestFilter, generateMipmaps: false, depthBuffer: true };
    this.rt?.dispose(); this.shadowRT?.dispose();
    this.rt = new THREE.WebGLRenderTarget(this.rtW, this.rtH, opts);
    this.shadowRT = new THREE.WebGLRenderTarget(this.rtW, this.rtH, { ...opts, depthBuffer: false });
    this.post.uniforms.tScene.value = this.rt.texture;
    this.post.uniforms.rtSize.value.set(this.rtW, this.rtH);
    if (this.ground) { this.ground.mat.uniforms.tShadow.value = this.shadowRT.texture; this.ground.mat.uniforms.resolution.value.set(this.rtW, this.rtH); }
    const hw = this.rtW / PX_PER_ART / 2, hh = this.rtH / PX_PER_ART / 2;
    Object.assign(this.camera, { left: -hw, right: hw, top: hh, bottom: -hh });
    this.camera.updateProjectionMatrix();
  }

  get viewArt() { return { w: this.rtW / PX_PER_ART / this.zoom, h: this.rtH / PX_PER_ART / Math.sin(ELEV) / this.zoom }; }

  setPark(park: Park, look: Look) {
    if (this.ground) { this.scene.remove(this.ground.mesh); this.ground.dispose(); }
    this.ground = new Ground(park, look, this.shadowRT.texture);
    this.ground.mat.uniforms.resolution.value.set(this.rtW, this.rtH);
    this.scene.add(this.ground.mesh);
    this.scene.background = new THREE.Color(...look.sky);
    this.post.uniforms.light.value.set(...look.light); this.post.uniforms.lift.value.set(...look.lift);
    this.post.uniforms.sat.value = look.sat; this.post.uniforms.night.value = look.night;
    this.mats.main.uniforms.cloudK.value = look.clouds;
    (this.mats.main.uniforms.cloudShade.value as THREE.Vector3).set(look.shade[0] * 1.55, look.shade[1] * 1.55, look.shade[2] * 1.55);
  }

  // centre the camera on a ground point, snapped to whole render pixels so the ground never shimmers
  zoom = 1;
  // zoom > 1 moves in; the camera breathes with the look (tight head down, wide looking up, closer when you kneel)
  aim(x: number, y: number, zoom = 1) {
    if (Math.abs(zoom - this.camera.zoom) > 1e-4) { this.camera.zoom = zoom; this.camera.updateProjectionMatrix(); }
    this.zoom = zoom;
    const pa = PX_PER_ART * zoom;
    const sx = Math.round(x * pa) / pa, ky = pa * Math.sin(ELEV), sy = Math.round(y * ky) / ky;
    this.cx = sx; this.cy = sy;
    const D = 1500;
    this.camera.position.set(sx, Math.sin(ELEV) * D, sy + Math.cos(ELEV) * D);
    this.camera.lookAt(sx, 0, sy);
    this.camera.updateMatrixWorld();
  }

  // where a world point lands in render-target pixels (origin bottom left, like gl_FragCoord)
  toRT(x: number, y: number, z: number) {
    const v = new THREE.Vector3(x, z, y).project(this.camera);
    return [(v.x * 0.5 + 0.5) * this.rtW, (v.y * 0.5 + 0.5) * this.rtH];
  }
  toScreen(x: number, y: number, z: number) {
    const v = new THREE.Vector3(x, z, y).project(this.camera);
    return [(v.x * 0.5 + 0.5) * this.cssW, (1 - (v.y * 0.5 + 0.5)) * this.cssH];
  }

  setSun(turn: number, height: number) {
    const k = Math.min(2.6, 1 / Math.tan((Math.max(6, height) * Math.PI) / 180));
    this.mats.shadow.uniforms.sunDir.value.set(-Math.cos(turn) * k, -Math.sin(turn) * k);
  }

  render(time: number) {
    const r = this.renderer;
    this.decals.mat.uniforms.time.value = time; this.post.uniforms.time.value = time;
    if (this.ground) this.ground.mat.uniforms.time.value = time;
    this.mats.main.uniforms.time.value = time;
    r.setRenderTarget(this.shadowRT); r.setClearColor(0x000000, 1); r.clear(); r.render(this.shadowScene, this.camera);
    r.setRenderTarget(this.rt); r.render(this.scene, this.camera);
    r.setRenderTarget(null); r.render(this.postScene, this.postCam);
  }
}
