// node motor-tamano/render.cjs tamano-01 [--preview 1,2]
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), { spawnSync } = require('child_process');
const id = process.argv[2], args = process.argv.slice(3), prev = args.includes('--preview') ? args[args.indexOf('--preview') + 1].split(',').map(Number) : null;
const dir = path.join(__dirname, 'salida', id), esc = JSON.parse(fs.readFileSync(path.join(dir, 'escena.json'), 'utf8')), DAT = path.join(__dirname, '..', 'motor-mapa', 'datos');
const vz = JSON.parse(fs.readFileSync(path.join(__dirname, 'voz.json'), 'utf8'))[id], usarVoz = vz && fs.existsSync(path.join(__dirname, 'voces', `voz-${id}.mp3`)) && !args.includes('--sin-voz');
if (usarVoz) esc.rondas.forEach((r, i) => { r.t1 = vz.t1[i]; r.dur = i < esc.rondas.length - 1 ? vz.inicios[i + 1] - vz.inicios[i] : vz.fin - vz.inicios[i] + .9; });
const b64 = (f, m) => `data:${m};base64,` + fs.readFileSync(f).toString('base64'); const imgs = {};
esc.rondas.forEach((r, i) => { imgs['bg' + i] = b64(path.join(dir, r.fondo), 'image/jpeg'); for (const iso of [r.isoA, r.isoB]) imgs['f_' + iso] = b64(path.join(DAT, 'banderas', iso + '.svg'), 'image/svg+xml'); });
const f = n => b64(path.join(DAT, 'fuentes', n), 'font/woff2');
fs.writeFileSync(path.join(__dirname, `.pagina-${id}.html`), `<!doctype html><html><head><meta charset="utf-8"><style>@font-face{font-family:Anton;src:url(${f('Anton.woff2')})}@font-face{font-family:Barlow;font-weight:700;src:url(${f('BarlowCondensed-700.woff2')})}body{margin:0;background:#000}</style></head><body><canvas id="ov" width="1080" height="1920"></canvas><script src="tamano.js"></script></body></html>`);
(async () => { const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: 1920 } }); p.on('pageerror', e => console.log('ERROR:', e.message));
  await p.goto('file://' + path.join(__dirname, `.pagina-${id}.html`)); const info = await p.evaluate(async ([e, im]) => { await document.fonts.load('80px Anton'); await document.fonts.load('700 40px Barlow'); return iniciar(e, im); }, [esc, imgs]);
  fs.writeFileSync(path.join(dir, 'eventos.json'), JSON.stringify(info)); const shot = async t => { await p.evaluate(t => cuadro(t), t); return p.screenshot({ type: 'jpeg', quality: 92 }); };
  if (prev) { const pd = path.join(dir, 'preview'); fs.mkdirSync(pd, { recursive: true }); for (const t of prev) fs.writeFileSync(path.join(pd, `t${t}.jpg`), await shot(t)); console.log('preview'); }
  else { const fd = path.join(dir, '.cuadros'); fs.rmSync(fd, { recursive: true, force: true }); fs.mkdirSync(fd); const n = Math.round(info.dur * 30);
    for (let i = 0; i < n; i++) fs.writeFileSync(path.join(fd, String(i + 1).padStart(5, '0') + '.jpg'), await shot(i / 30));
    spawnSync('ffmpeg', ['-y', '-v', 'error', '-framerate', '30', '-i', path.join(fd, '%05d.jpg'), '-c:v', 'libx264', '-crf', '18', '-pix_fmt', 'yuv420p', path.join(dir, id + '-mudo.mp4')], { stdio: 'inherit' }); console.log('listo', id, info.dur); }
  await b.close(); })();
