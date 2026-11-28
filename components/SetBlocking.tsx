"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

type Vec3 = [number, number, number];
type Shot = { pos: Vec3; yaw: number; pitch: number; lens: number; stop: number; focus: number; name: string; thumb?: string };
type Manifest = {
  glb: string;
  sky: string;
  bulb: Vec3;
  sunDir: Vec3;
  door: { center: Vec3; width: number; height: number };
  floor: { min: Vec3; max: Vec3 };
  bounds: { min: Vec3; max: Vec3 };
  shots: Shot[];
};
type Props = { manifest: string; poster: string; posterAlt: string };
type State = "poster" | "loading" | "live" | "unsupported";

const LENSES = [16, 24, 35, 50, 85];
const STOPS = [1.4, 2.8, 5.6, 11];
const ASPECTS = [
  { id: "16:9", ratio: 16 / 9 },
  { id: "1.85", ratio: 1.85 },
  { id: "2.39", ratio: 2.39 },
];
const SENSOR_MM = 36;

// three and the set (~6 MB) load only when the visitor opens the set.
export function SetBlocking({ manifest, poster, posterAlt }: Props) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const api = useRef<{ goTo: (s: Shot) => void; capture: () => Promise<string>; snapshot: () => Pick<Shot, "pos" | "yaw" | "pitch" | "focus"> } | null>(null);
  const [state, setState] = useState<State>("poster");
  const [lens, setLens] = useState(16);
  const [stop, setStop] = useState(2.8);
  const [aspect, setAspect] = useState(1.85);
  const [readout, setReadout] = useState({ focus: 3.4, height: 0.83 });
  const [shots, setShots] = useState<Shot[]>([]);
  const [active, setActive] = useState(0);
  const lensRef = useRef(lens);
  const stopRef = useRef(stop);
  useEffect(() => {
    lensRef.current = lens;
    stopRef.current = stop;
  }, [lens, stop]);
  const requested = state !== "poster";

  useEffect(() => {
    if (!requested) return;
    const mount = mountRef.current;
    if (!mount) return;
    if (!document.createElement("canvas").getContext("webgl2")) {
      setState("unsupported");
      return;
    }
    let disposed = false;
    let cleanup = () => {};
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    (async () => {
      const THREE = await import("three");
      const { GLTFLoader } = await import("three/examples/jsm/loaders/GLTFLoader.js");
      const { EffectComposer } = await import("three/examples/jsm/postprocessing/EffectComposer.js");
      const { RenderPass } = await import("three/examples/jsm/postprocessing/RenderPass.js");
      const { ShaderPass } = await import("three/examples/jsm/postprocessing/ShaderPass.js");
      const { UnrealBloomPass } = await import("three/examples/jsm/postprocessing/UnrealBloomPass.js");
      const { OutputPass } = await import("three/examples/jsm/postprocessing/OutputPass.js");
      const { Reflector } = await import("three/examples/jsm/objects/Reflector.js");
      const m: Manifest = await (await fetch(manifest)).json();
      const base = manifest.slice(0, manifest.lastIndexOf("/") + 1);
      if (disposed) return;

      const renderer = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.NoToneMapping; // the bake already carries the Cycles grade
      mount.appendChild(renderer.domElement);
      renderer.domElement.className = "block h-full w-full touch-none";

      const scene = new THREE.Scene();
      const sky = await new THREE.TextureLoader().loadAsync(base + m.sky);
      sky.colorSpace = THREE.SRGBColorSpace;
      sky.mapping = THREE.EquirectangularReflectionMapping;
      scene.background = sky;

      // the set: baked Cycles lighting, shown unlit
      const gltf = await new GLTFLoader().loadAsync(base + m.glb);
      const solids: InstanceType<typeof THREE.Mesh>[] = [];
      gltf.scene.traverse((o) => {
        const mesh = o as InstanceType<typeof THREE.Mesh>;
        if (!mesh.isMesh) return;
        const map = (mesh.material as InstanceType<typeof THREE.MeshStandardMaterial>).map;
        (mesh.material as InstanceType<typeof THREE.Material>).dispose();
        // only the world beyond the door sits in the rooftop haze (the bake lost its volume)
        const outside = /baked_(outside|far)/.test((mesh.material as InstanceType<typeof THREE.Material>).name);
        mesh.material = new THREE.MeshBasicMaterial({ map, fog: outside });
        if (mesh.name === "bulb") mesh.visible = false; // the glass bakes black; drawn live below
        solids.push(mesh);
      });
      scene.add(gltf.scene);
      scene.fog = new THREE.FogExp2(new THREE.Color().setRGB(0.8, 0.76, 0.8, THREE.SRGBColorSpace), 0.03);
      if (disposed) return;

      // the bulb: a light source the bake can't hold (it's glass); bright enough to bloom
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.033, 24, 16), new THREE.MeshBasicMaterial({ color: new THREE.Color(5, 4.2, 3) }));
      bulb.position.set(...m.bulb);
      scene.add(bulb);

      // the varnished landing floor reflects the doorway: a soft planar reflection, added over the bake
      const fw = m.floor.max[0] - m.floor.min[0], fd = m.floor.max[2] - m.floor.min[2];
      const reflector = new Reflector(new THREE.PlaneGeometry(fw, fd), {
        textureWidth: 512, textureHeight: 512, clipBias: 0.003,
        shader: {
          name: "SoftFloorReflection",
          uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null } },
          vertexShader: `uniform mat4 textureMatrix; varying vec4 vUv; varying vec3 vW;
            void main(){ vUv = textureMatrix * vec4(position, 1.0); vW = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
          fragmentShader: `uniform sampler2D tDiffuse; varying vec4 vUv; varying vec3 vW;
            void main(){ vec3 acc = vec3(0.0); vec2 uv = vUv.xy / vUv.w;
              for (int i = 0; i < 12; i++) { float a = float(i) * 2.39996; float r = sqrt(float(i) + 0.5) * 0.0065; acc += texture2D(tDiffuse, uv + vec2(cos(a), sin(a)) * r).rgb; }
              vec3 v = normalize(cameraPosition - vW); float fres = 0.04 + 0.96 * pow(1.0 - max(v.y, 0.0), 5.0);
              gl_FragColor = vec4(acc / 12.0 * fres * 0.9, 1.0); }`,
        },
      });
      const rmat = reflector.material as InstanceType<typeof THREE.ShaderMaterial>;
      rmat.transparent = true; rmat.blending = THREE.AdditiveBlending; rmat.depthWrite = false;
      reflector.rotation.x = -Math.PI / 2;
      reflector.position.set((m.floor.min[0] + m.floor.max[0]) / 2, m.floor.max[1] + 0.0015, (m.floor.min[2] + m.floor.max[2]) / 2);
      scene.add(reflector);

      // haze: a soft shaft of sun through the door (the bake can't hold a volume)
      const sun = new THREE.Vector3(...m.sunDir).normalize(); // direction the light travels
      const shaftLen = 3.2;
      const shaftGeo = new THREE.BoxGeometry(m.door.width, m.door.height, shaftLen, 1, 1, 24);
      shaftGeo.translate(0, 0, shaftLen / 2);
      const shaft = new THREE.Mesh(shaftGeo, new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
        uniforms: { time: { value: 0 } },
        vertexShader: `varying vec3 vL; void main(){ vL = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
        fragmentShader: `uniform float time; varying vec3 vL;
          float h(vec3 p){ return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
          void main(){ vec2 e = abs(vL.xy) / vec2(${(m.door.width / 2).toFixed(3)}, ${(m.door.height / 2).toFixed(3)});
            float edge = (1.0 - smoothstep(0.55, 1.0, e.x)) * (1.0 - smoothstep(0.6, 1.0, e.y));
            float along = smoothstep(0.0, 0.35, vL.z) * (1.0 - smoothstep(1.2, ${shaftLen.toFixed(1)}, vL.z));
            float drift = 0.85 + 0.15 * sin(vL.x * 9.0 + vL.y * 5.0 + time * 0.35);
            gl_FragColor = vec4(vec3(1.0, 0.83, 0.62) * edge * along * drift * 0.045, 1.0); }`,
      }));
      shaft.position.set(...m.door.center);
      shaft.lookAt(new THREE.Vector3(...m.door.center).add(sun));
      scene.add(shaft);
      // the doorway glows where the sun meets the haze
      const glow = new THREE.Mesh(new THREE.PlaneGeometry(m.door.width * 1.15, m.door.height * 1.05), new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
        vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
        fragmentShader: `varying vec2 vUv; void main(){ vec2 d = (vUv - vec2(0.5, 0.38)) * vec2(1.7, 1.0);
          float g = exp(-dot(d, d) * 5.0); gl_FragColor = vec4(vec3(1.0, 0.88, 0.74) * g * 0.32, 1.0); }`,
      }));
      glow.position.set(m.door.center[0], m.door.center[1], m.door.center[2] + 0.06);
      scene.add(glow);

      // camera and the film finish
      const cam = new THREE.PerspectiveCamera(60, 16 / 9, 0.03, 2000);
      cam.rotation.order = "YXZ";
      const depthRT = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
      const depthMat = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
      const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 }));
      composer.addPass(new RenderPass(scene, cam));
      // physical depth of field: thin-lens circle of confusion on a 36 mm sensor, depth-aware 48-tap disc
      const dof = new ShaderPass({
        uniforms: { tDiffuse: { value: null }, tDepth: { value: null }, focusM: { value: 3.4 }, focalMM: { value: 16 }, fstop: { value: 2.8 },
          near: { value: 0.03 }, far: { value: 2000 }, res: { value: new THREE.Vector2(1, 1) } },
        vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
        fragmentShader: `#include <packing>
          uniform sampler2D tDiffuse, tDepth; uniform float focusM, focalMM, fstop, near, far; uniform vec2 res; varying vec2 vUv;
          float dist(vec2 uv){ float d = unpackRGBAToDepth(texture2D(tDepth, uv)); return -perspectiveDepthToViewZ(d, near, far); }
          float coc(float d){ float S = focusM * 1000.0, D = d * 1000.0, f = focalMM;
            float c = (f * f / (fstop * max(S - f, 1.0))) * abs(D - S) / max(D, 1.0); return min(c / ${SENSOR_MM.toFixed(1)} * res.x * 0.5, 22.0); }
          void main(){ float c0 = coc(dist(vUv)); vec4 base = texture2D(tDiffuse, vUv);
            if (c0 < 0.4) { gl_FragColor = base; return; }
            vec3 acc = base.rgb; float wsum = 1.0;
            for (int i = 1; i < 48; i++) { float fi = float(i); float r = sqrt(fi / 48.0) * c0; float a = fi * 2.39996;
              vec2 uv = vUv + vec2(cos(a), sin(a)) * r / res; float ct = coc(dist(uv));
              float w = smoothstep(r - 1.0, r + 1.0, max(ct, c0 * 0.6)); acc += texture2D(tDiffuse, uv).rgb * w; wsum += w; }
            gl_FragColor = vec4(acc / wsum, base.a); }`,
      });
      dof.uniforms.tDepth.value = depthRT.texture; // set after construction: ShaderPass clones its uniforms, and a render target's texture can't be cloned
      composer.addPass(dof);
      const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.55, 0.6, 1.05);
      composer.addPass(bloom);
      const film = new ShaderPass({
        uniforms: { tDiffuse: { value: null }, time: { value: 0 }, res: { value: new THREE.Vector2(1, 1) }, grain: { value: reduce ? 0.0 : 0.045 } },
        vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
        fragmentShader: `uniform sampler2D tDiffuse; uniform float time, grain; uniform vec2 res; varying vec2 vUv;
          float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
          void main(){ vec2 d = vUv - 0.5; float r2 = dot(d, d);
            vec3 c = vec3(texture2D(tDiffuse, vUv - d * 0.0016 * r2 * 4.0).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv + d * 0.0016 * r2 * 4.0).b);
            c *= 1.0 - 0.22 * smoothstep(0.1, 0.7, r2 * 2.2);
            float n = h(floor(vUv * res / 1.5) + fract(time * 23.0) * 91.7) - 0.5; float lum = dot(c, vec3(0.299, 0.587, 0.114));
            c += n * grain * (0.35 + 0.65 * sqrt(max(lum, 0.0))) * (1.0 - lum * 0.5);
            gl_FragColor = vec4(c, 1.0); }`,
      });
      composer.addPass(new OutputPass());
      composer.addPass(film); // after OutputPass: grain and vignette work on display values, as on a print

      // movement: pan/tilt by drag, dolly/truck by keys or two fingers, collision by raycast
      const ray = new THREE.Raycaster();
      const B = { min: new THREE.Vector3(...m.bounds.min), max: new THREE.Vector3(...m.bounds.max) };
      let yaw = 0, pitch = 0;
      const pos = new THREE.Vector3();
      let focusTarget = 3.4, focusNow = 3.4, tween: { from: Shot; to: Shot; t: number } | null = null;
      const keys = new Set<string>();
      const clampMove = (from: InstanceType<typeof THREE.Vector3>, step: InstanceType<typeof THREE.Vector3>) => {
        const len = step.length();
        if (len < 1e-6) return from.clone();
        ray.set(from, step.clone().normalize()); ray.near = 0; ray.far = len + 0.14;
        const hit = ray.intersectObjects(solids, false)[0];
        const ok = hit ? Math.max(0, hit.distance - 0.14) : len;
        const next = from.clone().addScaledVector(step.clone().normalize(), ok).clamp(B.min, B.max);
        ray.set(next, new THREE.Vector3(0, -1, 0)); ray.far = 4;
        const floor = ray.intersectObjects(solids, false)[0];
        if (floor && floor.distance < 0.22) next.y += 0.22 - floor.distance;
        return next;
      };
      const heightAboveFloor = () => {
        ray.set(pos, new THREE.Vector3(0, -1, 0)); ray.near = 0; ray.far = 6;
        const hit = ray.intersectObjects(solids, false)[0];
        return hit ? hit.distance : pos.y - B.min.y;
      };
      const setShot = (s: Shot) => {
        pos.set(...s.pos); yaw = s.yaw; pitch = s.pitch; focusTarget = focusNow = s.focus;
        setLens(s.lens); setStop(s.stop);
      };
      setShot(m.shots[0]);

      const el = renderer.domElement;
      let drag: { x: number; y: number; moved: boolean } | null = null;
      const pointers = new Map<number, { x: number; y: number }>();
      const onDown = (e: PointerEvent) => {
        el.setPointerCapture(e.pointerId); pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        drag = { x: e.clientX, y: e.clientY, moved: false }; tween = null;
      };
      const onMove = (e: PointerEvent) => {
        const prev = pointers.get(e.pointerId);
        if (!prev || !drag) return;
        const dx = e.clientX - prev.x, dy = e.clientY - prev.y;
        pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (Math.abs(e.clientX - drag.x) + Math.abs(e.clientY - drag.y) > 4) drag.moved = true;
        if (pointers.size >= 2) {
          // two fingers: truck sideways, dolly with vertical travel
          const right = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw)), fwd = new THREE.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw));
          pos.copy(clampMove(pos, right.multiplyScalar(-dx * 0.002).add(fwd.multiplyScalar(dy * 0.003))));
          return;
        }
        const k = 0.0035 * (lensRef.current / 24); // longer lens, finer pan
        yaw -= dx * k; pitch = Math.max(-1.35, Math.min(1.35, pitch - dy * k));
      };
      const onUp = (e: PointerEvent) => {
        pointers.delete(e.pointerId);
        if (drag && !drag.moved && pointers.size === 0) {
          // tap: rack focus to what's under the finger
          const r = el.getBoundingClientRect();
          ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), cam);
          ray.near = 0; ray.far = 2000;
          const hit = ray.intersectObjects(solids, false)[0];
          focusTarget = hit ? hit.distance * cam.getWorldDirection(new THREE.Vector3()).dot(ray.ray.direction) : 30;
          if (reduce) focusNow = focusTarget;
        }
        if (pointers.size === 0) drag = null;
      };
      const onKey = (e: KeyboardEvent) => {
        const k = e.key.toLowerCase();
        if (!["w", "a", "s", "d", "q", "e", "arrowup", "arrowdown", "arrowleft", "arrowright"].includes(k)) return;
        if (document.activeElement && document.activeElement !== el && document.activeElement !== document.body) return;
        e.preventDefault();
        if (e.type === "keydown") keys.add(k); else keys.delete(k);
      };
      el.tabIndex = 0;
      el.setAttribute("aria-label", "The stair landing set. Drag to pan and tilt, tap to focus, W A S D to move, Q and E to boom.");
      el.addEventListener("pointerdown", onDown); el.addEventListener("pointermove", onMove); el.addEventListener("pointerup", onUp); el.addEventListener("pointercancel", onUp);
      window.addEventListener("keydown", onKey); window.addEventListener("keyup", onKey);

      const resize = () => {
        const { width, height } = mount.getBoundingClientRect();
        renderer.setSize(width, height, false); composer.setSize(width, height);
        const pr = renderer.getPixelRatio();
        depthRT.setSize(Math.round(width * pr), Math.round(height * pr));
        dof.uniforms.res.value.set(width * pr, height * pr); film.uniforms.res.value.set(width * pr, height * pr);
        bloom.setSize(width * pr, height * pr);
        cam.aspect = width / Math.max(height, 1);
      };
      const observer = new ResizeObserver(resize);
      observer.observe(mount);
      resize();

      let captureResolve: ((url: string) => void) | null = null;
      api.current = {
        goTo: (s) => { tween = reduce ? null : { from: { ...s, pos: pos.toArray() as Vec3, yaw, pitch, focus: focusNow }, to: s, t: 0 }; if (reduce) setShot(s); else { setLens(s.lens); setStop(s.stop); } },
        capture: () => new Promise((res) => { captureResolve = res; }),
        snapshot: () => ({ pos: pos.toArray() as Vec3, yaw, pitch, focus: focusTarget }),
      };

      const timer = new THREE.Timer();
      timer.connect(document);
      let t = 0, lastReadout = 0;
      const hidden = [shaft, bulb, reflector, glow];
      cleanup = () => {
        observer.disconnect();
        renderer.setAnimationLoop(null);
        el.removeEventListener("pointerdown", onDown); el.removeEventListener("pointermove", onMove); el.removeEventListener("pointerup", onUp); el.removeEventListener("pointercancel", onUp);
        window.removeEventListener("keydown", onKey); window.removeEventListener("keyup", onKey);
        timer.dispose();
        scene.traverse((o) => {
          const mesh = o as InstanceType<typeof THREE.Mesh>;
          mesh.geometry?.dispose();
          const mats = Array.isArray(mesh.material) ? mesh.material : mesh.material ? [mesh.material] : [];
          mats.forEach((mt) => { const mm = mt as InstanceType<typeof THREE.MeshBasicMaterial>; mm.map?.dispose(); mm.dispose(); });
        });
        sky.dispose(); depthRT.dispose(); depthMat.dispose(); composer.dispose(); reflector.dispose();
        renderer.dispose(); renderer.forceContextLoss(); renderer.domElement.remove();
        api.current = null;
      };

      setState("live");
      renderer.setAnimationLoop(() => {
        timer.update();
        const dt = Math.min(timer.getDelta(), 0.05);
        t += dt;
        // keys move the camera at walking-dolly speed
        if (keys.size) {
          const right = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw)), fwd = new THREE.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw));
          const step = new THREE.Vector3();
          if (keys.has("w") || keys.has("arrowup")) step.add(fwd);
          if (keys.has("s") || keys.has("arrowdown")) step.sub(fwd);
          if (keys.has("d") || keys.has("arrowright")) step.add(right);
          if (keys.has("a") || keys.has("arrowleft")) step.sub(right);
          if (keys.has("e")) step.y += 1;
          if (keys.has("q")) step.y -= 1;
          if (step.lengthSq()) pos.copy(clampMove(pos, step.normalize().multiplyScalar(0.75 * dt)));
        }
        if (tween) {
          tween.t = Math.min(1, tween.t + dt / 1.1);
          const u = tween.t < 0.5 ? 4 * tween.t ** 3 : 1 - (-2 * tween.t + 2) ** 3 / 2;
          pos.fromArray(tween.from.pos).lerp(new THREE.Vector3(...tween.to.pos), u);
          let dy = tween.to.yaw - tween.from.yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy));
          yaw = tween.from.yaw + dy * u; pitch = tween.from.pitch + (tween.to.pitch - tween.from.pitch) * u;
          focusTarget = tween.to.focus;
          if (tween.t >= 1) tween = null;
        }
        focusNow += (focusTarget - focusNow) * (1 - Math.exp(-dt * 6)); // a focus puller's rack, not a snap
        // a real lens on a 36 mm-wide sensor
        const focal = lensRef.current;
        cam.fov = (2 * Math.atan(SENSOR_MM / 2 / focal / cam.aspect) * 180) / Math.PI;
        cam.updateProjectionMatrix();
        cam.position.copy(pos);
        cam.rotation.set(pitch, yaw, 0);
        cam.updateMatrixWorld();
        dof.uniforms.focusM.value = focusNow; dof.uniforms.focalMM.value = focal; dof.uniforms.fstop.value = stopRef.current;
        film.uniforms.time.value = reduce ? 0 : t;
        (shaft.material as InstanceType<typeof THREE.ShaderMaterial>).uniforms.time.value = t;
        // depth for the lens pass, without the light effects
        hidden.forEach((o) => (o.visible = false));
        const bg = scene.background; scene.background = null; scene.overrideMaterial = depthMat;
        renderer.setRenderTarget(depthRT); renderer.setClearColor(0xffffff, 1); renderer.clear(); renderer.render(scene, cam);
        scene.overrideMaterial = null; scene.background = bg; renderer.setRenderTarget(null);
        hidden.forEach((o) => (o.visible = true));
        composer.render(dt);
        if (captureResolve) { captureResolve(el.toDataURL("image/jpeg", 0.82)); captureResolve = null; }
        if (t - lastReadout > 0.12) {
          lastReadout = t;
          setReadout({ focus: focusNow, height: heightAboveFloor() });
        }
      });
      setShots(m.shots);
    })().catch((error) => {
      console.error("set viewer failed", error);
      if (!disposed) setState("unsupported");
    });

    return () => {
      disposed = true;
      cleanup();
    };
  }, [requested, manifest]);

  const frameIt = useCallback(async () => {
    if (!api.current) return;
    const snap = api.current.snapshot();
    const thumb = await api.current.capture();
    setShots((s) => { setActive(s.length); return [...s, { ...snap, lens, stop, name: `shot ${s.length + 1}`, thumb }]; });
  }, [lens, stop]);

  const showPoster = state !== "live";
  const fmt = (n: number) => (n >= 10 ? n.toFixed(0) : n.toFixed(1));

  return (
    <div className="w-full">
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[var(--ink-deepest)]">
        <div ref={mountRef} className="absolute inset-0" />
        {showPoster ? (
          <Image src={poster} alt={posterAlt} fill sizes="(min-width: 768px) 75vw, 100vw" className="object-cover" priority />
        ) : null}
        {state === "live" ? <Mattes ratio={aspect} /> : null}
        {state === "live" ? (
          <p className="pointer-events-none absolute bottom-3 left-4 right-4 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--cream-0)] [text-shadow:0_1px_2px_rgba(0,0,0,0.6)]">
            <span>{lens} mm</span>
            <span>f/{stop}</span>
            <span>focus {fmt(readout.focus)} m</span>
            <span>height {readout.height.toFixed(2)} m</span>
          </p>
        ) : null}
        {state === "poster" || state === "loading" ? (
          <button
            type="button"
            onClick={() => setState("loading")}
            disabled={state === "loading"}
            data-cursor="link"
            className="absolute bottom-4 left-4 border border-[var(--cream-0)] bg-[rgba(31,7,7,0.55)] px-4 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--cream-0)] backdrop-blur-sm transition-colors hover:border-[var(--cinnamon)] hover:text-[var(--cinnamon)] disabled:opacity-70"
          >
            {state === "loading" ? "opening the set…" : "step onto the set"}
          </button>
        ) : null}
        {state === "unsupported" ? (
          <p className="absolute bottom-4 left-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--cream-0)]">this browser can&apos;t open the set; the still above is the cycles frame</p>
        ) : null}
      </div>

      {state === "live" ? (
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-[auto_auto_auto_1fr] md:items-end md:gap-8">
          <Group label="lens">
            {LENSES.map((l) => (
              <Chip key={l} label={`${l} mm lens`} on={lens === l} onClick={() => setLens(l)}>{l}</Chip>
            ))}
          </Group>
          <Group label="stop">
            {STOPS.map((s) => (
              <Chip key={s} label={`f/${s}`} on={stop === s} onClick={() => setStop(s)}>{s}</Chip>
            ))}
          </Group>
          <Group label="frame">
            {ASPECTS.map((a) => (
              <Chip key={a.id} label={`${a.id} frame`} on={aspect === a.ratio} onClick={() => setAspect(a.ratio)}>{a.id}</Chip>
            ))}
          </Group>
          <button
            type="button"
            onClick={frameIt}
            data-cursor="link"
            className="justify-self-start border border-[var(--ink-0)] bg-[var(--ink-0)] px-4 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--cream-0)] transition-colors hover:border-[var(--cinnamon)] hover:bg-[var(--cinnamon)] md:justify-self-end"
          >
            frame it
          </button>
        </div>
      ) : null}

      {state === "live" && shots.length ? (
        <ol className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {shots.map((s, i) => (
            <li key={`${s.name}-${i}`}>
              <button
                type="button"
                onClick={() => { setActive(i); api.current?.goTo(s); }}
                data-cursor="link"
                className={`block w-full text-left ${active === i ? "outline outline-1 outline-[var(--cinnamon)]" : ""}`}
              >
                {s.thumb ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={s.thumb} alt={`${s.name}, ${s.lens} mm`} className="block aspect-video w-full object-cover" />
                ) : (
                  <span className="flex aspect-video w-full items-end bg-[var(--ink-0)] p-2 font-display text-[15px] font-light lowercase leading-tight text-[var(--cream-0)]">{s.name}</span>
                )}
                <span className="mt-1.5 block font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--ink-2)]">
                  {String(i + 1).padStart(2, "0")} · {s.lens} mm · f/{s.stop}
                </span>
              </button>
            </li>
          ))}
        </ol>
      ) : null}
    </div>
  );
}

