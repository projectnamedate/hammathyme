# /// script
# requires-python = ">=3.11"
# dependencies = ["numpy==2.3.4"]
# ///
"""Measure and prepare the generated sounds for the game. Code only cuts, fades, levels and loops them.

    uv run tools/audio_proc.py measure            # numbers per take
    uv run tools/audio_proc.py build              # write public/audio/<name>.mp3 from the chosen takes
Chosen takes: out/audio-src/<name>-vNN.mp3, the highest NN unless PICK below says otherwise.
"""
import json, os, subprocess, sys, glob, re
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, '..', 'out', 'audio-src')
DST = os.path.join(HERE, '..', 'public', 'audio')
SR = 44100
PICK: dict[str, str] = {'mute': 'mute_small-v01.mp3'}

def decode(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32).reshape(-1, 2).copy()

def encode(x, path, kbps=128):
    p = subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-i', '-', '-c:a', 'libmp3lame', '-b:a', f'{kbps}k', path], input=x.astype(np.float32).tobytes())
    assert p.returncode == 0

def env(x, win=0.01):
    m = np.abs(x).max(axis=1); n = int(SR * win)
    k = len(m) // n
    return m[:k * n].reshape(k, n).max(axis=1)

def stats(x):
    e = env(x); peak = float(np.abs(x).max()) + 1e-9
    on = int(np.argmax(e > peak * 0.12)) * 0.01
    last = (len(e) - int(np.argmax(e[::-1] > peak * 0.03))) * 0.01
    mono = x.mean(axis=1); spec = np.abs(np.fft.rfft(mono * np.hanning(len(mono)))) ** 2; f = np.fft.rfftfreq(len(mono), 1 / SR)
    low = spec[f < 120].sum() / spec.sum(); cent = float((spec * f).sum() / spec.sum())
    rms = float(np.sqrt((mono ** 2).mean()))
    return {'dur': round(len(x) / SR, 2), 'peak_db': round(20 * np.log10(peak), 1), 'rms_db': round(20 * np.log10(rms + 1e-9), 1), 'onset': round(on, 2), 'tail': round(last, 2),
            'low120': round(float(low), 2), 'centroid': int(cent)}

def takes():
    out = {}
    for p in sorted(glob.glob(os.path.join(SRC, '*-v[0-9][0-9].mp3'))):
        name = re.sub(r'-v\d\d\.mp3$', '', os.path.basename(p))
        out.setdefault(name, []).append(p)
    return out

MUSIC = {'music_run': 'music_run-a-v01.mp3', 'music_boss': 'music_boss-a-v01.mp3', 'music_title': 'music_title-b-v01.mp3'}

def music(report):
    for name, f in MUSIC.items():
        x = decode(os.path.join(SRC, f))
        e = env(x); peak = np.abs(x).max()
        end = (len(e) - int(np.argmax(e[::-1] > peak * 0.02))) * int(0.01 * SR)
        x = x[:end]
        # lift the top a little: v6-wild rolls off early
        Y = np.fft.rfft(x, axis=0); fr = np.fft.rfftfreq(len(x), 1 / SR)[:, None]
        Y *= 1 + 0.4 * np.clip((fr - 6000) / 4000, 0, 1); x = np.fft.irfft(Y, n=len(x), axis=0)
        L = int(2.5 * SR); body = x[: len(x) - L].copy(); tail = x[len(x) - L:]
        t = np.linspace(0, 1, L)[:, None]
        body[:L] = body[:L] * np.sin(t * np.pi / 2) + tail * np.cos(t * np.pi / 2)
        rms = np.sqrt((body ** 2).mean()); body *= (10 ** (-17 / 20)) / (rms + 1e-9)
        body = np.clip(body, -0.92, 0.92)
        encode(body, os.path.join(DST, name + '.mp3'), 128)
        report[name] = {'from': f, **stats(body)}

def build():
    os.makedirs(DST, exist_ok=True)
    report = {}
    music(report)
    for name, ps in takes().items():
        if name.startswith('music_'): continue
        p = os.path.join(SRC, PICK[name]) if name in PICK else ps[-1]
        x = decode(p)
        if name.startswith('amb_'):
            # a seamless loop: overlap the last 2 s onto the start with an equal-power crossfade
            L = int(2.0 * SR); body = x[: len(x) - L].copy(); tail = x[len(x) - L:]
            t = np.linspace(0, 1, L)[:, None]
            body[:L] = body[:L] * np.sin(t * np.pi / 2) + tail * np.cos(t * np.pi / 2)
            rms = np.sqrt((body ** 2).mean()); body *= (10 ** (-26 / 20)) / (rms + 1e-9)
            body = np.clip(body, -0.89, 0.89); y = body
        else:
            st = stats(x)
            a = max(0, int((st['onset'] - 0.015) * SR)); b = min(len(x), int((st['tail'] + 0.08) * SR))
            y = x[a:b].copy()
            if name in ('lose', 'win', 'clear', 'wave', 'feedhit'): y = x[a:].copy()
            # high-pass the rumble a phone can't play anyway (generated impacts sit mostly under 120 Hz)
            Y = np.fft.rfft(y, axis=0); f = np.fft.rfftfreq(len(y), 1 / SR)[:, None]; Y *= np.clip((f - 40) / 60, 0, 1); y = np.fft.irfft(Y, n=len(y), axis=0)
            y *= 10 ** (-3 / 20) / (np.abs(y).max() + 1e-9)
            fi, fo = int(0.004 * SR), int(min(0.06, len(y) / SR / 4) * SR)
            y[:fi] *= np.linspace(0, 1, fi)[:, None]; y[-fo:] *= np.linspace(1, 0, fo)[:, None]
        out = os.path.join(DST, name + '.mp3')
        encode(y, out, 96 if name.startswith('amb_') else 128)
        report[name] = {'from': os.path.basename(p), **stats(y)}
    json.dump(report, open(os.path.join(SRC, 'built.json'), 'w'), indent=1)
    for k, v in report.items(): print(f"{k:14s} {v}")

if __name__ == '__main__':
    if sys.argv[1] == 'measure':
        for name, ps in takes().items():
            for p in ps: print(f"{os.path.basename(p):22s}", stats(decode(p)))
    else: build()
