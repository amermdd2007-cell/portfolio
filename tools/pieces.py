# Every picture on the site as a file of its own: small sizes for the pages (img/p) and one full-size JPG to save (download).
# The pages say which pictures they use, so a new one only has to be named in content.mjs.
# Run from the repo root:  python tools/pieces.py [key ...]      (no words: only what is missing;  --all makes them all again)
import json, os, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
sys.path.insert(0, 'tools')
from media import source_of, OUT, RAW

META = os.path.join('tools', 'pieces.json')
REEL = {'wasla/reel-1': '2.2', 'wasla/reel-2': '7', 'wasla/reel-3': '12'}     # frames of the Wasla reel, by their second


def name_of(key):
    return re.sub(r'[:/]', '-', key.replace('video:', 'reel-'))


def src(key):
    if key in REEL:
        import io
        r = subprocess.run(['ffmpeg', '-v', 'error', '-ss', REEL[key], '-i', os.path.join('video', 'wasla-1.mp4'), '-frames:v', '1', '-f', 'image2pipe', '-vcodec', 'png', '-'], capture_output=True, check=True)
        return Image.open(io.BytesIO(r.stdout)).convert('RGB')
    if key.startswith('amer/'):                     # his own photos: shown, never offered as a file
        im = Image.open(os.path.join(RAW, '13 Amer photos', {'amer/table': 'table.png', 'amer/coding': 'laptop.png'}[key])).convert('RGB')
        k = im.width / 576
        return im.crop((0, round(78 * k), im.width, round(438 * k))) if key == 'amer/coding' else im
    return source_of(key)


def make(key):
    im, name = src(key), name_of(key); r = im.width / im.height
    want = (260, 520, 780) if r < 0.62 else (400, 800, 1200) if r < 1.2 else (640, 1280, 2400)
    widths = sorted({min(w, im.width) for w in want})
    for w in widths:
        im.resize((w, round(im.height * w / im.width)), Image.LANCZOS).save(os.path.join(OUT, 'p', f'{name}-{w}.webp'), 'WEBP', quality=84, method=5)
    m = {'f': name, 'w': im.width, 'h': im.height, 'widths': widths}
    if not key.startswith('amer/'):
        im.save(os.path.join('download', name + '.jpg'), 'JPEG', quality=92, subsampling=0, optimize=True); m['save'] = True
    return key, m


if __name__ == '__main__':
    os.makedirs(os.path.join(OUT, 'p'), exist_ok=True); os.makedirs('download', exist_ok=True)
    used = json.loads(subprocess.run(['node', 'tools/build.mjs', '--keys'], capture_output=True, check=True, text=True, encoding='utf-8').stdout)
    meta = json.load(open(META, encoding='utf-8')) if os.path.exists(META) else {}
    there = lambda k: k in meta and all(os.path.exists(os.path.join(OUT, 'p', f"{meta[k]['f']}-{w}.webp")) for w in meta[k]['widths']) and (not meta[k].get('save') or os.path.exists(os.path.join('download', meta[k]['f'] + '.jpg')))
    words = sys.argv[1:]
    todo = used if '--all' in words else words or [k for k in used if not there(k)]
    with ThreadPoolExecutor(4) as ex:
        for k, m in ex.map(make, todo): meta[k] = m
    json.dump({k: meta[k] for k in used}, open(META, 'w', encoding='utf-8'), indent=1)
    print(len(todo), 'made,', len(used), 'pictures')
