"""ElevenLabs sound effects for Touch Grass. Writes out/audio-src/<name>-vNN.mp3 (never overwrites) and appends
each call's cost (the character-cost header) to out/audio-src/ledger.json.

    set -a; source ~/.codex/private/aividdy-provider.env; set +a
    python3 tools/sfx.py [name ...]        # all, or just these
"""
import json, os, sys, time, urllib.request, urllib.error, concurrent.futures as cf

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', 'out', 'audio-src')
os.makedirs(OUT, exist_ok=True)
KEY = os.environ['ELEVENLABS_API_KEY']

# name: (prompt, seconds, prompt_influence)
SFX = {
    'ping_ping': ('a single short bright smartphone notification chime, two soft glassy notes rising, clean and close, bright and mid-forward', 1.0, 0.7),
    'ping_dm': ('a quick bubbly text message received pop, two quick tones, clean, close, bright', 0.8, 0.7),
    'ping_group': ('a rapid burst of four overlapping short chat message pops, chattering and playful, bright', 1.2, 0.65),
    'ping_news': ('an urgent breaking news alert tone, three quick bright descending electronic beeps, slightly alarming', 1.2, 0.7),
    'ping_streak': ('a short nagging phone app reminder jingle, a quick bright rising arpeggio of four plucked notes', 1.2, 0.65),
    'ping_invite': ('a calendar meeting reminder alert, a polite but insistent double chime from office software', 1.2, 0.7),
    'mute': ('a round wooden bubble pop with a bright soft plink, like a cork popping gently, close and clear, mid-forward', 0.7, 0.75),
    'mute_small': ('a tiny soft bubble pop, very short and gentle', 0.5, 0.7),
    'hit': ('a phone screen cracking, a sharp bright glass crack with a short angry phone vibration buzz, close and punchy, mid-forward', 1.0, 0.7),
    'step_stone': ('a single soft sneaker footstep on stone pavement, close and dry', 0.5, 0.75),
    'step_grass': ('a single soft footstep on lush grass, a gentle rustle, close', 0.5, 0.75),
    'patch': ('a loud bright two-note glockenspiel chime of success with a short soft grass rustle underneath, clear and close', 1.5, 0.75),
    'sprout': ('a tiny delicate rustle of grass blades growing, soft', 0.5, 0.7),
    'lookup': ('one calm deep breath in through the nose, outdoors, relaxed, close', 1.0, 0.7),
    'fomo': ('a phone vibrating twice on a hard wooden table, insistent buzzing, close', 1.0, 0.75),
    'grace': ('one slow relaxed exhale, calm and close', 1.0, 0.7),
    'clear': ('a small flock of birds taking off with fluttering wings, then a bright cheerful three-note glockenspiel chime', 2.5, 0.6),
    'lose': ('a phone battery dying: a sad descending three-note tone and a soft power-down click', 2.0, 0.65),
    'win': ('a joyful short fanfare on acoustic guitar and glockenspiel outdoors, with birdsong, bright and warm', 3.0, 0.6),
    'bark': ('a single friendly bark from a happy medium-sized dog, outdoors, close', 0.6, 0.75),
    'dash': ('a fast short whoosh of something small zipping past close by', 0.5, 0.7),
    'tele': ('a quick tense rising warning tick, two short bright clicks', 0.5, 0.7),
    'item_airplane': ('a bright airy whoosh like a paper plane flying past, then a soft click, clear and close', 1.2, 0.75),
    'item_dnd': ('a single bright singing bowl strike with an airy outward whoosh, calm, clear, mid-forward', 1.2, 0.75),
    'item_blanket': ('a picnic blanket being shaken out once and laid on grass, a cloth flap', 1.0, 0.7),
    'feedhit': ('a huge glass screen shattering with an electronic glitch and a deep thud, dramatic, bright crack', 2.0, 0.6),
    'wave': ('a rising swarm of overlapping phone notification chimes and buzzes, stressful and building', 2.0, 0.6),
    'ui_click': ('a soft warm wooden button click, close', 0.5, 0.75),
    'ui_card': ('a playing card being slid across a wooden table, short', 0.5, 0.75),
    'amb_city': ('morning city plaza ambience: distant traffic hum, a fountain splashing nearby, pigeons cooing, light distant chatter, no music, no clear words', 22, 0.5),
    'amb_park': ('lively birdsong in a sunny city park at midday, many small songbirds chirping close by, leaves rustling, distant children, no traffic rumble, no music, no clear words', 22, 0.6),
    'amb_pond': ('afternoon park pond ambience: ducks quacking softly now and then, gentle water lapping, birds, a distant dog, no music, no clear words', 22, 0.5),
    'amb_meadow': ('golden hour meadow ambience: crickets starting, warm wind through tall grass, distant birds settling, no music', 22, 0.5),
    'amb_night': ('a quiet city plaza at night: crickets chirping, the high hum of a buzzing streetlight, a far siren once, no music, no clear words', 22, 0.6),
}

def next_path(name):
    v = 1
    while os.path.exists(os.path.join(OUT, f'{name}-v{v:02d}.mp3')): v += 1
    return os.path.join(OUT, f'{name}-v{v:02d}.mp3')

def gen(name):
    prompt, secs, infl = SFX[name]
    body = json.dumps({'text': prompt, 'duration_seconds': secs, 'prompt_influence': infl}).encode()
    req = urllib.request.Request('https://api.elevenlabs.io/v1/sound-generation?output_format=mp3_44100_128', data=body, method='POST',
                                 headers={'xi-api-key': KEY, 'Content-Type': 'application/json', 'User-Agent': 'touch-grass-build/1'})
    for attempt in range(3):
        try:
            with urllib.request.urlopen(req, timeout=120) as r:
                data, cost = r.read(), r.headers.get('character-cost')
            path = next_path(name)
            open(path, 'wb').write(data)
            return {'name': name, 'file': os.path.basename(path), 'cost': cost, 'seconds': secs, 'bytes': len(data), 'prompt': prompt, 'at': time.strftime('%Y-%m-%dT%H:%M:%S')}
        except urllib.error.HTTPError as e:
            msg = e.read()[:300]
            if e.code == 429: time.sleep(4 * (attempt + 1)); continue
            return {'name': name, 'error': e.code, 'msg': msg.decode('utf8', 'replace')}
    return {'name': name, 'error': 'retries'}

if __name__ == '__main__':
    names = sys.argv[1:] or list(SFX)
    led_path = os.path.join(OUT, 'ledger.json')
    ledger = json.load(open(led_path)) if os.path.exists(led_path) else []
    with cf.ThreadPoolExecutor(2) as ex:
        for res in ex.map(gen, names):
            ledger.append(res); print(json.dumps({k: res.get(k) for k in ('name', 'file', 'cost', 'error', 'msg')}))
    json.dump(ledger, open(led_path, 'w'), indent=1)
    print('total cost', sum(int(r.get('cost') or 0) for r in ledger))
