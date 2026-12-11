// Motor "órganos que hablan" (1920x1080). Personajes 2D dibujados por código, bocas movidas por la voz.
const W = 1920, H = 1080, AMA = '#FFD23F', NEG = '#1a0f14';
const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), pr = (t, a, d) => cl((t - a) / d), lerp = (a, b, k) => a + (b - a) * k;
const eo = x => 1 - Math.pow(1 - x, 3), eob = x => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
let X, E;
const PJ = {
  cerebro: { x: 470, y: 600, nombre: 'CEREBRO', col: '#f4a3b6', osc: '#c45a78', tag: '#e06d8f' },
  corazon: { x: 960, y: 640, nombre: 'CORAZÓN', col: '#e5485c', osc: '#9c1f33', tag: '#e5485c' },
  estomago: { x: 1450, y: 615, nombre: 'ESTÓMAGO', col: '#f3a37c', osc: '#b8603d', tag: '#e98a5c' } };
function txt(s, x, y, f, col = '#fff', al = 'center', borde = 0, ls = 0) { X.font = f; X.textAlign = al; X.textBaseline = 'middle'; X.letterSpacing = ls + 'px'; if (borde) { X.lineJoin = 'round'; X.strokeStyle = NEG; X.lineWidth = borde; X.strokeText(s, x, y); } X.fillStyle = col; X.fillText(s, x, y); X.letterSpacing = '0px'; }
function rr(x, y, w, h, r, fill) { X.beginPath(); X.roundRect(x, y, w, h, r); if (fill) { X.fillStyle = fill; X.fill(); } }
function linea(t) { return E.lineas.find(l => l.quien && t >= l.a - .05 && t <= l.b + .08); }
function ultima(t, quien) { let u = null; for (const l of E.lineas) if (l.quien === quien && l.a <= t) u = l; return u; }
// ---------- fondo: interior del cuerpo ----------
let CEL; function fondo(t) {
  const g = X.createRadialGradient(W / 2, H * .45, 80, W / 2, H * .5, 1250); g.addColorStop(0, '#6b2236'); g.addColorStop(.55, '#3c0f1f'); g.addColorStop(1, '#16060c'); X.fillStyle = g; X.fillRect(0, 0, W, H);
  if (!CEL) { CEL = []; let s = 9; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 38; i++) CEL.push({ x: r() * W, y: r() * H, r: 14 + r() * 46, v: .2 + r() * .6, f: r() * 6 }); }
  for (const c of CEL) { const x = (c.x + t * 22 * c.v) % (W + 120) - 60, y = c.y + Math.sin(t * .7 + c.f) * 18; X.globalAlpha = .1; X.fillStyle = '#ff9fb3'; X.beginPath(); X.arc(x, y, c.r, 0, 7); X.fill(); X.globalAlpha = .08; X.strokeStyle = '#ffd0db'; X.lineWidth = 3; X.beginPath(); X.arc(x, y, c.r * .55, 0, 7); X.stroke(); }
  X.globalAlpha = .18; X.strokeStyle = '#a3324e'; X.lineWidth = 10; X.lineCap = 'round'; for (let k = 0; k < 4; k++) { X.beginPath(); for (let x = -50; x <= W + 50; x += 40) { const y = 150 + k * 250 + Math.sin(x / 210 + k * 2 + t * .3) * 40; x < -40 ? X.moveTo(x, y) : X.lineTo(x, y); } X.stroke(); } X.globalAlpha = 1;
  X.fillStyle = 'rgba(0,0,0,.22)'; rr(0, 820, W, 260, 0); X.fill(); }
