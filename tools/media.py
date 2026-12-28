# Where every raw design is on Amer's computer, and how to open one. tools/pieces.py makes the site's pictures from these.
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
    # Wasla demo websites: real captures of the sites (2560 wide on a computer, 720 wide on a phone)
    *[('wasla-kitchen', n, r('14 Wasla Kitchens*', '?? ' + n + '.png'), WIDE, None)
      for n in ['hero', 'designer', 'island', 'models', 'materials', 'phone-hero', 'phone-designer', 'phone-models']],
    *[('wasla-wood', n, r('15 Wood catalogue*', '?? ' + n + '.png'), WIDE, None)
      for n in ['hero', 'works', 'kinds', 'piece', 'draw', 'en-works', 'phone-hero', 'phone-kinds', 'phone-works', 'phone-piece']],
    *[('sufra', n, r('16 Sufra*', '?? ' + n + '.png'), WIDE, None)
      for n in ['hero', 'qr', 'cashier', 'kitchen', 'stock', 'phone-hero', 'phone-menu', 'phone-item', 'phone-cart', 'phone-track']],
    # IEEE SIGHT Philadelphia University
    ('ieee', 'post-right', one(os.path.join(IEEE, 'بوستات coming soon', 'ينشر أولاً.png')), POST, None),
    ('ieee', 'post-middle', one(os.path.join(IEEE, 'بوستات coming soon', 'ينشر ثانياً.png')), POST, None),
    ('ieee', 'post-left', one(os.path.join(IEEE, 'بوستات coming soon', 'ينشر ثالثاً.png')), POST, None),
    ('ieee', 'triptych', one(os.path.join(IEEE, 'بوستات coming soon', 'الثلاثة مع بعض.png')), (1200, 2400), None),
    ('ieee', 'grid', one(os.path.join(IEEE, 'بوستات coming soon', 'شكلهم بصفحة الانستا.jpg')), (800, 1092), None),
    ('ieee', 'lockup', one(os.path.join(IEEE, 'اللوجو', 'SIGHT PU - على أبيض.png')), WIDE, None),
    ('ieee', 'pfp', one(os.path.join(IEEE, 'اللوجو', 'صورة صفحة الانستا.png')), (400, 800), None),
]


def source_of(key):
    if key.startswith('video:'):
        name = key[6:]
        f = os.path.join('video', 'frames', name + '.webp') if name.endswith('-b') else os.path.join('video', name + '.webp')
        return Image.open(f).convert('RGB')
    p, n = key.split('/')
    raw = next((src for proj, name, src, _, _ in ITEMS if (proj, name) == (p, n)), None)
    if raw:                     # the raw design first: sharper, and it is there after prune-img.py
        return Image.open(raw).convert('RGB')
    files = sorted(glob.glob(os.path.join(OUT, p, n + '-*.webp')), key=lambda f: int(f.rsplit('-', 1)[1].split('.')[0]))
    return Image.open(files[-1]).convert('RGB')
