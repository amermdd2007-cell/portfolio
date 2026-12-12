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
import { site, home, projects, EMAIL, LINKEDIN, PLAY, IG_BH, IG_WASLA, WASLA_SITE, VWS, VWS_VIDEO } from './content.mjs';
const LINKS = { PLAY, IG_BH, IG_WASLA, WASLA_SITE, VWS, VWS_VIDEO };

const media = JSON.parse(fs.readFileSync('tools/media.json', 'utf8'));
const heroes = JSON.parse(fs.readFileSync('tools/heroes.json', 'utf8'));
const pairsMeta = fs.existsSync('tools/pairs.json') ? JSON.parse(fs.readFileSync('tools/pairs.json', 'utf8')) : {};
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
function pic(key, alt, { sizes = '100vw', cls = 'frame__img', eager = false, now = false, subject = '' } = {}) {
  const altA = `alt="${att(alt.en)}" data-ar-alt="${att(alt.ar)}"`;
  const load = eager ? 'fetchpriority="high"' : now ? 'loading="eager"' : 'loading="lazy"';
  const c = cls ? ` class="${cls}"` : '';
  if (key.startsWith('pair:')) {
    const m = pairsMeta[key];
    if (!m) throw new Error('no pair ' + key);
    return `<img${c} src="img/pair/${m.file}-${m.widths[1]}.webp" srcset="img/pair/${m.file}-${m.widths[0]}.webp ${m.widths[0]}w, img/pair/${m.file}-${m.widths[1]}.webp ${m.widths[1]}w" sizes="${sizes}" width="${m.w}" height="${m.h}" ${altA} ${load} decoding="async" data-source="client" data-subject="${att(subject || alt.en)}">`;
  }
  if (key.startsWith('video:')) {
    const v = key.slice(6);
    return `<img${c} src="video/${v}.webp" width="540" height="960" ${altA} ${load} decoding="async" data-source="client" data-subject="${att(subject || alt.en)}">`;
  }
  const m = media[key];
  if (!m) throw new Error('no picture ' + key);
  const [p, n] = key.split('/');
  const srcset = m.widths.map((w) => `img/${p}/${n}-${w}.webp ${w}w`).join(', ');
  return `<img${c} src="img/${p}/${n}-${m.widths[m.widths.length - 1]}.webp" srcset="${srcset}" sizes="${sizes}" width="${m.w}" height="${m.h}" ${altA} ${load} decoding="async" data-source="client" data-subject="${att(subject || alt.en)}">`;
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
  const projLinks = projects.map((p) => `<li><a href="${p.slug}.html" data-ar="${att(p.name.ar)}">${esc(p.name.en)}</a></li>`).join('');
  const pageLinks = site.nav.map((l) => `<li><a href="${to(l.id)}" data-ar="${att(l.ar)}">${esc(l.en)}</a></li>`).join('');
  const contact = [
    `<li class="mail-row"><a href="${MAIL}">${esc(EMAIL)}</a><button class="copy-mail" type="button" data-copy="${EMAIL}" aria-label="Copy the email address" data-ar-aria="انسخ عنوان البريد"><svg class="i-copy" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5"/><path d="M10.5 3.5v-.5A1.5 1.5 0 0 0 9 1.5H4A1.5 1.5 0 0 0 2.5 3v5A1.5 1.5 0 0 0 4 9.5h.5"/></svg><svg class="i-done" viewBox="0 0 16 16" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7"/></svg></button></li>`,
    LINKEDIN ? `<li><a href="${LINKEDIN}" rel="me">${esc(site.linkedin.en)}</a></li>` : '',
  ].join('');
  const nextRow = next
    ? `<p class="closing__next"><span class="muted" data-ar="${att(site.nextLabel.ar)}">${esc(site.nextLabel.en)}</span> <a class="link" href="${next.slug}.html"><span data-ar="${att(next.name.ar)}">${esc(next.name.en)}</span>${arrow}</a></p>`
    : '';
  return `<footer class="footer closing footer--statement" id="contact" aria-labelledby="close-h">
  <div class="wrap">
    <div class="closing__cta close--type">
      <div class="section-head">
        ${next ? T('h2', { en: site.closeProject.en.replace('{name}', current.name.en), ar: site.closeProject.ar.replace('{name}', current.name.ar) }, 'id="close-h"') : T('h2', site.closeH, 'id="close-h"')}
        <p class="mail-row close-mail"><span data-ar="${att(site.closeShort.ar)}">${esc(site.closeShort.en)}</span> <span class="mail-pair"><a href="${MAIL}">${esc(EMAIL)}</a><button class="copy-mail" type="button" data-copy="${EMAIL}" aria-label="Copy the email address" data-ar-aria="انسخ عنوان البريد"><svg class="i-copy" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5"/><path d="M10.5 3.5v-.5A1.5 1.5 0 0 0 9 1.5H4A1.5 1.5 0 0 0 2.5 3v5A1.5 1.5 0 0 0 4 9.5h.5"/></svg><svg class="i-done" viewBox="0 0 16 16" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7"/></svg></button></span></p>
      </div>
      <a class="btn btn--primary btn--xl btn--wide" href="${MAIL}"><span data-ar="${att(site.email.ar)}">${esc(site.email.en)}</span>${arrow}</a>
    </div>
    <div class="closing__links">
      <div class="grid">
        <div class="span-3 stack-4">
          <a class="nav__logo" href="${onHome ? '#top' : 'index.html'}"><span class="mark" data-mark="arc" aria-hidden="true"></span><span data-ar="${att(site.name.ar)}">${esc(site.name.en)}</span></a>
          ${T('p', site.footerLede, 'class="footer__lede"')}
          ${nextRow}
        ${onHome ? `<p class="footer__review" data-ar="${att(site.reviewLead.ar)}">${esc(site.reviewLead.en)}</p><ul class="footer__start"><li><a class="link" href="ieee-sight.html">IEEE SIGHT PU</a></li><li><a class="link" href="bug-hunter.html">Bug Hunter</a></li><li><a class="link" href="bug-hunter-launch.html" data-ar="${att(projects.find((x) => x.slug === 'bug-hunter-launch').name.ar)}">${esc(projects.find((x) => x.slug === 'bug-hunter-launch').name.en)}</a></li></ul>` : ''}
        </div>
        <div class="span-3 start-5 footer__col">${T('h3', site.colProjects)}<ul>${projLinks}</ul></div>
        <div class="span-2 start-8 footer__col">${T('h3', site.colPages)}<ul>${pageLinks}</ul></div>
        <div class="span-3 start-10 footer__col">${T('h3', site.colContact)}<ul>${contact}</ul></div>
      </div>
      <div class="footer__legal">
        <span>&copy; 2026 <span data-ar="${att(site.name.ar)}">${esc(site.name.en)}</span></span>
        <a class="lang-link" href="?lang=ar" lang="ar" data-lang-link>${esc(site.langOther.en)}</a>
      </div>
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

// ---------------------------------------------------------------- the pinned story (pinned-chapters)
function chapters({ id, h, steps, sizes = '(min-width: 1024px) 628px, (min-width: 640px) 45vw, 92vw' }) {
  const lis = steps.map((s) => `
          <li class="mo-pc__step">
            ${T('h3', s.h)}
            ${T('p', s.p)}
            <figure class="mo-pc__visual${s.img.startsWith('pair:') ? ' is-pair' : ''}">${pic(s.img, s.alt, { cls: '', sizes })}</figure>
          </li>`).join('');
  return `
  <section class="section" id="${id}" style="--h: 2; --hm: 2" data-moment="pinned-chapters" aria-labelledby="${id}-h">
    <div class="wrap mo-pc__grid">
      <div class="mo-pc__text">
        ${T('h2', h, `id="${id}-h"`)}
        <ol class="mo-pc__steps">${lis}
        </ol>
      </div>
      <div class="mo-pc__visuals frame"></div>
    </div>
  </section>`;
}

// ---------------------------------------------------------------- the home page
function heroHome() {
  const h = heroes.home;
  return `
  <section class="hero hero--collage" data-enter aria-labelledby="hero-h">
    <div class="wrap"><div class="hero-text grid hero__grid">
      <div class="hero__text span-5">
        ${T('h1', home.h1, 'id="hero-h"')}
        ${T('p', home.lead, 'class="hero__lead"')}
        <div class="btn-row"><a class="btn btn--primary" href="${MAIL}" data-ar="${att(site.email.ar)}">${esc(site.email.en)}</a><a class="btn btn--secondary" href="#work" data-ar="${att(home.seeWork.ar)}">${esc(home.seeWork.en)}</a></div>
        <p class="hero__proof"><a class="link" href="bug-hunter.html#gallery"><span data-ar="${att(home.proof.ar)}">${esc(home.proof.en)}</span>${arrow}</a></p>
      </div>
      <div class="hero__art span-6 start-7">
        <div class="ly-piece ly-piece--main hero-work" role="img" ${A(home.heroAria)}><img src="img/hero/home-${h.widths[1]}.webp" srcset="img/hero/home-${h.widths[0]}.webp ${h.widths[0]}w, img/hero/home-${h.widths[1]}.webp ${h.widths[1]}w" sizes="(min-width: 1024px) 700px, 92vw" width="${h.w}" height="${h.h}" alt="" fetchpriority="high" decoding="async" data-source="client" data-subject="${att(home.heroAria.en)}"></div>
        <div class="ly-piece ly-piece--note d-card bh-card" aria-hidden="true" data-ly-steps="700" dir="ltr">
          <div class="d-card__row"><b class="d-card__title">Bug Hunter · Level 07</b><span class="d-chip" data-step data-step-at="4">Fixed</span></div>
          <div class="d-note__line" data-step><svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6" fill="none" stroke="#ef6b5b" stroke-width="1.8"/><path d="M8 4.8v3.6M8 10.9v.1" stroke="#ef6b5b" stroke-width="1.8" stroke-linecap="round"/></svg><span><b>Line 11</b>: index 5 out of bounds</span></div>
          <div class="d-note__line" data-step><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" fill="none" stroke="#5fcf8d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Changed <b>i &lt;= 5</b> to <b>i &lt; 5</b></span></div>
          <div class="d-note__line" data-step><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" fill="none" stroke="#5fcf8d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Output: <b>14</b></span></div>
        </div>
      </div>
    </div></div>
  </section>`;
}

function appFrame() {
  const h = heroes['home-bh'];
  return `
  <section class="section" id="bug-hunter" aria-labelledby="bh-h">
    <div class="wrap">
      <div class="grid">
        ${T('h2', home.appH, 'id="bh-h" class="span-5"')}
        <div class="span-6 start-7 stack-4">${T('p', home.appP, 'class="muted-lead"')}<p class="link-row"><a class="link" href="bug-hunter.html"><span data-ar="${att(home.appLink.ar)}">${esc(home.appLink.en)}</span>${arrow}</a><a class="link" href="${PLAY}" rel="noopener"><span data-ar="${att(home.playLink.ar)}">${esc(home.playLink.en)}</span>${arrow}</a></p></div>
      </div>
      <a class="bh-real m-zoom" href="bug-hunter.html#gallery" ${A(home.appAria)}><img src="img/hero/home-bh-${h.widths[1]}.webp" srcset="img/hero/home-bh-${h.widths[0]}.webp ${h.widths[0]}w, img/hero/home-bh-${h.widths[1]}.webp ${h.widths[1]}w" sizes="(min-width: 1360px) 1188px, 90vw" width="${h.w}" height="${h.h}" alt="${att(home.appAria.en)}" data-ar-alt="${att(home.appAria.ar)}" loading="lazy" decoding="async" data-source="client" data-subject="${att(home.appAria.en)}"></a>
    </div>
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
          <a class="statement__reel m-zoom" href="reels.html" ${A({ en: 'Watch C++ in a minute', ar: 'شاهد ⁦C++⁩ في دقيقة' })}>${pic('video:cpp-in-a-minute', { en: '', ar: '' }, { cls: '', sizes: '(min-width: 1024px) 302px, 45vw' })}</a>
          <a class="statement__reel m-zoom" href="reels.html" ${A({ en: 'Watch the C++ cheat sheet', ar: 'شاهد ملخّص ⁦C++⁩' })}>${pic('video:cpp-cheat-sheet', { en: '', ar: '' }, { cls: '', sizes: '(min-width: 1024px) 302px, 45vw' })}</a>
        </div>
      </div>
    </div>
  </section>`;
}

function workGrid() {
  // the two projects after Bug Hunter (which has its own section above) open the grid as big cards; the rest follow three a row
  const FEATURED = ['ieee-sight', 'wasla'];
  const list = projects.filter((p) => p.slug !== 'bug-hunter');
  const big = FEATURED.map((s) => list.find((p) => p.slug === s)).filter(Boolean);
  const rest = list.filter((p) => !FEATURED.includes(p.slug));
  const card = (p, span = 4, isBig = false) => {
    const cover = isBig && p.bigCover ? p.bigCover : p.cover;
    const coverAlt = isBig && p.bigCover ? p.bigCoverAlt : p.coverAlt;
    return `<a class="card card--row span-${span} work-card${isBig ? ' work-card--big' : ''}" href="${p.slug}.html">
          ${T('h3', p.name, 'class="t-card"')}
          ${T('p', p.card)}
          ${T('p', p.facts[0], 'class="card__role"')}
          ${p.cardRise && !isBig
            ? `<div class="panel panel--flush"><div class="stage"><div class="at-rise fit work-card__rise">${pic(cover, coverAlt, { cls: 'ui work-card__screen', sizes: '(min-width: 640px) 240px, 120px' })}</div></div></div>`
            : `<div class="panel panel--flush">${pic(cover, coverAlt, { sizes: isBig ? '(min-width: 1024px) 628px, (min-width: 640px) 88vw, 240px' : '(min-width: 640px) 620px, 240px' })}</div>`}
        </a>`;
  };
  return `
  <section class="section g2" id="work" aria-labelledby="work-h">
    <div class="wrap">
      <div class="group">
        <div class="grid head-row">
          ${T('h2', home.workH, 'id="work-h" class="span-5"')}
          ${T('p', home.workP, 'class="span-6 start-7 muted-lead"')}
        </div>
        <div class="grid work-row work-row--big">
          ${big.map((p) => card(p, 6, true)).join('\n          ')}
        </div>
      </div>
      <div class="grid work-row work-row--3">
          ${rest.map((p) => card(p, 4)).join('\n          ')}
      </div>
    </div>
  </section>`;
}

function services() {
  const rows = home.services.map((s) => `<li><span class="rows__name" data-ar="${att(s.ar)}">${esc(s.en)}</span>${T('p', s.p, 'class="rows__line"')}</li>`).join('');
  return `
  <section class="section ground-surface" id="services" aria-labelledby="sv-h">
    <div class="wrap">
      <div class="grid">
        <div class="span-5">
          ${T('h2', home.servicesH, 'id="sv-h"')}
          ${T('p', home.servicesP, 'class="muted-lead section-lead"')}
          <ul class="rows services-rows">${rows}</ul>
        </div>
        <div class="frame frame--photo span-6 start-7 services-pic">${pic(home.servicesImg, home.servicesAlt, { sizes: '(min-width: 1024px) 628px, 92vw' })}</div>
      </div>
    </div>
  </section>`;
}

function about() {
  const tools = home.tools.map((t) => `<li><img src="assets/icons/${t.icon}.svg" alt="" width="28" height="28" loading="lazy" decoding="async" data-icon="${t.icon}">${esc(t.name)}</li>`).join('');
  return `
  <section class="section ground-surface" id="about" aria-labelledby="ab-h">
    <div class="wrap">
      <div class="grid">
        ${T('h2', home.aboutH, 'id="ab-h" class="span-5"')}
        <div class="span-6 start-7 stack-4">
          ${home.aboutP.map((p) => T('p', p, 'class="about__p"')).join('\n          ')}
          <ul class="tools" ${A({ en: 'Tools I use', ar: 'الأدوات التي أستخدمها' })}>${tools}</ul>
        </div>
      </div>
      <div class="frame frame--photo about-pic"><img class="frame__img" src="img/hero/travel-jo-${heroes['travel-jo'].widths[1]}.webp" srcset="img/hero/travel-jo-${heroes['travel-jo'].widths[0]}.webp ${heroes['travel-jo'].widths[0]}w, img/hero/travel-jo-${heroes['travel-jo'].widths[1]}.webp ${heroes['travel-jo'].widths[1]}w" sizes="(min-width: 1360px) 1280px, 94vw" width="${heroes['travel-jo'].w}" height="${heroes['travel-jo'].h}" alt="${att(home.aboutAlt.en)}" data-ar-alt="${att(home.aboutAlt.ar)}" loading="lazy" decoding="async" data-source="client" data-subject="${att(home.aboutAlt.en)}"></div>
    </div>
  </section>`;
}

function buildHome() {
  const body = `<body>
${nav({ onHome: true })}
<main id="top">
${heroHome()}
${appFrame()}
${statement()}
${workGrid()}
${chapters({ id: 'process', h: home.processH, steps: home.process })}
${services()}
${about()}
</main>
${footer({ onHome: true })}
<nav class="actionbar" ${A({ en: 'Quick actions', ar: 'إجراءات سريعة' })}><a class="btn btn--primary" href="${MAIL}" data-ar="${att(site.email.ar)}">${esc(site.email.en)}</a></nav>
${scripts}`;
  return head({ title: home.title, desc: home.desc, path: '', moments: ['liquid-type', 'pinned-chapters'] }) + body;
}

// ---------------------------------------------------------------- a project page
function heroProject(p) {
  const action = p.galleries[0].kind === 'reels' ? { en: 'Watch the reels', ar: 'شاهد الفيديوهات' } : p.galleries[0].kind === 'posts' ? { en: 'See the posts', ar: 'شاهد المنشورات' } : { en: 'See the screens', ar: 'شاهد الشاشات' };
  const facts = p.facts.map((f) => esc(f.en) + '.').join(' ');
  const factsAr = p.facts.map((f) => f.ar + '.').join(' ');
  const h = heroes[p.slug];
  const pm = h.m;
  const img = `<picture>${pm ? `<source media="(max-width: 639px)" srcset="img/hero/${p.slug}-m-${pm.widths[0]}.webp ${pm.widths[0]}w, img/hero/${p.slug}-m-${pm.widths[1]}.webp ${pm.widths[1]}w" sizes="92vw" width="${pm.w}" height="${pm.h}">` : ''}<img class="pj-shot__img" src="img/hero/${p.slug}-${h.widths[1]}.webp" srcset="img/hero/${p.slug}-${h.widths[0]}.webp ${h.widths[0]}w, img/hero/${p.slug}-${h.widths[1]}.webp ${h.widths[1]}w" sizes="(min-width: 1280px) ${h.widths[0]}px, 92vw" width="${h.w}" height="${h.h}" alt="" fetchpriority="high" decoding="async" data-source="client" data-subject="${att(p.heroAlt.en)}"></picture>`;
  return `
  <section class="hero hero--centred" data-enter aria-labelledby="hero-h">
    <div class="wrap"><div class="hero-text">
      <div class="hero__c">
        ${T('h1', p.h1, 'id="hero-h"')}
        ${T('p', p.lead, 'class="hero__lead"')}
        <div class="btn-row"><a class="btn btn--primary" href="${MAIL}" data-ar="${att(site.email.ar)}">${esc(site.email.en)}</a><a class="btn btn--secondary" href="#gallery" data-ar="${att(action.ar)}">${esc(action.en)}</a></div>
        <p class="hero__proof" data-ar="${att(factsAr)}">${facts}</p>
      </div>
      <div class="hero__window pj-window pj-window--${p.slug}" role="img" ${A(p.heroAlt)}>
        <div class="ly-piece pj-shot pj-shot--${h.widths[0] > 1000 ? 'five' : 'three'}" aria-hidden="true">${p.heroVideo ? `<video class="pj-video" data-hero-video muted loop playsinline preload="none" poster="video/${p.heroVideo}.webp" width="1600" height="1000" aria-hidden="true"><source src="video/${p.heroVideo}.webm" type="video/webm"><source src="video/${p.heroVideo}.mp4" type="video/mp4"></video>` : img}</div>
      </div>
    </div></div>
  </section>`;
}

// a gallery is one composed picture a row (tools/media.py makes img/sheet/<slug>-<n>-<w>.webp from tools/galleries.json)
const sheets = fs.existsSync('tools/sheets.json') ? JSON.parse(fs.readFileSync('tools/sheets.json', 'utf8')) : {};
const galleryRows = {};
function sheet(slug, n, items, heading) {
  const id = `${slug}-${n}`;
  galleryRows[id] = items.map(([k]) => k);
  const m = sheets[id];
  const alt = { en: items.map(([, en]) => en).join('; '), ar: items.map(([, , ar]) => ar).join('؛ ') };
  if (!m) return `<figure class="sheet"></figure>`;
  const nm = m.narrow;
  const tm = m.tablet;
  const narrow = (nm ? `<source media="(max-width: 639px)" srcset="img/sheet/${id}-n-${nm.widths[0]}.webp ${nm.widths[0]}w, img/sheet/${id}-n-${nm.widths[1]}.webp ${nm.widths[1]}w" sizes="94vw" width="${nm.w}" height="${nm.h}">` : '')
    + (tm ? `<source media="(min-width: 640px) and (max-width: 1023px)" srcset="img/sheet/${id}-t-${tm.widths[0]}.webp ${tm.widths[0]}w, img/sheet/${id}-t-${tm.widths[1]}.webp ${tm.widths[1]}w" sizes="88vw" width="${tm.w}" height="${tm.h}">` : '');
  return `<figure class="sheet sheet--${m.kind}"><button class="sheet__open" type="button" data-view="${m.viewer || `img/sheet/${id}-${m.widths[1]}.webp`}" data-view-narrow="${nm ? `img/sheet/${id}-n-${nm.widths[1]}.webp` : ''}" aria-label="${att(site.openLarger.en.replace('{h}', heading.en))}" data-ar-aria="${att(site.openLarger.ar.replace('{h}', heading.ar))}"><span class="sheet__chip" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M9.5 2.5h4v4M13.5 2.5 9 7M6.5 13.5h-4v-4M2.5 13.5 7 9"/></svg></span><picture>${narrow}<img src="img/sheet/${id}-${m.widths[1]}.webp" srcset="img/sheet/${id}-${m.widths[0]}.webp ${m.widths[0]}w, img/sheet/${id}-${m.widths[1]}.webp ${m.widths[1]}w" sizes="(min-width: 1360px) 1280px, 94vw" width="${m.w}" height="${m.h}" alt="${att(alt.en)}" data-ar-alt="${att(alt.ar)}" loading="lazy" decoding="async" data-source="client" data-subject="${att(alt.en)}"></picture></button></figure>`;
}

