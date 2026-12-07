// Serie "Tamaño real" (1080x1920): fondo satelital + país grande con su bandera + copias del país pequeño a escala real.
const W = 1080, H = 1920, AMA = '#FFD23F', NEG = '#0b0f14';
const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), pr = (t, a, d) => cl((t - a) / d), lerp = (a, b, k) => a + (b - a) * k;
const eo = x => 1 - Math.pow(1 - x, 3), eob = x => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
let X, E, IM = {}, EV = [], T0 = [];
const ev = (t, tipo, v = 0) => EV.push({ t: +t.toFixed(3), tipo, v });
const DUR1 = 3.2, DUR = 2.7, T1 = .7;
const t1De = r => r.t1 ?? T1, durDe = (r, i) => r.dur ?? (i === 0 ? DUR1 : DUR);
function gapDe(r) { return r.modo === 'piezas' ? .22 : Math.min(.09, 1.0 / r.pos.length); }
function golpes(r, t) { let z = 0; if (r.modo === 'absurdo') return 0; r.pos.forEach((_, j) => { const tl = t1De(r) + j * gapDe(r) + .28; if (t > tl) z += .03 * Math.exp(-(t - tl) * 9); }); return Math.min(z, .07); }
function txt(s, x, y, f, col = '#fff', al = 'center', borde = 0) { X.font = f; X.textAlign = al; X.textBaseline = 'middle'; if (borde) { X.lineJoin = 'round'; X.strokeStyle = NEG; X.lineWidth = borde; X.strokeText(s, x, y); } X.shadowColor = 'rgba(0,0,0,.55)'; X.shadowBlur = 18; X.fillStyle = col; X.fillText(s, x, y); X.shadowBlur = 0; }
function camino(polys, dx = 0, dy = 0, s = 1) { X.beginPath(); for (const p of polys) p.forEach(([x, y], i) => { const xx = dx + x * s, yy = dy + y * s; i ? X.lineTo(xx, yy) : X.moveTo(xx, yy); }); }
function bbox(polys) { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const p of polys) for (const [x, y] of p) { a = Math.min(a, x); b = Math.min(b, y); c = Math.max(c, x); d = Math.max(d, y); } return [a, b, c, d]; }
function banderaEn(polys, iso, dx, dy, s, alfa = 1, sombra = true) { const [a, b, c, d] = bbox(polys), fl = IM['f_' + iso]; X.save(); X.globalAlpha = alfa;
  if (sombra) { X.shadowColor = 'rgba(0,0,0,.6)'; X.shadowBlur = 22; X.shadowOffsetY = 10; camino(polys, dx, dy, s); X.fillStyle = '#fff'; X.fill('evenodd'); X.shadowBlur = 0; X.shadowOffsetY = 0; }
  camino(polys, dx, dy, s); X.save(); X.clip('evenodd'); if (fl) { const w = (c - a) * s, h = (d - b) * s, r = fl.width / fl.height; let fw = w, fh = w / r; if (fh < h) { fh = h; fw = h * r; } X.drawImage(fl, dx + a * s + (w - fw) / 2, dy + b * s + (h - fh) / 2, fw, fh); } X.restore();
  X.strokeStyle = 'rgba(255,255,255,.9)'; X.lineWidth = 3; camino(polys, dx, dy, s); X.stroke(); X.restore(); }
function mini(polys, iso, cx, cy, tam) { const [a, b, c, d] = bbox(polys), s = tam / Math.max(c - a, d - b); banderaEn(polys, iso, cx - (a + c) / 2 * s, cy - (b + d) / 2 * s, s, 1, true); }
function mosaicoBandera(host, iso, k, t) { const fl = IM['f_' + iso]; if (!fl) return; const [a, b, c, d] = bbox(host); X.save(); camino(host); X.clip('evenodd'); X.globalAlpha = k;
  const cw = lerp(150, 26, eo(k)), ch = cw * .66; for (let y = b - ch; y < d + ch; y += ch + 2) for (let x = a - cw + ((Math.round(y / ch) % 2) * cw / 2); x < c + cw; x += cw + 2) X.drawImage(fl, x, y, cw, ch); X.restore(); }
