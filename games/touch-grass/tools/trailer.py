"""Cut the captured segments into a trailer: picks each gameplay segment's busiest window (patches, mutes, hits),
writes out/trailer/cut-vNN.json, encodes the picture, scores it with tools/mix.py and muxes. Never overwrites.
    python3 tools/trailer.py
"""
import json, os, subprocess
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
CAP = os.path.join(ROOT, 'out', 'capture'); OUT = os.path.join(ROOT, 'out', 'trailer'); os.makedirs(OUT, exist_ok=True)
# segment, seconds wanted (title opens, the feed closes)
PLAN = [('title', 3.0), ('plaza', 6.5), ('park', 6.5), ('pond', 6.0), ('meadow', 6.5), ('feed', 11.0)]
WEIGHT = {'kneel': 3, 'patch': 5, 'feedhit': 6, 'mute': 2, 'hit': 3, 'clear': 6, 'item': 2, 'bark': 1, 'win': 6}

def nxt(stem, ext):
    v = 1
    while os.path.exists(os.path.join(OUT, f'{stem}-v{v:02d}.{ext}')): v += 1
    return os.path.join(OUT, f'{stem}-v{v:02d}.{ext}'), v

segs = []
for name, want in PLAN:
    meta = json.load(open(os.path.join(CAP, name, 'events.json')))
    dur = meta['frames'] / 30
    if name == 'title': start = 0.6
    elif name == 'feed': start = max(0, dur - want)   # end on the tower coming down
    else:
        best, start = -1, 0.0
        for k in range(0, int((dur - want) * 10) + 1):
            a = k / 10; sc = sum(WEIGHT.get(e['e'], 0) for e in meta['events'] if a + 0.4 <= e['t'] < a + want - 0.3)
            if sc > best: best, start = sc, a
    segs.append({'seg': name, 'from': round(start, 2), 'to': round(min(dur, start + want), 2), **({'music': 'music_boss'} if name == 'feed' else {'music': 'music_title'} if name == 'title' else {})})
cut_path, v = nxt('cut', 'json')
json.dump({'segments': segs, 'music': 'music_run'}, open(cut_path, 'w'), indent=1)
print(cut_path, segs)

# picture: each window as an image sequence, joined with hard cuts
inputs, filt = [], []
for i, sg in enumerate(segs):
    f0 = int(round(sg['from'] * 30)); n = int(round((sg['to'] - sg['from']) * 30))
    inputs += ['-framerate', '30', '-start_number', str(f0), '-i', os.path.join(CAP, sg['seg'], 'f%05d.png')]
    filt.append(f'[{i}:v]trim=end_frame={n},setpts=PTS-STARTPTS,format=yuv420p[v{i}]')
filt.append(''.join(f'[v{i}]' for i in range(len(segs))) + f'concat=n={len(segs)}:v=1:a=0[out]')
pic = os.path.join(OUT, f'picture-v{v:02d}.mp4')
subprocess.run(['ffmpeg', '-v', 'error', '-y', *inputs, '-filter_complex', ';'.join(filt), '-map', '[out]', '-c:v', 'libx264', '-crf', '16', '-preset', 'slow', '-pix_fmt', 'yuv420p', pic], check=True)
mix = os.path.join(OUT, f'mix-v{v:02d}.wav')
subprocess.run(['uv', 'run', '-q', os.path.join(ROOT, 'tools', 'mix.py'), cut_path, mix], check=True)
final = os.path.join(OUT, f'touch-grass-trailer-v{v:02d}.mp4')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', pic, '-i', mix, '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k',
                '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-shortest', '-movflags', '+faststart', final], check=True)
print(final)
