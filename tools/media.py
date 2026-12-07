# Makes every picture the site shows: WebP files at two or three widths in img/<project>/,
# from Amer's raw design folders, plus tools/media.json (sizes) for the page builder.
# Run from the repo root:  python tools/media.py
import glob, json, os, re, sys
from PIL import Image

Image.MAX_IMAGE_PIXELS = None
HOME = os.path.expanduser('~')
RAW = os.path.join(HOME, 'Desktop', 'Amer Design Portfolio')
OLD = os.path.join(HOME, 'Desktop', 'amer-portfolio-backup', 'img')
IEEE = os.path.join(HOME, 'Desktop', 'IEEE d', 'IEEE SIGHT PU')
OUT = 'img'

PHONE = (360, 720)       # phone screens, shown about 180 to 360 wide
WIDE = (800, 1600)       # boards, banners, tablets
POST = (540, 1080)       # Instagram posts and posters


def one(pattern):
    hits = sorted(glob.glob(pattern))
    if not hits:
        sys.exit('missing: ' + pattern)
    return hits[0]


def r(*parts):
    return one(os.path.join(RAW, *parts))


BH = '01 Bug Hunter 3.0*'
ITEMS = [
    # Bug Hunter 3.0, designed in Figma, built in Flutter
    ('bug-hunter', 'design-system', r(BH, '00 *Design System.png'), (720, 1440), None),
    ('bug-hunter', 'home', r(BH, '03 *Home.png'), PHONE, None),
    ('bug-hunter', 'paths', r(BH, '04 *Paths.png'), PHONE, None),
    ('bug-hunter', 'language', r(BH, '05 *Language C++.png'), PHONE, None),
    ('bug-hunter', 'game', r(BH, '06 *Game.png'), PHONE, None),
    ('bug-hunter', 'result', r(BH, '07 *Result.png'), PHONE, None),
    ('bug-hunter', 'lesson', r(BH, '08 *Lesson.png'), PHONE, None),
    ('bug-hunter', 'daily', r(BH, '09 *Daily bug.png'), PHONE, None),
    ('bug-hunter', 'season', r(BH, '10 *Season.png'), PHONE, None),
    ('bug-hunter', 'boss', r(BH, '12 *Boss fight.png'), PHONE, None),
    ('bug-hunter', 'duel', r(BH, '14 *Duel live.png'), PHONE, None),
    ('bug-hunter', 'profile', r(BH, '17 *Profile.png'), PHONE, None),
    ('bug-hunter', 'code-golf', r(BH, '24 *Code golf.png'), PHONE, None),
    ('bug-hunter', 'pet', r(BH, '25 *Pet bug.png'), PHONE, None),
    ('bug-hunter', 'ipad-home', r(BH, 'T1 *Home (iPad).png'), WIDE, None),
    ('bug-hunter', 'ipad-game', r(BH, 'T2 *Game (iPad).png'), WIDE, None),
    ('bug-hunter', 'ipad-paths', r(BH, 'T3 *Paths (iPad).png'), WIDE, None),
    ('bug-hunter', 'v2-home', r('02 Bug Hunter 2.0*', 'جوال', '01_home.png'), PHONE, None),
    ('bug-hunter', 'v2-level', r('02 Bug Hunter 2.0*', 'جوال', '05_level.png'), PHONE, None),
    ('bug-hunter', 'logo', r('03 Logos', 'Bug Hunter', 'logo 3.0 - tile.png'), (400, 800), None),
    ('bug-hunter', 'code-flutter', r('08 Launch*', '7 - *'), WIDE, None),
    ('bug-hunter', 'code-daily', r('08 Launch*', '5 - *'), WIDE, None),
    # Bug Hunter marketing: store page, posters, Instagram, launch
    ('marketing', 'feature-en', r('04 Store Art', 'feature_en.png'), WIDE, None),
    ('marketing', 'feature-ar', r('04 Store Art', 'feature_ar.png'), WIDE, None),
    *[('marketing', 'store-' + n, r('04 Store Art', 'screenshots', 'en', f'0{i}_{n}.png'), PHONE, None)
      for i, n in [(1, 'home'), (2, 'paths'), (4, 'level'), (5, 'boss'), (6, 'daily'), (8, 'lab')]],
    ('marketing', 'poster-dark', r('05 Posters', '*dark.png'), POST, None),
    ('marketing', 'poster-light', r('05 Posters', '*light.png'), POST, None),
    ('marketing', 'launch-post', r('08 Launch*', '1 - *'), POST, None),
    ('marketing', 'launch-wide', r('08 Launch*', '2 - *'), WIDE, None),
    ('marketing', 'linkedin', r('08 Launch*', 'لينكدإن*'), POST, None),
    ('marketing', 'update-post', r('06 Instagram', 'Posts', '*3.1.1 - *نزل*'), POST, None),
    ('marketing', 'carousel-1', r('06 Instagram', 'Posts', 'شرح اللعبة*', '1.png'), POST, None),
    ('marketing', 'carousel-3', r('06 Instagram', 'Posts', 'شرح اللعبة*', '3.png'), POST, None),
    ('marketing', 'carousel-5', r('06 Instagram', 'Posts', 'شرح اللعبة*', '5.png'), POST, None),
    ('marketing', 'carousel-7', r('06 Instagram', 'Posts', 'شرح اللعبة*', '7.png'), POST, None),
    ('marketing', 'daily-1', r('06 Instagram', 'Posts', 'يومي', 'p03*'), POST, None),
    ('marketing', 'daily-2', r('06 Instagram', 'Posts', 'يومي', 'p04*'), POST, None),
    ('marketing', 'daily-3', r('06 Instagram', 'Posts', 'يومي', 'p12*'), POST, None),
    ('marketing', 'daily-4', r('06 Instagram', 'Posts', 'يومي', 'p17*'), POST, None),
    ('marketing', 'story', r('06 Instagram', 'Stories', '*3.1.1 - نزل*'), POST, None),
    ('marketing', 'pfp-3', r('06 Instagram', 'Profile pictures', '*3.0*'), (400, 800), None),
    # Wasla
    ('wasla', 'logo-light', r('03 Logos', 'Wasla', 'Wasla-Logo-Light.png'), WIDE, None),
    ('wasla', 'logo-dark', r('03 Logos', 'Wasla', 'Wasla-Logo-Dark.png'), WIDE, None),
    ('wasla', 'profile', r('03 Logos', 'Wasla', 'Wasla-Profile.png'), (400, 800), None),
    # Masar (team of three; Amer's screens are the colours, dark mode, Rafeeq's welcome and the profile)
    ('masar', 'icon', r('09 Masar*', 'brand', 'icon-1024.png'), (400, 800), None),
    *[('masar', n, r('09 Masar*', 'screens', p), PHONE, None) for n, p in [
        ('diagnostic', '04 *'), ('map', '05 *'), ('home-dark', '06 *'), ('home-light', '07 *'),
        ('rafeeq-dark', '08 *'), ('rafeeq-light', '09 *'), ('profile-dark', '10 *'),
        ('appearance', '11 *'), ('profile-light', '12 *'), ('onboarding', '02 *')]],
    # PocketDeck: real screens from the app linked to Amer's PC (no Claude tab, Amer's choice)
    *[('pocketdeck', n, r('11 PocketDeck', f), PHONE, None) for n, f in [
        ('monitor', '01 *'), ('power', '02 *'), ('deck', '04 *'),
        ('media', '05 *'), ('pad', '06 *'), ('share', '07 *')]],
    # Virtual Workplace: frames of the demo video (black bars cut) and the home page
    *[('workplace', n, r('12 Virtual Workplace', f), WIDE, None) for n, f in [
        ('helpdesk', '01 *'), ('analyst', '02 *'), ('report', '03 *'), ('home', '04 *'),
        ('lab-en', '05 *'), ('lab-ar', '06 *'), ('teacher', '07 *'), ('report-ar', '08 *'),
        ('code-scenario', '11 *'), ('code-engine', '12 *'), ('code-scoring', '13 *'), ('code-clock', '14 *'), ('code-scene', '15 *')]],
    # Travel JO
    ('travel-jo', 'board', one(os.path.join(OLD, 'travel-jo', 'board.jpg')), WIDE, None),
    ('travel-jo', 'sheet', r('10 TRAVEL JO*', '01 Overview sheet 1.jpg'), WIDE, None),
    *[('travel-jo', n, r('10 TRAVEL JO*', 'screens', n + ' *'), PHONE, None)
      for n in ['001', '010', '012', '014', '017', '018', '022', '038', '049', '057', '066', '069']],
    # IEEE SIGHT Philadelphia University
    ('ieee', 'post-right', one(os.path.join(IEEE, 'بوستات coming soon', 'ينشر أولاً.png')), POST, None),
    ('ieee', 'post-middle', one(os.path.join(IEEE, 'بوستات coming soon', 'ينشر ثانياً.png')), POST, None),
    ('ieee', 'post-left', one(os.path.join(IEEE, 'بوستات coming soon', 'ينشر ثالثاً.png')), POST, None),
    ('ieee', 'triptych', one(os.path.join(IEEE, 'بوستات coming soon', 'الثلاثة مع بعض.png')), (1200, 2400), None),
    ('ieee', 'grid', one(os.path.join(IEEE, 'بوستات coming soon', 'شكلهم بصفحة الانستا.jpg')), (800, 1092), None),
    ('ieee', 'lockup', one(os.path.join(IEEE, 'اللوجو', 'SIGHT PU - على أبيض.png')), WIDE, None),
    ('ieee', 'pfp', one(os.path.join(IEEE, 'اللوجو', 'صورة صفحة الانستا.png')), (400, 800), None),
]


