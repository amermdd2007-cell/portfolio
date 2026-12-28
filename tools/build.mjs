// Builds the site from tools/content.mjs: index.html and one page per project at the root,
// plus small redirects in work/ for the old addresses. Run from the repo root:  node tools/build.mjs
//
// deal (design-taste-frontend, 2026-12-01): kind software (Amer designs and builds apps and a coding game);
// hero collage on the home page, centred on the project pages; palette blush-sage-slate (a cool putty ground
// under colourful work, one dark olive action); type Geist + Geist Mono; radius soft; nav-centre;
// footer-statement; close-type; rhythm surface-pairs; buttons tonal; mark arc; ground sage; no shader effect
// (Amer bans random gradients, and every quiet ground the deal offers is a gradient field);
// moments: liquid-type on the home statement, pinned-chapters on the home process and on every project story.
import fs from 'node:fs';
import { site, home, projects, labels, EMAIL, LINKEDIN, PLAY, IG_BH, IG_WASLA, WASLA_SITE, KITCHEN_SITE, VWS, VWS_VIDEO } from './content.mjs';
const LINKS = { PLAY, IG_BH, IG_WASLA, WASLA_SITE, KITCHEN_SITE, VWS, VWS_VIDEO };

// tools/pieces.py: every picture as a file of its own, and the full-size file to save
const pieces = fs.existsSync('tools/pieces.json') ? JSON.parse(fs.readFileSync('tools/pieces.json', 'utf8')) : {};
const listing = process.argv.includes('--keys'), used = new Set();   // --keys: only say which pictures the pages use (pieces.py asks)
const ORIGIN = 'https://amermdd2007-cell.github.io/portfolio/';
const MAIL = `mailto:${EMAIL}`;
// a version on the site's own files, so a visitor who saw the first site never runs its cached site.js
import crypto from 'node:crypto';
const ver = (f) => crypto.createHash('sha1').update(fs.readFileSync(f)).digest('hex').slice(0, 8);
const V = { css: ver('site.css'), js: ver('site.js') };

