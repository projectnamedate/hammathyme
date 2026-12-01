// OKLCH colours and hue-shifted ramps. Every material is a ramp of three: side in shade (cooler, toward violet),
// side, and top (warmer, toward yellow); saturation peaks in the middle. Built in OKLCH so lightness steps are even.

export function oklchToRgb(L: number, C: number, H: number): [number, number, number] {
  const h = (H * Math.PI) / 180, a = C * Math.cos(h), b = C * Math.sin(h);
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b, m_ = L - 0.1055613458 * a - 0.0638541728 * b, s_ = L - 0.0894841775 * a - 1.291485548 * b;
  const l = l_ ** 3, m = m_ ** 3, s = s_ ** 3;
  const lin = [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s];
  return lin.map((v) => {
    const c = Math.max(0, Math.min(1, v));
    return Math.round(255 * (c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055));
  }) as [number, number, number];
}
export const toHex = (c: readonly number[]) => '#' + c.map((v) => v.toString(16).padStart(2, '0')).join('');
export const ok = (L: number, C: number, H: number) => toHex(oklchToRgb(L, C, H));
export const okv = (L: number, C: number, H: number): [number, number, number] => oklchToRgb(L, C, H).map((v) => v / 255) as [number, number, number];

function towards(h: number, target: number, deg: number) {
  let d = ((target - h + 540) % 360) - 180;
  return h + Math.sign(d) * Math.min(Math.abs(d), deg);
}
// [shade, side, top]
export function ramp(L: number, C: number, H: number, spread = 1): string[] {
  return [
    ok(L - 0.13 * spread, C * 0.85, towards(H, 285, 18 * spread)),
    ok(L, C, H),
    ok(Math.min(0.97, L + 0.1 * spread), C * 0.9, towards(H, 95, 12 * spread)),
  ];
}
