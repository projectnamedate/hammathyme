// Six logo stings, one per moodreel style. Each draw(g, t, brand) is a pure function of t on a 1920x1080 design
// canvas; HIT is the measured main hit of that style's AI sound sting (sound/hits), so the logo lands on it.
import { ease } from './kit/eases.js';
import { rng } from './kit/core.js';
import { paper, grain, vignette } from './kit/texture.js';

export const W = 1920, H = 1080, DUR = 6;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, u) => a + (b - a) * u;
const tw = (t, at, dur, name = 'power3.out') => ease(name)(clamp((t - at) / dur));
const hashf = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

const fitCache = new Map();
function fitFont(g, text, family, weight, maxW, maxPx, minPx = 40) {   // cached: stepping font sizes is slow
  const key = `${text}|${family}|${weight}|${maxW}|${maxPx}`;
  if (fitCache.has(key)) { const px = fitCache.get(key); g.font = `${weight} ${px}px ${family}`; return px; }
  let px = maxPx;
  for (; px > minPx; px -= 4) {
    g.font = `${weight} ${px}px ${family}`;
    if (g.measureText(text).width <= maxW) break;
  }
  fitCache.set(key, px);
  return px;
}

// ------------------------------------------------------------------ 1. ART DECO (gold keylines on lacquer black)
function goldGrad(g, x0, y0, x1, y1, sheen) {
  const gr = g.createLinearGradient(x0, y0, x1, y1);
  const s = clamp(sheen, -0.2, 1.2);
  gr.addColorStop(0, '#6b4a17');
  gr.addColorStop(clamp(s - 0.18), '#b8892f');
  gr.addColorStop(clamp(s - 0.04), '#f3d98a');
  gr.addColorStop(clamp(s), '#fff6d8');
  gr.addColorStop(clamp(s + 0.05), '#f0cf73');
  gr.addColorStop(clamp(s + 0.2), '#a87a26');
  gr.addColorStop(1, '#5d3f12');
  return gr;
}
function gline(g, draw, w, sheen = 0.5) {       // engraved underline, gold line, hairline highlight
  g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
  g.strokeStyle = '#0a0705'; g.lineWidth = w + 1.6; g.beginPath(); draw(); g.stroke();
  g.strokeStyle = goldGrad(g, 0, 0, W, H, sheen); g.lineWidth = w; g.beginPath(); draw(); g.stroke();
  g.strokeStyle = 'rgba(255,246,216,0.55)'; g.lineWidth = Math.max(0.6, w * 0.25); g.beginPath(); draw(); g.stroke();
  g.restore();
}
const deco = {
  id: 'art-deco', name: 'Art Deco', hit: 1.80, sound: 'sound/art-deco-v01.mp3', font: 'Limelight',
  draw(g, t, brand) {
    const cx = W / 2, cy = H / 2 + 20, HIT = this.hit;
    g.fillStyle = '#15100b'; g.fillRect(0, 0, W, H);
    const em = g.createRadialGradient(cx, H * 1.1, 50, cx, H * 1.1, H);
    em.addColorStop(0, 'rgba(18,60,48,0.55)'); em.addColorStop(1, 'rgba(18,60,48,0)');
    g.fillStyle = em; g.fillRect(0, 0, W, H);
    // the clunk: the axis switches on at once, then draws out from the centre
    const axis = tw(t, 0.02, 0.8, 'power2.out');
    if (t > 0.02) gline(g, () => { g.moveTo(cx, cy - 470 * axis); g.lineTo(cx, cy + 470 * axis); }, 3, 0.3 + 0.4 * axis);
    // sunburst fans open behind, slowly, in the quiet before the swell
    const fan = tw(t, 0.5, 1.8, 'power2.inOut');
    g.save(); g.translate(cx, cy);
    for (let i = 0; i < 36; i++) {
      const a = -Math.PI / 2 + (i - 17.5) / 36 * Math.PI * 2 * fan + 0.02 * Math.sin(t * 0.6);
      g.rotate(0); g.beginPath(); g.moveTo(0, 0);
      g.lineTo(Math.cos(a - 0.03) * 1400, Math.sin(a - 0.03) * 1400); g.lineTo(Math.cos(a + 0.03) * 1400, Math.sin(a + 0.03) * 1400);
      g.closePath(); g.fillStyle = i % 2 ? 'rgba(201,152,58,0.10)' : 'rgba(201,152,58,0.04)'; g.fill();
    }
    g.restore();
    // stepped arch (ziggurat frame) draws in along its length
    const arch = tw(t, 0.3, 1.4, 'power2.inOut');
    const steps = [[400, 380], [360, 430], [320, 470]];
    steps.forEach(([hw, hh], k) => {
      const u = clamp(arch * 1.3 - k * 0.15);
      if (u <= 0) return;
      gline(g, () => {
        const pts = [[cx - hw, cy + 330], [cx - hw, cy - hh + 60], [cx - hw + 40, cy - hh + 60], [cx - hw + 40, cy - hh], [cx + hw - 40, cy - hh], [cx + hw - 40, cy - hh + 60], [cx + hw, cy - hh + 60], [cx + hw, cy + 330]];
        let total = 0; const seg = [];
        for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); total += d; }
        let left = total * u; g.moveTo(...pts[0]);
        for (let i = 1; i < pts.length && left > 0; i++) {
          const f = Math.min(1, left / seg[i - 1]);
          g.lineTo(lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)); left -= seg[i - 1];
        }
      }, k === 2 ? 4 : 2.2, 0.5);
    });
    // brand behind the doors, gold with a sweeping sheen
    const sheen = -0.3 + 1.6 * tw(t, HIT + 0.3, 2.2, 'power1.inOut');
    const px = fitFont(g, brand.toUpperCase(), 'Limelight', 400, 560, 190);
    g.save(); g.font = `400 ${px}px Limelight`; g.textAlign = 'center'; g.textBaseline = 'middle';
    const sc = lerp(0.92, 1.0, tw(t, HIT, 1.2, 'power2.out'));
    g.translate(cx, cy - 20); g.scale(sc, sc);
    g.fillStyle = '#0a0705'; g.fillText(brand.toUpperCase(), 3, 4);
    g.fillStyle = goldGrad(g, -300, -80, 300, 80, sheen); g.fillText(brand.toUpperCase(), 0, 0);
    g.restore();
    // doors split from the centre seam on the swell
    const open = tw(t, HIT, 0.9, 'power2.inOut');
    for (const side of [-1, 1]) {
      const dx = side * 300 * open;
      g.save(); g.beginPath(); g.rect(cx - 300, cy - 470, 600, 800); g.clip();
      const x0 = side < 0 ? cx - 300 + dx : cx + dx;
      const lac = g.createLinearGradient(x0, 0, x0 + 300, 0);
      lac.addColorStop(0, side < 0 ? '#2a2018' : '#1b140e'); lac.addColorStop(1, side < 0 ? '#1b140e' : '#2a2018');
      g.fillStyle = lac; g.fillRect(x0, cy - 470, 300, 800);
      for (let k = 0; k < 9; k++) {
        const y = cy - 380 + k * 80;
        gline(g, () => { g.moveTo(x0 + 40, y + 30); g.lineTo(x0 + 150, y); g.lineTo(x0 + 260, y + 30); }, 1.6, 0.5);
      }
      g.restore();
    }
    // bulb marquee: bulbs switch on one by one round the arch on the swell
    const n = 30, lit = clamp((t - HIT) / 1.2) * n;
    for (let i = 0; i < n; i++) {
      const f = i / (n - 1), x = cx - 330 + 660 * f, y = cy - 440 + 14 * Math.sin(f * Math.PI * 8);
      const on = i < lit ? 1 : 0.12;
      g.fillStyle = `rgba(255,${200 + 40 * on},${120 + 90 * on},${0.25 + 0.75 * on})`;
      g.beginPath(); g.arc(x, y, 5, 0, Math.PI * 2); g.fill();
      if (on > 0.5) { g.fillStyle = 'rgba(255,220,150,0.18)'; g.beginPath(); g.arc(x, y, 16, 0, Math.PI * 2); g.fill(); }
    }
    // a four-point sparkle on the last letter once the sheen has passed
    const sp = Math.max(0, 1 - Math.abs(t - (HIT + 1.9)) / 0.35);
    if (sp > 0) {
      g.save(); g.translate(cx + 230, cy - 70); g.rotate(t); g.fillStyle = `rgba(255,248,220,${sp})`;
      g.beginPath(); for (let k = 0; k < 8; k++) { const r = k % 2 ? 6 : 46 * sp; const a = k * Math.PI / 4; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.fill(); g.restore();
    }
    vignette(g, W, H, 0.35);
  },
};