// ---------- cuerpos ----------
function cuerpoCerebro(p) { X.fillStyle = p.col; X.strokeStyle = p.osc; X.lineWidth = 10; X.lineJoin = 'round';
  X.beginPath(); X.moveTo(-170, 10); X.bezierCurveTo(-200, -120, -90, -190, 0, -150); X.bezierCurveTo(90, -195, 205, -120, 172, 15); X.bezierCurveTo(190, 110, 70, 130, 20, 100); X.bezierCurveTo(-30, 135, -195, 120, -170, 10); X.closePath(); X.fill(); X.stroke();
  X.lineWidth = 7; X.beginPath(); X.moveTo(0, -150); X.bezierCurveTo(-15, -100, 15, -60, 0, -10); X.stroke();
  for (const [a, b, c, d] of [[-150, -40, -100, -80], [-120, 40, -60, 10], [60, -90, 120, -50], [90, 30, 150, -10], [-80, -120, -30, -95], [40, 60, 100, 75]]) { X.beginPath(); X.moveTo(a, b); X.quadraticCurveTo((a + c) / 2, b - 30, c, d); X.stroke(); }
  X.fillStyle = p.osc; rr(-22, 95, 44, 70, 18); X.fill(); }
function cuerpoCorazon(p, t) { X.lineJoin = 'round'; X.lineWidth = 10;
  X.fillStyle = '#4f7de0'; X.strokeStyle = '#26428a'; rr(-120, -230, 52, 120, 24); X.fill(); X.stroke(); X.fillStyle = '#e5485c'; X.strokeStyle = p.osc; X.beginPath(); X.moveTo(-20, -130); X.bezierCurveTo(-20, -240, 110, -250, 115, -180); X.lineTo(70, -170); X.bezierCurveTo(60, -205, 20, -200, 25, -130); X.closePath(); X.fill(); X.stroke();
  X.fillStyle = p.col; X.beginPath(); X.moveTo(0, 170); X.bezierCurveTo(-190, 60, -200, -110, -95, -140); X.bezierCurveTo(-40, -158, -5, -120, 0, -95); X.bezierCurveTo(5, -120, 50, -160, 105, -140); X.bezierCurveTo(205, -100, 190, 60, 0, 170); X.closePath(); X.fill(); X.stroke();
  X.fillStyle = 'rgba(255,255,255,.25)'; X.beginPath(); X.ellipse(-95, -80, 32, 18, -.6, 0, 7); X.fill(); }
function cuerpoEstomago(p) { X.lineJoin = 'round'; X.lineWidth = 10; X.fillStyle = p.col; X.strokeStyle = p.osc;
  X.beginPath(); X.moveTo(-100, -310); X.lineTo(-100, -140); X.lineTo(-48, -140); X.lineTo(-48, -310); X.fill(); X.stroke();
  X.beginPath(); X.moveTo(-108, -150); X.bezierCurveTo(-250, -120, -275, 150, -80, 180); X.bezierCurveTo(70, 205, 175, 150, 200, 85); X.lineTo(262, 85); X.lineTo(262, 30); X.lineTo(198, 30);
  X.bezierCurveTo(160, -40, 60, -20, 0, -70); X.bezierCurveTo(-25, -95, -35, -125, -40, -150); X.closePath(); X.fill(); X.stroke();
  X.fillStyle = 'rgba(255,255,255,.22)'; X.beginPath(); X.ellipse(-185, 10, 22, 55, .2, 0, 7); X.fill(); }
