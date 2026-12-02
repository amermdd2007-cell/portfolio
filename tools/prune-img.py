# Deletes generated pictures that no page references (media.py makes them all again when run).
# Run from the repo root after node tools/build.mjs:  python tools/prune-img.py
import glob, os, re

refs = set()
for f in glob.glob('*.html') + glob.glob(os.path.join('work', '*.html')):
    text = open(f, encoding='utf-8').read()
    refs.update(re.findall(r'(img/[A-Za-z0-9_./-]+\.webp|video/[A-Za-z0-9_./-]+\.(?:webp|mp4))', text))
    for v in re.findall(r'data-reel="([a-z0-9-]+)"', text):
        refs.update({f'video/{v}.mp4', f'video/{v}.webp'})
gone = kept = 0
for f in glob.glob(os.path.join('img', '**', '*.webp'), recursive=True):
    if f.replace(os.sep, '/') in refs:
        kept += 1
    else:
        os.remove(f)
        gone += 1
for d in sorted(glob.glob(os.path.join('img', '*')), reverse=True):
    if os.path.isdir(d) and not os.listdir(d):
        os.rmdir(d)
print('img kept', kept, 'removed', gone)
