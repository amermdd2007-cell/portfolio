// Amer AL Dalaq: the language switch, the reels player and the motion switch.
// Loaded first of the modules, so the Arabic words are in place before motion.js lends the h1 its masks.

const root = document.documentElement;
const ar = new URLSearchParams(location.search).get('lang') === 'ar';

// ---------------------------------------------------------------- language: ?lang=ar only, never stored
if (ar) {
  const font = document.createElement('link');
  font.rel = 'stylesheet';
  font.href = 'https://fonts.googleapis.com/css2?family=Readex+Pro:wght@400;500;600&display=swap';
  document.head.appendChild(font);
  for (const el of document.querySelectorAll('[data-ar]')) {
    if (el.tagName === 'TITLE') document.title = el.dataset.ar;
    else el.textContent = el.dataset.ar;
  }
  for (const el of document.querySelectorAll('[data-ar-alt]')) el.setAttribute('alt', el.dataset.arAlt);
  for (const el of document.querySelectorAll('[data-ar-aria]')) el.setAttribute('aria-label', el.dataset.arAria);
  for (const el of document.querySelectorAll('[data-ar-content]')) el.setAttribute('content', el.dataset.arContent);
  // links to the other pages keep the language
  for (const a of document.querySelectorAll('a[href]')) {
    const h = a.getAttribute('href');
    if (a.hasAttribute('data-lang-link') || /^(mailto:|https?:|#)/.test(h)) continue;
    const [path, hash] = h.split('#');
    if (!/\.html$/.test(path)) continue;
    a.setAttribute('href', `${path}?lang=ar${hash ? '#' + hash : ''}`);
  }
}
for (const a of document.querySelectorAll('[data-lang-link]')) {
  const page = location.pathname.split('/').pop() || 'index.html';
  if (ar) { a.textContent = 'English'; a.lang = 'en'; a.href = page + location.hash; }
  else { a.href = `${page}?lang=ar${location.hash}`; }
}
if (ar) root.setAttribute('data-i18n', 'ar');
root.classList.remove('i18n-wait');

// ---------------------------------------------------------------- pictures: fetched ahead of the scroll
// the first screen comes first; then every other picture, so a fast scroll never meets an empty space (not on data saver)
if (!navigator.connection?.saveData) {
  const ahead = () => { for (const im of document.querySelectorAll('img[loading="lazy"]')) { im.loading = 'eager'; im.decode().catch(() => {}); } };
  if (document.readyState === 'complete') ahead(); else addEventListener('load', ahead, { once: true });
}

// ---------------------------------------------------------------- reels: the poster turns into the video on a press
for (const btn of document.querySelectorAll('[data-reel]')) {
  btn.addEventListener('click', () => {
    const v = document.createElement('video');
    v.src = `video/${btn.dataset.reel}.mp4`;
    v.poster = `video/${btn.dataset.reel}.webp`;
    v.controls = true; v.playsInline = true; v.preload = 'auto';
    v.setAttribute('aria-label', btn.getAttribute('aria-label'));
    btn.replaceWith(v);
    v.addEventListener('error', () => {
      const note = document.createElement('p');
      note.className = 'reel__error';
      note.setAttribute('role', 'status');
      note.textContent = ar ? 'لم يُحمَّل الفيديو. جرّب مرة أخرى بعد قليل.' : 'The video did not load. Try again in a moment.';
      v.replaceWith(btn);
      btn.after(note);
    }, { once: true });
    v.play().catch(() => {});
    v.focus();
  });
}

// ---------------------------------------------------------------- the hero clip (Virtual Workplace)
// muted and looping, it plays only while on screen; the motion switch and reduced motion hold it on its poster
const clips = [...document.querySelectorAll('video[data-hero-video]')];
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
function syncClips() {
  for (const v of clips) {
    const go = v.dataset.inView === '1' && !navigator.connection?.saveData && !root.hasAttribute('data-motion-paused') && !reduceMotion.matches;
    if (go) { v.preload = 'auto'; v.play().catch(() => {}); } else v.pause();
  }
}
if (clips.length) {
  const io = new IntersectionObserver((es) => { for (const e of es) e.target.dataset.inView = e.isIntersecting ? '1' : '0'; syncClips(); }, { threshold: 0.25 });
  clips.forEach((v) => io.observe(v));
  if (reduceMotion.addEventListener) reduceMotion.addEventListener('change', syncClips);
}

// ---------------------------------------------------------------- the first screen: Bug Hunter's level 07, played
// the loop runs past its array, the line is fixed, Check is pressed, the total is right and the phone shows the result.
// Plays only on screen; the motion switch and reduced motion rest it on the finished state the page is written in.
const fix = document.querySelector('[data-fix]');
let syncFix = () => {};
if (fix) {
  const $ = (n) => fix.querySelector(`[data-fix-${n}]`);
  const op = $('op'), out = $('out'), total = $('total'), chip = $('chip');
  const nums = [3, 1, 4, 1, 5], sums = nums.map((_, i) => nums.slice(0, i + 1).reduce((x, y) => x + y));
  const at = (s) => { fix.dataset.at = s; };
  const step = (i) => { fix.style.setProperty('--i', i); total.textContent = i < 5 ? sums[i] : '?'; };
  const solved = () => { at('solved'); op.textContent = '<'; chip.textContent = 'Fixed'; out.textContent = '14'; step(4); fix.removeAttribute('data-press'); };
  const film = [
    [0, () => { at('run'); op.textContent = '<='; chip.textContent = '1 error'; out.textContent = '...'; step(0); }],
    ...[1, 2, 3, 4].map((i) => [i === 1 ? 900 : 420, () => step(i)]),
    [520, () => { step(5); at('hit'); out.textContent = 'error: index 5 out of bounds'; }],
    [1900, () => at('edit')],
    [1000, () => { op.textContent = '<'; }],
    [900, () => fix.setAttribute('data-press', '')],
    [180, () => { fix.removeAttribute('data-press'); at('rerun'); out.textContent = '...'; step(0); }],
    ...[1, 2, 3, 4].map((i) => [320, () => step(i)]),
    [420, solved],
    [5200, () => {}],
  ];
  let k = 0, timer = 0, seen = false;
  const tick = () => { film[k][1](); k = (k + 1) % film.length; timer = setTimeout(tick, film[k][0]); };
  syncFix = () => {
    const go = seen && !root.hasAttribute('data-motion-paused') && !reduceMotion.matches;
    if (go && !timer) { k = 0; timer = setTimeout(tick, 700); }
    if (!go && timer) { clearTimeout(timer); timer = 0; solved(); }
  };
  solved();
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; syncFix(); }, { threshold: 0.3 }).observe(fix);
  if (reduceMotion.addEventListener) reduceMotion.addEventListener('change', syncFix);
}