// ------------------------------------------------------------------ 2. SWISS MOTION (grid, black, one signal colour)
const swiss = {
  id: 'swiss-motion', name: 'Swiss', hit: 1.40, sound: 'sound/swiss-motion-v02.mp3', font: 'Inter Tight',
  draw(g, t, brand) {
    const HIT = this.hit, M = 96, G = 24, col = (W - 2 * M - 11 * G) / 12, X = i => M + i * (col + G);
    g.fillStyle = '#F2F0EA'; g.fillRect(0, 0, W, H);
    // the grid draws in during the whoosh (columns left to right)
    const gr = tw(t, 0.0, 0.9, 'power2.out');
    g.fillStyle = 'rgba(20,20,20,0.07)';
    for (let i = 0; i < 12; i++) if (i / 12 < gr) g.fillRect(X(i), 0, col, H * clamp(gr * 12 - i));
    g.strokeStyle = 'rgba(20,20,20,0.12)'; g.lineWidth = 1;
    for (let y = 72; y < H; y += 72) { g.beginPath(); g.moveTo(M, y); g.lineTo(M + (W - 2 * M) * gr, y); g.stroke(); }
    // black bars snap into the grid on the beat (no easing in flight: snap, then hold)
    const bars = [[0.25, 0, 7, 3], [0.5, 0, 4, 10], [0.75, 0, 12, 13], [1.0, 8, 12, 2]];
    for (const [at, c0, c1, row] of bars) {
      if (t < at) continue;
      const u = tw(t, at, 0.12, 'power4.out');
      g.fillStyle = '#141414';
      g.fillRect(X(c0) - 1, 72 * row, (X(c1 - 1) + col - X(c0) + 2) * u, 14);
    }
    // giant light-grey numeral behind, tiny technical notes in the margins
    g.fillStyle = '#E6E3DA';
    g.font = '800 640px "Inter Tight"'; g.textBaseline = 'alphabetic'; g.textAlign = 'right';
    if (t > 0.5) g.fillText('01', X(11) + col, 72 * 13);
    g.textAlign = 'left'; g.fillStyle = '#141414'; g.font = '500 18px "Inter Tight"';
    if (t > 0.9) {
      g.fillText(`${brand.length} CHARACTERS`, X(0), 72 * 14 - 10);
      g.fillText('INTER TIGHT 800 / SIGNAL E30613', X(4), 72 * 14 - 10);
      g.fillText(`GRID 12 × ${col.toFixed(0)}`, X(8), 72 * 14 - 10);
    }
    // the hit: brand snaps in whole, huge and flush left; the red square is the one exception
    if (t >= HIT) {
      const px = fitFont(g, brand, '"Inter Tight"', 800, X(9) - X(0), 300);
      g.font = `800 ${px}px "Inter Tight"`; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
      g.fillStyle = '#141414'; g.fillText(brand, X(0) - px * 0.05, 72 * 9);
      const sq = 72 * 3, rot = tw(t, HIT + 1.0, 0.35, 'power4.inOut') * Math.PI / 2;
      g.save(); g.translate(X(10), 72 * 4); g.rotate(rot); g.fillStyle = '#E30613'; g.fillRect(0, 0, sq, sq); g.restore();
      g.fillStyle = '#141414'; g.fillRect(X(0), 72 * 9 + 30, (X(5) - X(0)) * tw(t, HIT + 0.2, 0.25, 'power4.out'), 8);
    }
  },
};

