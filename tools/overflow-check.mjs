// Checks every page in English and Arabic at the sizes Amer uses, and as a laptop zoomed to 125, 150 and 200 percent.
// node tools/overflow-check.mjs [index,bug-hunter]     (six tabs at once: about a minute)
// It fails on: sideways scroll, content past its section or the screen, a picture that did not load or is cut,
// words on top of words, an empty stretch over 150px, pictures that do not grow when the page is zoomed,
// and two pictures side by side with any other space between them than the one the whole site uses (--pg).
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawn } from 'node:child_process';

const root = process.cwd(), only = process.argv[2] ? process.argv[2].split(',') : null;
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.mp4': 'video/mp4', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => {
  const p = path.join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  fs.readFile(p, (err, data) => { if (err) { res.writeHead(404); res.end(); return; } res.writeHead(200, { 'content-type': types[path.extname(p)] || 'application/octet-stream' }); res.end(data); });
}).listen(0, '127.0.0.1');
await new Promise((r) => server.on('listening', r));
const base = `http://127.0.0.1:${server.address().port}/`;
const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'ovf-')), port = 9500 + (process.pid % 300);
const proc = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${prof}`, '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const probe = `(async () => {
  const out = [], vis = (el) => { const r = el.getBoundingClientRect(), s = getComputedStyle(el); return r.width > 1 && r.height > 1 && s.visibility !== 'hidden' && !el.closest('dialog, .skip-link, [hidden]') ? r : null; };
  for (let k = 0; k < 50 && [...document.images].some((im) => vis(im) && !im.naturalWidth); k++) await new Promise((r) => setTimeout(r, 100));
  scrollTo(0, 0);
  if (document.documentElement.scrollWidth > innerWidth + 1) out.push('scrolls sideways ' + document.documentElement.scrollWidth);
  const words = [];
  for (const s of document.querySelectorAll('main > section, footer.closing')) {
    const sr = s.getBoundingClientRect(), name = '#' + (s.id || s.className.split(' ')[1] || s.className);
    const blocks = [];
    for (const el of s.querySelectorAll('h1,h2,h3,p,a,button,img,video,li,.fix__play')) {
      const r = vis(el); if (!r) continue;
      if (r.bottom > sr.bottom + 2 && !el.closest('.fix__play, .fix__phone')) out.push(name + ' ' + el.tagName + ' runs ' + Math.round(r.bottom - sr.bottom) + 'px past its section');
      if (r.right > innerWidth + 1 || r.left < -1) out.push(name + ' ' + el.tagName + ' ' + (el.className || '') + ' off the screen');
      if (el.matches('h1,h2,h3,p,img,video,.btn,.fix__play') || el.matches('a')) blocks.push([r.top + scrollY, r.bottom + scrollY]);
      if (el.matches('h1,h2,h3,p') && !el.closest('.fix__play')) words.push([el, r]);
    }
    blocks.sort((a, b) => a[0] - b[0]); let end = null;
    for (const [a, b] of blocks) { if (end !== null && a - end > 150) out.push(name + ' has an empty stretch of ' + Math.round(a - end) + 'px'); end = Math.max(end ?? 0, b); }
  }
  for (let i = 0; i < words.length; i++) for (let j = i + 1; j < Math.min(words.length, i + 14); j++) {
    const [a, r] = words[i], [b, q] = words[j]; if (a.contains(b) || b.contains(a)) continue;
    if (Math.min(r.right, q.right) - Math.max(r.left, q.left) > 4 && Math.min(r.bottom, q.bottom) - Math.max(r.top, q.top) > 4) out.push('words on words: ' + a.textContent.slice(0, 24) + ' / ' + b.textContent.slice(0, 24));
  }
  const pics = {};
  for (const im of document.querySelectorAll('main img, main video')) {
    const r = vis(im); if (!r) continue; const nw = im.naturalWidth || im.videoWidth, nh = im.naturalHeight || im.videoHeight;
    if (im.tagName === 'IMG' && !nw) { out.push('not loaded: ' + im.currentSrc.split('/').pop()); continue; }
    if (nw && getComputedStyle(im).objectFit === 'cover' && !im.closest('.about__photo, .reel')) { const c = (r.width / r.height) / (nw / nh); if (Math.abs(1 - c) > 0.03) out.push('cut ' + Math.round(Math.abs(1 - c) * 100) + '%: ' + (im.currentSrc || im.poster || '').split('/').pop()); }
    const g = im.closest('.cover') ? 'covers' : im.closest('.step') ? 'steps' : im.closest('.gallery') ? 'gallery' : im.closest('.show') ? 'show' : im.closest('.fix__phone') ? 'phone' : im.closest('.about__photo') ? 'photo' : null;
    const wrap = im.closest('.wrap').getBoundingClientRect().width; if (g && !pics[g]) pics[g] = [r.height, r.width > wrap * 0.94];
  }
  // one space between pictures everywhere: every neighbour in every group stands --pg apart, and the groups fill their width
  const pg = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--pg'));
  for (const g of document.querySelectorAll('.set, .set__col, .set__part, .statement__reels, .built__shots, .reels, .fix')) {
    if (getComputedStyle(g).display === 'none' || getComputedStyle(g).display === 'contents') continue;
    const kids = [...g.children].flatMap((k) => getComputedStyle(k).display === 'contents' ? [...k.children] : [k]).filter((k) => vis(k) && !k.matches('.fix__top')).map((k) => k.getBoundingClientRect());
    for (let i = 1; i < kids.length; i++) {
      const [a, b] = [kids[i - 1], kids[i]].sort((x, y) => x.left - y.left), over = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 4;
      const gap = over ? b.left - a.right : g.matches('.reels') ? pg : Math.max(a.top, b.top) - Math.min(a.bottom, b.bottom);
      if (Math.abs(gap - pg) > 1) out.push('space of ' + gap.toFixed(1) + 'px instead of ' + pg + ' in ' + (g.closest('section').id || 'hero') + ' .' + g.className);
    }
  }
  return { out: [...new Set(out)], pics };
})()`;
const pages = fs.readdirSync(root).filter((f) => f.endsWith('.html') && (!only || only.includes(f.slice(0, -5))));
const sizes = [[1920, 1080, 1], [1536, 730, 1], [1536, 730, 1.25], [1536, 730, 1.5], [1536, 730, 2], [1440, 900, 1], [1440, 900, 1.25], [1280, 720, 1], [1024, 768, 1], [980, 2100, 1], [820, 1180, 1], [768, 1024, 1], [390, 844, 1], [360, 740, 1], [320, 640, 1]];
const jobs = []; for (const s of sizes) for (const pg of pages) for (const q of ['', '?lang=ar']) jobs.push([s, pg, q]);
const results = [], grow = {};
for (let k = 0; k < 50; k++) { try { await fetch(`http://127.0.0.1:${port}/json`); break; } catch { await sleep(200); } }
async function tab() {
  const t = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' })).json();
  const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise((r) => ws.addEventListener('open', r)); let id = 0; const P = new Map(); let loaded = () => {};
  ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.method === 'Page.loadEventFired') loaded(); if (P.has(m.id)) { P.get(m.id)(m.result || {}); P.delete(m.id); } });
  const send = (method, params = {}) => new Promise((r) => { P.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
  await send('Page.enable'); let j;
  while ((j = jobs.shift())) {
    const [[W, HH, z], pg, q] = j, w = Math.round(W / z), h = Math.round(HH / z);
    await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 640 && z === 1 });
    const done = new Promise((r) => { loaded = r; setTimeout(r, 5000); });
    await send('Page.navigate', { url: base + pg + q }); await done; await sleep(250);
    const r = (await send('Runtime.evaluate', { expression: probe, awaitPromise: true, returnByValue: true })).result?.value;
    if (!r) { results.push(`${pg}${q} ${w}x${h}: no answer`); continue; }
    for (const line of r.out) results.push(`${pg}${q} ${W}x${HH}${z > 1 ? ' at ' + z * 100 + '%' : ''}: ${line}`);
    if (W === 1536) for (const [g, v] of Object.entries(r.pics)) ((grow[pg + q] ||= {})[g] ||= {})[z] = [Math.round(v[0] * z), v[1]];
  }
  ws.close();
}
try { await Promise.all([1, 2, 3, 4, 5, 6].map(tab)); } finally { proc.kill(); server.close(); }
// (a picture that already fills the page's width has no room left: it opens larger on a press instead)
for (const [pg, gs] of Object.entries(grow)) for (const [g, v] of Object.entries(gs)) for (const z of [1.25, 1.5, 2]) if (v[1] && v[z] && !v[z][1] && v[z][0] < v[1][0] * 1.08) results.push(`${pg}: ${g} pictures do not grow at ${z * 100}% (${v[1][0]} to ${v[z][0]})`);
console.log(results.length ? results.sort().join('\n') : `${pages.length} pages hold at every size and zoom, in both languages`);
