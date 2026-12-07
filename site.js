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
    const go = v.dataset.inView === '1' && !root.hasAttribute('data-motion-paused') && !reduceMotion.matches;
    if (go) { v.preload = 'auto'; v.play().catch(() => {}); } else v.pause();
  }
}
if (clips.length) {
  const io = new IntersectionObserver((es) => { for (const e of es) e.target.dataset.inView = e.isIntersecting ? '1' : '0'; syncClips(); }, { threshold: 0.25 });
  clips.forEach((v) => io.observe(v));
  if (reduceMotion.addEventListener) reduceMotion.addEventListener('change', syncClips);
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

// ---------------------------------------------------------------- the viewer: a gallery row, larger, in a dialog
// (made on the first press only, so the page itself stays header, main and footer)
let dlg = null, big = null, from = null;
function viewer() {
  if (dlg) return dlg;
  dlg = document.createElement('dialog');
  dlg.className = 'viewer';
  dlg.innerHTML = `<button class="viewer__close" type="button" aria-label="${ar ? 'إغلاق' : 'Close'}"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9"/></svg></button><img alt="">`;
  document.body.appendChild(dlg);
  big = dlg.querySelector('img');
  dlg.querySelector('.viewer__close').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', () => { if (from) from.focus(); });
  return dlg;
}
if (typeof HTMLDialogElement === 'function') {
  for (const b of document.querySelectorAll('[data-view]')) {
    b.addEventListener('click', () => {
      const d = viewer();
      const narrow = b.dataset.viewNarrow && matchMedia('(max-width: 639px)').matches;
      big.src = narrow ? b.dataset.viewNarrow : b.dataset.view;
      big.alt = b.querySelector('img')?.alt || '';
      from = b;
      d.showModal();
    });
  }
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