function gallery(g, i, p) {
  const id = i === 0 ? 'gallery' : `gallery-${i + 1}`;
  const proof = i === 0 ? (p.proofs || (p.proof ? [p.proof] : [])).map((x) => `<a class="link" href="${LINKS[x.href]}" rel="noopener"><span data-ar="${att(x.ar)}">${esc(x.en)}</span>${arrow}</a>`).join(' ') : '';
  const short = (t) => t.split(':')[0].replace(/^(A|The) /, (m) => m.toLowerCase());
  const order = g.kind !== 'reels' && g.items.length > 1 ? { en: `${(g.kind === 'desktop' ? site.fromTop : site.fromLeft).en} ${g.items.map(([, en]) => short(en)).join(', ')}.`, ar: `${(g.kind === 'desktop' ? site.fromTop : site.fromLeft).ar} ${g.items.map(([, , ar]) => ar.split(':')[0]).join('، ')}.` } : null;
  const head = `<div class="grid head-row">${T('h2', g.h, `id="${id}-h" class="span-5"`)}<div class="span-6 start-7 stack-4">${T('p', g.p, 'class="muted-lead"')}${order ? T('p', order, 'class="gallery__order"') : ''}${proof}</div></div>`;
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
  const per = g.kind === 'phones' ? 6 : g.kind === 'logo' ? 2 : g.kind === 'desktop' ? 1 : 3;
  const rows = [];
  for (let k = 0; k < g.items.length; k += per) rows.push(g.items.slice(k, k + per));
  const kindOf = { phones: 'phones', tablets: 'tablets', posts: 'posts', logo: 'logo', desktop: 'desktop' }[g.kind];
  rows.forEach((r, n) => { galleryRows[`${p.slug}-${i}${n}`] = null; });
  const pics = rows.map((r, n) => { const out = sheet(p.slug, `${i}${n}`, r, g.h); sheetKinds[`${p.slug}-${i}${n}`] = { kind: kindOf, store: p.slug === 'bug-hunter-launch' }; return out; });
  if (rows.length > 1) {
    return `
  <section class="section g2" id="${id}" aria-labelledby="${id}-h">
    <div class="wrap">
      <div class="group">
        ${head}
        ${pics[0]}
      </div>
      ${pics[1]}
    </div>
  </section>`;
  }
  return `
  <section class="section" id="${id}" aria-labelledby="${id}-h">
    <div class="wrap">
      ${head}
      ${pics[0]}
    </div>
  </section>`;
}
const sheetKinds = {};

