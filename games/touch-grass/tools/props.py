"""Mesh-route props: GPT Image 2.6 Sunburst still -> Hunyuan 3D 3.1 Pro (fal, personal key) -> GLB.
Outputs go to out/props/<name>/ with versioned ids; costs (x-fal-billable-units) go to out/props/ledger.json.

    set -a; source ~/.codex/private/aividdy-provider.env; set +a
    python3 tools/props.py still kiosk truck ...     # stills only (gate: look at them)
    python3 tools/props.py mesh kiosk truck ...      # Hunyuan from the latest still of each
"""
import json, os, sys, time, base64, urllib.request, urllib.error

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', 'out', 'props')
KEY = os.environ['FAL_KEY']
UA = 'touch-grass-build/1'

STYLE = ('A single stylized 3D game prop that looks like a chunky hand-painted toy model: simplified bold shapes, flat matte colours with '
         'soft painted shading, no tiny details, no text, no logos. Three-quarter view from slightly above. Centred on a plain solid light grey '
         'background, the whole object in frame filling about 70 percent of the image, even soft studio light, no cast shadow, no ground plane, '
         'nothing else in the image.')
PROPS = {
    'kiosk': 'A small park coffee and newspaper kiosk: a cream-painted wooden booth with a flat teal roof, a coral and white striped awning over an open serving hatch, a small wooden counter under the hatch.',
    'truck': 'A retro food truck: a pale teal and cream two-tone body with rounded corners, a coral and white striped awning over an open side serving hatch, round headlights, four chunky dark grey tyres.',
    'cart': 'An ice-cream cart: a pale pink painted box cart with two dark wheels and a push handle, under a pink and white striped round parasol on a thin pole.',
    'fountain': 'A round stone park fountain: a wide low pale sandstone basin full of teal water, a central stone pedestal with a smaller upper bowl.',
    'swing': 'A playground swing set: a dark green painted steel A-frame with a top bar and two hanging swings with one orange and one blue seat on thick chains.',
    'slide': 'A playground slide: a dark green steel ladder up to a small platform, then a wide bright orange plastic chute curving down to the ground.',
    'hero': 'A small chunky toy figure of a young person in a burnt orange hoodie with the hood down, indigo jeans and white sneakers, short messy dark brown hair, standing in an A-pose with arms slightly away from the body, empty hands, looking straight ahead.',
}

def req(method, url, body=None):
    r = urllib.request.Request(url, data=json.dumps(body).encode() if body is not None else None, method=method,
                               headers={'Authorization': f'Key {KEY}', 'Content-Type': 'application/json', 'User-Agent': UA})
    with urllib.request.urlopen(r, timeout=120) as resp:
        return json.loads(resp.read()), resp.headers.get('x-fal-billable-units')

def run(endpoint, body):
    sub, _ = req('POST', f'https://queue.fal.run/{endpoint}', body)
    for _ in range(300):
        st, _ = req('GET', sub['status_url'])
        if st.get('status') == 'COMPLETED': break
        if st.get('status') in ('FAILED', 'ERROR'): raise RuntimeError(str(st)[:400])
        time.sleep(4)
    res, units = req('GET', sub['response_url'])
    return res, units

def nxt(d, stem, ext):
    v = 1
    while os.path.exists(os.path.join(d, f'{stem}-v{v:02d}.{ext}')): v += 1
    return os.path.join(d, f'{stem}-v{v:02d}.{ext}')

def latest(d, stem, ext):
    vs = sorted(f for f in os.listdir(d) if f.startswith(stem + '-v') and f.endswith('.' + ext))
    return os.path.join(d, vs[-1]) if vs else None

def download(url, path):
    r = urllib.request.Request(url, headers={'User-Agent': UA})
    open(path, 'wb').write(urllib.request.urlopen(r, timeout=300).read())

def log(entry):
    p = os.path.join(OUT, 'ledger.json'); led = json.load(open(p)) if os.path.exists(p) else []
    led.append(entry); json.dump(led, open(p, 'w'), indent=1)

if __name__ == '__main__':
    what, names = sys.argv[1], sys.argv[2:]
    os.makedirs(OUT, exist_ok=True)
    for n in names:
        d = os.path.join(OUT, n); os.makedirs(d, exist_ok=True)
        try:
            if what == 'still':
                prompt = PROPS[n] + ' ' + STYLE
                res, units = run('openai/gpt-image-2.6/sunburst/text-to-image', {'prompt': prompt, 'image_size': {'width': 1024, 'height': 1024}, 'quality': 'high', 'reasoning_effort': 'high', 'num_images': 1})
                path = nxt(d, f'{n}-still', 'png'); download(res['images'][0]['url'], path)
                log({'name': n, 'step': 'still', 'file': os.path.basename(path), 'units_usd': units, 'model': 'gpt-image-2.6-sunburst', 'prompt': prompt})
                print(n, 'still', os.path.basename(path), 'usd', units)
            else:
                still = latest(d, f'{n}-still', 'png')
                uri = 'data:image/png;base64,' + base64.b64encode(open(still, 'rb').read()).decode()
                res, units = run('fal-ai/hunyuan-3d/v3.1/pro/image-to-3d', {'input_image_url': uri, 'generate_type': 'Normal', 'enable_pbr': False})
                path = nxt(d, f'{n}-mesh', 'glb'); download(res['model_glb']['url'], path)
                usd = round(float(units or 0) * 0.02, 3)   # fal pricing API: $0.02 per unit for this endpoint (2026-11-30)
                log({'name': n, 'step': 'mesh', 'from': os.path.basename(still), 'file': os.path.basename(path), 'units': units, 'usd': usd, 'model': 'hunyuan-3d-v3.1-pro'})
                print(n, 'mesh', os.path.basename(path), 'units', units, 'usd', usd)
        except urllib.error.HTTPError as e:
            print(n, 'HTTP', e.code, e.read()[:300])
        except Exception as e:
            print(n, 'failed', e)
