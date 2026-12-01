// The result card: a 1080 x 1350 image of your run, shared through the phone's share sheet or downloaded.
import type { State } from '../sim/sim.ts';
import { STAGES, ITEMS } from '../sim/content.ts';
import { icon } from './icons.ts';

async function svgToImg(svg: string): Promise<HTMLImageElement> {
  const img = new Image();
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '));
  await img.decode();
  return img;
}

export async function drawCard(s: State): Promise<HTMLCanvasElement> {
  const R = s.run, won = R.phase === 'won';
  await document.fonts.load('700 80px "Pixelify Sans"');
  const W = 1080, H = 1350, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const c = cv.getContext('2d')!;
  c.imageSmoothingEnabled = false;
  c.fillStyle = '#183524'; c.fillRect(0, 0, W, H);
  c.fillStyle = '#2e5e3e'; c.fillRect(36, 36, W - 72, H - 72);
  // a grass strip along the bottom, the touched patches in green, the rest grey
  const tuft = await svgToImg(icon('grass', 1)), tuftOff = await svgToImg(icon('grass', 1).replace(/#6fbf3f|#3d7f34|#9a6a43|#5c3d27/g, '#4b6b55'));
  for (let i = 0; i < 12; i++) c.drawImage(i < Math.min(12, R.touchedTotal) ? tuft : tuftOff, 72 + i * 80, H - 210, 72, 72);
  // the run itself, framed like a photo pinned to the sign
  const shot = (window as unknown as { __snap?: HTMLCanvasElement }).__snap;
  if (shot && shot.width) {
    const fw = 440, fh = 330, fx = W - fw - 76, fy = 470;
    const sw = Math.min(shot.width, shot.height * fw / fh), sh = sw * fh / fw;
    c.fillStyle = '#f1ead2'; c.fillRect(fx - 12, fy - 12, fw + 24, fh + 24);
    c.drawImage(shot, (shot.width - sw) / 2, (shot.height - sh) / 2, sw, sh, fx, fy, fw, fh);
  }
  c.fillStyle = '#f1ead2'; c.font = '700 132px "Pixelify Sans"'; c.textBaseline = 'top';
  c.fillText('touch', 80, 90); c.fillStyle = '#9bd35a'; c.fillText('grass', 80, 210);
  c.fillStyle = '#f1ead2'; c.font = '500 44px "Pixelify Sans"';
  c.fillText(won ? `day ${R.day}: the whole day outside` : `got as far as ${STAGES[s.st.i].title}`, 84, 380);
  c.fillStyle = '#f2c75c'; c.font = '700 ' + (String(Math.round(R.minutes)).length > 3 ? 190 : 240) + 'px "Pixelify Sans"';
  c.fillText(String(Math.round(R.minutes)), 76, 470);
  c.fillStyle = '#f1ead2'; c.font = '500 50px "Pixelify Sans"'; c.fillText('minutes outside', 86, 740);
  c.font = '500 40px "Pixelify Sans"';
  const rows = [`grass touched: ${R.touchedTotal}`, `notifications muted: ${R.muted}`, `looked up for ${Math.round(R.lookTime)} s`];
  rows.forEach((t, i) => c.fillText(t, 86, 840 + i * 58));
  let x = 86;
  for (const id of R.items.slice(0, 9)) { if (!ITEMS.find((i) => i.id === id)) continue; c.drawImage(await svgToImg(icon(id, 1)), x, 1030, 60, 60); x += 74; }
  c.fillStyle = 'rgba(241,234,210,.7)'; c.font = '500 34px "Pixelify Sans"';
  c.fillText(R.daily ? 'today’s park  •  hammer.ad' : 'hammer.ad', 86, H - 118);
  return cv;
}

export async function shareCard(s: State) {
  const cv = await drawCard(s);
  const blob: Blob | null = await new Promise((res) => cv.toBlob(res, 'image/png'));
  if (!blob) return;
  const file = new File([blob], 'touch-grass.png', { type: 'image/png' });
  const nav = navigator as Navigator & { canShare?: (d: ShareData) => boolean };
  if (nav.canShare && nav.canShare({ files: [file] })) {
    try { await nav.share({ files: [file], title: 'touch grass', text: `${Math.round(s.run.minutes)} minutes outside` }); return; } catch { /* closed the sheet: fall through to a download */ }
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'touch-grass.png'; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