def main():
    meta = {}
    for proj, name, src, widths, crop in ITEMS:
        im = Image.open(src)
        im = im.convert('RGBA') if im.mode in ('RGBA', 'LA', 'P') else im.convert('RGB')
        if crop:
            im = im.crop(crop)
        os.makedirs(os.path.join(OUT, proj), exist_ok=True)
        made = []
        for w in widths:
            w = min(w, im.width)
            if made and w == made[-1]:
                continue
            h = round(im.height * w / im.width)
            out = os.path.join(OUT, proj, f'{name}-{w}.webp')
            im.resize((w, h), Image.LANCZOS).save(out, 'WEBP', quality=78, method=6)
            made.append(w)
        meta[f'{proj}/{name}'] = {'w': im.width, 'h': im.height, 'widths': made}
    with open(os.path.join('tools', 'media.json'), 'w', encoding='utf-8') as f:
        json.dump(meta, f, indent=1)
    print(len(meta), 'pictures')


if __name__ == '__main__':
    main()


# ---------------------------------------------------------------- the project heroes: one picture of the work in a row
# (a single file: the frame shows it rising out of the lit ground; tiles in fixed ratios, rounded, a soft shadow)
from PIL import ImageDraw, ImageFilter

HEROES = {
    'bug-hunter': (['bug-hunter/home', 'bug-hunter/paths', 'bug-hunter/game', 'bug-hunter/result', 'bug-hunter/profile'], (9, 15), 0.16, None),
    'ieee-sight': (['ieee/post-left', 'ieee/post-middle', 'ieee/post-right'], (3, 4), 0.0, None),
    'reels': (['video:i-plus-plus', 'video:cpp-cheat-sheet', 'video:cpp-in-a-minute', 'video:exam-bugs', 'video:python-in-a-minute'], (9, 15), 0.44, None),
    'bug-hunter-launch': (['marketing/store-home', 'marketing/poster-dark', 'marketing/launch-post', 'marketing/poster-light', 'marketing/store-boss'], (9, 15), 0.0, None),
    'wasla': (['wasla/logo-light', 'wasla/profile', 'wasla/logo-dark'], (3, 4), 0.5, 'contain'),
    'masar': (['masar/onboarding', 'masar/home-dark', 'masar/rafeeq-dark', 'masar/profile-dark', 'masar/home-light'], (9, 15), 0.0, None),
    'pocketdeck': (['pocketdeck/deck', 'pocketdeck/media', 'pocketdeck/monitor', 'pocketdeck/power', 'pocketdeck/share'], (9, 15), 0.0, None),
    'workplace': (['workplace/lab-en'], (16, 10), 0.0, None),
    'travel-jo': (['travel-jo/001', 'travel-jo/012', 'travel-jo/038', 'travel-jo/014', 'travel-jo/049'], (9, 15), 0.0, None),
}


