// Lists every file under assets/ that the pages really load (scrolled through, at a laptop and a phone width,
// in both languages), so the kit can be trimmed before an upload:  node tools/used-assets.mjs > tools/used-assets.txt
// Serves the folder itself on 127.0.0.1 and drives headless Chrome through the DevTools protocol.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawn } from 'node:child_process';

const root = process.cwd();
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.mp4': 'video/mp4', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => {
  const p = path.join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  fs.readFile(p.endsWith(path.sep) ? path.join(p, 'index.html') : p, (err, data) => {
    if (err) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'content-type': types[path.extname(p)] || 'application/octet-stream' }); res.end(data);
  });
}).listen(0, '127.0.0.1');
await new Promise((r) => server.on('listening', r));
const base = `http://127.0.0.1:${server.address().port}/`;

const chrome = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'used-'));
const port = 9341;
const proc = spawn(chrome, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${prof}`, 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let ws, id = 0; const pending = new Map(); const used = new Set();
const send = (method, params = {}) => new Promise((res, rej) => { const i = ++id; pending.set(i, { res, rej }); ws.send(JSON.stringify({ id: i, method, params })); });
try {
  let targets;
  for (let k = 0; k < 50; k++) { try { targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); break; } catch { await sleep(200); } }
  ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener('open', r));
  ws.addEventListener('message', (e) => {
    const m = JSON.parse(e.data);
    if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.rej(new Error(m.error.message)) : p.res(m.result); }
    if (m.method === 'Network.requestWillBeSent') {
      const u = m.params.request.url;
      if (u.startsWith(base + 'assets/')) used.add(decodeURIComponent(u.slice(base.length).split('?')[0]));
    }
  });
  await send('Network.enable'); await send('Page.enable'); await send('Runtime.enable');
  const pages = fs.readdirSync(root).filter((f) => f.endsWith('.html'));
  for (const [w, h, mobile] of [[1440, 900, false], [390, 844, true]]) {
    await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile });
    for (const pg of pages) for (const q of ['', '?lang=ar']) {
      await send('Page.navigate', { url: base + pg + q });
      await sleep(1800);
      const total = (await send('Runtime.evaluate', { expression: 'document.documentElement.scrollHeight', returnByValue: true })).result.value;
      for (let y = 0; y < total; y += h * 0.8) { await send('Runtime.evaluate', { expression: `scrollTo(0, ${y})` }); await sleep(180); }
      await sleep(600);
    }
  }
} finally { try { ws && ws.close(); } catch {} proc.kill(); server.close(); }
console.log([...used].sort().join('\n'));