// ---------------------------------------------------------------- how it is built: the stack as plain rows beside real code
function builtSection(p) {
  const b = p.built;
  if (!b) return '';
  const rows = b.stack.map((r) => `<li>${T('strong', r.h, 'class="built__name"')}${T('p', r.p, 'class="built__line"')}</li>`).join('');
  const shots = b.code.map(([k, en, ar, cen, car]) => `<figure class="built__code">${pic(k, { en, ar }, { sizes: '(min-width: 1024px) 720px, 92vw', cls: 'built__img' })}${cen ? T('figcaption', { en: cen, ar: car }, 'class="built__cap"') : ''}</figure>`).join('');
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
${chapters({ id: 'story', h: p.storyH, steps: p.story })}
${p.galleries.map((g, i) => gallery(g, i, p)).join('\n')}
${builtSection(p)}
</main>
${footer({ onHome: false, next, current: p })}
<nav class="actionbar" ${A({ en: 'Quick actions', ar: 'إجراءات سريعة' })}><a class="btn btn--primary" href="${MAIL}" data-ar="${att(site.email.ar)}">${esc(site.email.en)}</a></nav>
${scripts}`;
  return head({ title: p.title, desc: p.desc, path: `${p.slug}.html`, theme: p.theme, moments: ['pinned-chapters'], hero: p.slug }) + body;
}

// ---------------------------------------------------------------- write
fs.writeFileSync('index.html', buildHome());
projects.forEach((p, i) => fs.writeFileSync(`${p.slug}.html`, buildProject(p, projects[(i + 1) % projects.length])));
// the first site lived at work/<name>.html: those addresses now forward to the new pages
const moved = { 'bug-hunter': 'bug-hunter', reels: 'reels', wasla: 'wasla', masar: 'masar', 'travel-jo': 'travel-jo' };
fs.mkdirSync('work', { recursive: true });
for (const [from, to] of Object.entries(moved)) {
  fs.writeFileSync(`work/${from}.html`, `<!doctype html><meta charset="utf-8"><title>Moved</title><meta name="robots" content="noindex"><link rel="canonical" href="${ORIGIN}${to}.html"><meta http-equiv="refresh" content="0; url=../${to}.html"><script>location.replace('../${to}.html'+location.search)</script><a href="../${to}.html">${to}</a>\n`);
}
fs.writeFileSync('tools/galleries.json', JSON.stringify(Object.fromEntries(Object.entries(galleryRows).filter(([, v]) => v).map(([k, v]) => [k, { items: v, ...sheetKinds[k] }])), null, 1));
console.log('built index.html and', projects.length, 'project pages');
