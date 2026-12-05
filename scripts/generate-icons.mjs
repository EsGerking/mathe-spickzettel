// Erzeugt App-Icons und das Link-Vorschaubild aus icon-v1.svg.
// Nur bei Änderungen am Logo ausführen (braucht Playwright): node scripts/generate-icons.mjs
// Bei neuem Logo die Versionsnummer im Dateinamen erhöhen (v1 → v2), sonst zeigt iOS das alte Icon.
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
// Playwright wird nicht als Abhängigkeit installiert; global vorhanden oder per NODE_PATH.
const { chromium } = createRequire(import.meta.url)('playwright');

const pub = new URL('../apps/web/public/', import.meta.url).pathname;
const svg = readFileSync(pub + 'icon-v1.svg', 'utf8');
const b = await chromium.launch();
const p = await b.newPage();

for (const [name, size] of [['icon-v1-192.png', 192], ['icon-v1-512.png', 512], ['apple-touch-icon-v1.png', 180]]) {
  await p.setViewportSize({ width: size, height: size });
  await p.setContent(`<style>body{margin:0}svg{width:${size}px;height:${size}px;display:block}</style>${svg}`);
  await p.screenshot({ path: pub + name, omitBackground: true });
}

await p.setViewportSize({ width: 1200, height: 630 });
await p.setContent(`<html><head><link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@800&family=Nunito:wght@700&display=swap" rel="stylesheet"></head>
<body style="margin:0;width:1200px;height:630px;background:#22306b;color:#fff;display:flex;align-items:center;gap:60px;padding:0 80px;box-sizing:border-box;font-family:Nunito,sans-serif">
<div style="width:320px;height:320px;flex:none">${svg.replace('<svg ', '<svg width="320" height="320" ')}</div>
<div><div style="font:800 84px/1 'Baloo 2',sans-serif">Mathe-<br>Spickzettel</div>
<div style="font-size:34px;margin-top:24px;color:#d6dbf5">Brüche, Dezimalzahlen und Prozent<br>in kleinen Lernkarten</div>
<div style="display:flex;gap:14px;margin-top:30px">${['#178a4a:+', '#d63a22:−', '#1769d6:·', '#8a3fd1::'].map((x) => { const [c, s] = [x.slice(0, 7), x.slice(8)]; return `<span style="width:64px;height:64px;border-radius:16px;background:${c};display:grid;place-items:center;font:800 44px 'Baloo 2',sans-serif">${s}</span>`; }).join('')}</div></div></body></html>`);
await p.waitForTimeout(800);
await p.screenshot({ path: pub + 'og-image-v1.png' });
await b.close();
console.log('Icons erzeugt.');
