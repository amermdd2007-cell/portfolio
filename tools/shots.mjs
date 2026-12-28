// Full-page screenshots of the site at the sizes Amer checks, in English and Arabic.
// node tools/shots.mjs <baseUrl> <outDir> [pages]      (e.g. http://localhost:8792/ "C:/Users/amerm/Desktop/Portfolio shots")
// Scrolls each page through once first, so lazy pictures and the moments are in place, then waits for rest.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const [base = 'http://localhost:8792/', out = 'shots/final', onlyArg] = process.argv.slice(2);
const only = onlyArg ? onlyArg.split(',') : null;   // optional: a comma list of pages, e.g. index,pocketdeck
fs.mkdirSync(out, { recursive: true });
const chrome = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'shots-'));
const port = 9347;
const proc = spawn(chrome, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${prof}`, '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let ws, id = 0; const pending = new Map();
const send = (method, params = {}) => new Promise((res, rej) => { const i = ++id; pending.set(i, { res, rej }); ws.send(JSON.stringify({ id: i, method, params })); });
const jobs = [];
const sizes = { 'desk-mode': [980, 2100, false], '390': [390, 844, true], '768': [768, 1024, true], '1440': [1440, 900, false], '1536x730': [1536, 730, false] };
for (const [name, s] of Object.entries(sizes)) for (const lang of ['en', 'ar']) jobs.push(['index', name, s, lang]);
const deskOnly = process.argv[5] === 'desk-mode';   // optional 4th argument: only the phone-in-desktop-mode size
for (const pg of ['bug-hunter', 'ieee-sight', 'reels', 'bug-hunter-launch', 'workplace', 'wasla', 'masar', 'pocketdeck', 'travel-jo', 'wasla-kitchen', 'wasla-wood', 'sufra']) {
  jobs.push([pg, '1440', sizes['1440'], 'en'], [pg, '390', sizes['390'], 'en'], [pg, '1440', sizes['1440'], 'ar'], [pg, 'desk-mode', sizes['desk-mode'], 'en']);
}
if (only) jobs.splice(0, jobs.length, ...jobs.filter((j) => only.includes(j[0])));
if (deskOnly) jobs.splice(0, jobs.length, ...jobs.filter((j) => j[1] === 'desk-mode'));
try {
  let targets;
  for (let k = 0; k < 50; k++) { try { targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); break; } catch { await sleep(200); } }
  ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener('open', r));
  ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.rej(new Error(m.error.message)) : p.res(m.result); } });
  await send('Page.enable'); await send('Runtime.enable');
  const ev = async (expr) => (await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })).result.value;
  for (const [pg, name, [w, h, mobile], lang] of jobs) {
    await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile });
    await send('Page.navigate', { url: `${base}${pg}.html${lang === 'ar' ? '?lang=ar' : ''}` });
    await sleep(2200);
    const total = await ev('document.documentElement.scrollHeight');
    for (let y = 0; y < total; y += h * 0.7) { await ev(`scrollTo(0, ${y})`); await sleep(120); }
    await ev('scrollTo(0, 0)'); await sleep(1400);
    const full = await ev('document.documentElement.scrollHeight');
    const shot = await send('Page.captureScreenshot', { format: 'jpeg', quality: 82, captureBeyondViewport: true, clip: { x: 0, y: 0, width: w, height: full, scale: 1 } });
    const file = path.join(out, `${pg}-${name}-${lang}.jpg`);
    fs.writeFileSync(file, Buffer.from(shot.data, 'base64'));
    const first = await send('Page.captureScreenshot', { format: 'jpeg', quality: 86, clip: { x: 0, y: 0, width: w, height: h, scale: 1 } });
    fs.writeFileSync(path.join(out, `${pg}-${name}-${lang}-first-screen.jpg`), Buffer.from(first.data, 'base64'));
    console.log('saved', file);
  }
} finally { try { ws && ws.close(); } catch {} proc.kill(); }