// ---------------------------------------------------------------- the motion switch (WCAG 2.2.2)
const KEY = 'amer-motion-paused';
const label = { en: ['Pause motion', 'Play motion'], ar: ['أوقف الحركة', 'شغّل الحركة'] };
function holdLoops(on) {
  // the kit's loops each have their own pause button: press the ones that are not already where we want them
  for (const b of document.querySelectorAll('.loop-pause, .ui-pause')) {
    if (b.classList.contains('is-paused') !== on) b.click();
  }
}
function setPaused(on, save = true) {
  root.toggleAttribute('data-motion-paused', on);
  for (const t of document.querySelectorAll('[data-motion-toggle]')) {
    t.setAttribute('aria-pressed', String(on));
    t.setAttribute('aria-label', (ar ? label.ar : label.en)[on ? 1 : 0]);
  }
  holdLoops(on);
  syncClips();
  syncFix();
  if (save) { try { sessionStorage.setItem(KEY, on ? '1' : '0'); } catch { /* private mode: this page only */ } }
}
for (const t of document.querySelectorAll('[data-motion-toggle]')) {
  t.addEventListener('click', () => setPaused(!root.hasAttribute('data-motion-paused')));
}
let start = false;
try { start = sessionStorage.getItem(KEY) === '1'; } catch { /* no storage */ }
if (start) {
  root.setAttribute('data-motion-paused', '');
  // the loops mount after system.js: hold them once they exist
  const wait = () => (document.querySelector('.loop-pause, .ui-pause') ? setPaused(true, false) : setTimeout(wait, 300));
  setTimeout(wait, 300);
}

