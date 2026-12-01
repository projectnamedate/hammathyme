"""Suno v6-wild cues for Touch Grass through Evolink. Downloads both songs of each request to
out/audio-src/<cue>-a|b-vNN.mp3 (never overwrites) and logs the cost in out/audio-src/ledger.json.

    set -a; source ~/.codex/private/aividdy-provider.env; set +a
    python3 tools/suno.py music_run music_boss music_title
"""
import json, os, sys, time, urllib.request, urllib.error

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', 'out', 'audio-src')
KEY = os.environ['EVOLINK_API_KEY']
NEG = 'vocals, lyrics, singing, spoken word, choir, EDM drop, trap, heavy distortion, orchestral strings'
THEME = 'a simple hopeful major-key whistled tune, four bars rising then settling home'

CUES = {
    'music_run': (90, 'Sunny indie-folk instrumental for a cosy video game, 104 BPM, steady metronomic tempo. Bright fingerpicked acoustic guitar and ukulele ostinato, light brushed drum kit, warm upright bass, glockenspiel, and a lone melodic whistle carrying ' + THEME + ', hand claps on the backbeat. Warm close room, playful and optimistic, bright and mid-forward.',
                  '[Intro – ukulele ostinato alone]\n[Theme – whistle melody, brushed drums]\n[Variation – glockenspiel answers the whistle]\n[Theme – full band, hand claps]\n[End – resolve on the tonic, one held chord rings out]'),
    'music_boss': (75, 'Tense driving indie-electronic instrumental for a video game boss fight, 128 BPM, steady metronomic tempo. Pulsing analog synth bass, tight live drums with ticking hi-hats, glassy plucked synth arpeggios like phone notification tones, clean bright guitars, and ' + THEME + ' returning on whistle and synth in a minor key over the top. Rising urgency, bright and mid-forward.',
                   '[Intro – ticking hi-hats and synth bass]\n[Build – notification-like plucked arpeggios]\n[Theme – whistle melody in minor over driving drums]\n[Peak – full band]\n[End – stop dead on one hit]'),
    'music_title': (60, 'Gentle lo-fi acoustic instrumental for a video game title screen, 80 BPM, relaxed and steady. Soft fingerpicked nylon guitar, warm felt piano, distant birdsong, light tape texture, and ' + THEME + ' played slowly once on whistle. Calm, inviting, a little wistful, close and warm.',
                    '[Intro – nylon guitar alone]\n[Theme – slow whistle melody over felt piano]\n[Outro – guitar and birdsong, resolve on the tonic]'),
}

def call(method, url, body=None):
    req = urllib.request.Request(url, data=json.dumps(body).encode() if body else None, method=method,
                                 headers={'Authorization': f'Bearer {KEY}', 'Content-Type': 'application/json', 'User-Agent': 'touch-grass-build/1'})
    with urllib.request.urlopen(req, timeout=60) as r: return json.loads(r.read())

def next_path(name):
    v = 1
    while os.path.exists(os.path.join(OUT, f'{name}-v{v:02d}.mp3')): v += 1
    return os.path.join(OUT, f'{name}-v{v:02d}.mp3')

if __name__ == '__main__':
    led_path = os.path.join(OUT, 'ledger.json'); ledger = json.load(open(led_path)) if os.path.exists(led_path) else []
    tasks = {}
    for cue in sys.argv[1:]:
        dur, style, lyrics = CUES[cue]
        body = {'model': 'suno-v6-wild-beta', 'custom_mode': True, 'instrumental': True, 'title': cue.replace('_', ' '), 'style': style,
                'prompt': lyrics, 'negative_tags': NEG, 'duration': dur, 'style_weight': 0.75}
        try: t = call('POST', 'https://api.evolink.ai/v1/audios/generations', body)
        except urllib.error.HTTPError as e: print(cue, 'submit failed', e.code, e.read()[:300]); continue
        tasks[cue] = t['id']; print(cue, 'task', t['id'])
    for cue, tid in tasks.items():
        for _ in range(120):
            t = call('GET', f'https://api.evolink.ai/v1/tasks/{tid}')
            if t.get('status') in ('completed', 'failed'): break
            time.sleep(6)
        if t.get('status') != 'completed': print(cue, 'not completed', t.get('status'), str(t)[:300]); continue
        songs = t.get('result_data') or []
        if isinstance(songs, dict): songs = songs.get('songs', [])
        for k, sg in enumerate(songs[:2]):
            path = next_path(f'{cue}-{"ab"[k]}')
            urllib.request.urlretrieve(sg['audio_url'], path)
            print(cue, os.path.basename(path), sg.get('duration'))
        ledger.append({'name': cue, 'task': tid, 'cost_usd': (t.get('usage') or {}).get('cost', {}).get('usd'), 'at': time.strftime('%Y-%m-%dT%H:%M:%S'), 'model': 'suno-v6-wild-beta'})
    json.dump(ledger, open(led_path, 'w'), indent=1)