// ------------------------------------------------------------------ 3. KINETIC CONSTRUCT (our Bauhaus pack, T5)
const kinetic = {
  id: 'kinetic-construct', name: 'Kinetic Construct', hit: 2.00, sound: 'sound/kinetic-construct-v01.mp3', font: 'Jost',
  draw(g, t, brand) {
    const HIT = this.hit, C = { ground: '#f7efdf', red: '#ea4035', blue: '#2353a7', yellow: '#fdc00f', ink: '#161516' };
    g.drawImage(paper(W, H, { color: C.ground, mottle: 1.2, fibres: 300, seed: 5 }), 0, 0);
    g.strokeStyle = 'rgba(22,21,22,0.10)'; g.lineWidth = 1;
    for (let x = 160; x < W; x += 160) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
    for (let y = 135; y < H; y += 135) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    // registration marks and micro captions
    for (const [x, y] of [[80, 80], [W - 80, H - 80]]) {
      g.strokeStyle = C.ink; g.lineWidth = 1.5; g.beginPath(); g.arc(x, y, 14, 0, Math.PI * 2); g.moveTo(x - 24, y); g.lineTo(x + 24, y); g.moveTo(x, y - 24); g.lineTo(x, y + 24); g.stroke();
    }
    g.fillStyle = C.ink; g.font = '500 16px Jost'; g.textAlign = 'left';
    g.fillText('KONSTRUKTION 01 — 120 BPM', 120, H - 74);
    // one shape lands per beat (0.5 s), pivoting about a corner, no overshoot (measured: entrances 0.23 s)
    const beat = 0.5, land = (k, at) => tw(t, at, 0.23, 'power3.out');
    const cx = 1240, cy = 470;
    const shapes = [
      (u) => { g.save(); g.translate(cx + 160, cy - 40); g.rotate((1 - u) * -Math.PI / 2); g.fillStyle = C.yellow; g.beginPath(); g.arc(0, 0, 250 * (0.4 + 0.6 * u), 0, Math.PI * 2); g.fill(); g.restore(); },
      (u) => { g.save(); g.translate(cx - 250, cy + 270); g.rotate((1 - u) * Math.PI / 2); g.fillStyle = C.blue; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 330, -Math.PI / 2, 0); g.closePath(); g.fill(); g.restore(); },
      (u) => { g.save(); g.translate(cx + 420, cy + 270); g.rotate((1 - u) * -Math.PI / 2); g.fillStyle = C.red; g.beginPath(); g.moveTo(0, 0); g.lineTo(-300, 0); g.lineTo(0, -300); g.closePath(); g.fill(); g.restore(); },
      (u) => { g.save(); g.translate(cx - 230, cy + 300); g.fillStyle = C.ink; g.fillRect(0, 0, 650 * u, 40); g.restore(); },
    ];
    shapes.forEach((fn, k) => { const at = k * beat + 0.02; if (t >= at) fn(land(k, at)); });
    // the late quarter-circle turns on beats after the lock
    if (t > HIT + 1.0) {
      const r = Math.floor((t - HIT - 1.0) / 1.0) + tw((t - HIT - 1.0) % 1.0, 0, 0.23, 'power3.out');
      g.save(); g.translate(cx + 160, cy - 40); g.rotate(r * Math.PI / 2); g.fillStyle = C.ink; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 90, 0, Math.PI / 2); g.closePath(); g.fill(); g.restore();
    }
    // brand: a heavy geometric block, letters lock on sixteenths from the lift
    const B = brand.toUpperCase();
    const px = fitFont(g, B, 'Jost', 800, 720, 200);
    g.font = `800 ${px}px Jost`; g.textBaseline = 'alphabetic'; g.textAlign = 'left';
    let x = 160; const y = 820;
    for (let i = 0; i < B.length; i++) {
      const at = HIT + i * 0.125, w = g.measureText(B[i]).width;
      if (t >= at) {
        const u = tw(t, at, 0.12, 'power3.out');
        g.save(); g.translate(x, y); g.rotate((1 - u) * -Math.PI / 2 * (i % 2 ? 1 : -1) * 0.25); g.fillStyle = C.ink; g.fillText(B[i], 0, 0); g.restore();
      }
      x += w;
    }
    if (t > HIT) { g.fillStyle = C.red; g.fillRect(160, y + 26, Math.min(x - 160, 760) * tw(t, HIT + B.length * 0.125, 0.25, 'power3.out'), 16); }
    grain(g, 3, Math.floor(t * 12), { ground: C.ground });
  },
};

