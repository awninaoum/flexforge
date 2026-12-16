// usage: node shot.mjs <url> <out-prefix> <steps.json>
import { spawn } from 'node:child_process';
import fs from 'node:fs';
const [url, out, stepsFile] = process.argv.slice(2);
const steps = JSON.parse(fs.readFileSync(stepsFile, 'utf8'));
const chrome = spawn('google-chrome', ['--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--remote-debugging-port=9333', '--user-data-dir=/tmp/cdp-prof', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let ws, id = 0; const pending = {}; const errors = [];
for (let i = 0; i < 40; i++) { try { const r = await fetch('http://127.0.0.1:9333/json'); const j = await r.json(); const p = j.find(x => x.type === 'page'); if (p) { ws = new WebSocket(p.webSocketDebuggerUrl); break; } } catch (e) {} await sleep(250); }
await new Promise(r => ws.onopen = r);
ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id && pending[d.id]) { pending[d.id](d); delete pending[d.id]; } if (d.method === 'Runtime.exceptionThrown') errors.push(d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text); if (d.method === 'Runtime.consoleAPICalled' && d.params.type === 'error') errors.push(d.params.args.map(a => a.value).join(' ')); };
const send = (method, params = {}) => new Promise(r => { const i = ++id; pending[i] = r; ws.send(JSON.stringify({ id: i, method, params })); });
await send('Runtime.enable'); await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
await send('Page.navigate', { url }); await sleep(1500);
let n = 0;
for (const s of steps) {
  if (s.js) { const r = await send('Runtime.evaluate', { expression: s.js, awaitPromise: true, returnByValue: true }); if (r.result?.exceptionDetails) errors.push('step js: ' + r.result.exceptionDetails.exception?.description); else if (s.print) console.log(JSON.stringify(r.result?.result?.value)); }
  if (s.wait) await sleep(s.wait);
  if (s.shot) { const full = s.full; const r = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: !!full, ...(full ? { clip: { x: 0, y: 0, width: 390, height: full, scale: 1 } } : {}) }); fs.writeFileSync(`${out}-${String(++n).padStart(2, '0')}-${s.shot}.png`, Buffer.from(r.result.data, 'base64')); }
}
console.log('ERRORS:', JSON.stringify(errors));
ws.close(); chrome.kill(); process.exit(0);
