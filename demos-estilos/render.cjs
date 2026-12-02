// Render de demos de estilos (1080x1920, 30 fps).
//   node demos-estilos/render.cjs <escena> [--preview 1,4.5] [--desde N --hasta M]
// Sale en demos-estilos/salida/<escena>/ (.cuadros/, eventos.json, <escena>-mudo.mp4)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), { spawnSync } = require('child_process');
const R = path.join(__dirname, '..'), nombre = process.argv[2], args = process.argv.slice(3), W = 1080, H = 1920, FPS = 30;
const opt = k => args.includes(k) ? args[args.indexOf(k) + 1] : null; const prev = opt('--preview') ? opt('--preview').split(',').map(Number) : null;
const item = opt('--item'); const OUT = path.join(__dirname, 'salida', item ? `${nombre}-${item}` : nombre); fs.mkdirSync(OUT, { recursive: true });
const DAT = path.join(R, 'motor-mapa', 'datos'), b64 = (f, m) => `data:${m};base64,` + fs.readFileSync(f).toString('base64');
const imgs = {}; for (const c of ['cn', 'in', 'us', 'id', 'br', 'pk', 'ng', 'bd', 'ru', 'jp', 'mx', 'et', 'de', 'gb', 'it']) imgs['f_' + c] = b64(path.join(DAT, 'banderas', c + '.svg'), 'image/svg+xml');
const params = {};
if (nombre === 'quiz') { // silueta real de Rusia (Natural Earth), longitudes del extremo este pasadas a +360
  const geo = JSON.parse(fs.readFileSync(path.join(DAT, 'ne_50m_admin_0_countries.geojson'), 'utf8')), f = geo.features.find(f => f.properties.ADM0_A3 === 'RUS');
  const polys = (f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates).map(pg => pg[0]).filter(r => r.length > 30)
    .map(r => r.filter((_, i) => i % 2 === 0).map(([lo, la]) => { const L = lo < 0 ? lo + 360 : lo; return [L * Math.cos(62 * Math.PI / 180), -la]; }));
  let x0 = 1e9, x1 = -1e9, y0 = 1e9; for (const p of polys) for (const [x, y] of p) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); }
  params.rusia = { polys, x0, x1, y0 }; }
if (nombre === 'versus') { // dos países de Natural Earth en proyección sinusoidal (igual área): las superficies se comparan a escala real
  const V = JSON.parse(fs.readFileSync(path.join(__dirname, 'versus.json'), 'utf8'))[Number(item) - 1], geo = JSON.parse(fs.readFileSync(path.join(DAT, 'ne_50m_admin_0_countries.geojson'), 'utf8'));
  const forma = c => { const f = geo.features.find(f => f.properties.ADM0_A3 === c.adm); let rs = (f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates).map(pg => pg[0]).filter(r => r.length > 6);
    if (c.adm === 'FRA') rs = rs.filter(r => r[0][0] > -10); if (c.adm === 'USA') rs = rs.filter(r => r[0][1] > 24);
    rs = rs.map(r => r.map(([lo, la]) => [c.adm === 'USA' && lo > 0 ? lo - 360 : c.adm === 'RUS' && lo < 0 ? lo + 360 : lo, la]));
    let L0 = 0, n = 0; for (const r of rs) for (const [lo] of r) { L0 += lo; n++; } L0 /= n;
    const polys = rs.map(r => r.map(([lo, la]) => [(lo - L0) * Math.cos(la * Math.PI / 180), -la]));
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const p of polys) for (const [x, y] of p) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    return { polys, x0, x1, y0, y1 }; };
  params.v = V; params.fa = forma(V.a); params.fb = forma(V.b); imgs.fa = b64(path.join(DAT, 'banderas', V.a.iso + '.svg'), 'image/svg+xml'); imgs.fb = b64(path.join(DAT, 'banderas', V.b.iso + '.svg'), 'image/svg+xml'); }
const font = n => b64(path.join(DAT, 'fuentes', n), 'font/woff2');
const three = fs.readFileSync(path.join(R, 'motor-3d', 'node_modules', 'three', 'build', 'three.min.js'), 'utf8');
const html = `<!doctype html><html><head><meta charset="utf-8"><style>@font-face{font-family:Anton;src:url(${font('Anton.woff2')})}@font-face{font-family:Barlow;font-weight:700;src:url(${font('BarlowCondensed-700.woff2')})}
body{margin:0;background:#000}canvas{position:absolute;left:0;top:0}</style></head><body><canvas id="gl" width="${W * .8}" height="${H * .8}" style="width:${W}px;height:${H}px;display:none"></canvas><canvas id="ov" width="${W}" height="${H}"></canvas>
<script>${three}</script><script src="estilos.js"></script></body></html>`;
fs.writeFileSync(path.join(__dirname, '.pagina.html'), html);
(async () => {
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const page = await browser.newPage({ viewport: { width: W, height: H } }); page.on('pageerror', e => console.log('ERROR:', e.message)); page.on('console', m => { if (m.type() === 'error') console.log('PAGINA:', m.text()); });
  await page.goto('file://' + path.join(__dirname, '.pagina.html'));
  const info = await page.evaluate(async ([n, p, im]) => { await document.fonts.load('80px Anton'); await document.fonts.load('700 40px Barlow'); return iniciar(n, p, im); }, [nombre, params, imgs]);
  fs.writeFileSync(path.join(OUT, 'eventos.json'), JSON.stringify(info));
  for (let k = 0; k < 3; k++) await page.evaluate(() => cuadro(0));
  const shot = async t => { await page.evaluate(t => cuadro(t), t); return page.screenshot({ type: 'jpeg', quality: 92 }); };
  if (prev) { const pd = path.join(OUT, 'preview'); fs.mkdirSync(pd, { recursive: true }); for (const t of prev) fs.writeFileSync(path.join(pd, `t${t}.jpg`), await shot(t)); console.log('preview', pd); }
  else { const fd = path.join(OUT, '.cuadros'), n = Math.round(info.dur * FPS), i0 = Number(opt('--desde') ?? 0), i1 = Math.min(n, Number(opt('--hasta') ?? n)), parte = !!opt('--desde');
    if (!parte) fs.rmSync(fd, { recursive: true, force: true }); fs.mkdirSync(fd, { recursive: true });
    for (let i = i0; i < i1; i++) fs.writeFileSync(path.join(fd, String(i + 1).padStart(5, '0') + '.jpg'), await shot(i / FPS));
    if (!parte) { spawnSync('ffmpeg', ['-y', '-v', 'error', '-framerate', String(FPS), '-i', path.join(fd, '%05d.jpg'), '-c:v', 'libx264', '-crf', '18', '-pix_fmt', 'yuv420p', path.join(OUT, path.basename(OUT) + '-mudo.mp4')], { stdio: 'inherit' }); console.log('listo', path.basename(OUT)); } }
  await browser.close();
})();