// ------------------------------------------------------------------ 4. SPY TITLES (cut paper, flat inks, brass stabs)
const cutCache = new Map();
function cutPoly(key, pts, amp = 1.8) {                 // scissor edge cut once in local space and cached
  if (cutCache.has(key)) return cutCache.get(key);
  const r = rng(key.length * 97 + key.charCodeAt(0)); const out = [];
  for (let i = 0; i < pts.length; i++) {
    const [x0, y0] = pts[i], [x1, y1] = pts[(i + 1) % pts.length], L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.round(L / 10));
    const nx = -(y1 - y0) / L, ny = (x1 - x0) / L;
    for (let k = 0; k < n; k++) { const f = k / n, d = (r() - 0.5) * 2 * amp + (r() < 0.03 ? -2 : 0); out.push([lerp(x0, x1, f) + nx * d, lerp(y0, y1, f) + ny * d]); }
  }
  cutCache.set(key, out); return out;
}
function paperPiece(g, key, pts, color, dx = 0, dy = 0, rot = 0, ox = 0, oy = 0) {
  const p = cutPoly(key, pts);
  g.save(); g.translate(dx + ox, dy + oy); g.rotate(rot); g.translate(-ox, -oy);
  g.shadowColor = 'rgba(0,0,0,0.3)'; g.shadowBlur = 5; g.shadowOffsetX = 3; g.shadowOffsetY = 4;
  g.beginPath(); p.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fillStyle = color; g.fill();
  g.restore();
}
const spy = {
  id: 'spy-titles', name: 'Spy Titles', hit: 3.03, sound: 'sound/spy-titles-v01.mp3', font: 'League Gothic',
  stabs: [0.33, 1.25, 2.10],
  draw(g, t, brand) {
    const HIT = this.hit, C = { ground: '#f07a28', ink: '#1c1a1a', cream: '#efe4c9', blue: '#2a46b8', yellow: '#f0d23a' };
    g.drawImage(paper(W, H, { color: C.ground, mottle: 2.2, fibres: 500, seed: 9 }), 0, 0);
    // each brass stab cuts the picture: a new paper bar slaps in, held, shoved by the next
    const bars = [
      { at: this.stabs[0], pts: [[0, 0], [900, 0], [820, 300], [0, 300]], c: C.ink, from: [-950, 0] },
      { at: this.stabs[1], pts: [[1100, 680], [1920, 680], [1920, 1080], [1000, 1080]], c: C.blue, from: [950, 0] },
      { at: this.stabs[2], pts: [[700, 260], [1300, 220], [1340, 820], [660, 860]], c: C.cream, from: [0, -1100] },
    ];
    bars.forEach((b, i) => {
      if (t < b.at - 0.02) return;
      const u = tw(t, b.at - 0.02, 0.14, 'power4.out');
      paperPiece(g, 'bar' + i, b.pts, b.c, b.from[0] * (1 - u), b.from[1] * (1 - u), 0.02 * (i - 1));
    });
    // a keyhole iris on the cream sheet, cut paper, before the reveal
    if (t > this.stabs[2] + 0.1 && t < HIT) {
      const u = tw(t, this.stabs[2] + 0.1, 0.5, 'power2.out');
      g.save(); g.translate(1000, 520); g.scale(u, u);
      paperPiece(g, 'key', [[-70, -120], [70, -120], [90, 0], [40, 40], [60, 200], [-60, 200], [-40, 40], [-90, 0]], C.ink);
      g.restore();
    }
    // the big stab: the brand slams in as re-cut letters on the cream sheet, the sheet jolts
    if (t >= HIT) {
      const B = brand.toUpperCase(), jolt = Math.exp(-(t - HIT) * 10) * 14;
      const px = fitFont(g, B, '"League Gothic"', 400, 600, 420);
      g.font = `400 ${px}px "League Gothic"`; g.textBaseline = 'alphabetic'; g.textAlign = 'left';
      let total = 0; for (const ch of B) total += g.measureText(ch).width * 1.04;
      let x = 1000 - total / 2; const y = 540 + px * 0.36 + jolt;
      for (let i = 0; i < B.length; i++) {
        const r = rng(i * 31 + B.charCodeAt(i)), w = g.measureText(B[i]).width;
        const at = HIT + i * 0.035, u = tw(t, at, 0.08, 'power4.out');
        if (t >= at) {
          g.save(); g.translate(x + w / 2, y + (r() - 0.5) * 3 - 60 * (1 - u)); g.rotate((r() - 0.5) * 0.028);
          g.shadowColor = 'rgba(0,0,0,0.3)'; g.shadowBlur = 5; g.shadowOffsetX = 3; g.shadowOffsetY = 4;
          g.fillStyle = i === 0 ? C.blue : C.ink; g.fillText(B[i], -w / 2, 0); g.restore();
        }
        x += w * 1.04;
      }
      // a yellow tag slides under on the tail
      const u2 = tw(t, HIT + 0.45, 0.25, 'power3.out');
      paperPiece(g, 'tag', [[0, 0], [380, 0], [380, 70], [0, 70]], C.yellow, 1000 - 190 + (1 - u2) * -500, y + 40);
      g.fillStyle = C.ink; g.font = '400 52px "League Gothic"'; g.textAlign = 'center';
      if (u2 > 0.9) g.fillText('PRESENTS', 1000, y + 92);
    }
    grain(g, 4, Math.floor(t * 12), { ground: C.ground });
  },
};