// ---------------------------------------------------------------- text helpers
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const att = (s) => esc(s).replace(/"/g, '&quot;');
// an element whose words swap to Arabic: <tag data-ar="...">English</tag>
const T = (tag, o, attrs = '') => `<${tag}${attrs ? ' ' + attrs : ''} data-ar="${att(o.ar)}">${esc(o.en)}</${tag}>`;
const A = (o) => `aria-label="${att(o.en)}" data-ar-aria="${att(o.ar)}"`;
const arrow = '<svg class="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path class="m-arrow__stem" d="M1 6h8"/><path class="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5"/></svg>';

// ---------------------------------------------------------------- pictures
// one picture on its own: a press opens it alone, with arrows to the others of its section and a button to save it.
// pictures side by side stand in a .set, which gives every group on the site the same space between them.
for (const p of projects) for (const [k, en, ar] of [...p.galleries.flatMap((g) => g.items), ...(p.built?.code || [])]) labels[k] ||= [en, ar];
labels['amer/table'] = [home.aboutAlt.en, home.aboutAlt.ar];
function piece(key) {
  used.add(key);
  const m = pieces[key];
  if (!m && !listing) throw new Error(`no picture ${key}: run python tools/pieces.py`);
  return m || { f: 'x', w: 1, h: 1, widths: [1] };
}
const named = (key) => { const l = labels[key]; if (!l) throw new Error('no words for ' + key); return { en: l[0], ar: l[1] }; };
const ratio = (key) => { const m = piece(key); return m.w / m.h; };
const largest = (m) => `img/p/${m.f}-${m.widths[m.widths.length - 1]}.webp`;
function img(key, alt, sizes, now) {
  const m = piece(key);
  return `<img src="${largest(m)}" srcset="${m.widths.map((w) => `img/p/${m.f}-${w}.webp ${w}w`).join(', ')}" sizes="${sizes}" width="${m.w}" height="${m.h}" alt="${att(alt.en)}" data-ar-alt="${att(alt.ar)}" loading="${now ? 'eager' : 'lazy'}" decoding="async" data-source="client" data-subject="${att(named(key).en)}">`;
}
const opens = (key) => {
  const m = piece(key), l = named(key);
  return `type="button" data-full="${largest(m)}" data-r="${(m.w / m.h).toFixed(4)}"${m.save ? ` data-save="download/${m.f}.jpg"` : ''} data-name="${att(l.en)}" data-ar-name="${att(l.ar)}" aria-label="${att(site.openLarger.en.replace('{h}', l.en))}" data-ar-aria="${att(site.openLarger.ar.replace('{h}', l.ar))}"`;
};
// the three SIGHT posts are one design: one unbroken picture, each third of it opening its own post
const LINKED = { 'ieee/triptych': ['ieee/post-left', 'ieee/post-middle', 'ieee/post-right'] };
function shot(key, { sizes, now = false, still = false, r = ratio(key), cls = '' }) {
  const c = `shot${cls ? ' ' + cls : ''}`, style = `style="--r:${r.toFixed(4)}"`;
  if (still) return `<span class="${c}" ${style}>${img(key, { en: '', ar: '' }, sizes, now)}</span>`;
  if (LINKED[key]) return `<span class="${c} shot--linked" ${style}>${img(key, named(key), sizes, now)}${LINKED[key].map((k) => `<button class="shot__third" ${opens(k)}></button>`).join('')}</span>`;
  return `<button class="${c}" ${style} ${opens(key)}>${img(key, named(key), sizes, now)}</button>`;
}
// a row of pictures: each takes width by its own shape, so they share one height and fill the row.
// room: the row's width on a phone (vw), on a tablet or a zoomed window (vw) and on a wide screen (px)
function shots(keys, room, opt = {}) {
  const sum = keys.reduce((s, k) => s + ratio(k), 0);
  return keys.map((k, i) => { const f = ratio(k) / sum; return shot(k, { ...opt, now: opt.now && i < 2, sizes: `(max-width: 639px) ${Math.ceil(room[0] * f)}vw, (max-width: 1259px) ${Math.ceil(room[1] * f)}vw, ${Math.ceil(room[2] * f)}px` }); });
}

// ---------------------------------------------------------------- shared parts
// frontend-design pass (2026-12-12): a pale sage paper, near-black olive ink, the deep olive the site always used for its
// one action, and Wasla's lime only on that olive (the closing footer). Not cream and not black-and-acid-green.
const PALETTE = `
  --p-bg: #eef0eb; --p-surface: #e4e8e0; --p-ink: #171a15; --p-muted: #4a5246;
  --p-accent: #2c3620; --p-accent-ink: #f2f4ee; --p-action: #2c3620; --p-action-ink: #f2f4ee;
  --p-inv-bg: #2c3620; --p-inv-surface: #38432b; --p-inv-ink: #f2f4ee; --p-inv-muted: #b4bcaa;
  --p-inv-accent: #c8f560; --p-inv-accent-ink: #1d2414; --p-inv-action: #c8f560; --p-inv-action-ink: #1d2414;`;
// IEEE SIGHT PU keeps its own identity: paper, SIGHT navy, the university's crimson
const SIGHT = `
  --p-bg: #fbf6f1; --p-surface: #f3ebe3; --p-ink: #002454; --p-muted: #3d4d66;
  --p-accent: #b3163a; --p-accent-ink: #ffffff; --p-action: #b3163a; --p-action-ink: #ffffff;
  --p-inv-bg: #002454; --p-inv-surface: #0b3166; --p-inv-ink: #ffffff; --p-inv-muted: #b9c4d6;
  --p-inv-accent: #ffffff; --p-inv-accent-ink: #002454; --p-inv-action: #ffffff; --p-inv-action-ink: #002454;`;
// Virtual Workplace keeps the platform's own look: its surface, navy and brand blue
const WORKPLACE = `
  --p-bg: #f5f8fc; --p-surface: #eaf0f8; --p-ink: #14213d; --p-muted: #3d4860;
  --p-accent: #1f66b5; --p-accent-ink: #ffffff; --p-action: #1f66b5; --p-action-ink: #ffffff;
  --p-inv-bg: #172b65; --p-inv-surface: #22397a; --p-inv-ink: #ffffff; --p-inv-muted: #c3cde3;
  --p-inv-accent: #54c6e8; --p-inv-accent-ink: #0f1d47; --p-inv-action: #ffffff; --p-inv-action-ink: #172b65;`;
const THEMES = { sight: { pal: SIGHT, bg: '#fbf6f1', ground: 'sand', font: '"Montserrat"', fonts: '&family=Montserrat:wght@500;600;700;800&family=IBM+Plex+Sans+Arabic:wght@500;600;700' },
  workplace: { pal: WORKPLACE, bg: '#f5f8fc', ground: 'sky', font: '"Inter"', fonts: '&family=Inter:wght@400..700&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700' } };

function head({ title, desc, path, theme, fragments = [], moments = [], hero }) {
  const th = THEMES[theme];
  const pal = th ? th.pal : PALETTE;
  const bg = th ? th.bg : '#eef0eb';
  return `<!doctype html>
<html lang="en" data-type="software" data-radius="soft" data-ground="${th ? th.ground : 'paper'}" data-buttons="tonal" data-motion${theme ? ` data-theme-page="${theme}"` : ''}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title data-ar="${att(title.ar)}">${esc(title.en)}</title>
<meta name="description" content="${att(desc.en)}" data-ar-content="${att(desc.ar)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${att(title.en)}">
<meta property="og:description" content="${att(desc.en)}">
<meta property="og:image" content="${ORIGIN}share${hero ? '-' + hero : ''}.jpg">
<meta property="og:url" content="${ORIGIN}${path}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<meta name="theme-color" content="${bg}">
<link rel="canonical" href="${ORIGIN}${path}">
<meta name="site-kind" content="software">
<meta name="page-type" content="software">
<script>(function(){var q=new URLSearchParams(location.search).get('lang');if(q==='ar'){var r=document.documentElement;r.lang='ar';r.dir='rtl';r.classList.add('i18n-wait');setTimeout(function(){if(r.getAttribute('data-i18n')!=='ar'){r.lang='en';r.dir='ltr'}r.classList.remove('i18n-wait')},1500)}})();</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400..700&family=Geist+Mono:wght@400..500${th ? th.fonts : ''}&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/system.css">
<link rel="stylesheet" href="assets/ui/cards.css">
<link rel="stylesheet" href="assets/motion/motion.css">
<link rel="stylesheet" href="assets/backgrounds/backgrounds.css">
<link rel="stylesheet" href="assets/layout/layout.css">
<link rel="stylesheet" href="assets/icons/icon.css">
<style>
:root {${pal}
  --font-display: ${th ? th.font : '"Geist"'}, system-ui, sans-serif;
  --font-text: ${th ? th.font : '"Geist"'}, system-ui, sans-serif;
  --font-mono: "Geist Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
  --display-weight: 500;
  --display-tracking: -0.035em;
  --display-tracking-xl: -0.045em;
}
</style>
${fragments.length ? '<link rel="stylesheet" href="assets/ui/base.css">\n' + fragments.map((f) => `<link rel="stylesheet" href="assets/ui/${f}/fragment.css">`).join('\n') : ''}
<link rel="stylesheet" href="site.css?v=${V.css}">
<script>document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)</script>
<script src="assets/backgrounds/backgrounds.js"></script>
<script>document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)</script>
<link rel="modulepreload" href="assets/moments/moments.js">
<link rel="modulepreload" href="assets/moments/lib.js">
${moments.map((m) => `<link rel="modulepreload" href="assets/moments/${m}/moment.js">`).join('\n')}
</head>
`;
}

function nav({ onHome }) {
  const to = (id) => (onHome ? `#${id}` : `index.html#${id}`);
  const links = site.nav.map((l) => `<div class="nav__item"><a class="nav__link" href="${to(l.id)}"${!onHome && l.id === 'work' ? ' aria-current="page"' : ''} data-ar="${att(l.ar)}">${esc(l.en)}</a></div>`).join('');
  return `<header class="nav nav--centre">
  <div class="wrap nav__bar">
    ${T('a', site.skip, 'class="skip-link" href="#top"')}
    <a class="nav__logo" href="${onHome ? '#top' : 'index.html'}"><span class="mark" data-mark="arc" aria-hidden="true"></span><span data-ar="${att(site.name.ar)}">${esc(site.name.en)}</span></a>
    <nav class="nav__links" ${A({ en: 'Main', ar: 'الرئيسية' })}>${links}</nav>
    <div class="nav__actions">
      <a class="nav__link lang-link" href="?lang=ar" lang="ar" data-lang-link>${esc(site.langOther.en)}</a>
      <button class="motion-toggle" type="button" aria-pressed="false" ${A(site.pause)} data-motion-toggle><svg viewBox="0 0 20 20" aria-hidden="true"><path class="i-pause" d="M7 5v10M13 5v10"/><path class="i-play" d="M7 4.5v11l9-5.5z"/></svg></button>
      <a class="btn btn--primary" href="${MAIL}" data-ar="${att(site.email.ar)}">${esc(site.email.en)}</a>
    </div>
    <button class="nav__toggle" type="button" aria-expanded="false" ${A(site.menu)}>
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
    </button>
  </div>
</header>
`;
}

function footer({ onHome, next, current }) {
  const to = (id) => (onHome ? `#${id}` : `index.html#${id}`);
  const pageLinks = site.nav.map((l) => `<li><a href="${to(l.id)}" data-ar="${att(l.ar)}">${esc(l.en)}</a></li>`).join('');
  const nextRow = next
    ? `<p class="closing__next"><span class="muted" data-ar="${att(site.nextLabel.ar)}">${esc(site.nextLabel.en)}</span> <a class="link" href="${next.slug}.html"><span data-ar="${att(next.name.ar)}">${esc(next.name.en)}</span>${arrow}</a></p>`
    : '';
  return `<footer class="footer closing footer--statement" id="contact" aria-labelledby="close-h">
  <div class="wrap">
    <div class="closing__cta close--type">
      <div class="section-head">
        ${T('h2', site.closeH, 'id="close-h"')}
        <p class="mail-row close-mail"><span data-ar="${att(site.closeShort.ar)}">${esc(site.closeShort.en)}</span> <span class="mail-pair"><a href="${MAIL}">${esc(EMAIL)}</a><button class="copy-mail" type="button" data-copy="${EMAIL}" aria-label="Copy the email address" data-ar-aria="انسخ عنوان البريد"><svg class="i-copy" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5"/><path d="M10.5 3.5v-.5A1.5 1.5 0 0 0 9 1.5H4A1.5 1.5 0 0 0 2.5 3v5A1.5 1.5 0 0 0 4 9.5h.5"/></svg><svg class="i-done" viewBox="0 0 16 16" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7"/></svg></button></span></p>
      </div>
      <a class="btn btn--primary btn--xl btn--wide" href="${MAIL}"><span data-ar="${att(site.email.ar)}">${esc(site.email.en)}</span>${arrow}</a>
      ${nextRow}
    </div>
    <div class="closing__links foot">
      <a class="nav__logo" href="${onHome ? '#top' : 'index.html'}"><span class="mark" data-mark="arc" aria-hidden="true"></span><span data-ar="${att(site.name.ar)}">${esc(site.name.en)}</span></a>
      <ul class="foot__links">${pageLinks}${LINKEDIN ? `<li><a href="${LINKEDIN}" rel="me">${esc(site.linkedin.en)}</a></li>` : ''}<li><a class="lang-link" href="?lang=ar" lang="ar" data-lang-link>${esc(site.langOther.en)}</a></li></ul>
      <p class="foot__legal">&copy; 2026 <span data-ar="${att(site.name.ar)}">${esc(site.name.en)}</span></p>
    </div>
  </div>
</footer>
`;
}

const scripts = `<script type="module" src="site.js?v=${V.js}"></script>
<script type="module" src="assets/system.js"></script>
<script type="module" src="assets/motion/motion.js"></script>
<script type="module" src="assets/layout/layout.js"></script>
</body>
</html>
`;

// ---------------------------------------------------------------- the steps of a story: picture, title, two lines, side by side
function chapters({ id, h, steps, slug }) {
  const two = steps.length === 4 || steps.length === 2;
  const lis = steps.map((s) => `
        <li class="step">
          <div class="set">${s.pics[0] === 'ieee/lockup' ? shot('ieee/lockup', { r: 2.25, cls: 'shot--white', sizes: '(max-width: 639px) 92vw, 46vw' }) : shots(s.pics, two ? [92, 56, 616] : [92, 46, 395]).join('')}</div>
          <div class="step__words">${T('h3', s.h)}${T('p', s.p)}</div>
        </li>`).join('');
  return `
  <section class="section" id="${id}" aria-labelledby="${id}-h">
    <div class="wrap">
      ${T('h2', h, `id="${id}-h" class="steps__h"`)}
      <ol class="steps steps--${steps.length}" role="list">${lis}
      </ol>
    </div>
  </section>`;
}

// ---------------------------------------------------------------- the home page
// Bug Hunter's level 07 played live: the loop reads past its array, the line is fixed, the result comes up.
// The markup is the finished state (no script, reduced motion); site.js plays it from the bug.
function heroHome() {
  const L = (n, code, cls = '') => `<li${cls ? ` class="${cls}"` : ''}><i>${n}</i><code>${code}</code></li>`;
  const k = (s) => `<span class="k">${s}</span>`, n = (s) => `<span class="n">${s}</span>`, f = (s) => `<span class="f">${s}</span>`;
  const cells = [3, 1, 4, 1, 5].map((v, i) => `<li><i>${i}</i><b>${v}</b></li>`).join('') + '<li class="fix__past"><i>5</i><b>?</b></li>';
  const screen = (name) => img('bug-hunter/' + name, { en: '', ar: '' }, '(max-width: 1259px) 280px, 246px', true).replace('<img ', `<img class="fix__shot fix__shot--${name}" `);
  return `
  <section class="hero hero--fix" data-enter aria-labelledby="hero-h">
    <div class="wrap"><div class="hero-text">
      <div class="fix-head">
        ${T('h1', home.h1, 'id="hero-h"')}
        <div class="fix-head__side">
          ${T('p', home.lead, 'class="hero__lead"')}
          <div class="btn-row"><a class="btn btn--primary" href="${MAIL}" data-ar="${att(site.email.ar)}">${esc(site.email.en)}</a><a class="btn btn--secondary" href="#work" data-ar="${att(home.seeWork.ar)}">${esc(home.seeWork.en)}</a></div>
        </div>
      </div>
      <div class="hero__stage fix" data-fix>
        <div class="fix__top">
          ${T('p', home.appH, 'class="fix__title"')}
          <p class="link-row"><a class="link" href="bug-hunter.html"><span data-ar="${att(home.appLink.ar)}">${esc(home.appLink.en)}</span>${arrow}</a><a class="link" href="${PLAY}" rel="noopener"><span data-ar="${att(home.playLink.ar)}">${esc(home.playLink.en)}</span>${arrow}</a></p>
        </div>
        <div class="fix__play" role="img" ${A(home.fixAria)}>
          <div class="fix__code" dir="ltr">
            <div class="fix__bar"><span>loops.cpp</span><span class="fix__level">LEVEL 07</span><span class="fix__chip" data-fix-chip>1 error</span></div>
            <ol class="fix__lines">
              ${L(9, `${k('int')} a[${n(5)}] = {${[3, 1, 4, 1, 5].map(n).join(', ')}};`)}
              ${L(10, `${k('int')} total = ${n(0)};`)}
              ${L(11, `${k('for')} (${k('int')} i = ${n(0)}; i <span class="fix__op" data-fix-op>&lt;</span> ${n(5)}; i++)`, 'fix__bug')}
              ${L(12, '  total += a[<span>i</span>];')}
              ${L(13, `${f('cout')} &lt;&lt; total;`)}
            </ol>
            <div class="fix__out"><span>output</span><b data-fix-out>14</b></div>
          </div>
          <div class="fix__trace" dir="ltr">
            <div class="fix__row"><ol class="fix__cells">${cells}</ol><span class="fix__at"></span></div>
            <div class="fix__sum"><span>total</span><b data-fix-total>14</b></div>
            <span class="fix__check" data-ar="${att(home.fixCheck.ar)}">${esc(home.fixCheck.en)}</span>
          </div>
        </div>
        <div class="fix__phone" aria-hidden="true">${screen('result')}${screen('game')}</div>
      </div>
    </div></div>
  </section>`;
}

function statement() {
  return `
  <section class="section statement" id="reels-proof" aria-labelledby="st-h">
    <div class="wrap">
      <div class="grid statement__grid">
        <div class="span-6 statement__text">
          <div class="statement__host" data-moment="liquid-type" data-moment-opts='{"strength": 1}'>
            ${T('h2', home.statement, 'id="st-h" class="mo-lt__type statement__line"')}
          </div>
          ${T('p', home.statementLine, 'class="statement__lead"')}
          <a class="link statement__link" href="reels.html"><span data-ar="${att(home.statementLink.ar)}">${esc(home.statementLink.en)}</span>${arrow}</a>
        </div>
        <div class="span-6 start-7 statement__reels">
          <a class="statement__reel m-zoom" href="reels.html" ${A({ en: 'Watch C++ in a minute', ar: 'شاهد ⁦C++⁩ في دقيقة' })}><video data-hero-video muted loop playsinline preload="none" poster="video/cpp-in-a-minute.webp" width="540" height="960" aria-hidden="true" tabindex="-1"><source src="video/cpp-in-a-minute.mp4" type="video/mp4"></video></a>
          <a class="statement__reel m-zoom" href="reels.html" ${A({ en: 'Watch the C++ cheat sheet', ar: 'شاهد ملخّص ⁦C++⁩' })}><video data-hero-video muted loop playsinline preload="none" poster="video/cpp-cheat-sheet.webp" width="540" height="960" aria-hidden="true" tabindex="-1"><source src="video/cpp-cheat-sheet.mp4" type="video/mp4"></video></a>
        </div>
      </div>
    </div>
  </section>`;
}

// the picture is the card: one cover size for every project, on the project's own colour, its name and one line under it
function workGrid() {
  const cover = (p) => {
    const [a, b, c] = shots(p.cover, [92, 46, 395], { still: true });
    return p.slug === 'ieee-sight' ? `${a}<span class="set__col">${b}${c}</span>` : a + (b || '') + (c || '');
  };
  const card = (p) => `<li><a class="cover" href="${p.slug}.html">
            <span class="set cover__pic${p.slug === 'ieee-sight' ? ' set--board' : ''}" role="img" ${A(p.coverAlt)}>${cover(p)}</span>
            <span class="cover__words">${T('h3', p.name, 'class="cover__name"')}${T('p', p.card, 'class="cover__line"')}</span>
          </a></li>`;
  return `
  <section class="section" id="work" aria-labelledby="work-h">
    <div class="wrap">
      <div class="grid head-row">
        ${T('h2', home.workH, 'id="work-h" class="span-5"')}
        ${T('p', home.workP, 'class="span-6 start-7 muted-lead"')}
      </div>
      <ul class="covers" role="list">
          ${projects.map(card).join('\n          ')}
      </ul>
    </div>
  </section>`;
}

function services() {
  const rows = home.services.map((s) => `<li>${T('h3', s, 'class="offer__name"')}${T('p', s.p, 'class="offer__line"')}</li>`).join('');
  return `
  <section class="section ground-surface" id="services" aria-labelledby="sv-h">
    <div class="wrap">
      <div class="grid head-row">
        ${T('h2', home.servicesH, 'id="sv-h" class="span-5"')}
        ${T('p', home.servicesP, 'class="span-6 start-7 muted-lead"')}
      </div>
      <ul class="offers" role="list">${rows}</ul>
    </div>
  </section>`;
}

function about() {
  const tools = home.tools.map((t) => `<li><img src="assets/icons/${t.icon}.svg" alt="" width="28" height="28" loading="lazy" decoding="async" data-icon="${t.icon}">${esc(t.name)}</li>`).join('');
  return `
  <section class="section about" id="about" aria-labelledby="ab-h">
    <div class="wrap">
      <div class="about__grid">
        <div class="about__photo">${img('amer/table', home.aboutAlt, '(max-width: 1099px) 92vw, 680px')}</div>
        <div class="about__text">
          ${T('h2', home.aboutH, 'id="ab-h"')}
          ${home.aboutP.map((p) => T('p', p, 'class="about__p"')).join('\n          ')}
          <ul class="tools" ${A({ en: 'Tools I use', ar: 'الأدوات التي أستخدمها' })}>${tools}</ul>
        </div>
      </div>
    </div>
  </section>`;
}

function buildHome() {
  const body = `<body>
${nav({ onHome: true })}
<main id="top">
${heroHome()}
${workGrid()}
${statement()}
${chapters({ slug: 'home', id: 'process', h: home.processH, steps: home.process })}
${services()}
${about()}
</main>
${footer({ onHome: true })}
<nav class="actionbar" ${A({ en: 'Quick actions', ar: 'إجراءات سريعة' })}><a class="btn btn--primary" href="${MAIL}" data-ar="${att(site.email.ar)}">${esc(site.email.en)}</a></nav>
${scripts}`;
  return head({ title: home.title, desc: home.desc, path: '', moments: ['liquid-type'] }) + body;
}

// ---------------------------------------------------------------- a project page
function heroProject(p) {
  const action = p.galleries[0].kind === 'reels' ? { en: 'Watch the reels', ar: 'شاهد الفيديوهات' } : p.galleries[0].kind === 'posts' ? { en: 'See the posts', ar: 'شاهد المنشورات' } : { en: 'See the screens', ar: 'شاهد الشاشات' };
  const facts = p.facts.map((f) => esc(f.en) + '.').join(' ');
  const factsAr = p.facts.map((f) => f.ar + '.').join(' ');
  const clip = (v, r) => `<span class="shot shot--clip" style="--r:${r}"><video data-hero-video muted loop playsinline preload="none" poster="video/${v}.webp" tabindex="-1"><source src="video/${v}.mp4" type="video/mp4"></video></span>`;
  const stills = p.show ? shots(p.show, p.show.length === 5 ? [230, 118, 1216] : p.show.length === 3 ? [140, 130, 1248] : [120, 92, 1264], { now: true }) : [];
  const show = p.slug === 'reels' ? ['cpp-in-a-minute', 'cpp-cheat-sheet', 'python-in-a-minute', 'i-plus-plus'].map((v) => clip(v, 0.5625)).join('')
    : p.slug === 'workplace' ? clip(p.heroVideo, 1.6) + `<span class="set__col">${shots(p.show, [92, 92, 860]).join('')}</span>` : stills.join('');
  return `
  <section class="hero hero--work" data-enter aria-labelledby="hero-h">
    <div class="wrap"><div class="hero-text">
      <div class="fix-head">
        ${T('h1', p.h1, 'id="hero-h"')}
        <div class="fix-head__side">
          ${T('p', p.lead, 'class="hero__lead"')}
          <div class="btn-row"><a class="btn btn--primary" href="${MAIL}" data-ar="${att(site.email.ar)}">${esc(site.email.en)}</a><a class="btn btn--secondary" href="#gallery" data-ar="${att(action.ar)}">${esc(action.en)}</a></div>
        </div>
      </div>
      <div class="hero__stage set show show--${p.slug}" role="group" ${A(p.heroAlt)}>${show}</div>
      <p class="hero__proof" data-ar="${att(factsAr)}">${facts}</p>
    </div></div>
  </section>`;
}

function gallery(g, i, p) {
  const id = i === 0 ? 'gallery' : `gallery-${i + 1}`;
  const proof = i === 0 ? (p.proofs || (p.proof ? [p.proof] : [])).map((x) => `<a class="link" href="${LINKS[x.href]}" rel="noopener"><span data-ar="${att(x.ar)}">${esc(x.en)}</span>${arrow}</a>`).join(' ') : '';
  const head = `<div class="grid head-row">${T('h2', g.h, `id="${id}-h" class="span-5"`)}<div class="span-6 start-7 stack-4">${T('p', g.p, 'class="muted-lead"')}${proof}</div></div>`;
  if (g.kind === 'reels' && g.items.length === 1) {
    const [v, en, ar] = g.items[0];
    const proof = p.proof ? `<a class="link" href="${LINKS[p.proof.href]}" rel="noopener"><span data-ar="${att(p.proof.ar)}">${esc(p.proof.en)}</span>${arrow}</a>` : '';
    return `
  <section class="section" id="${id}" aria-labelledby="${id}-h">
    <div class="wrap">
      <div class="grid reel-split">
        <div class="span-5 stack-4">${T('h2', g.h, `id="${id}-h"`)}${T('p', g.p, 'class="muted-lead"')}${proof}</div>
        <div class="reel-stage span-6 start-7">
          <figure class="reel">
            <button class="reel__play m-zoom" type="button" data-reel="${v}" aria-label="${att('Play ' + en)}" data-ar-aria="${att('شغّل ' + ar)}">
              <img src="video/${v}.webp" width="540" height="960" alt="${att(en)}" data-ar-alt="${att(ar)}" loading="lazy" decoding="async" data-source="client" data-subject="${att(en)}">
              <span class="reel__disc" aria-hidden="true"><svg viewBox="0 0 20 20"><path d="M7 4.5v11l9-5.5z"/></svg></span>
            </button>
            <span class="reel__title" data-ar="${att(ar)}">${esc(en)}</span>
          </figure>
        </div>
      </div>
    </div>
  </section>`;
  }
  if (g.kind === 'reels') {
    const inner = `<div class="grid reels reels--${g.items.length}">${g.items.map(([v, en, ar]) => `
          <figure class="reel span-2">
            <button class="reel__play m-zoom" type="button" data-reel="${v}" aria-label="${att('Play ' + en)}" data-ar-aria="${att('شغّل ' + ar)}">
              <img src="video/${v}.webp" width="540" height="960" alt="${att(en)}" data-ar-alt="${att(ar)}" loading="lazy" decoding="async" data-source="client" data-subject="${att(en)}">
              <span class="reel__disc" aria-hidden="true"><svg viewBox="0 0 20 20"><path d="M7 4.5v11l9-5.5z"/></svg></span>
            </button>
            <span class="reel__title" data-ar="${att(ar)}">${esc(en)}</span>
          </figure>`).join('')}
        </div>`;
    return `
  <section class="section" id="${id}" style="--h: 1; --hm: 1" aria-labelledby="${id}-h">
    <div class="wrap">
      ${head}
      ${inner}
    </div>
  </section>`;
  }
  const keys = g.items.map(([k]) => k), row = (ks, room, cls = '') => `<div class="set${cls}">${shots(ks, room).join('')}</div>`;
  const part = (ks) => `<div class="set__part">${shots(ks, [92, 70, 624]).join('')}</div>`;
  const pics = g.kind === 'phones' && keys.length === 6 ? `<div class="set set--six">${part(keys.slice(0, 3))}${part(keys.slice(3))}</div>`   // three and three when the page is narrow or zoomed
    : g.kind === 'phones' ? row(keys, [92, 70, 880], ' set--few')
    : p.slug === 'ieee-sight' && g.kind === 'posts' ? row(['ieee/triptych'], [92, 92, 1280])   // the three SIGHT posts: one unbroken picture
    : g.kind === 'tablets' || g.kind === 'posts' ? `<div class="set set--lead" style="--r:${ratio(keys[0]).toFixed(4)}">${shots(keys, [276, 180, 1248]).join('')}</div>`
    : g.kind === 'logo' ? row(keys, [150, 92, 1280], ' set--logo')
    : row(keys, [92 * keys.length, 92 * keys.length, 1280], ' set--stack');
  return `
  <section class="section" id="${id}" aria-labelledby="${id}-h">
    <div class="wrap">
      ${head}
      <div class="gallery">${pics}</div>
    </div>
  </section>`;
}

// ---------------------------------------------------------------- how it is built: the stack as plain rows beside real code
function builtSection(p) {
  const b = p.built;
  if (!b) return '';
  const rows = b.stack.map((r) => `<li>${T('strong', r.h, 'class="built__name"')}${T('p', r.p, 'class="built__line"')}</li>`).join('');
  const shots = b.code.map(([k, en, ar, cen, car]) => `<figure class="built__code">${shot(k, { sizes: '(min-width: 1024px) 720px, 92vw' })}${cen ? T('figcaption', { en: cen, ar: car }, 'class="built__cap"') : ''}</figure>`).join('');
  return `
  <section class="section built" id="built" style="--h: ${b.code.length > 1 ? 2 : 1}; --hm: 2" aria-labelledby="built-h">
    <div class="wrap">
      <div class="grid head-row">${T('h2', b.h, 'id="built-h" class="span-5"')}${T('p', b.p, 'class="span-6 start-7 muted-lead"')}</div>
      <div class="grid built__grid">
        <ul class="built__stack ${shots ? 'span-5' : 'span-12'}" role="list">${rows}</ul>
        ${shots ? `<div class="built__shots span-6 start-7">${shots}</div>` : ''}
      </div>
    </div>
  </section>`;
}

function buildProject(p, next) {
  const body = `<body class="pj pj--${p.slug}">
${nav({ onHome: false })}
<main id="top">
${heroProject(p)}
${chapters({ slug: p.slug, id: 'story', h: p.storyH, steps: p.story })}
${p.galleries.map((g, i) => gallery(g, i, p)).join('\n')}
${builtSection(p)}
</main>
${footer({ onHome: false, next, current: p })}
<nav class="actionbar" ${A({ en: 'Quick actions', ar: 'إجراءات سريعة' })}><a class="btn btn--primary" href="${MAIL}" data-ar="${att(site.email.ar)}">${esc(site.email.en)}</a></nav>
${scripts}`;
  return head({ title: p.title, desc: p.desc, path: `${p.slug}.html`, theme: p.theme, hero: p.slug }) + body;
}

// ---------------------------------------------------------------- write
const made = [['index.html', buildHome()], ...projects.map((p, i) => [`${p.slug}.html`, buildProject(p, projects[(i + 1) % projects.length])])];
if (listing) { console.log(JSON.stringify([...used])); process.exit(0); }
for (const [f, html] of made) fs.writeFileSync(f, html);
// the first site lived at work/<name>.html: those addresses now forward to the new pages
const moved = { 'bug-hunter': 'bug-hunter', reels: 'reels', wasla: 'wasla', masar: 'masar', 'travel-jo': 'travel-jo' };
fs.mkdirSync('work', { recursive: true });
for (const [from, to] of Object.entries(moved)) {
  fs.writeFileSync(`work/${from}.html`, `<!doctype html><meta charset="utf-8"><title>Moved</title><meta name="robots" content="noindex"><link rel="canonical" href="${ORIGIN}${to}.html"><meta http-equiv="refresh" content="0; url=../${to}.html"><script>location.replace('../${to}.html'+location.search)</script><a href="../${to}.html">${to}</a>\n`);
}
console.log('built index.html and', projects.length, 'project pages');