function ronda(r, t, i) { const D = durDe(r, i), bg = IM['bg' + i], z = 1.02 + .05 * (t / D) + golpes(r, t) + .06 * Math.exp(-t * 7);
  if (bg) { X.save(); X.translate(W / 2, H / 2); X.scale(z, z); X.drawImage(bg, -W / 2, -H / 2, W, H); X.restore(); }
  X.save(); X.translate(W / 2, H / 2); X.scale(z, z); X.translate(-W / 2, -H / 2);
  const kh = eob(pr(t, .05, .35)); X.save(); const [a, b, c, d] = bbox(r.host), hx = (a + c) / 2, hy = (b + d) / 2; X.translate(hx, hy); X.scale(.85 + .15 * kh, .85 + .15 * kh); X.translate(-hx, -hy); banderaEn(r.host, r.isoA, 0, 0, 1, cl(kh)); X.restore();
  const t1 = t1De(r);
  if (r.modo === 'absurdo') { const k = pr(t, t1, 1.05); if (k > 0) mosaicoBandera(r.host, r.isoB, k, t); }
  else { const n = r.pos.length, gap = gapDe(r);
    r.pos.forEach(([px, py], j) => { const tj = t1 + j * gap, k = pr(t, tj, .28); if (k <= 0) return; const kk = eob(k), sx = W / 2, sy = 260, x = lerp(sx, px, eo(k)), y = lerp(sy, py, eo(k)), parcial = r.modo === 'piezas' && j === n - 1 && r.parcial > .15 && r.parcial < .85;
      X.save(); if (parcial) { const [ga, gb, gc, gd] = bbox(r.guest); X.beginPath(); X.rect(x + ga, y + gb, (gc - ga) * r.parcial, gd - gb); X.clip(); } banderaEn(r.guest, r.isoB, x, y, lerp(.25, 1, kk), parcial ? .9 : 1, true); X.restore(); }); }
  X.restore();
  // sticker de reacción
  const te = r.modo === 'absurdo' ? t1 + 1.25 : t1 + r.pos.length * gapDe(r) + .3; if (t > te) { const k = eob(pr(t, te, .3)); X.save(); X.translate(880, 560); X.rotate(-.18 + .05 * Math.sin(t * 9)); X.scale(k * 1.15, k * 1.15); X.shadowColor = 'rgba(0,0,0,.55)'; X.shadowBlur = 24; X.fillStyle = '#fff'; X.beginPath(); X.arc(0, 0, 92, 0, 7); X.fill(); X.shadowBlur = 0; X.font = '120px "Noto Color Emoji"'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(r.modo === 'absurdo' ? '🤯' : r.ratio > 10 ? '😳' : r.ratio > 4 ? '😱' : '🔥', 0, 8); X.restore(); }
  // encabezado: 1 [A] = Nx [B]
  const kH = eob(pr(t, .15, .35)); X.save(); X.globalAlpha = cl(kH);
  txt('1', 120, 250, '150px Anton', '#fff'); mini(r.host, r.isoA, 270, 250, 150); txt(r.nomA, 270, 360, '700 34px Barlow', '#fff');
  if (t > t1 + (r.modo === 'absurdo' ? -.1 : .06)) { const k = pr(t, t1, r.modo === 'absurdo' ? 1.2 : Math.max(.6, r.pos.length * gapDe(r))), val = r.modo === 'absurdo' ? r.texto : contar(r, k), ke = eob(pr(t, t1 - .1, .3));
    X.save(); X.translate(600, 250); X.scale(ke, ke); txt('= ' + val + (r.modo === 'absurdo' ? '' : 'x'), 0, 0, `${val.length > 11 ? 72 : val.length > 9 ? 88 : 130}px Anton`, k >= 1 ? AMA : '#fff', 'center', 0); X.restore();
    if (r.modo !== 'absurdo') mini(r.guest.length ? r.guest : r.host, r.isoB, 940, 250, 130); else mini(r.host, r.isoB, 940, 250, 0.0001);
    txt(r.nomB, r.modo === 'absurdo' ? 600 : 940, 360, '700 34px Barlow', '#fff'); }
  X.restore(); }
function contar(r, k) { const v = r.ratio * eo(k); return v < 100 ? (Math.round(v * 10) / 10).toString().replace('.', ',') : Math.round(v).toString(); }
function cuadro(t) { X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = 1; X.fillStyle = '#04101d'; X.fillRect(0, 0, W, H);
  let i = 0; while (i < E.rondas.length - 1 && t >= T0[i + 1]) i++; const tl = t - T0[i]; const ul0 = E.rondas.length - 1, tb = t1De(E.rondas[i]) + 1.25, bm = i === ul0 && E.rondas[i].modo === 'absurdo' ? Math.max(0, 1 - (tl - tb) / .5) * (tl > tb) : 0; X.save(); X.translate(Math.sin(t * 95) * 22 * bm, Math.cos(t * 83) * 22 * bm); ronda(E.rondas[i], tl, i); X.restore();
  if (i > 0 && tl < .18) { X.fillStyle = `rgba(255,255,255,${.35 * (1 - tl / .18)})`; X.fillRect(0, 0, W, H); }
  if (i === 0) { const k = eob(pr(t, .1, .4)); X.save(); X.translate(W / 2, 1640); X.scale(k, k); txt(E.gancho[0], 0, -62, '92px Anton', '#fff', 'center', 14); txt(E.gancho[1], 0, 46, '104px Anton', AMA, 'center', 14); X.restore(); }
  const ul = E.rondas.length - 1; if (i === ul && E.rondas[ul].modo === 'absurdo' && tl > tb) { const k = pr(tl, tb, .25); X.fillStyle = `rgba(255,255,255,${.5 * (1 - k)})`; X.fillRect(0, 0, W, H); }
  X.globalAlpha = .6; txt('LO QUE EL MAPA NO DICE', W / 2, 1855, '40px Anton', '#7fd6ff'); X.globalAlpha = 1; }
async function iniciar(esc, imgs) { X = document.getElementById('ov').getContext('2d'); E = esc; EV = [];
  for (const [k, v] of Object.entries(imgs)) IM[k] = await new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = v; });
  let t = 0; T0 = E.rondas.map((r, i) => { const a = t; t += durDe(r, i); return a; }); const dur = t;
  E.rondas.forEach((r, i) => { const a = T0[i], T1 = t1De(r); if (i) ev(a - .05, 'whoosh'); ev(a + .1, 'golpe'); ev(a + T1 - .05, 'golpe2');
    if (r.modo === 'absurdo') { for (let k = 0; k < 16; k++) ev(a + T1 + k * .075, 'tic'); ev(a + T1 + 1.25, 'boom'); ev(a + T1 + 1.25, 'sticker'); }
    else { const n = r.pos.length, gap = gapDe(r); for (let j = 0; j < n; j++) ev(a + T1 + j * gap + .26, 'pop', j); ev(a + T1 + n * gap + .3, 'sticker'); } });
  return { dur, eventos: EV }; }