// ------------------------------------------------------------------ 5. RISOGRAPH (plates, overprint, misregistration)
const dotTiles = new Map();
function halftone(g, color, density, angle, period = 7) {
  const key = `${color}:${density}:${angle}`;
  if (!dotTiles.has(key)) {
    const c = document.createElement('canvas'); c.width = c.height = period * 2; const q = c.getContext('2d');
    q.fillStyle = color; const r = period * Math.sqrt(density / Math.PI) * 1.05;
    for (const [x, y] of [[period / 2, period / 2], [period * 1.5, period * 1.5], [period * 1.5, period / 2], [period / 2, period * 1.5]]) { q.beginPath(); q.arc(x, y, r, 0, Math.PI * 2); q.fill(); }
    const p = g.createPattern(c, 'repeat'); p.setTransform(new DOMMatrix().rotate(angle)); dotTiles.set(key, p);
  }
  return dotTiles.get(key);
}
const riso = {
  id: 'risograph', name: 'Risograph', hit: 3.20, sound: 'sound/risograph-v01.mp3', font: 'Bricolage Grotesque',
  draw(g, t, brand) {
    const HIT = this.hit, INK = { pink: '#FF48B0', blue: '#3D5588', yellow: '#FFE800' };
    g.drawImage(paper(W, H, { color: '#F4EEE2', mottle: 1.6, fibres: 600, seed: 3 }), 0, 0);
    const plate = (key, offx, offy, fn) => {          // each plate multiplies onto paper, slightly off register
      const c = plate.c || (plate.c = document.createElement('canvas')); c.width = W; c.height = H;
      const q = c.getContext('2d'); q.clearRect(0, 0, W, H); fn(q);
      g.save(); g.globalCompositeOperation = 'multiply'; g.drawImage(c, offx, offy); g.restore();
    };
    const roll = (at) => clamp((t - at) / 0.45);         // roller sweep: a plate prints top to bottom
    // yellow plate: a big sun disc in a 40% tint, then solid
    if (t > 0.4) plate('y', 2, -1, q => {
      q.save(); q.beginPath(); q.rect(0, 0, W, H * roll(0.4)); q.clip();
      q.fillStyle = halftone(q, INK.yellow, 0.45, 15); q.beginPath(); q.arc(1350, 430, 330, 0, Math.PI * 2); q.fill();
      q.fillStyle = INK.yellow; q.beginPath(); q.arc(1350, 430, 210, 0, Math.PI * 2); q.fill();
      q.restore();
    });
    // blue plate: a flat field and stepped bands for distance
    if (t > 1.85) plate('b', -3, 2, q => {
      q.save(); q.beginPath(); q.rect(0, 0, W, H * roll(1.85)); q.clip();
      q.fillStyle = INK.blue; q.fillRect(0, 700, W, 380);
      [0.2, 0.4, 0.6].forEach((d, i) => { q.fillStyle = halftone(q, INK.blue, d, 75); q.fillRect(0, 560 + i * 46, W, 46); });
      q.restore();
    });
    // pink plate with the brand: the stamp; the register shakes and settles
    if (t >= HIT) {
      const s = Math.exp(-(t - HIT) * 7), jx = 9 * s * Math.sin((t - HIT) * 60), jy = 6 * s * Math.cos((t - HIT) * 47);
      plate('p', 4 + jx, 3 + jy, q => {
        const B = brand.toUpperCase();
        const px = fitFont(q, B, '"Bricolage Grotesque"', 800, 780, 300);
        q.font = `800 ${px}px "Bricolage Grotesque"`; q.textAlign = 'left'; q.textBaseline = 'alphabetic';
        q.fillStyle = INK.pink; q.fillText(B, 150, 520);
        q.fillStyle = halftone(q, INK.pink, 0.35, 45); q.fillRect(150, 548, 700, 26);
      });
      // small paper knockout label printed in blue on the pink
      g.save(); g.fillStyle = '#F4EEE2'; g.font = '700 34px "Bricolage Grotesque"'; g.textAlign = 'left'; g.globalAlpha = tw(t, HIT + 0.4, 0.2, 'power2.out');
      g.fillText('PRINTED IN THREE PASSES · ED. 1/1', 150, 960); g.restore();
    }
    // pinholes and feed streaks over everything printed
    g.save(); g.globalAlpha = 0.06; g.fillStyle = '#F4EEE2';
    const r = rng(Math.floor(t * 12) * 7 + 1);
    for (let i = 0; i < 220; i++) { g.beginPath(); g.arc(r() * W, r() * H, r() * 1.8 + 0.4, 0, Math.PI * 2); g.fill(); }
    g.restore();
    grain(g, 3, Math.floor(t * 12), { ground: '#F4EEE2' });
  },
};