// ---------- cara ----------
function cara(k, t, emo, habla, boca, mira, dy = 0) { const parp = ((t + k.length * 1.3) % 3.6) < .12; X.save(); X.translate(0, dy);
  for (const s of [-1, 1]) { const ex = s * 52, ry = parp ? 4 : (emo === 'susto' ? 40 : 34), rx = emo === 'susto' ? 32 : 30; X.fillStyle = '#fff'; X.strokeStyle = NEG; X.lineWidth = 7; X.beginPath(); X.ellipse(ex, -30, rx, ry, 0, 0, 7); X.fill(); X.stroke();
    if (!parp) { const pr_ = emo === 'susto' ? 10 : 14; X.fillStyle = NEG; X.beginPath(); X.arc(ex + mira[0] * 11, -26 + mira[1] * 10, pr_, 0, 7); X.fill(); X.fillStyle = '#fff'; X.beginPath(); X.arc(ex + mira[0] * 11 - 4, -31 + mira[1] * 10, 4.5, 0, 7); X.fill(); }
    X.strokeStyle = NEG; X.lineWidth = 8; X.lineCap = 'round'; X.beginPath(); const by = emo === 'susto' ? -88 : -78;
    if (emo === 'enojo') { X.moveTo(ex - s * 30, by - 6); X.lineTo(ex + s * 22, by + 10); } else if (emo === 'duda') { X.moveTo(ex - 24, by + (s > 0 ? -12 : 4)); X.lineTo(ex + 24, by + (s > 0 ? -2 : 4)); } else if (emo === 'feliz') { X.arc(ex, by + 18, 26, 1.15 * Math.PI, 1.85 * Math.PI); } else { X.moveTo(ex - 22, by); X.lineTo(ex + 22, by - 2); } X.stroke(); }
  X.fillStyle = '#5a1222'; X.strokeStyle = NEG; X.lineWidth = 7;
  if (habla) { const a = 6 + 34 * boca; X.beginPath(); X.ellipse(0, 52, 26 + 6 * boca, a, 0, 0, 7); X.fill(); X.stroke(); if (a > 18) { X.fillStyle = '#ff7f96'; X.beginPath(); X.ellipse(0, 52 + a * .5, 15, a * .35, 0, 0, Math.PI); X.fill(); } }
  else if (emo === 'feliz') { X.beginPath(); X.arc(0, 38, 30, .15 * Math.PI, .85 * Math.PI); X.closePath(); X.fill(); X.stroke(); }
  else if (emo === 'susto') { X.beginPath(); X.ellipse(0, 55, 16, 22, 0, 0, 7); X.fill(); X.stroke(); }
  else if (emo === 'enojo') { X.beginPath(); X.moveTo(-26, 60); X.quadraticCurveTo(0, 40, 26, 60); X.stroke(); }
  else { X.lineCap = 'round'; X.beginPath(); X.moveTo(-22, 52); X.quadraticCurveTo(0, 64, 22, 50); X.stroke(); }
  X.restore(); }
