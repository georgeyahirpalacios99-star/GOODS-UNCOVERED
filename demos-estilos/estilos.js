// Demos de estilos para Shorts virales (1080x1920). Cada escena: { dur, init(P), draw(t) } y emite eventos de sonido en EV.
const W = 1080, H = 1920, AMA = '#FFD23F', ROJO = '#E8333A', VERDE = '#2BD47D', NEG = '#0b0f14';
const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), pr = (t, a, d) => cl((t - a) / d), lerp = (a, b, k) => a + (b - a) * k;
const eo = x => 1 - Math.pow(1 - x, 3), eio = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const eob = x => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
let OV, X, GL, P, EV = [], ESC, IM = {};
const ev = (t, tipo, v = 0) => EV.push({ t: +t.toFixed(3), tipo, v });
function rng(s) { return () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; }; }
function txt(s, x, y, f, col = '#fff', al = 'center', borde = 0, ls = 0) { X.font = f; X.textAlign = al; X.textBaseline = 'middle'; X.letterSpacing = ls + 'px';
  if (borde) { X.lineJoin = 'round'; X.strokeStyle = NEG; X.lineWidth = borde; X.strokeText(s, x, y); } X.fillStyle = col; X.fillText(s, x, y); X.letterSpacing = '0px'; }
