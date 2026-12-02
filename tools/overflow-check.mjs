// Checks every page at many screen sizes, in English and Arabic, for content that runs past its section,
// sideways scroll, and a close whose big button is squeezed. node tools/overflow-check.mjs
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawn } from 'node:child_process';

const root = process.cwd();
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.mp4': 'video/mp4' };
const server = http.createServer((req, res) => {
  const p = path.join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  fs.readFile(p, (err, data) => { if (err) { res.writeHead(404); res.end(); return; } res.writeHead(200, { 'content-type': types[path.extname(p)] || 'application/octet-stream' }); res.end(data); });
}).listen(0, '127.0.0.1');
await new Promise((r) => server.on('listening', r));
const base = `http://127.0.0.1:${server.address().port}/`;
const chrome = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'ovf-'));
const port = 9349;
const proc = spawn(chrome, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${prof}`, '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let ws, id = 0; const pending = new Map();
const send = (method, params = {}) => new Promise((res, rej) => { const i = ++id; pending.set(i, { res, rej }); ws.send(JSON.stringify({ id: i, method, params })); });
const probe = `(() => {
  const out = [];
  if (document.documentElement.scrollWidth > innerWidth + 1) out.push('scrolls sideways ' + document.documentElement.scrollWidth);
  for (const s of document.querySelectorAll('main > section, footer.closing')) {
    const sr = s.getBoundingClientRect(); const w = s.querySelector(':scope > .wrap'); if (!w) continue;
    let maxB = 0;
    for (const el of w.querySelectorAll('h1,h2,h3,p,a.btn,figure,.sheet,.bh-real,.card,.reel,.hero__window,.hero__art,ul,ol,.closing__links,.footer__legal')) {
      const st = getComputedStyle(el); if (st.position === 'absolute' || st.position === 'fixed' || st.display === 'none') continue;
      if (el.closest('.ly-piece, .mo-pc__visuals')) continue;
      const r = el.getBoundingClientRect(); if (r.height > 0) maxB = Math.max(maxB, r.bottom);
    }
    if (maxB > sr.bottom + 2) out.push('#' + (s.id || s.className.split(' ')[0]) + ' content runs ' + Math.round(maxB - sr.bottom) + 'px past its section');
  }
  const cta = document.querySelector('.closing__cta'), links = document.querySelector('.closing__links'), xl = document.querySelector('.btn--xl');
  if (cta && links && cta.getBoundingClientRect().bottom > links.getBoundingClientRect().top + 1) out.push('close over the footer links');
  if (xl && xl.getBoundingClientRect().height < 40) out.push('big button squeezed to ' + Math.round(xl.getBoundingClientRect().height));
  return out;
})()`;
const results = [];
try {
  let targets;
  for (let k = 0; k < 50; k++) { try { targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); break; } catch { await sleep(200); } }
  ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener('open', r));
  ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.rej(new Error(m.error.message)) : p.res(m.result); } });
  await send('Page.enable'); await send('Runtime.enable');
  const pages = fs.readdirSync(root).filter((f) => f.endsWith('.html'));
  const sizes = [[980, 2100], [1920, 1080], [1536, 730], [1440, 900], [1280, 720], [1024, 768], [820, 1180], [768, 1024], [390, 844], [360, 740], [320, 640]];
  for (const [w, h] of sizes) {
    await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 640 });
    for (const pg of pages) for (const q of ['', '?lang=ar']) {
      await send('Page.navigate', { url: base + pg + q });
      await sleep(900);
      const r = (await send('Runtime.evaluate', { expression: probe, returnByValue: true })).result.value || [];
      for (const line of r) results.push(`${pg}${q} ${w}x${h}: ${line}`);
    }
  }
} finally { try { ws && ws.close(); } catch {} proc.kill(); server.close(); }
console.log(results.length ? results.join('\n') : 'every section holds its content at every size, in both languages');