// ---------- efectos ----------
function efectos(t) { const L = E.lineas.filter(l => l.quien);
  // café bajando por el esófago
  if (t > 2.2 && t < L[0].b + .5) { const e = PJ.estomago; for (let i = 0; i < 9; i++) { const q = ((t - 2.2) * 1.6 + i / 9) % 1, y = lerp(-80, e.y - 300, q); X.fillStyle = '#4a2a17'; X.beginPath(); X.ellipse(e.x - 70, y, 13, 19, 0, 0, 7); X.fill(); X.fillStyle = 'rgba(255,255,255,.25)'; X.beginPath(); X.arc(e.x - 74, y - 6, 4, 0, 7); X.fill(); }
    X.save(); X.translate(e.x - 70, 40); X.rotate(.5); rr(-55, -45, 110, 90, 16, '#f4efe6'); X.fillStyle = '#4a2a17'; X.beginPath(); X.ellipse(0, -45, 55, 14, 0, 0, 7); X.fill(); X.strokeStyle = '#f4efe6'; X.lineWidth = 14; X.beginPath(); X.arc(58, 0, 24, -1.3, 1.3); X.stroke(); X.restore(); }
  // zetas de sueño rebotadas (cerebro feliz)
  const lc = L.find(l => l.quien === 'cerebro' && l.emo === 'feliz'); if (lc && t > lc.a && t < lc.b + .8) { const c = PJ.cerebro; for (let i = 0; i < 6; i++) { const q = ((t - lc.a) * .9 + i / 6) % 1, ang = -2.4 + i * .35, x0 = c.x + Math.cos(ang) * 420, y0 = c.y - 60 + Math.sin(ang) * 330;
      const x = lerp(x0, c.x + Math.cos(ang) * 210, Math.min(1, q * 1.6)), y = lerp(y0, c.y - 60 + Math.sin(ang) * 175, Math.min(1, q * 1.6)); X.globalAlpha = 1 - Math.max(0, q - .6) * 2.5; txt('Z', x, y, '64px Anton', '#c9d6ff', 'center', 10); if (q > .62) { X.strokeStyle = '#ff3b4f'; X.lineWidth = 9; X.beginPath(); X.moveTo(x - 30, y - 30); X.lineTo(x + 30, y + 30); X.moveTo(x + 30, y - 30); X.lineTo(x - 30, y + 30); X.stroke(); } } X.globalAlpha = 1;
    for (let i = 0; i < 4; i++) { const a = t * 3 + i * 1.6; X.strokeStyle = AMA; X.lineWidth = 7; X.beginPath(); const bx = c.x + Math.cos(a) * 230, by = c.y - 80 + Math.sin(a) * 170; X.moveTo(bx, by); X.lineTo(bx + 18, by + 26); X.lineTo(bx + 4, by + 26); X.lineTo(bx + 22, by + 54); X.stroke(); } }
  // ácido (estómago enojado)
  const le = L.find(l => l.quien === 'estomago' && l.emo === 'enojo'); if (le && t > le.a - .2 && t < le.b + 1) { const e = PJ.estomago; for (let i = 0; i < 14; i++) { const q = ((t - le.a) * .7 + i / 14) % 1; X.globalAlpha = .85 * (1 - q); X.fillStyle = '#b6e33a'; X.strokeStyle = '#5c7a12'; X.lineWidth = 3; X.beginPath(); X.arc(e.x - 120 + (i * 37) % 260, e.y + 150 - q * 300, 9 + (i % 3) * 5, 0, 7); X.fill(); X.stroke(); } X.globalAlpha = 1; }
  // reloj de 5 horas (cerebro duda)
  const ld = L.find(l => l.quien === 'cerebro' && l.emo === 'duda'); if (ld && t > ld.a && t < ld.b + .6) { const k = eob(pr(t, ld.a, .4)); X.save(); X.translate(PJ.cerebro.x + 250, 260); X.scale(k, k); rr(-170, -80, 340, 180, 22, 'rgba(15,8,12,.9)'); txt('EN 5 HORAS', 0, -38, '52px Anton', '#fff'); rr(-120, 10, 240, 34, 17, 'rgba(255,255,255,.2)'); rr(-120, 10, 120 * eo(pr(t, ld.a + .3, 1)), 34, 17, AMA); txt('queda la mitad', 0, 60, '700 30px Barlow', AMA); X.restore(); }
  // las once de la noche
  const lf = L[L.length - 1]; if (t > lf.a && t < E.duracion - 2.7) { const k = eob(pr(t, lf.a, .4)); X.save(); X.translate(1700, 170); X.scale(k, k); rr(-170, -70, 340, 140, 24, 'rgba(15,8,12,.92)'); txt('23:00', 20, 4, '92px Anton', '#ff5a6e'); X.fillStyle = AMA; X.beginPath(); X.arc(-115, 0, 34, 0, 7); X.fill(); X.fillStyle = 'rgba(15,8,12,1)'; X.beginPath(); X.arc(-100, -10, 30, 0, 7); X.fill(); X.restore(); } }
