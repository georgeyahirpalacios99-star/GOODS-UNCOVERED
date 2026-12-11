// Render del motor de órganos (1920x1080, 30 fps).  node organos/render.cjs organos/muestra-cafe [--preview 1,5]
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), { spawnSync } = require('child_process');
const dir = path.resolve(process.argv[2]), args = process.argv.slice(3), prev = args.includes('--preview') ? args[args.indexOf('--preview') + 1].split(',').map(Number) : null;
const esc = JSON.parse(fs.readFileSync(path.join(dir, 'escena.json'), 'utf8')), DAT = path.join(__dirname, '..', 'motor-mapa', 'datos', 'fuentes');
const f = n => 'data:font/woff2;base64,' + fs.readFileSync(path.join(DAT, n)).toString('base64');
fs.writeFileSync(path.join(__dirname, '.pagina.html'), `<!doctype html><html><head><meta charset="utf-8"><style>@font-face{font-family:Anton;src:url(${f('Anton.woff2')})}@font-face{font-family:Barlow;font-weight:700;src:url(${f('BarlowCondensed-700.woff2')})}body{margin:0;background:#000}</style></head><body><canvas id="ov" width="1920" height="1080"></canvas><script src="organos.js"></script></body></html>`);
(async () => { const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); p.on('pageerror', e => console.log('ERROR:', e.message));
  await p.goto('file://' + path.join(__dirname, '.pagina.html')); const dur = await p.evaluate(async e => { await document.fonts.load('80px Anton'); await document.fonts.load('700 40px Barlow'); return iniciar(e); }, esc);
  const shot = async t => { await p.evaluate(t => cuadro(t), t); return p.screenshot({ type: 'jpeg', quality: 92 }); };
  if (prev) { const pd = path.join(dir, 'preview'); fs.mkdirSync(pd, { recursive: true }); for (const t of prev) fs.writeFileSync(path.join(pd, `t${t}.jpg`), await shot(t)); console.log('preview'); }
  else { const fd = path.join(dir, '.cuadros'); fs.rmSync(fd, { recursive: true, force: true }); fs.mkdirSync(fd); const n = Math.round(dur * 30);
    for (let i = 0; i < n; i++) fs.writeFileSync(path.join(fd, String(i + 1).padStart(5, '0') + '.jpg'), await shot(i / 30));
    spawnSync('ffmpeg', ['-y', '-v', 'error', '-framerate', '30', '-i', path.join(fd, '%05d.jpg'), '-c:v', 'libx264', '-crf', '18', '-pix_fmt', 'yuv420p', path.join(dir, 'muestra-mudo.mp4')], { stdio: 'inherit' }); console.log('listo'); }
  await b.close(); })();