def source_of(key):
    if key.startswith('video:'):
        name = key[6:]
        f = os.path.join('video', 'frames', name + '.webp') if name.endswith('-b') else os.path.join('video', name + '.webp')
        return Image.open(f).convert('RGB')
    p, n = key.split('/')
    files = sorted(glob.glob(os.path.join(OUT, p, n + '-*.webp')), key=lambda f: int(f.rsplit('-', 1)[1].split('.')[0]))
    return Image.open(files[-1]).convert('RGB')


def tile(im, size, focus, mode):
    tw, th = size
    if mode == 'contain':
        bg = im.getpixel((4, 4))
        canvas = Image.new('RGB', size, bg)
        k = min(tw / im.width, th / im.height)
        fit = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
        canvas.paste(fit, ((tw - fit.width) // 2, (th - fit.height) // 2))
        return canvas
    k = max(tw / im.width, th / im.height)
    big = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
    x = (big.width - tw) // 2
    y = round((big.height - th) * focus)
    return big.crop((x, y, x + tw, y + th))


def heroes():
    os.makedirs(os.path.join(OUT, 'hero'), exist_ok=True)
    for slug, (keys, (rw, rh), focus, mode) in HEROES.items():
        n = len(keys)
        if n == 1:
            src = source_of(keys[0])
            sw = 1800; sh_ = round(sw * src.height / src.width); pad = 60
            W, H = sw + 2 * pad, sh_ + 2 * pad
            sheet = Image.new('RGBA', (W, H), (0, 0, 0, 0))
            shadow = Image.new('RGBA', (W, H), (0, 0, 0, 0))
            ImageDraw.Draw(shadow).rounded_rectangle((pad, pad + 24, pad + sw, pad + sh_), 28, fill=(10, 14, 20, 80))
            sheet.alpha_composite(shadow.filter(ImageFilter.GaussianBlur(26)))
            piece = src.resize((sw, sh_), Image.LANCZOS).convert('RGBA')
            mask = Image.new('L', (sw, sh_), 0); ImageDraw.Draw(mask).rounded_rectangle((0, 0, sw - 1, sh_ - 1), 28, fill=255); piece.putalpha(mask)
            sheet.alpha_composite(piece, (pad, pad))
            for w in (W // 2, W):
                sheet.resize((w, round(H * w / W)), Image.LANCZOS).save(os.path.join(OUT, 'hero', f'{slug}-{w}.webp'), 'WEBP', quality=80, method=6)
            meta_h[slug] = {'w': W, 'h': H, 'widths': [W // 2, W]}
            continue
        tw = 400 if n == 5 else 380
        srcs = [source_of(k) for k in keys]
        # whole pieces: a logo board keeps its fixed tile (drawn contained), every screen or post its own height
        ths = [round(tw * rh / rw) if mode == 'contain' else round(tw * min(im.height / im.width, 2.25)) for im in srcs]
        modes = [mode if mode == 'contain' or im.height / im.width <= 2.25 else 'contain' for im in srcs]
        gap, r, drop = 48, 28, [64, 32, 0, 32, 64] if n == 5 else [40, 0, 40]
        W = n * tw + (n - 1) * gap
        H = max(h + d for h, d in zip(ths, drop)) + 80
        sheet = Image.new('RGBA', (W, H), (0, 0, 0, 0))
        for i, k in enumerate(keys):
            th = ths[i]
            t = tile(srcs[i], (tw, th), focus, modes[i])
            x, y = i * (tw + gap), drop[i]
            shadow = Image.new('RGBA', (tw + 120, th + 120), (0, 0, 0, 0))
            ImageDraw.Draw(shadow).rounded_rectangle((60, 84, 60 + tw, 84 + th), r, fill=(10, 14, 20, 90))
            shadow = shadow.filter(ImageFilter.GaussianBlur(26))
            sheet.alpha_composite(shadow, (x - 60, y - 60))
            mask = Image.new('L', (tw, th), 0)
            ImageDraw.Draw(mask).rounded_rectangle((0, 0, tw - 1, th - 1), r, fill=255)
            piece = t.convert('RGBA'); piece.putalpha(mask)
            sheet.alpha_composite(piece, (x, y))
        for w in (W // 2, W):
            h = round(H * w / W)
            sheet.resize((w, h), Image.LANCZOS).save(os.path.join(OUT, 'hero', f'{slug}-{w}.webp'), 'WEBP', quality=80, method=6)
        meta_h[slug] = {'w': W, 'h': H, 'widths': [W // 2, W]}
        # the phone's hero: the middle three (or all three), larger
        mid = list(range(1, 4)) if n == 5 else list(range(n))
        mw = round(tw * 1.2)
        mhs = [round(ths[j] * 1.2) for j in mid]
        mg = 36
        MW = 3 * mw + 2 * mg
        MH = max(h + (40 if i != 1 else 0) for i, h in enumerate(mhs)) + 60
        m = Image.new('RGBA', (MW, MH), (0, 0, 0, 0))
        for i, j in enumerate(mid):
            mh = mhs[i]
            t = tile(srcs[j], (mw, mh), focus, modes[j]).convert('RGBA')
            mask = Image.new('L', (mw, mh), 0)
            ImageDraw.Draw(mask).rounded_rectangle((0, 0, mw - 1, mh - 1), r, fill=255)
            t.putalpha(mask)
            m.alpha_composite(t, (i * (mw + mg), 40 if i != 1 else 0))
        for w in (MW // 2, MW):
            m.resize((w, round(MH * w / MW)), Image.LANCZOS).save(os.path.join(OUT, 'hero', f'{slug}-m-{w}.webp'), 'WEBP', quality=80, method=6)
        meta_h[slug]['m'] = {'w': MW, 'h': MH, 'widths': [MW // 2, MW]}


if __name__ == '__main__':
    meta_h = {}
    heroes()
    with open(os.path.join('tools', 'heroes.json'), 'w', encoding='utf-8') as f:
        json.dump(meta_h, f, indent=1)
    print('heroes', len(meta_h))


# ---------------------------------------------------------------- the galleries: one composed picture a row
# (rows come from tools/galleries.json, which tools/build.mjs writes; the page shows each at 1280 wide)
def sheets():
    rows = json.load(open(os.path.join('tools', 'galleries.json'), encoding='utf-8'))
    os.makedirs(os.path.join(OUT, 'sheet'), exist_ok=True)
    meta_s = {}
    W, gap, r = 2560, 48, 24
    for sid, row in rows.items():
        keys, kind = row['items'], row['kind']
        if kind == 'logo':
            h = 840
            sizes = [(W - gap - h, h, 'contain'), (h, h, 'contain')]
        else:
            n = 6 if kind == 'phones' else 1 if kind == 'desktop' else 3
            tw = (W - (n - 1) * gap) / n
            ratio = min(max(source_of(k).height / source_of(k).width for k in keys), 2.25 if kind == 'phones' else 1.34 if kind != 'desktop' else 1.0)   # the tallest piece sets the row, up to a phone's shape; longer screens sit whole inside
            h = round(tw * ratio)
            sizes = [(round(tw), h, 'contain')] * len(keys)
        linked = kind == 'posts' and sid.startswith('ieee')   # the three SIGHT posts are one linked design
        if linked:
            trip = source_of('ieee/triptych')
            h = round(W * trip.height / trip.width)
        if kind == 'desktop':
            # a wide screenshot: the row is 0.405 of its width, so a heading and the screenshot share one laptop screen;
            # the screenshot sits whole and centred in it (rounded), the sides stay clear
            h = round(W * 0.405)
            src = source_of(keys[0])
            k_ = min(W / src.width, h / src.height)
            sw, sh_ = round(src.width * k_), round(src.height * k_)
            sheet = Image.new('RGBA', (W, h), (0, 0, 0, 0))
            piece = src.resize((sw, sh_), Image.LANCZOS).convert('RGBA')
            mask = Image.new('L', (sw, sh_), 0); ImageDraw.Draw(mask).rounded_rectangle((0, 0, sw - 1, sh_ - 1), r, fill=255); piece.putalpha(mask)
            sheet.alpha_composite(piece, ((W - sw) // 2, (h - sh_) // 2))
            for w in (W // 2, W):
                sheet.resize((w, round(h * w / W)), Image.LANCZOS).save(os.path.join(OUT, 'sheet', f'{sid}-{w}.webp'), 'WEBP', quality=80, method=6)
            meta_s[sid] = {'w': W, 'h': h, 'widths': [W // 2, W], 'kind': kind}
            # the viewer: the screenshot alone at full size
            VW = 2400; vh = round(VW * src.height / src.width)
            src.resize((VW, vh), Image.LANCZOS).save(os.path.join(OUT, 'sheet', f'{sid}-v-{VW}.webp'), 'WEBP', quality=82, method=6)
            meta_s[sid]['viewer'] = f'img/sheet/{sid}-v-{VW}.webp'
            # the phone: the screenshot at the phone row's full width
            NW = 1080; NH = round(NW * src.height / src.width)
            nar = src.resize((NW, NH), Image.LANCZOS).convert('RGBA')
            mask = Image.new('L', (NW, NH), 0); ImageDraw.Draw(mask).rounded_rectangle((0, 0, NW - 1, NH - 1), 16, fill=255); nar.putalpha(mask)
            for w in (NW // 2, NW):
                nar.resize((w, round(NH * w / NW)), Image.LANCZOS).save(os.path.join(OUT, 'sheet', f'{sid}-n-{w}.webp'), 'WEBP', quality=80, method=6)
            meta_s[sid]['narrow'] = {'w': NW, 'h': NH, 'widths': [NW // 2, NW]}
            continue
        sheet = Image.new('RGBA', (W, h), (0, 0, 0, 0))
        if linked:
            tt = trip.resize((W, h), Image.LANCZOS).convert('RGBA')
            mask = Image.new('L', (W, h), 0)
            ImageDraw.Draw(mask).rounded_rectangle((0, 0, W - 1, h - 1), r, fill=255)
            tt.putalpha(mask)
            sheet.alpha_composite(tt)
        x = 0.0
        for k, (tw, th, mode) in zip([] if linked else keys, sizes):
            im = source_of(k)
            t = tile(im, (tw, th), 0.0 if kind in ('phones', 'tablets') else 0.5, mode).convert('RGBA')
            if mode == 'contain':
                t = tile(im, (tw, th), 0.5, 'contain').convert('RGBA')
            mask = Image.new('L', (tw, th), 0)
            if kind == 'logo' and k.endswith('pfp'):
                ImageDraw.Draw(mask).ellipse((0, 0, tw - 1, th - 1), fill=255)
            else:
                ImageDraw.Draw(mask).rounded_rectangle((0, 0, tw - 1, th - 1), r, fill=255)
            t.putalpha(mask)
            sheet.alpha_composite(t, (round(x), 0))
            x += tw + gap
        for w in (W // 2, W):
            sheet.resize((w, round(h * w / W)), Image.LANCZOS).save(os.path.join(OUT, 'sheet', f'{sid}-{w}.webp'), 'WEBP', quality=80, method=6)
        meta_s[sid] = {'w': W, 'h': h, 'widths': [W // 2, W], 'kind': kind}
        if kind in ('phones', 'tablets', 'posts'):
            VW, vg = 2400, 40
            per_v = 3
            vw = round((VW - (per_v - 1) * vg) / per_v)
            vh = round(vw * sizes[0][1] / sizes[0][0])
            rows_v = [keys[j:j + per_v] for j in range(0, len(keys), per_v)]
            VH = len(rows_v) * vh + (len(rows_v) - 1) * vg
            if linked:   # the viewer shows the linked SIGHT posts as one picture too
                VH = round(VW * trip.height / trip.width)
            v = Image.new('RGBA', (VW, VH), (0, 0, 0, 0))
            if linked:
                tt = trip.resize((VW, VH), Image.LANCZOS).convert('RGBA')
                mask = Image.new('L', (VW, VH), 0)
                ImageDraw.Draw(mask).rounded_rectangle((0, 0, VW - 1, VH - 1), 24, fill=255)
                tt.putalpha(mask)
                v.alpha_composite(tt)
            for ri, rw in enumerate([] if linked else rows_v):
                for ci, k in enumerate(rw):
                    t = tile(source_of(k), (vw, vh), 0.5, 'contain').convert('RGBA')
                    mask = Image.new('L', (vw, vh), 0)
                    ImageDraw.Draw(mask).rounded_rectangle((0, 0, vw - 1, vh - 1), 24, fill=255)
                    t.putalpha(mask)
                    v.alpha_composite(t, (ci * (vw + vg), ri * (vh + vg)))
            v.save(os.path.join(OUT, 'sheet', f'{sid}-v-{VW}.webp'), 'WEBP', quality=82, method=6)
            meta_s[sid]['viewer'] = f'img/sheet/{sid}-v-{VW}.webp'
        # the phone's version: three phones a row, or one picture a row for posts, tablets and logos
        NW, ng = 1080, 24
        per = 3 if kind == 'phones' else 2 if kind in ('tablets', 'posts') else 1
        cells = []
        for k, (tw0, th0, mode) in zip(keys, sizes):
            cw = NW if linked else (NW - (per - 1) * ng) / per
            ch = round(cw * th0 / tw0)
            cells.append((k, round(cw), ch, mode))
        rows_n = [cells[j:j + 1] for j in range(len(cells))] if linked else [cells[j:j + per] for j in range(0, len(cells), per)]
        NH = sum(max(c[2] for c in rw) for rw in rows_n) + ng * (len(rows_n) - 1)
        narrow = Image.new('RGBA', (NW, NH), (0, 0, 0, 0))
        if False:   # (kept for reference: the triptych at phone width was too small to read)
            tt = trip.resize((NW, NH), Image.LANCZOS).convert('RGBA')
            mask = Image.new('L', (NW, NH), 0)
            ImageDraw.Draw(mask).rounded_rectangle((0, 0, NW - 1, NH - 1), 16, fill=255)
            tt.putalpha(mask)
            narrow.alpha_composite(tt)
        y = 0
        for rw in rows_n:
            x = (NW - (sum(c[1] for c in rw) + ng * (len(rw) - 1))) / 2
            for k, cw, ch, mode in rw:
                t = tile(source_of(k), (cw, ch), 0.5 if mode == 'contain' or kind == 'posts' else 0.0, mode).convert('RGBA')
                mask = Image.new('L', (cw, ch), 0)
                ImageDraw.Draw(mask).rounded_rectangle((0, 0, cw - 1, ch - 1), 16, fill=255)
                t.putalpha(mask)
                narrow.alpha_composite(t, (round(x), y))
                x += cw + ng
            y += max(c[2] for c in rw) + ng
        for w in (NW // 2, NW):
            narrow.resize((w, round(NH * w / NW)), Image.LANCZOS).save(os.path.join(OUT, 'sheet', f'{sid}-n-{w}.webp'), 'WEBP', quality=80, method=6)
        meta_s[sid]['narrow'] = {'w': NW, 'h': NH, 'widths': [NW // 2, NW]}
        # the tablet's version (640 to 1023): phones four a row at 9:16, tablets three a row at 9:16
        if kind == 'posts':
            TW, tg = 1344, 24
            cw = round((TW - 2 * tg) / 3)
            ch = round(cw * (4 / 3 if sid.startswith('ieee') else 5 / 4))
            if linked:
                ch = round(TW * trip.height / trip.width)
            tab = Image.new('RGBA', (TW, ch), (0, 0, 0, 0))
            if linked:
                tt = trip.resize((TW, ch), Image.LANCZOS).convert('RGBA')
                mask = Image.new('L', (TW, ch), 0)
                ImageDraw.Draw(mask).rounded_rectangle((0, 0, TW - 1, ch - 1), 20, fill=255)
                tt.putalpha(mask)
                tab.alpha_composite(tt)
            for j, k in enumerate([] if linked else keys[:3]):
                t = tile(source_of(k), (cw, ch), 0.5, 'contain').convert('RGBA')
                mask = Image.new('L', (cw, ch), 0)
                ImageDraw.Draw(mask).rounded_rectangle((0, 0, cw - 1, ch - 1), 20, fill=255)
                t.putalpha(mask)
                tab.alpha_composite(t, (j * (cw + tg), 0))
            for w in (TW // 2, TW):
                tab.resize((w, round(ch * w / TW)), Image.LANCZOS).save(os.path.join(OUT, 'sheet', f'{sid}-t-{w}.webp'), 'WEBP', quality=80, method=6)
            meta_s[sid]['tablet'] = {'w': TW, 'h': ch, 'widths': [TW // 2, TW]}
        if kind == 'logo':
            TW, tg = 1344, 32
            lw, lh = TW, TW // 2
            pw = round(TW * 0.46)
            TH = lh + tg + pw
            tab = Image.new('RGBA', (TW, TH), (0, 0, 0, 0))
            t = tile(source_of(keys[0]), (lw, lh), 0.5, 'contain').convert('RGBA')
            mask = Image.new('L', (lw, lh), 0); ImageDraw.Draw(mask).rounded_rectangle((0, 0, lw - 1, lh - 1), 20, fill=255); t.putalpha(mask)
            tab.alpha_composite(t, (0, 0))
            t = tile(source_of(keys[1]), (pw, pw), 0.5, 'contain').convert('RGBA')
            mask = Image.new('L', (pw, pw), 0); ImageDraw.Draw(mask).ellipse((0, 0, pw - 1, pw - 1), fill=255); t.putalpha(mask)
            tab.alpha_composite(t, ((TW - pw) // 2, lh + tg))
            for w in (TW // 2, TW):
                tab.resize((w, round(TH * w / TW)), Image.LANCZOS).save(os.path.join(OUT, 'sheet', f'{sid}-t-{w}.webp'), 'WEBP', quality=80, method=6)
            meta_s[sid]['tablet'] = {'w': TW, 'h': TH, 'widths': [TW // 2, TW]}
        if kind in ('phones', 'tablets'):
            TW, tg = 1344, 24
            per_t = 4 if kind == 'phones' else 3
            cw = (TW - (per_t - 1) * tg) / per_t
            ch = round(cw * 16 / 9)
            rows_t = [keys[j:j + per_t] for j in range(0, len(keys), per_t)]
            TH = len(rows_t) * ch + (len(rows_t) - 1) * tg
            tab = Image.new('RGBA', (TW, TH), (0, 0, 0, 0))
            for ri, rw in enumerate(rows_t):
                x = (TW - (len(rw) * cw + (len(rw) - 1) * tg)) / 2
                for k in rw:
                    t = tile(source_of(k), (round(cw), ch), 0.0, None).convert('RGBA')
                    mask = Image.new('L', (round(cw), ch), 0)
                    ImageDraw.Draw(mask).rounded_rectangle((0, 0, round(cw) - 1, ch - 1), 20, fill=255)
                    t.putalpha(mask)
                    tab.alpha_composite(t, (round(x), ri * (ch + tg)))
                    x += cw + tg
            for w in (TW // 2, TW):
                tab.resize((w, round(TH * w / TW)), Image.LANCZOS).save(os.path.join(OUT, 'sheet', f'{sid}-t-{w}.webp'), 'WEBP', quality=80, method=6)
            meta_s[sid]['tablet'] = {'w': TW, 'h': TH, 'widths': [TW // 2, TW]}
    json.dump(meta_s, open(os.path.join('tools', 'sheets.json'), 'w', encoding='utf-8'), indent=1)
    print('sheets', len(meta_s))


if __name__ == '__main__':
    sheets()


# ---------------------------------------------------------------- the home hero: a collage of the work itself (2x)
def home_collage():
    W, gap, r = 1400, 40, 26
    cw = (W - gap) // 2
    A = [('ieee/post-middle', None, 0.0), ('wasla/profile', None, 0.5)]
    B = [('bug-hunter/game', None, 0.0)]
    H = 1640
    sheet = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    for col, items, y0 in ((0, A, 0), (1, B, 96)):
        y = y0
        for k, ratio, focus in items:
            src = source_of(k)
            th = round(cw * src.height / src.width)   # whole: the piece keeps its own shape
            t = tile(src, (cw, th), focus, None).convert('RGBA')
            mask = Image.new('L', (cw, th), 0)
            ImageDraw.Draw(mask).rounded_rectangle((0, 0, cw - 1, th - 1), r, fill=255)
            t.putalpha(mask)
            sheet.alpha_composite(t, (col * (cw + gap), y))
            y += th + gap
    for w in (W // 2, W):
        sheet.resize((w, round(H * w / W)), Image.LANCZOS).save(os.path.join(OUT, 'hero', f'home-{w}.webp'), 'WEBP', quality=80, method=6)
    return {'w': W, 'h': H, 'widths': [W // 2, W]}


# ---------------------------------------------------------------- story chapters: two screens side by side in a 4:3 frame
PAIRS = [
    ('bug-hunter/v2-home', 'bug-hunter/v2-level'), ('bug-hunter/game', 'bug-hunter/result'),
    ('masar/onboarding', 'masar/diagnostic'), ('masar/map', 'masar/home-dark'), ('masar/rafeeq-dark', 'masar/profile-dark'),
    ('travel-jo/038', 'travel-jo/049'), ('travel-jo/012', 'travel-jo/017'),
    ('video:i-plus-plus', 'video:i-plus-plus-b'), ('video:cpp-cheat-sheet', 'video:cpp-cheat-sheet-b'), ('video:cpp-in-a-minute', 'video:cpp-in-a-minute-b'),
    ('marketing/poster-light', 'marketing/poster-dark'), ('marketing/update-post', 'marketing/story'),
    ('video:wasla-1', 'video:wasla-1-b'),
    ('pocketdeck/monitor', 'pocketdeck/media'), ('pocketdeck/power', 'pocketdeck/deck'), ('pocketdeck/pad', 'pocketdeck/share'),
]


def pair_name(a, b):
    return re.sub(r'[^a-z0-9-]+', '-', (a + '--' + b).replace('video:', 'v-').replace('/', '-'))


def pairs():
    os.makedirs(os.path.join(OUT, 'pair'), exist_ok=True)
    meta_p = {}
    W, H, gap, r = 1600, 1200, 48, 22
    for a, b in PAIRS:
        ims = [source_of(a), source_of(b)]
        th = H - 120
        widths = [round(th * im.width / im.height) for im in ims]
        total = sum(widths) + gap
        if total > W - 120:
            k = (W - 120) / total
            th = round(th * k)
            widths = [round(w * k) for w in widths]
            total = sum(widths) + gap
        sheet = Image.new('RGBA', (W, H), (0, 0, 0, 0))
        x = (W - total) // 2
        for im, w in zip(ims, widths):
            t = im.resize((w, th), Image.LANCZOS).convert('RGBA')
            mask = Image.new('L', (w, th), 0)
            ImageDraw.Draw(mask).rounded_rectangle((0, 0, w - 1, th - 1), r, fill=255)
            t.putalpha(mask)
            sheet.alpha_composite(t, (x, (H - th) // 2))
            x += w + gap
        name = pair_name(a, b)
        for w in (W // 2, W):
            sheet.resize((w, round(H * w / W)), Image.LANCZOS).save(os.path.join(OUT, 'pair', f'{name}-{w}.webp'), 'WEBP', quality=80, method=6)
        meta_p[f'pair:{a}+{b}'] = {'file': name, 'w': W, 'h': H, 'widths': [W // 2, W]}
    return meta_p


def home_bh():
    keys = ['bug-hunter/home', 'bug-hunter/game', 'bug-hunter/result']
    tw, gap, r = 760, 48, 36
    srcs = [source_of(k) for k in keys]
    th = max(round(tw * im.height / im.width) for im in srcs)
    W = 3 * tw + 2 * gap
    sheet = Image.new('RGBA', (W, th), (0, 0, 0, 0))
    for i, k in enumerate(keys):
        t = tile(srcs[i], (tw, th), 0.0, 'contain').convert('RGBA')
        mask = Image.new('L', (tw, th), 0)
        ImageDraw.Draw(mask).rounded_rectangle((0, 0, tw - 1, th - 1), r, fill=255)
        t.putalpha(mask)
        sheet.alpha_composite(t, (i * (tw + gap), 0))
    for w in (W // 2, W):
        sheet.resize((w, round(th * w / W)), Image.LANCZOS).save(os.path.join(OUT, 'hero', f'home-bh-{w}.webp'), 'WEBP', quality=80, method=6)
    return {'w': W, 'h': th, 'widths': [W // 2, W]}


if __name__ == '__main__':
    extra = {'home': home_collage(), 'home-bh': home_bh()}
    hj = os.path.join('tools', 'heroes.json')
    allh = json.load(open(hj, encoding='utf-8')) if os.path.exists(hj) else {}
    allh.update(extra)
    json.dump(allh, open(hj, 'w', encoding='utf-8'), indent=1)
    json.dump(pairs(), open(os.path.join('tools', 'pairs.json'), 'w', encoding='utf-8'), indent=1)
    print('home collage and pairs')