function Group({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div role="group" aria-label={label}>
      <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--cinnamon)]">{label}</p>
      <div className="flex flex-wrap gap-1.5">{children}</div>
    </div>
  );
}

function Chip({ on, onClick, label, children }: { on: boolean; onClick: () => void; label: string; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={label}
      onClick={onClick}
      data-cursor="link"
      className={`min-w-[44px] border px-3 py-2.5 font-mono text-[11px] tracking-[0.08em] transition-colors ${on ? "border-[var(--ink-0)] bg-[var(--ink-0)] text-[var(--cream-0)]" : "border-[var(--ink-4)] text-[var(--ink-1)] hover:border-[var(--cinnamon)] hover:text-[var(--cinnamon)]"}`}
    >
      {children}
    </button>
  );
}

// letterbox or pillarbox mattes for the chosen frame, over the 16:9 monitor
function Mattes({ ratio }: { ratio: number }) {
  const monitor = 16 / 9;
  const bar = ratio > monitor ? `${((1 - monitor / ratio) / 2) * 100}%` : "0%";
  return (
    <>
      <div className="pointer-events-none absolute inset-x-0 top-0 bg-black/80 transition-[height] duration-300" style={{ height: bar }} />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-black/80 transition-[height] duration-300" style={{ height: bar }} />
    </>
  );
}
