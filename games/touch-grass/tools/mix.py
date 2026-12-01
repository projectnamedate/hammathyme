# /// script
# requires-python = ">=3.11"
# dependencies = ["numpy==2.3.4"]
# ///
"""Score a captured gameplay cut with the game's own sounds: music through the same phone filter the game uses
(head down = band-limited, look up = open), the stage's ambience, and every SFX on its event's frame.
    uv run tools/mix.py out/trailer/cut.json out/trailer/mix-vNN.wav
cut.json: {"segments": [{"seg": "plaza", "from": 2.0, "to": 9.0}, ...], "music": "music_run"}
"""
import json, os, sys, subprocess
import numpy as np
SR = 48000
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.join(HERE, '..')
LEV = json.load(open(os.path.join(ROOT, 'src', 'audio', 'levels.json')))
def load(name):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(ROOT, 'public', 'audio', name + '.mp3'), '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).copy()
EV = {'mute': lambda e: 'mute_small' if e.get('small') else 'mute', 'hit': 'hit', 'patch': 'patch', 'lookup': 'lookup', 'fomo': 'fomo',
      'clear': 'clear', 'lose': 'lose', 'win': 'win', 'bark': 'bark', 'dash': 'dash', 'tele': 'tele', 'feedhit': 'feedhit', 'wave': 'wave',
      'grace': 'grace', 'sprout': 'sprout', 'step': lambda e: 'step_grass' if e.get('grass') else 'step_stone', 'ping': lambda e: 'ping_' + (e.get('k') or 'ping'),
      'item': lambda e: 'item_' + (e.get('id') or 'dnd'), 'pick': 'ui_card', 'kneel': 'grace', 'swipe': 'dash'}
AMB = {'plaza': 'amb_city', 'park': 'amb_park', 'pond': 'amb_pond', 'meadow': 'amb_meadow', 'feed': 'amb_night'}
def lowpass(x, cut):  # one-pole, cutoff per sample block
    y = np.empty_like(x); z = np.zeros(2)
    for i in range(0, len(x), 256):
        a = 1 - np.exp(-2 * np.pi * cut[i] / SR); blk = x[i:i + 256]
        for j in range(len(blk)): z = z + a * (blk[j] - z); y[i + j] = z
    return y
cut = json.load(open(sys.argv[1])); out = sys.argv[2]
segs = cut['segments']; total = sum(s['to'] - s['from'] for s in segs); N = int(total * SR)
mix = np.zeros((N, 2)); bus_m = np.zeros((N, 2)); look = np.zeros(N); amb = np.zeros((N, 2))
cache = {}
t0 = 0.0
for sg in segs:
    meta = json.load(open(os.path.join(ROOT, 'out', 'capture', sg['seg'], 'events.json')))
    a, b = int(t0 * SR), int((t0 + sg['to'] - sg['from']) * SR)
    lk = np.array(meta['looks']); tt = np.arange(a, b) / SR - t0 + sg['from']
    look[a:b] = np.interp(tt, np.arange(len(lk)) / 30, lk) if sg.get('look') is None else sg['look']
    am = load(AMB[meta.get('theme', 'park')]) if meta.get('theme') else None
    if am is not None: L = b - a; amb[a:b] = np.tile(am, (L // len(am) + 1, 1))[:L]
    lastStep = -1
    for e in meta['events']:
        if not (sg['from'] <= e['t'] < sg['to']): continue
        f = EV.get(e['e']); name = f(e) if callable(f) else f
        if not name or name not in LEV: continue
        if e['e'] == 'step':
            if e['t'] - lastStep < 0.12: continue
            lastStep = e['t']
        if name not in cache: cache[name] = load(name)
        s = cache[name] * LEV[name] * (0.6 if e['e'] in ('step', 'sprout') else 1)
        pan = max(-1, min(1, (e.get('x') or 0) / 140)) * 0.5
        s = s * np.array([1 - max(0, pan), 1 + min(0, pan)])
        i = a + int((e['t'] - sg['from']) * SR); j = min(N, i + len(s))
        if i < N: mix[i:j] += s[: j - i]
    t0 += sg['to'] - sg['from']
# music per segment (the feed gets the boss cue), each track carrying on from where it left off, 60 ms fades at cuts
tracks, pos, mus, t0 = {}, {}, np.zeros((N, 2)), 0.0
for sg in segs:
    name = sg.get('music', cut['music'])
    if name not in tracks: tracks[name] = load(name); pos[name] = 0
    tr = tracks[name]; a, b = int(t0 * SR), int((t0 + sg['to'] - sg['from']) * SR); L = b - a
    idx = (pos[name] + np.arange(L)) % len(tr); chunk = tr[idx].copy(); pos[name] += L
    fd = int(0.06 * SR); chunk[:fd] *= np.linspace(0, 1, fd)[:, None]; chunk[-fd:] *= np.linspace(1, 0, fd)[:, None]
    mus[a:b] = chunk; t0 += sg['to'] - sg['from']
mus *= 0.55
mus = lowpass(mus, 2600 + look * 15000) * (0.55 + 0.45 * look)[:, None]
amb = lowpass(amb, 1400 + look * 17000) * (0.3 + 0.55 * look)[:, None]
y = mix + mus + amb
y *= 10 ** (-16 / 20) / (np.sqrt((y ** 2).mean()) + 1e-9)
peak = np.abs(y).max(); y = y if peak < 0.89 else np.tanh(y / 0.89) * 0.89
fi = int(0.5 * SR); y[:fi] *= np.linspace(0, 1, fi)[:, None]; y[-fi:] *= np.linspace(1, 0, fi)[:, None]
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-i', '-', out], input=y.astype(np.float32).tobytes(), check=True)
print(out, round(total, 2), 's')