function rr(x, y, w, h, r, fill) { X.beginPath(); X.roundRect(x, y, w, h, r); if (fill) { X.fillStyle = fill; X.fill(); } }
function vineta(k = .55) { const g = X.createRadialGradient(W / 2, H / 2, H * .25, W / 2, H / 2, H * .75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${k})`); X.fillStyle = g; X.fillRect(0, 0, W, H); }
let GRANO; function grano(t) { if (!GRANO) { GRANO = document.createElement('canvas'); GRANO.width = 540; GRANO.height = 960; const g = GRANO.getContext('2d'), d = g.createImageData(540, 960), r = rng(7); for (let i = 0; i < d.data.length; i += 4) { const v = r() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 22; } g.putImageData(d, 0, 0); }
  const f = Math.floor(t * 12) % 4; X.save(); X.globalCompositeOperation = 'overlay'; X.drawImage(GRANO, -(f % 2) * 40, -(f >> 1) * 40, W + 80, H + 80); X.restore(); }
function sacude(t, t0, k = 18, d = .35) { const q = 1 - pr(t, t0, d); if (q <= 0 || t < t0) return; X.translate(Math.sin(t * 90) * k * q, Math.cos(t * 77) * k * q); }
// texto que "cae" con rebote (slam) y opcional palabra clave en amarillo
function slam(s, x, y, t, t0, tam, col = '#fff') { if (t < t0) return; const k = eob(pr(t, t0, .28)); X.save(); X.translate(x, y); const sc = 1.6 - .6 * k; X.scale(sc, sc); X.globalAlpha = cl((t - t0) / .08); txt(s, 0, 0, `${tam}px Anton`, col, 'center', tam * .12); X.restore(); }
// subtítulos palabra por palabra arriba (2 líneas), clave en amarillo
function subtitulo(t, grupos) { for (const g of grupos) { if (t < g.a || t > g.b) continue; const ws = g.txt.toUpperCase().split(' '), n = ws.length, vis = Math.floor(cl((t - g.a) / ((g.b - g.a) * .55)) * n) + 1, out = pr(t, g.b - .18, .18);
    X.font = '82px Anton'; const lines = [[]]; let w = 0; for (const p of ws) { const pw = X.measureText(p + ' ').width; if (w + pw > 930 && lines[lines.length - 1].length) { lines.push([]); w = 0; } lines[lines.length - 1].push(p); w += pw; }
    let i = 0; lines.forEach((ln, li) => { const tw = X.measureText(ln.join(' ')).width; let x = W / 2 - tw / 2; for (const p of ln) { const pw = X.measureText(p + ' ').width; if (i < vis) { const k = eob(pr(t, g.a + i * ((g.b - g.a) * .55) / n, .2)); X.save(); X.translate(x + pw / 2, 250 + li * 96 - (1 - k) * 30); X.globalAlpha = cl(k) * (1 - out); const clave = (g.clave || []).map(c => c.toUpperCase()).includes(p.replace(/[¿?¡!,.…]/g, '')); txt(p, 0, 0, '82px Anton', clave ? AMA : '#fff', 'center', 14); X.restore(); } x += pw; i++; } }); } }
function eventosSub(grupos) { for (const g of grupos) ev(g.a, 'pop'); }

// ============ A · FÍSICA SATISFACTORIA ============
const fisica = { dur: 10, init() {
    const r = rng(42), R = 400, cx = 540, cy = 1060, gap = .36, dt = 1 / 600, F = Math.round(this.dur * 30); let id = 0;
    const nueva = (x, y, a, v) => ({ id: id++, x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, h: (id * 47) % 360, pasa: false, fuera: false, ult: -1 });
    let B = [nueva(cx, cy - 120, 0, 340)], esc = 0, cambio = 0; this.S = []; this.R = R; this.cx = cx; this.cy = cy; this.gap = gap;
    for (let f = 0; f <= F; f++) { const T = f / 30, ang = T * 1.15;
      this.S.push({ ang, n: B.filter(b => !b.fuera).length, esc, cambio, B: B.filter(b => b.y < H + 60).map(b => ({ id: b.id, x: b.x, y: b.y, h: b.h, fuera: b.fuera })) });
      for (let s = 0; s < 20; s++) { const tt = T + s * dt, an = tt * 1.15; const nuevas = [];
        for (const b of B) { b.vy += 1700 * dt; b.x += b.vx * dt; b.y += b.vy * dt; if (b.fuera) continue; const dx = b.x - cx, dy = b.y - cy, d = Math.hypot(dx, dy);
          if (!b.pasa && d + 22 > R) { let rel = Math.atan2(dy, dx) - an; rel = Math.atan2(Math.sin(rel), Math.cos(rel));
            if (Math.abs(rel) < gap) b.pasa = true;
            else { const nx = dx / d, ny = dy / d, vn = b.vx * nx + b.vy * ny; if (vn > 0) { b.vx -= 2 * vn * nx; b.vy -= 2 * vn * ny; const sp = Math.hypot(b.vx, b.vy), m = Math.max(sp, 1050) / sp; b.vx *= m; b.vy *= m; b.x = cx + nx * (R - 23); b.y = cy + ny * (R - 23); b.h = (b.h + 23) % 360; if (tt - b.ult > .07) { ev(tt, 'rebote', b.h); b.ult = tt; } } } }
          if (b.pasa && d - 22 > R + 10) { b.fuera = true; esc++; cambio = tt; ev(tt, 'escapa'); if (B.length + nuevas.length < 70) for (let k = 0; k < 2; k++) nuevas.push(nueva(cx + (r() - .5) * 40, cy + (r() - .5) * 40, r() * 6.283, 650 + r() * 350)); } }
        B.push(...nuevas); } } },
  draw(t) { const f = Math.min(this.S.length - 1, Math.round(t * 30)), s = this.S[f];
    const g = X.createRadialGradient(W / 2, this.cy, 50, W / 2, this.cy, 1100); g.addColorStop(0, '#16213d'); g.addColorStop(1, '#05070d'); X.fillStyle = g; X.fillRect(0, 0, W, H);
    X.strokeStyle = 'rgba(255,255,255,.04)'; X.lineWidth = 2; for (let x = 0; x < W; x += 60) { X.beginPath(); X.moveTo(x, 0); X.lineTo(x, H); X.stroke(); } for (let y = 0; y < H; y += 60) { X.beginPath(); X.moveTo(0, y); X.lineTo(W, y); X.stroke(); }
    // estelas de los cuadros anteriores
    for (let k = 6; k >= 1; k--) { const p = this.S[f - k]; if (!p) continue; for (const b of p.B) { X.globalAlpha = .08 * (7 - k); X.fillStyle = `hsl(${b.h},95%,62%)`; X.beginPath(); X.arc(b.x, b.y, 22 * (1 - k * .08), 0, 7); X.fill(); } } X.globalAlpha = 1;
    const hue = (t * 40) % 360; X.save(); X.shadowColor = `hsl(${hue},100%,60%)`; X.shadowBlur = 40; X.strokeStyle = `hsl(${hue},100%,66%)`; X.lineWidth = 16; X.lineCap = 'round'; X.beginPath(); X.arc(this.cx, this.cy, this.R, s.ang + this.gap, s.ang + Math.PI * 2 - this.gap); X.stroke(); X.restore();
    for (const b of s.B) { X.save(); X.shadowColor = `hsl(${b.h},100%,60%)`; X.shadowBlur = 26; const gg = X.createRadialGradient(b.x - 7, b.y - 7, 2, b.x, b.y, 24); gg.addColorStop(0, '#fff'); gg.addColorStop(.35, `hsl(${b.h},95%,65%)`); gg.addColorStop(1, `hsl(${b.h},90%,42%)`); X.fillStyle = gg; X.beginPath(); X.arc(b.x, b.y, 22, 0, 7); X.fill(); X.restore(); }
    slam('CADA VEZ QUE UNA ESCAPA', W / 2, 250, t, .15, 78); slam('SALEN 2 MÁS', W / 2, 360, t, .75, 112, AMA);
    const k = eob(pr(t, s.cambio, .3)); X.save(); X.translate(W / 2, 1640); const sc = s.esc ? 1 + .25 * (1 - k) : 1; X.scale(sc, sc); txt('PELOTAS', 0, -70, '700 46px Barlow', 'rgba(255,255,255,.7)', 'center', 0, 10); txt(String(s.n), 0, 30, '150px Anton', '#fff', 'center', 16); X.restore();
    vineta(.5); grano(t); } };

// ============ B · ESCALA 3D ============
const escala = { dur: 11, init() {
    const T = THREE; GL.style.display = 'block'; const R3 = new T.WebGLRenderer({ canvas: GL, antialias: true }); R3.setPixelRatio(1); R3.setSize(GL.width, GL.height, false); R3.outputColorSpace = T.SRGBColorSpace; R3.toneMapping = T.ACESFilmicToneMapping;
    const S = new T.Scene(), cielo = new T.Color('#9fc4e8'); S.background = cielo; S.fog = new T.Fog(cielo, 10, 100); const C = new T.PerspectiveCamera(38, W / H, .1, 1e6);
    S.add(new T.HemisphereLight('#dfefff', '#4b5a3a', 1.1)); const sol = new T.DirectionalLight('#fff3dd', 2.2); sol.position.set(-1, 2, 1.5); S.add(sol);
    const pc = document.createElement('canvas'); pc.width = pc.height = 512; const pg = pc.getContext('2d'); pg.fillStyle = '#6f8f5a'; pg.fillRect(0, 0, 512, 512); const rp = rng(5); for (let i = 0; i < 4000; i++) { pg.fillStyle = `rgba(${rp() < .5 ? '40,60,30' : '150,180,110'},.18)`; pg.fillRect(rp() * 512, rp() * 512, 3, 3); } const ptx = new T.CanvasTexture(pc); ptx.wrapS = ptx.wrapT = T.RepeatWrapping; ptx.repeat.set(40, 40); ptx.colorSpace = T.SRGBColorSpace;
    const piso = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshStandardMaterial({ map: ptx, roughness: 1 })); piso.rotation.x = -Math.PI / 2; S.add(piso); this.piso = piso;
    const O = [{ n: 'Persona', h: 1.7 }, { n: 'Estatua de la Libertad', h: 93 }, { n: 'Torre Eiffel', h: 330 }, { n: 'Burj Khalifa', h: 828 }, { n: 'Monte Everest', h: 8849 }];
    let x = 0; O.forEach((o, i) => { if (i) x += O[i - 1].h * (i === 4 ? 1.2 : .45) + o.h * (i === 4 ? 1.5 : .45); o.x = x; });
    const M = c => new T.MeshStandardMaterial({ color: c, roughness: .55, metalness: .1, flatShading: true });
    const g0 = new T.Group(); const cuerpo = new T.Mesh(new T.CapsuleGeometry(.2, .95, 6, 12), M(AMA)); cuerpo.position.y = .7; const cabeza = new T.Mesh(new T.SphereGeometry(.16, 16, 12), M('#f2c9a0')); cabeza.position.y = 1.55; g0.add(cuerpo, cabeza);
    const g1 = new T.Group(); const ped = new T.Mesh(new T.BoxGeometry(30, 47, 30), M('#9a8f7c')); ped.position.y = 23.5; const est = new T.Mesh(new T.CylinderGeometry(4, 7, 40, 8), M('#5aa58c')); est.position.y = 67; const bra = new T.Mesh(new T.CylinderGeometry(1.2, 1.2, 14, 6), M('#5aa58c')); bra.position.set(4, 90, 0); bra.rotation.z = -.25; g1.add(ped, est, bra);
    const g2 = new T.Group(); const pir = new T.Mesh(new T.ConeGeometry(62, 330, 4, 1, true), M('#6e5a48')); pir.position.y = 165; pir.rotation.y = Math.PI / 4; const ar = new T.LineSegments(new T.EdgesGeometry(new T.ConeGeometry(62, 330, 4, 8)), new T.LineBasicMaterial({ color: '#2b2118' })); ar.position.y = 165; ar.rotation.y = Math.PI / 4; g2.add(pir, ar);
    const g3 = new T.Group(); [[0, 600, 38, 26], [600, 760, 22, 12], [760, 828, 9, 1]].forEach(([a, b, r0, r1]) => { const m = new T.Mesh(new T.CylinderGeometry(r1, r0, b - a, 3), M('#b9cde0')); m.position.y = (a + b) / 2; g3.add(m); });
    const geo = new T.ConeGeometry(9000, 8849, 9, 6), pos = geo.attributes.position, col = [], rr_ = rng(3); for (let i = 0; i < pos.count; i++) { const y = pos.getY(i) + 4424.5; if (y > 10 && y < 8800) { pos.setX(i, pos.getX(i) * (1 + (rr_() - .5) * .25)); pos.setZ(i, pos.getZ(i) * (1 + (rr_() - .5) * .25)); } const nieve = y > 5600; const c = new T.Color(nieve ? '#f4f7fb' : '#6c6a66'); col.push(c.r, c.g, c.b); }
    geo.setAttribute('color', new T.Float32BufferAttribute(col, 3)); geo.computeVertexNormals(); const monte = new T.Mesh(geo, new T.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 1 })); monte.position.y = 4424.5; const g4 = new T.Group(); g4.add(monte);
    [g0, g1, g2, g3, g4].forEach((g, i) => { g.position.x = O[i].x; S.add(g); }); Object.assign(this, { T, R3, S, C, O, cielo });
    this.k = [0, 1.7, 3.9, 6.1, 8.3]; this.k.forEach((t0, i) => { if (i) { ev(t0, 'whoosh'); ev(t0 + .9, i === 4 ? 'boom' : 'golpe'); } }); },
  vista(i) { const o = this.O[i], D = o.h * (i === 4 ? 3.0 : 3.3); return { x: o.x - o.h * (i === 4 ? .3 : .2), y: o.h * .58, D }; },
  draw(t) { let i = 0; while (i < 4 && t >= this.k[i + 1]) i++; const a = this.vista(i), q = i < 4 ? eio(pr(t, this.k[i + 1], 1.2)) : 0, b = this.vista(Math.min(4, i + 1));
    const L = (u, v) => Math.exp(lerp(Math.log(Math.max(u, 1e-3)), Math.log(Math.max(v, 1e-3)), q)); const D = L(a.D, b.D), lx = lerp(a.x, b.x, q), ly = L(a.y, b.y);
    this.C.position.set(lx + D * .12, ly + D * .03, D); this.C.lookAt(lx, ly, 0); this.C.near = D * .01; this.C.far = D * 40; this.C.updateProjectionMatrix(); this.S.fog.near = D * 2.5; this.S.fog.far = D * 20; this.piso.scale.setScalar(D * 60); this.piso.position.x = lx; this.R3.render(this.S, this.C);
    X.clearRect(0, 0, W, H); const g = X.createLinearGradient(0, 0, 0, 560); g.addColorStop(0, 'rgba(6,14,28,.7)'); g.addColorStop(1, 'rgba(6,14,28,0)'); X.fillStyle = g; X.fillRect(0, 0, W, 560);
    slam('TAMAÑO REAL', W / 2, 170, t, .1, 120, AMA); txt('DE LO MÁS ALTO DEL PLANETA', W / 2, 262, '700 48px Barlow', '#fff', 'center', 8, 4);
    this.O.forEach((o, j) => { if (t < this.k[j] + .3) return; const p = new this.T.Vector3(o.x, o.h, 0).project(this.C), sx = (p.x + 1) / 2 * W, sy = (1 - p.y) / 2 * H, base = new this.T.Vector3(o.x, 0, 0).project(this.C), alto = ((1 - base.y) / 2 * H) - sy;
      const actual = j === i || (q > .5 && j === i + 1); if ((!actual && alto < 300) || sx < -100 || sx > W + 100) return; const k = eo(pr(t, this.k[j] + .3, .6)); X.save(); X.globalAlpha = k; X.strokeStyle = '#fff'; X.lineWidth = 4; X.beginPath(); X.moveTo(sx, sy - 10); X.lineTo(sx, sy - 70); X.stroke();
      const val = Math.round(o.h * eo(pr(t, this.k[j] + .3, 1))), s = (o.h < 10 ? (o.h * eo(pr(t, this.k[j] + .3, 1))).toFixed(1).replace('.', ',') : val.toLocaleString('es-MX').replace(/,/g, ' ')) + ' m';
      const bx = cl(sx, 240, W - 240); rr(bx - 220, sy - 210, 440, 140, 18, 'rgba(8,12,18,.88)'); txt(o.n.toUpperCase(), bx, sy - 176, '700 34px Barlow', AMA, 'center', 0, 3); txt(s, bx, sy - 120, '68px Anton', '#fff'); X.restore(); });
    grano(t); } };

// ============ C · CARRERA DE BARRAS ============
const carrera = { dur: 12, init() {
    const D = { cn: { 1960: 667, 1990: 1135, 2020: 1425, 2022: 1426, 2023: 1422, 2026: 1412 }, in: { 1960: 436, 1990: 870, 2020: 1396, 2022: 1417, 2023: 1438, 2026: 1470 },
      us: { 1960: 186, 1990: 250, 2020: 336, 2026: 348 }, id: { 1960: 88, 1990: 182, 2020: 272, 2026: 287 }, br: { 1960: 72, 1990: 150, 2020: 208, 2026: 213 }, pk: { 1960: 45, 1990: 115, 2020: 227, 2026: 258 },
      ng: { 1960: 45, 1990: 95, 2020: 208, 2026: 240 }, bd: { 1960: 48, 1990: 107, 2020: 167, 2026: 177 }, ru: { 1960: 120, 1990: 148, 2020: 145, 2026: 144 }, jp: { 1960: 93, 1990: 123, 2020: 126, 2026: 122 },
      mx: { 1960: 37, 1990: 84, 2020: 126, 2026: 133 }, et: { 1960: 22, 1990: 48, 2020: 117, 2026: 136 }, de: { 1960: 73, 1990: 79, 2020: 83, 2026: 84 }, gb: { 1960: 52, 1990: 57, 2020: 67, 2026: 69 }, it: { 1960: 50, 1990: 57, 2020: 59, 2026: 59 } };
    const N = { cn: 'China', in: 'India', us: 'EE. UU.', id: 'Indonesia', br: 'Brasil', pk: 'Pakistán', ng: 'Nigeria', bd: 'Bangladés', ru: 'Rusia', jp: 'Japón', mx: 'México', et: 'Etiopía', de: 'Alemania', gb: 'Reino Unido', it: 'Italia' };
    const COL = { cn: '#e63946', in: '#ff9f1c', us: '#4361ee', id: '#d62828', br: '#2a9d8f', pk: '#2d6a4f', ng: '#52b788', bd: '#40916c', ru: '#5e60ce', jp: '#f72585', mx: '#06a77d', et: '#e9c46a', de: '#6c757d', gb: '#3a86ff', it: '#80b918' };
    const val = (c, y) => { const ks = Object.keys(D[c]).map(Number); if (y <= ks[0]) return D[c][ks[0]]; for (let i = 1; i < ks.length; i++) if (y <= ks[i]) return lerp(D[c][ks[i - 1]], D[c][ks[i]], (y - ks[i - 1]) / (ks[i] - ks[i - 1])); return D[c][ks[ks.length - 1]]; };
    this.anio = t => 1960 + 66 * eio(pr(t, .9, 9.8)) ; this.F = []; const disp = {}; Object.keys(D).forEach(c => disp[c] = 20);
    for (let f = 0; f <= this.dur * 30; f++) { const y = this.anio(f / 30), vs = Object.keys(D).map(c => [c, val(c, y)]).sort((a, b) => b[1] - a[1]); vs.forEach(([c], i) => { disp[c] = lerp(disp[c], i, .22); }); this.F.push({ y, vs: vs.map(([c, v]) => ({ c, v, p: disp[c] })) }); }
    Object.assign(this, { N, COL }); let ant = 1960; for (let f = 0; f < this.F.length; f++) { const y = Math.floor(this.F[f].y); if (y % 10 === 0 && y !== ant) { ev(f / 30, 'tic'); ant = y; } }
    this.cruce = this.F.findIndex(F => F.vs[0].c === 'in') / 30; ev(this.cruce, 'boom'); ev(.1, 'whoosh'); },
  draw(t) { const s = this.F[Math.min(this.F.length - 1, Math.round(t * 30))];
    const g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0e1526'); g.addColorStop(1, '#070a12'); X.fillStyle = g; X.fillRect(0, 0, W, H);
    slam('LOS PAÍSES', W / 2, 190, t, .1, 92); slam('CON MÁS GENTE', W / 2, 290, t, .45, 104, AMA); txt('millones de habitantes · datos aproximados (ONU)', W / 2, 375, '700 34px Barlow', 'rgba(255,255,255,.6)');
    const top = s.vs.slice(0, 11), max = top[0].v, y0 = 470, rh = 112;
    for (const b of top) { if (b.p > 9.6) continue; const y = y0 + b.p * rh, w = 60 + 470 * b.v / max, a = cl(10 - b.p); X.globalAlpha = a;
      const gg = X.createLinearGradient(250, 0, 250 + w, 0); gg.addColorStop(0, this.COL[b.c]); gg.addColorStop(1, '#ffffff22'); rr(250, y, w, 84, 14, this.COL[b.c]); X.globalAlpha = a * .25; rr(250, y, w, 42, 14, '#fff'); X.globalAlpha = a;
      txt(this.N[b.c], 232, y + 42, '700 38px Barlow', '#fff', 'right'); const fl = IM['f_' + b.c]; X.save(); X.beginPath(); X.arc(250 + w + 46, y + 42, 38, 0, 7); X.clip(); if (fl) X.drawImage(fl, 250 + w + 46 - 51, y + 4, 102, 76); X.restore(); X.strokeStyle = '#fff'; X.lineWidth = 4; X.beginPath(); X.arc(250 + w + 46, y + 42, 38, 0, 7); X.stroke();
      txt(Math.round(b.v).toLocaleString('es-MX').replace(/,/g, '.') + ' M', 250 + w + 98, y + 44, '44px Anton', '#fff', 'left'); }
    X.globalAlpha = 1; txt(String(Math.floor(s.y)), W - 50, 1760, '230px Anton', 'rgba(255,255,255,.9)', 'right'); rr(60, 1880, (W - 120) * pr(s.y, 1960, 66), 10, 5, AMA);
    if (t > this.cruce) { const k = eob(pr(t, this.cruce, .35)), out = pr(t, this.cruce + 2.2, .3); X.save(); X.globalAlpha = 1 - out; X.translate(290, 1700); X.rotate(-.06); X.scale(k, k); rr(-240, -62, 480, 124, 16, ROJO); txt('2023: INDIA', 0, -20, '56px Anton', '#fff'); txt('SUPERA A CHINA', 0, 30, '700 40px Barlow', '#fff', 'center', 0, 3); X.restore(); }
    vineta(.35); grano(t); } };

// ============ D · EXPLICADOR 2D ============
const G_D = [{ a: .2, b: 2.45, txt: '¿Por qué el cielo es azul?', clave: ['azul'] }, { a: 2.5, b: 5.0, txt: 'La luz del Sol trae todos los colores', clave: ['colores'] },
  { a: 5.05, b: 8.45, txt: 'El azul rebota en el aire', clave: ['azul', 'rebota'] }, { a: 8.5, b: 12, txt: 'y te llega desde todo el cielo', clave: ['todo', 'cielo'] }];
const explicador = { dur: 12, init() { eventosSub(G_D); ev(5.05, 'whoosh'); ev(2.6, 'riser'); ev(11.2, 'ding'); const r = rng(11); this.mol = Array.from({ length: 60 }, () => ({ x: r() * W, y: 1020 + r() * 260, r: 6 + r() * 8, f: r() * 6 })); this.rays = Array.from({ length: 26 }, () => ({ x: 80 + r() * 920, y: 560 + r() * 520, d: r() * 1.5 })); },
  draw(t) { const azul = eo(pr(t, 8.6, 2.2)); const g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, `rgb(${lerp(10, 40, azul)},${lerp(18, 120, azul)},${lerp(44, 220, azul)})`); g.addColorStop(.75, `rgb(${lerp(14, 150, azul)},${lerp(26, 205, azul)},${lerp(60, 245, azul)})`); X.fillStyle = g; X.fillRect(0, 0, W, H);
    X.fillStyle = 'rgba(255,255,255,.05)'; for (let y = 0; y < H; y += 28) for (let x = (y / 28 % 2) * 14; x < W; x += 28) { X.beginPath(); X.arc(x, y, 3, 0, 7); X.fill(); }
    // sol
    const ks = eob(pr(t, .3, .6)), sx = 220, sy = 640; X.save(); X.translate(sx, sy); X.scale(ks, ks); X.rotate(t * .4); X.fillStyle = '#ffb703'; for (let i = 0; i < 12; i++) { X.rotate(Math.PI / 6); rr(110, -14, 60, 28, 14, '#ffb703'); } X.restore();
    X.save(); X.translate(sx, sy); X.scale(ks, ks); X.fillStyle = AMA; X.beginPath(); X.arc(0, 0, 100, 0, 7); X.fill(); X.fillStyle = 'rgba(255,255,255,.35)'; X.beginPath(); X.arc(-30, -30, 34, 0, 7); X.fill(); X.restore();
    // atmósfera + moléculas
    X.fillStyle = `rgba(150,200,255,${.10 + .1 * pr(t, 2.5, 1)})`; rr(-40, 1000, W + 80, 300, 150); X.fill();
    for (const m of this.mol) { X.fillStyle = 'rgba(255,255,255,.55)'; X.beginPath(); X.arc(m.x + Math.sin(t * 1.3 + m.f) * 10, m.y + Math.cos(t + m.f) * 8, m.r, 0, 7); X.fill(); }
    // haz de luz y arcoíris
    const tx = 720, ty = 1660; if (t > 2.5 && t < 8.6) { const k = eo(pr(t, 2.5, .9)); X.strokeStyle = '#fff'; X.lineWidth = 16; X.lineCap = 'round'; X.beginPath(); X.moveTo(sx + 80, sy + 60); X.lineTo(lerp(sx + 80, 520, k), lerp(sy + 60, 1040, k)); X.stroke();
      const kc = eo(pr(t, 3.6, 1)); if (kc > 0) ['#ff3b30', '#ff9500', '#ffd60a', '#34c759', '#00c7be', '#0a84ff', '#5e5ce6'].forEach((c, i) => { X.strokeStyle = c; X.lineWidth = 9; X.beginPath(); X.moveTo(520, 1040); X.lineTo(lerp(520, tx - 150 + i * 50, kc), lerp(1040, ty, kc)); X.stroke(); }); }
    // suelo + persona
    X.fillStyle = '#1f6f4a'; X.beginPath(); X.ellipse(W / 2, 1960, 900, 280, 0, 0, 7); X.fill(); X.fillStyle = '#2a8a5c'; X.beginPath(); X.ellipse(W / 2, 1980, 860, 250, 0, 0, 7); X.fill();
    X.save(); X.translate(tx, 1700); rr(-34, -140, 68, 150, 30, '#ff6b6b'); X.fillStyle = '#f4c7a1'; X.beginPath(); X.arc(0, -180, 44, 0, 7); X.fill(); X.fillStyle = NEG; X.beginPath(); X.arc(10, -192, 6, 0, 7); X.arc(-12, -192, 6, 0, 7); X.fill(); X.strokeStyle = '#f4c7a1'; X.lineWidth = 18; X.lineCap = 'round'; X.beginPath(); X.moveTo(26, -110); X.lineTo(70, -190 - 10 * Math.sin(t * 4)); X.stroke(); X.restore();
    // lupa con dispersión
    const kl = t < 8.6 ? eob(pr(t, 5.05, .5)) : 1 - eio(pr(t, 8.5, .5)); if (kl > .01) { const lx = 540, ly = 1150, R = 300; X.save(); X.translate(lx, ly); X.scale(kl, kl);
      X.fillStyle = '#0e2550'; X.beginPath(); X.arc(0, 0, R, 0, 7); X.fill(); X.save(); X.beginPath(); X.arc(0, 0, R, 0, 7); X.clip();
      const mol = [[-150, -60], [-30, 70], [90, -40], [170, 100], [-120, 150], [40, -170], [-200, 60]]; for (const [x, y] of mol) { X.fillStyle = '#cfe3ff'; X.beginPath(); X.arc(x, y, 30, 0, 7); X.fill(); X.fillStyle = '#9cc3ff'; X.beginPath(); X.arc(x + 36, y + 6, 22, 0, 7); X.fill(); }
      const kr = pr(t, 5.4, 1.4); X.strokeStyle = '#ff3b30'; X.lineWidth = 12; X.beginPath(); X.moveTo(-R, -130); X.lineTo(lerp(-R, R, kr), lerp(-130, 160, kr)); X.stroke();
      const pts = [[-R, -100], [-150, -60], [-30, 70], [90, -40], [170, 100]], kb = pr(t, 5.6, 2); X.strokeStyle = '#2f8cff'; X.lineWidth = 12; X.lineJoin = 'round'; X.beginPath(); X.moveTo(...pts[0]); const n = kb * (pts.length - 1); for (let i = 1; i < pts.length; i++) { if (i <= n) X.lineTo(...pts[i]); else { const f = n - (i - 1); if (f > 0) X.lineTo(lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)); break; } } X.stroke();
      if (kb >= 1) { const ke = eo(pr(t, 7.6, .7)); for (let i = 0; i < 6; i++) { const a = i * 1.05 + .3; X.beginPath(); X.moveTo(170, 100); X.lineTo(170 + Math.cos(a) * 220 * ke, 100 + Math.sin(a) * 220 * ke); X.stroke(); } }
      X.restore(); X.strokeStyle = '#fff'; X.lineWidth = 22; X.beginPath(); X.arc(0, 0, R, 0, 7); X.stroke(); X.lineWidth = 40; X.lineCap = 'round'; X.beginPath(); X.moveTo(R * .72, R * .72); X.lineTo(R * 1.15, R * 1.15); X.stroke(); X.restore(); }
    // rayos azules hacia los ojos
    if (t > 9) for (const r of this.rays) { const k = eo(pr(t, 9 + r.d, .8)); if (k <= 0) continue; X.strokeStyle = `rgba(80,160,255,${.9 * (1 - pr(t, 11.4, .6))})`; X.lineWidth = 7; X.beginPath(); X.moveTo(r.x, r.y); X.lineTo(lerp(r.x, tx + 10, k * .9), lerp(r.y, 1510, k * .9)); X.stroke(); }
    subtitulo(t, G_D); vineta(.45); grano(t); } };

// ============ E · TEXTO CINÉTICO ============
const cinetico = { dur: 8.5, init() { this.bpm = .833; for (let b = .1; b < this.dur; b += this.bpm) { ev(b, 'latido'); } ev(.15, 'golpe'); ev(.6, 'golpe'); for (let x = 1.5; x < 5.2; x += .09) ev(x, 'tic'); ev(5.25, 'ding'); ev(5.7, 'boom'); ev(6.2, 'golpe'); },
  pulso(t) { const p = ((t - .1) % this.bpm) / this.bpm; return Math.exp(-p * 18) + .6 * Math.exp(-Math.max(0, p - .18) * 22) * (p > .18); },
  draw(t) { const pu = this.pulso(t); X.fillStyle = '#07070a'; X.fillRect(0, 0, W, H); const g = X.createRadialGradient(W / 2, 820, 50, W / 2, 820, 900); g.addColorStop(0, `rgba(232,51,58,${.18 + .3 * pu})`); g.addColorStop(1, 'rgba(0,0,0,0)'); X.fillStyle = g; X.fillRect(0, 0, W, H);
    X.save(); sacude(t, .15, 14); sacude(t, .6, 18); sacude(t, 5.7, 26, .5); slam('TU', W / 2, 270, t, .15, 120); slam('CORAZÓN', W / 2, 410, t, .6, 150, ROJO);
    // corazón
    const s = (t < 5.6 ? 1 : 1 - .35 * eo(pr(t, 5.6, .5))) * (1 + .12 * pu) * eob(pr(t, .55, .5)); X.save(); X.translate(W / 2, 820); X.scale(s * 3.6, s * 3.6); X.beginPath(); X.moveTo(0, 30); X.bezierCurveTo(-60, -10, -40, -70, 0, -40); X.bezierCurveTo(40, -70, 60, -10, 0, 30); X.closePath();
    const hg = X.createLinearGradient(0, -70, 0, 30); hg.addColorStop(0, '#ff5a5f'); hg.addColorStop(1, '#b3121b'); X.fillStyle = hg; X.shadowColor = ROJO; X.shadowBlur = 25 + 30 * pu; X.fill(); X.shadowBlur = 0; X.fillStyle = 'rgba(255,255,255,.35)'; X.beginPath(); X.ellipse(-22, -38, 10, 6, -.6, 0, 7); X.fill(); X.restore();
    // electrocardiograma
    X.strokeStyle = 'rgba(255,90,95,.9)'; X.lineWidth = 6; X.beginPath(); const ox = (t * 420) % W; for (let x = 0; x <= W; x += 6) { const ph = ((x + t * 420) % 350) / 350; let y = 1120; if (ph > .45 && ph < .5) y -= 30; else if (ph > .5 && ph < .53) y += 50; else if (ph > .53 && ph < .57) y -= 140; else if (ph > .57 && ph < .6) y += 60; if (x === 0) X.moveTo(x, y); else X.lineTo(x, y); } X.stroke();
    // contador
    if (t > 1.4 && t < 5.9) { const k = eo(pr(t, 1.5, 3.7)), n = Math.round(100000 * k), out = pr(t, 5.5, .35); X.globalAlpha = 1 - out; txt(n.toLocaleString('es-MX').replace(/,/g, '.'), W / 2, 1420, `${210 + (k >= 1 ? 20 * (1 - pr(t, 5.2, .3)) : 0)}px Anton`, '#fff', 'center', 18); txt('LATIDOS AL DÍA', W / 2, 1580, '700 64px Barlow', AMA, 'center', 0, 12); X.globalAlpha = 1; }
    slam('MÁS DE 36 MILLONES', W / 2, 1430, t, 5.7, 116, AMA); slam('AL AÑO', W / 2, 1580, t, 6.2, 110); X.restore(); vineta(.6); grano(t); } };

// ============ F · QUIZ ============
const quiz = { dur: 9.5, init(p) { this.rus = p.rusia; ev(.15, 'golpe'); ev(.9, 'whoosh'); ev(1.1, 'whoosh'); for (const x of [4, 5, 6]) ev(x, 'tic3'); ev(7, 'boom'); ev(7.05, 'ding'); },
  carta(x, y, w, h, t0, t, lado) { const k = eob(pr(t, t0, .5)); X.translate(x + (1 - k) * lado * 700, y); },
  draw(t) { const g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1b1036'); g.addColorStop(1, '#0a0716'); X.fillStyle = g; X.fillRect(0, 0, W, H);
    X.save(); X.translate(W / 2, 900); X.rotate(t * .05); X.fillStyle = 'rgba(255,255,255,.03)'; for (let i = 0; i < 24; i++) { X.rotate(Math.PI / 12); X.beginPath(); X.moveTo(0, 0); X.lineTo(1600, -80); X.lineTo(1600, 80); X.fill(); } X.restore();
    slam('¿QUÉ ES MÁS', W / 2, 200, t, .15, 104); slam('GRANDE?', W / 2, 320, t, .4, 140, AMA);
    const rev = t >= 7, kr = eob(pr(t, 7, .4)), cw = 470, ch = 760;
    // Rusia
    X.save(); this.carta(50, 520, cw, ch, .9, t, -1); if (rev) X.globalAlpha = 1 - .45 * kr; rr(0, 0, cw, ch, 30, '#f4f1ea'); X.save(); X.beginPath(); X.roundRect(14, 14, cw - 28, ch - 230, 22); X.clip(); X.fillStyle = '#cfd8e3'; X.fillRect(0, 0, cw, ch);
    const P = this.rus; X.fillStyle = '#c1121f'; X.strokeStyle = '#6a040f'; X.lineWidth = 2; for (const pg of P.polys) { X.beginPath(); pg.forEach(([px, py], i) => { const xx = 24 + (px - P.x0) / (P.x1 - P.x0) * (cw - 48), yy = 120 + (py - P.y0) / (P.x1 - P.x0) * (cw - 48); i ? X.lineTo(xx, yy) : X.moveTo(xx, yy); }); X.closePath(); X.fill(); X.stroke(); } X.restore();
    txt('RUSIA', cw / 2, ch - 118, '92px Anton', NEG); if (rev) txt('17,1 M km²', cw / 2, ch - 42, '58px Anton', '#6c757d'); X.restore();
    // Plutón
    X.save(); this.carta(560, 520, cw, ch, 1.1, t, 1); if (rev) { X.translate(cw / 2, ch / 2); X.scale(1 + .05 * kr, 1 + .05 * kr); X.translate(-cw / 2, -ch / 2); X.shadowColor = VERDE; X.shadowBlur = 60 * kr; } rr(0, 0, cw, ch, 30, rev ? '#e9fff2' : '#f4f1ea'); X.shadowBlur = 0; if (rev) { X.strokeStyle = VERDE; X.lineWidth = 14; X.beginPath(); X.roundRect(0, 0, cw, ch, 30); X.stroke(); }
    X.save(); X.beginPath(); X.roundRect(14, 14, cw - 28, ch - 230, 22); X.clip(); X.fillStyle = '#05060c'; X.fillRect(0, 0, cw, ch); for (let i = 0; i < 40; i++) { X.fillStyle = 'rgba(255,255,255,.7)'; X.fillRect((i * 97) % cw, (i * 151) % (ch - 200), 3, 3); }
    const px = cw / 2, py = 290, pr_ = 170; const pg = X.createRadialGradient(px - 60, py - 60, 20, px, py, pr_); pg.addColorStop(0, '#f1dcc2'); pg.addColorStop(.6, '#b58a62'); pg.addColorStop(1, '#4a3020'); X.fillStyle = pg; X.beginPath(); X.arc(px, py, pr_, 0, 7); X.fill();
    X.fillStyle = 'rgba(255,248,235,.8)'; X.save(); X.translate(px + 30, py + 30); X.scale(1.1, 1.1); X.beginPath(); X.moveTo(0, 30); X.bezierCurveTo(-60, -10, -40, -70, 0, -40); X.bezierCurveTo(40, -70, 60, -10, 0, 30); X.fill(); X.restore(); X.restore();
    txt('PLUTÓN', cw / 2, ch - 118, '92px Anton', NEG); if (rev) txt('17,7 M km²', cw / 2, ch - 42, '58px Anton', '#0a8a4a'); X.restore();
    // VS
    if (t > 1.3 && !rev) { const k = eob(pr(t, 1.3, .4)); X.save(); X.translate(W / 2, 900); X.scale(k, k); X.fillStyle = NEG; X.beginPath(); X.arc(0, 0, 78, 0, 7); X.fill(); X.fillStyle = ROJO; X.beginPath(); X.arc(0, 0, 66, 0, 7); X.fill(); txt('VS', 0, 4, '70px Anton', '#fff'); X.restore(); }
    // cuenta regresiva
    if (t > 1.8 && t < 7) { X.globalAlpha = .6 + .4 * Math.sin(t * 6); txt('COMENTA TU RESPUESTA', W / 2, 1360, '700 52px Barlow', '#fff', 'center', 0, 6); X.globalAlpha = 1; }
    if (t > 4 && t < 7) { const n = 3 - Math.floor(t - 4), q = (t - 4) % 1; X.save(); X.translate(W / 2, 1580); X.strokeStyle = 'rgba(255,255,255,.15)'; X.lineWidth = 22; X.beginPath(); X.arc(0, 0, 120, 0, 7); X.stroke(); X.strokeStyle = AMA; X.beginPath(); X.arc(0, 0, 120, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - q)); X.stroke(); const k = eob(pr(q, 0, .25)); X.scale(k, k); txt(String(n), 0, 6, '150px Anton', '#fff', 'center', 14); X.restore(); }
    if (rev) { X.save(); X.translate(W / 2, 1500); X.rotate(-.08); X.scale(kr, kr); rr(-330, -80, 660, 160, 20, VERDE); txt('¡PLUTÓN!', 0, 6, '110px Anton', '#fff', 'center', 12); X.restore(); const k2 = eo(pr(t, 7.6, .5)); X.globalAlpha = k2; txt('Tiene más superficie que Rusia', W / 2, 1700, '700 50px Barlow', '#fff'); X.globalAlpha = 1; }
    vineta(.5); grano(t); } };


// ============ G · VERSUS DE PAÍSES (serie) ============
const versus = { dur: 11.5, init(p) { Object.assign(this, p); ev(.15, 'golpe'); ev(.45, 'golpe'); ev(.9, 'whoosh'); ev(1.1, 'whoosh'); for (const x of [4, 5, 6]) ev(x, 'tic3'); ev(7, 'whoosh'); ev(7.7, 'boom'); ev(7.75, 'ding'); ev(9.6, 'pop'); },
  camino(f, s, cx, cy) { const mx = (f.x0 + f.x1) / 2, my = (f.y0 + f.y1) / 2; X.beginPath(); for (const pg of f.polys) pg.forEach(([x, y], i) => { const xx = cx + (x - mx) * s, yy = cy + (y - my) * s; i ? X.lineTo(xx, yy) : X.moveTo(xx, yy); }); },
  ajuste(f, w, h) { return Math.min(w / (f.x1 - f.x0), h / (f.y1 - f.y0)); },
  draw(t) { const g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0d1b33'); g.addColorStop(1, '#060a14'); X.fillStyle = g; X.fillRect(0, 0, W, H);
    X.strokeStyle = 'rgba(255,255,255,.045)'; X.lineWidth = 2; for (let x = 0; x < W; x += 54) { X.beginPath(); X.moveTo(x, 0); X.lineTo(x, H); X.stroke(); } for (let y = 0; y < H; y += 54) { X.beginPath(); X.moveTo(0, y); X.lineTo(W, y); X.stroke(); }
    slam('¿QUÉ PAÍS ES', W / 2, 175, t, .15, 96); slam('MÁS GRANDE?', W / 2, 320, t, .45, 140, AMA);
    const V = this.v, cw = 470, ch = 700, rev = pr(t, 7, .9), kr = eio(rev), gana = V.gana;
    const lados = [['a', this.fa, 50, -1, .9, 'fa'], ['b', this.fb, 560, 1, 1.1, 'fb']];
    // cartas (se van al revelar)
    for (const [k, f, x, lado, t0, fl] of lados) { if (kr >= 1) break; const c = V[k], ke = eob(pr(t, t0, .5)); X.save(); X.globalAlpha = 1 - kr; X.translate(x + (1 - ke) * lado * 700, 520 - kr * 60);
      rr(0, 0, cw, ch, 30, '#f4f1ea'); X.fillStyle = '#d9e2ec'; X.beginPath(); X.roundRect(14, 14, cw - 28, ch - 210, 22); X.fill();
      const sc = this.ajuste(f, cw - 80, ch - 290); X.fillStyle = k === 'a' ? '#2f6fd6' : '#d6452f'; X.strokeStyle = 'rgba(0,0,0,.35)'; X.lineWidth = 2; this.camino(f, sc, cw / 2, 14 + (ch - 210) / 2); X.fill('evenodd'); X.stroke();
      const im = IM[fl]; if (im) { X.save(); X.beginPath(); X.arc(cw / 2, ch - 182, 32, 0, 7); X.clip(); X.drawImage(im, cw / 2 - 44, ch - 214, 88, 64); X.restore(); X.strokeStyle = NEG; X.lineWidth = 4; X.beginPath(); X.arc(cw / 2, ch - 182, 32, 0, 7); X.stroke(); }
      txt(c.nombre, cw / 2, ch - 92, `${c.nombre.length > 9 ? 70 : 86}px Anton`, NEG); if (c.nota) txt(c.nota, cw / 2, ch - 36, '700 32px Barlow', '#555'); X.restore(); }
    if (t > 1.3 && t < 7) { const k = eob(pr(t, 1.3, .4)); X.save(); X.translate(W / 2, 870); X.scale(k, k); X.fillStyle = NEG; X.beginPath(); X.arc(0, 0, 78, 0, 7); X.fill(); X.fillStyle = ROJO; X.beginPath(); X.arc(0, 0, 66, 0, 7); X.fill(); txt('VS', 0, 4, '70px Anton', '#fff'); X.restore(); }
    if (t > 1.8 && t < 7) { X.globalAlpha = .6 + .4 * Math.sin(t * 6); txt('COMENTA TU RESPUESTA', W / 2, 1320, '700 52px Barlow', '#fff', 'center', 0, 6); X.globalAlpha = 1; }
    if (t > 4 && t < 7) { const n = 3 - Math.floor(t - 4), q = (t - 4) % 1; X.save(); X.translate(W / 2, 1560); X.strokeStyle = 'rgba(255,255,255,.15)'; X.lineWidth = 22; X.beginPath(); X.arc(0, 0, 120, 0, 7); X.stroke(); X.strokeStyle = AMA; X.beginPath(); X.arc(0, 0, 120, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - q)); X.stroke(); const k = eob(pr(q, 0, .25)); X.scale(k, k); txt(String(n), 0, 6, '150px Anton', '#fff', 'center', 14); X.restore(); }
    // revelación: las dos siluetas encimadas A LA MISMA ESCALA (igual área)
    if (t >= 7) { const s = Math.min(this.ajuste(this.fa, 900, 660), this.ajuste(this.fb, 900, 660)), cy = 900, kk = eo(pr(t, 7.2, .8));
      const W_ = gana === 'a' ? this.fa : this.fb, P_ = gana === 'a' ? this.fb : this.fa;
      X.save(); X.globalAlpha = kk; X.shadowColor = VERDE; X.shadowBlur = 40; X.fillStyle = 'rgba(43,212,125,.85)'; this.camino(W_, s * (.6 + .4 * kk), W / 2, cy); X.fill('evenodd'); X.shadowBlur = 0; X.strokeStyle = '#eafff3'; X.lineWidth = 3; X.stroke();
      X.fillStyle = 'rgba(232,51,58,.62)'; this.camino(P_, s * (.6 + .4 * kk), W / 2, cy); X.fill('evenodd'); X.strokeStyle = '#fff'; X.lineWidth = 3; X.setLineDash([10, 8]); X.stroke(); X.setLineDash([]); X.restore();
      txt('A ESCALA REAL', W / 2, 520, '700 40px Barlow', 'rgba(255,255,255,.75)', 'center', 0, 10);
      const kb = eob(pr(t, 7.7, .4)), gN = V[gana].nombre; X.save(); X.translate(W / 2, 1330); X.rotate(-.05); X.scale(kb, kb); X.font = '104px Anton'; const bw = X.measureText('¡' + gN + '!').width + 90; rr(-bw / 2, -78, bw, 156, 20, VERDE); txt('¡' + gN + '!', 0, 6, '104px Anton', '#fff', 'center', 12); X.restore();
      const kn = eo(pr(t, 8.3, .6)); X.globalAlpha = kn; const fmt = n => n.toLocaleString('es-MX').replace(/,/g, ' ');
      for (const [k, y] of [[gana, 1500], [gana === 'a' ? 'b' : 'a', 1575]]) { const c = V[k]; txt(`${c.nombre}${c.nota ? ' (' + c.nota + ')' : ''}: ${fmt(c.km2)} km²`, W / 2, y, `700 ${k === gana ? 48 : 42}px Barlow`, k === gana ? VERDE : '#ff8a8a'); }
      X.globalAlpha = 1; const kd = eo(pr(t, 9.6, .5)); X.globalAlpha = kd; txt(V.dato, W / 2, 1700, '700 40px Barlow', '#fff'); txt('SÍGUEME PARA EL PRÓXIMO DUELO', W / 2, 1790, '52px Anton', AMA, 'center', 8); X.globalAlpha = 1; }
    vineta(.45); grano(t); } };

const ESCENAS = { fisica, escala, carrera, explicador, cinetico, quiz, versus };
async function iniciar(nombre, params, imgs) { OV = document.getElementById('ov'); X = OV.getContext('2d'); GL = document.getElementById('gl'); EV = [];
  for (const [k, v] of Object.entries(imgs || {})) IM[k] = await new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = v; });
  ESC = ESCENAS[nombre]; ESC.init(params || {}); return { dur: ESC.dur, eventos: EV }; }
function cuadro(t) { X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = 1; X.clearRect(0, 0, W, H); ESC.draw(t); }
