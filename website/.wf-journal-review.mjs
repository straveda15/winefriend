const endpoint = 'http://127.0.0.1:9237';
const target = await fetch(`${endpoint}/json/new?http://localhost:3001/#wine-journal`, { method: 'PUT' }).then(r => r.json());
const socket = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve, reject) => { socket.addEventListener('open', resolve, { once: true }); socket.addEventListener('error', reject); });
let id = 0;
const pending = new Map();
const errors = [];
socket.addEventListener('message', ({ data }) => {
  const msg = JSON.parse(data);
  if (msg.method === 'Runtime.exceptionThrown') errors.push(msg.params.exceptionDetails.text);
  if (msg.id && pending.has(msg.id)) { const p = pending.get(msg.id); pending.delete(msg.id); msg.error ? p.reject(new Error(msg.error.message)) : p.resolve(msg.result); }
});
const send = (method, params = {}) => new Promise((resolve, reject) => { const key = ++id; pending.set(key, { resolve, reject }); socket.send(JSON.stringify({ id: key, method, params })); });
await send('Page.enable'); await send('Runtime.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url: 'http://localhost:3001/#wine-journal' });
await new Promise(r => setTimeout(r, 6000));
const ev = await send('Runtime.evaluate', { expression: `(() => { const s=document.querySelector('.wf-scrapbook-stage'); s?.scrollIntoView(); return {ready:document.readyState, title:document.title, journal:!!s, stage:s&&{w:s.clientWidth,h:s.clientHeight}, pages:document.querySelectorAll('.wf-scrap-page').length, photos:[...document.querySelectorAll('.wf-scrap-photo img')].map(i=>({loaded:i.complete&&i.naturalWidth>0,src:i.currentSrc})), counter:document.querySelector('.wf-scrap-counter')?.textContent, errors:performance.getEntriesByType('resource').filter(x=>x.name.includes('_next')&&x.responseStatus>=400).map(x=>x.name).slice(0,5)} })()`, returnByValue:true, awaitPromise:true });
await new Promise(r => setTimeout(r, 500));
const shot = await send('Page.captureScreenshot', { format:'png', captureBeyondViewport:false });
await import('node:fs/promises').then(fs => fs.writeFile('.wf-journal-desktop.png', Buffer.from(shot.data,'base64')));
process.stdout.write(JSON.stringify({inspection:ev.result.value, errors}, null, 2));
socket.close();