// ------------------------------------------------------------------ 6. HOLOGRAM HUD (wireframe of light, scanned)
const holo = {
  id: 'hologram-hud', name: 'Hologram', hit: 2.61, sound: 'sound/hologram-hud-v02-eq.mp3', font: 'Orbitron',
  draw(g, t, brand) {
    const HIT = this.hit, cx = W / 2, cy = 600, hue = '63,242,255';
    g.fillStyle = '#04080b'; g.fillRect(0, 0, W, H);
    const lift = g.createRadialGradient(cx, cy, 30, cx, cy, 700);
    lift.addColorStop(0, 'rgba(20,70,80,0.5)'); lift.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = lift; g.fillRect(0, 0, W, H);
    // background dot grid, slow parallax
    const on = tw(t, 0.0, 1.0, 'power2.out');
    g.fillStyle = `rgba(${hue},${0.18 * on})`;
    for (let y = 40; y < H; y += 48) for (let x = (t * 6) % 48; x < W; x += 48) g.fillRect(x, y, 2, 2);
    // projector pad in perspective, rotating slowly
    g.save(); g.translate(cx, cy + 240); g.scale(1, 0.22);
    for (const [r, a, dash] of [[420, 0.9, []], [360, 0.35, [12, 10]], [300, 0.6, []]]) {
      g.setLineDash(dash); g.lineDashOffset = -t * 40; g.strokeStyle = `rgba(${hue},${a * on})`; g.lineWidth = 2.5;
      g.beginPath(); g.arc(0, 0, r * (0.6 + 0.4 * on), 0, Math.PI * 2); g.stroke();
    }
    g.setLineDash([]);
    for (let k = 0; k < 60; k++) { const a = k / 60 * Math.PI * 2 + t * 0.2; g.strokeStyle = `rgba(${hue},${0.25 * on})`; g.beginPath(); g.moveTo(Math.cos(a) * 425, Math.sin(a) * 425); g.lineTo(Math.cos(a) * 445, Math.sin(a) * 445); g.stroke(); }
    g.restore();
    // charge: a beam of light rises from the pad and brightens until the impact, flickering with the chirps
    const charge = tw(t, 0.15, HIT - 0.15, 'power2.in') * (t < HIT + 0.6 ? 1 : Math.max(0, 1 - (t - HIT - 0.6) / 0.8));
    if (charge > 0) {
      const fl = 0.85 + 0.15 * Math.sin(t * 47) * Math.sin(t * 13);
      g.save(); g.globalCompositeOperation = 'lighter';
      const bg_ = g.createLinearGradient(0, cy + 240, 0, cy - 420);
      bg_.addColorStop(0, `rgba(${hue},${0.30 * charge * fl})`); bg_.addColorStop(1, `rgba(${hue},0)`);
      g.fillStyle = bg_; g.beginPath(); g.moveTo(cx - 300, cy + 240); g.lineTo(cx + 300, cy + 240); g.lineTo(cx + 120 + 380 * charge, cy - 420); g.lineTo(cx - 120 - 380 * charge, cy - 420); g.closePath(); g.fill();
      const dr = rng(Math.floor(t * 15));
      for (let k = 0; k < 40 * charge; k++) { g.fillStyle = `rgba(200,255,255,${0.5 * charge})`; g.fillRect(cx + (dr() - 0.5) * 560 * charge, cy + 240 - dr() * 640 * charge, 2, 2); }
      g.restore();
    }
    // the boom: a scan plane climbs and grows the brand as a depth-stacked wireframe
    const B = brand.toUpperCase();
    const px = fitFont(g, B, 'Orbitron', 800, 1300, 190);
    const scan = tw(t, HIT, 1.1, 'power2.out');
    const top = cy - px * 0.75, bottom = cy + px * 0.15, scanY = lerp(bottom + 40, top - 40, scan);
    const yaw = 0.12 * Math.sin((t - HIT) * 0.7);
    g.save(); g.globalCompositeOperation = 'lighter'; g.font = `800 ${px}px Orbitron`; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    g.beginPath(); g.rect(0, scanY, W, H); g.clip();
    for (let d = 5; d >= 0; d--) {
      const fog = 0.25 + 0.75 * (1 - d / 5);
      g.save(); g.translate(cx + d * 10 * Math.sin(yaw + 0.6), cy - d * 6); g.transform(1, 0, yaw * 0.4, 1, 0, 0);
      g.strokeStyle = `rgba(${hue},${0.55 * fog})`; g.lineWidth = d === 0 ? 2.2 : 1.3;
      if (d === 0) { g.shadowColor = `rgba(${hue},0.9)`; g.shadowBlur = 18; }
      g.strokeText(B, 0, 0); g.restore();
    }
    // after the build, faces ignite faintly behind the lines (interlaced)
    const ign = tw(t, HIT + 1.2, 0.8, 'power2.inOut');
    if (ign > 0) {
      g.save(); g.translate(cx, cy); g.transform(1, 0, yaw * 0.4, 1, 0, 0); g.fillStyle = `rgba(${hue},${0.12 * ign})`; g.fillText(B, 0, 0); g.restore();
      g.fillStyle = `rgba(0,0,0,${0.35 * ign})`; for (let y = 0; y < H; y += 4) g.fillRect(0, y + ((t * 30) | 0) % 4, W, 1);
    }
    g.restore();
    // hot scan front
    if (scan > 0 && scan < 1) {
      g.save(); g.globalCompositeOperation = 'lighter'; const sg = g.createLinearGradient(0, scanY - 30, 0, scanY + 30);
      sg.addColorStop(0, `rgba(${hue},0)`); sg.addColorStop(0.5, 'rgba(220,255,255,0.85)'); sg.addColorStop(1, `rgba(${hue},0)`);
      g.fillStyle = sg; g.fillRect(cx - 760, scanY - 30, 1520, 60); g.restore();
    }
    // HUD: brackets, rulers, plated status text
    g.strokeStyle = `rgba(${hue},${0.8 * on})`; g.lineWidth = 2;
    for (const [x, y, sx, sy] of [[60, 60, 1, 1], [W - 60, 60, -1, 1], [60, H - 60, 1, -1], [W - 60, H - 60, -1, -1]]) { g.beginPath(); g.moveTo(x, y + sy * 60); g.lineTo(x, y); g.lineTo(x + sx * 60, y); g.stroke(); }
    for (let k = 0; k < 40; k++) { const x = 200 + k * 38 - (t * 22) % 38; g.fillStyle = `rgba(${hue},${0.35 * on})`; g.fillRect(x, H - 120, 1, k % 5 ? 10 : 22); }
    const plateText = (x, y, txt) => { g.font = '400 22px "Share Tech Mono"'; const w = g.measureText(txt).width; g.fillStyle = 'rgba(2,10,12,0.75)'; g.fillRect(x - 12, y - 26, w + 24, 38); g.strokeStyle = `rgba(${hue},0.5)`; g.strokeRect(x - 12, y - 26, w + 24, 38); g.fillStyle = `rgba(${hue},0.95)`; g.textAlign = 'left'; g.fillText(txt, x, y); };
    if (t > 0.3) plateText(100, 120, `SUBJECT // ${B.slice(0, 18)}`);
    if (t > 0.6) plateText(W - 470, 120, t < HIT ? `CHARGE ${String(Math.round(100 * charge)).padStart(3, '0')}%  MODE: PRIME` : `SCAN ${String(Math.round(100 * scan)).padStart(3, '0')}%  MODE: BUILD`);
    if (t > HIT + 1.2) plateText(100, H - 160, `LOCK  ${B.length} GLYPHS  ·  SIGNAL NOMINAL`);
    vignette(g, W, H, 0.5);
  },
};

export const STYLES = [deco, swiss, kinetic, spy, riso, holo];