// ---------- cuadro ----------
function cuadro(t) { X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = 1; fondo(t);
  const hl = linea(t), pulsoHz = t > (E.lineas.find(l => l.rotulo) || { a: 99 }).a ? 2.1 : 1.2;
  for (const [k, p] of Object.entries(PJ)) { const habla = hl && hl.quien === k, u = ultima(t, k), emo = habla ? hl.emo : (t > E.duracion - 2.8 ? 'feliz' : (u ? u.emo : 'normal'));
    const boca = habla ? (E.boca[Math.round(t * 30)] || 0) : 0, sp = hl && !habla ? PJ[hl.quien] : null;
    let mira = sp ? [Math.sign(sp.x - p.x), -.2] : [0, .3]; if (t > E.duracion - 2.8) mira = [0, .4];
    const bob = Math.sin(t * 2.2 + p.x) * 6 - (habla ? boca * 10 : 0), esc = (habla ? 1.07 : 1) * (k === 'corazon' ? 1 + .05 * Math.pow(Math.max(0, Math.sin(t * Math.PI * 2 * pulsoHz)), 8) : 1);
    X.fillStyle = 'rgba(0,0,0,.35)'; X.beginPath(); X.ellipse(p.x, 860, 190, 28, 0, 0, 7); X.fill();
    X.save(); X.translate(p.x, p.y + bob); X.scale(esc, esc); if (k === 'cerebro') cuerpoCerebro(p); else if (k === 'corazon') cuerpoCorazon(p, t); else cuerpoEstomago(p);
    if (k === 'estomago') X.translate(-70, 55); cara(k, t, emo, habla, boca, mira, k === 'corazon' ? 0 : (k === 'cerebro' ? -10 : 0)); X.restore(); }
  efectos(t);
  // subtítulo con quien habla
  if (hl) { const p = PJ[hl.quien], ws = hl.texto.split(' '), vis = Math.max(1, Math.ceil(ws.length * cl((t - hl.a) / Math.max(.4, (hl.b - hl.a) * .85))));
    X.font = '700 50px Barlow'; const s = ws.slice(0, vis).join(' '), full = X.measureText(hl.texto).width, w = Math.min(1700, full + 80); rr(W / 2 - w / 2, 905, w, 120, 26, 'rgba(12,6,10,.86)');
    X.font = '30px Anton'; const tw = X.measureText(p.nombre).width + 40; rr(W / 2 - w / 2 + 30, 880, tw, 48, 14, p.tag); txt(p.nombre, W / 2 - w / 2 + 30 + tw / 2, 905, '30px Anton', '#fff', 'center', 0, 3);
    txt(s, W / 2 - full / 2, 972, '700 50px Barlow', '#fff', 'left'); }
  // rótulo de tiempo
  const ro = E.lineas.find(l => l.rotulo && t > l.a - .2 && t < l.b + .2); if (ro) { const k = eob(pr(t, ro.a, .35)) * (1 - pr(t, ro.b - .2, .3)); X.save(); X.translate(W / 2, H / 2); X.rotate(-.04); X.scale(k, k); rr(-560, -95, 1120, 190, 26, AMA); txt(ro.rotulo, 0, 6, '110px Anton', NEG); X.restore(); }
  // título
  if (t < 2.6) { const k = eob(pr(t, .1, .5)), out = pr(t, 2.25, .35); X.fillStyle = `rgba(10,4,8,${.55 * (1 - out)})`; X.fillRect(0, 0, W, H); X.save(); X.globalAlpha = 1 - out; X.translate(W / 2, 470); X.scale(1.4 - .4 * k, 1.4 - .4 * k); txt(E.titulo[0], 0, -70, '120px Anton', '#fff', 'center', 16); txt(E.titulo[1], 0, 70, '150px Anton', AMA, 'center', 18); X.restore(); }
  // cierre
  if (t > E.duracion - 2.6) { const k = eob(pr(t, E.duracion - 2.6, .45)); X.save(); X.translate(W / 2, 170); X.scale(k, k); rr(-700, -80, 1400, 160, 30, AMA); txt(E.cierre, 0, 6, '96px Anton', NEG); X.restore(); }
  X.globalAlpha = .55; txt('MUESTRA · VOCES DE PRUEBA (LAS FINALES SON DE ELEVENLABS)', 40, 40, '700 24px Barlow', '#fff', 'left', 0, 3); X.globalAlpha = 1;
  const v = X.createRadialGradient(W / 2, H / 2, H * .45, W / 2, H / 2, H * 1.05); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.5)'); X.fillStyle = v; X.fillRect(0, 0, W, H); }
async function iniciar(esc) { X = document.getElementById('ov').getContext('2d'); E = esc; return E.duracion; }