// ---------------------------------------------------------------- the viewer: one picture alone, whole
// arrows (keys, buttons or a swipe) go through the pictures of its own section; one button saves the picture on screen;
// a press on the picture shows it at its real size. The dialog is made on the first press only.
let dlg = null;
function viewer() {
  if (dlg) return dlg;
  const w = ar ? { close: 'إغلاق', prev: 'الصورة السابقة', next: 'الصورة التالية', save: 'تنزيل', real: 'الحجم الحقيقي', all: 'الصور' }
    : { close: 'Close', prev: 'Previous picture', next: 'Next picture', save: 'Download', real: 'Real size', all: 'Pictures' };
  dlg = document.createElement('dialog');
  dlg.className = 'viewer';
  dlg.setAttribute('aria-label', w.all);
  dlg.innerHTML = `<div class="viewer__bar"><p class="viewer__say" aria-live="polite"><span class="viewer__count"></span><span class="viewer__name"></span></p>
    <a class="viewer__save" download><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3v9.5M6 9l4 4 4-4M3.5 16.5h13"/></svg><span>${w.save}</span></a>
    <button class="viewer__btn viewer__close" type="button" aria-label="${w.close}"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15"/></svg></button></div>
    <div class="viewer__stage"><button class="viewer__pic" type="button" aria-label="${w.real}" aria-pressed="false"><img alt=""></button>
    <button class="viewer__btn viewer__go viewer__go--prev" type="button" aria-label="${w.prev}"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12 4.5 6.5 10l5.5 5.5"/></svg></button>
    <button class="viewer__btn viewer__go viewer__go--next" type="button" aria-label="${w.next}"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M8 4.5 13.5 10 8 15.5"/></svg></button></div>`;
  document.body.appendChild(dlg);
  const $ = (c) => dlg.querySelector('.viewer__' + c), pic = $('pic'), big = pic.querySelector('img'), stage = $('stage');
  let all = [], at = 0;
  const real = (on) => { dlg.classList.toggle('is-real', on); pic.setAttribute('aria-pressed', String(on)); if (on) { stage.scrollTop = 0; stage.scrollLeft = (stage.scrollWidth - stage.clientWidth) / 2; } };
  const show = (n) => {
    at = (n + all.length) % all.length;
    const b = all[at], name = ar ? b.dataset.arName : b.dataset.name, small = b.querySelector('img');
    real(false);
    pic.style.setProperty('--r', b.dataset.r);
    big.alt = name;
    big.src = (small && small.naturalWidth && small.currentSrc) || b.dataset.full;      // the small one is already here; the large one takes its place
    const full = new Image();
    full.src = b.dataset.full;
    full.decode().then(() => { if (all[at] !== b) return; big.src = full.src; pic.style.setProperty('--real', `${full.naturalWidth}px`); }).catch(() => {});
    $('count').textContent = all.length > 1 ? `${at + 1} / ${all.length}` : '';
    $('name').textContent = name;
    $('save').hidden = !b.dataset.save;
    if (b.dataset.save) { $('save').href = b.dataset.save; $('save').download = b.dataset.save.split('/').pop(); }
    for (const c of ['go--prev', 'go--next']) $(c).hidden = all.length < 2;
    if (all.length > 1) for (const d of [1, -1]) new Image().src = all[(at + d + all.length) % all.length].dataset.full;
  };
  $('go--prev').addEventListener('click', () => show(at - 1));
  $('go--next').addEventListener('click', () => show(at + 1));
  $('close').addEventListener('click', () => dlg.close());
  pic.addEventListener('click', () => real(!dlg.classList.contains('is-real')));
  stage.addEventListener('click', (e) => { if (e.target === stage) dlg.close(); });
  dlg.addEventListener('keydown', (e) => {
    if (all.length < 2 || dlg.classList.contains('is-real')) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); show(at + ((e.key === 'ArrowRight') !== ar ? 1 : -1)); }
  });
  let x0 = null, y0 = 0;
  stage.addEventListener('touchstart', (e) => { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; y0 = e.touches[0].clientY; }, { passive: true });
  stage.addEventListener('touchend', (e) => {
    if (x0 === null || all.length < 2 || dlg.classList.contains('is-real') || (window.visualViewport?.scale || 1) > 1.05) return;
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
    if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.4) show(at + ((dx < 0) !== ar ? 1 : -1));
  }, { passive: true });
  dlg.addEventListener('close', () => { const b = all[at]; (b && b.offsetParent ? b : dlg.from)?.focus({ preventScroll: true }); });
  dlg.look = (b) => { dlg.from = b; all = [...b.closest('section').querySelectorAll('[data-full]')]; show(all.indexOf(b)); dlg.showModal(); $('close').focus({ preventScroll: true }); };
  return dlg;
}
if (typeof HTMLDialogElement === 'function') {
  for (const b of document.querySelectorAll('[data-full]')) b.addEventListener('click', () => viewer().look(b));
}

// ---------------------------------------------------------------- copy the address (when no mail app opens)
for (const b of document.querySelectorAll('[data-copy]')) {
  const said = b.getAttribute('aria-label');
  b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); } catch { return; }
    b.classList.add('is-done');
    b.setAttribute('aria-label', ar ? 'نُسخ العنوان' : 'Address copied');
    setTimeout(() => { b.classList.remove('is-done'); b.setAttribute('aria-label', said); }, 1800);
  });
}
