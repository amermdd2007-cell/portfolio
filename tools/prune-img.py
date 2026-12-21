# Deletes generated pictures that no page references (pieces.py makes them again when they are used)
# and full-size files (download/) nobody can open any more. Run from the repo root after node tools/build.mjs:  python tools/prune-img.py
import glob, json, os, re

refs = set()
for f in glob.glob('*.html') + glob.glob(os.path.join('work', '*.html')):
    text = open(f, encoding='utf-8').read()
    refs.update(re.findall(r'(download/[a-z0-9-]+\.jpg)', text))
    refs.update(re.findall(r'(img/[A-Za-z0-9_./-]+\.webp|video/[A-Za-z0-9_./-]+\.(?:webp|mp4))', text))
    for v in re.findall(r'data-reel="([a-z0-9-]+)"', text):
        refs.update({f'video/{v}.mp4', f'video/{v}.webp'})
for m in json.load(open(os.path.join('tools', 'pieces.json'), encoding='utf-8')).values():      # every size of a picture that is in use
    refs.update({f"img/p/{m['f']}-{w}.webp" for w in m['widths']} | {f"download/{m['f']}.jpg"})
gone = kept = 0
for f in glob.glob(os.path.join('img', '**', '*.webp'), recursive=True):
    if f.replace(os.sep, '/') in refs or f.replace(os.sep, '/').startswith('img/wasla/site-'):   # the Wasla website shots have no raw copy: pieces.py reads them here
        kept += 1
    else:
        os.remove(f)
        gone += 1
for f in glob.glob(os.path.join('download', '*.jpg')):
    if f.replace(os.sep, '/') not in refs:
        os.remove(f); gone += 1
for d in sorted(glob.glob(os.path.join('img', '*')), reverse=True):
    if os.path.isdir(d) and not os.listdir(d):
        os.rmdir(d)
print('img kept', kept, 'removed', gone)
