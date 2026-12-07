"""Prepara cada ronda de la serie "Tamaño real": fondo satelital reproyectado (igual área, centrado en el país grande),
silueta del país grande en pantalla, plantilla del país pequeño A LA MISMA ESCALA y dónde colocar cada copia.
    python3 motor-tamano/prep.py tamano-01        → motor-tamano/salida/tamano-01/escena.json + fondos
Fondo: NASA Blue Marble Next Generation con topografía y batimetría (dominio público, vía Wikimedia Commons);
si existe el mapa de alturas de 21600 px se usa para afinar el relieve.
"""
import json, math, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import signal, ndimage
Image.MAX_IMAGE_PIXELS = None
R = Path(__file__).resolve().parents[1]; D = Path(__file__).resolve().parent; FU = R / 'plantillas/mapa-satelital/fuente'
S = json.load(open(D / 'series.json')); SH = next(s for s in S['shorts'] if s['id'] == sys.argv[1]); OUT = D / 'salida' / SH['id']; OUT.mkdir(parents=True, exist_ok=True)
W, H = 1080, 1920; KM = 111.32
geo = json.load(open(R / 'motor-mapa/datos/ne_10m_admin_0_countries.geojson'))
COL = np.asarray(Image.open(FU / 'bmng-3600.jpg').convert('RGB'), np.float32) / 255
ALT = None
try: ALT = np.asarray(Image.open(FU / 'altura-21600.png').convert('L'), np.float32) / 255
except Exception: pass

def anillos(adm):
    f = next(f for f in geo['features'] if f['properties']['ADM0_A3'] == adm)
    rs = [p[0] for p in (f['geometry']['coordinates'] if f['geometry']['type'] == 'MultiPolygon' else [f['geometry']['coordinates']])]
    out = []
    for r in rs:
        r = [(lo - 360 if adm == 'USA' and lo > 0 else lo + 360 if adm == 'RUS' and lo < 0 else lo, la) for lo, la in r]
        if adm == 'USA' and min(la for _, la in r) < 24: continue          # sin Hawái para el encuadre
        if adm == 'USA' and sum(lo for lo, _ in r) / len(r) < -168: continue  # sin las Aleutianas lejanas (achicaban el encuadre)
        if adm == 'FRA' and r[0][0] < -10: continue
        if len(r) > 3: out.append(r)
    return out
def area_y_centro(rs):  # centroide aproximado por área (lon/lat)
    A = cx = cy = 0
    for r in rs:
        for (x1, y1), (x2, y2) in zip(r, r[1:]):
            c = x1 * y2 - x2 * y1; A += c; cx += (x1 + x2) * c; cy += (y1 + y2) * c
    return cx / (3 * A), cy / (3 * A)
RT = 6371.0
def laea(lon, lat, lon0, lat0):  # Lambert azimutal de igual área centrada → km (sirve para países anchos: EE. UU., Rusia)
    l, f, l0, f0 = np.radians(lon), np.radians(lat), math.radians(lon0), math.radians(lat0)
    k = np.sqrt(2 / (1 + math.sin(f0) * np.sin(f) + math.cos(f0) * np.cos(f) * np.cos(l - l0)))
    return RT * k * np.cos(f) * np.sin(l - l0), RT * k * (math.cos(f0) * np.sin(f) - math.sin(f0) * np.cos(f) * np.cos(l - l0))
def laea_inv(x, y, lon0, lat0):
    f0 = math.radians(lat0); r = np.maximum(np.hypot(x, y), 1e-9); c = 2 * np.arcsin(np.clip(r / (2 * RT), -1, 1))
    lat = np.degrees(np.arcsin(np.clip(np.cos(c) * math.sin(f0) + y * np.sin(c) * math.cos(f0) / r, -1, 1)))
    lon = lon0 + np.degrees(np.arctan2(x * np.sin(c), r * math.cos(f0) * np.cos(c) - y * math.sin(f0) * np.sin(c)))
    return lon, lat
def proy(rs, lon0, lat0):
    out = []
    for r in rs:
        a = np.array(r); x, y = laea(a[:, 0], a[:, 1], lon0, lat0); out.append(list(zip(x.tolist(), y.tolist())))
    return out
def fondo(lon0, lat0, s, cy):
    ys, xs = np.mgrid[0:H, 0:W].astype(np.float32); Xk = (xs - W / 2) / s; Yk = -(ys - cy) / s
    lon, lat = laea_inv(Xk, Yk, lon0, lat0); lat = np.clip(lat, -89.9, 89.9)
    lon = (lon + 180) % 360 - 180
    def muestra(img, lon, lat):
        h, w = img.shape[:2]; u = (lon + 180) / 360 * w - .5; v = (90 - lat) / 180 * h - .5
        if img.ndim == 3: return np.stack([ndimage.map_coordinates(img[..., c], [v, u], order=1, mode='wrap') for c in range(3)], -1)
        return ndimage.map_coordinates(img, [v, u], order=1, mode='nearest')
    rgb = muestra(COL, lon, lat)
    if ALT is not None:  # relieve fino: sombreado a partir de alturas
        z = muestra(ALT, lon, lat); gy, gx = np.gradient(ndimage.gaussian_filter(z, 1.2)); k = 260 / max(s, .05)
        sh = np.clip(1 - (gx - gy) * k * .9, .55, 1.45); rgb = np.clip(rgb * (.35 + .65 * sh[..., None]), 0, 1)
    # grado de color tipo documental: océano más turquesa, contraste suave, viñeta
    agua = (rgb[..., 2] > rgb[..., 1] * 1.05) & (rgb[..., 2] > rgb[..., 0] * 1.2)
    rgb[agua] = rgb[agua] * [.78, 1.0, 1.0] + [0, .045, .06]
    rgb = np.clip((rgb - .5) * 1.12 + .5 + .02, 0, 1)
    vy, vx = (ys - H / 2) / (H * .62), (xs - W / 2) / (W * .9); rgb *= np.clip(1.08 - .45 * (vx ** 2 + vy ** 2), .55, 1)[..., None]
    return Image.fromarray((rgb * 255).astype(np.uint8))
def mascara(polys, w, h, off, esc=1):
    m = Image.new('L', (w, h)); d = ImageDraw.Draw(m)
    for p in polys:
        if len(p) > 2: d.polygon([((x + off[0]) * esc, (y + off[1]) * esc) for x, y in p], fill=1)
    return np.asarray(m, np.float32)
def colocar(host_px, guest_px, n, frac):  # copias del país pequeño dentro del grande, a escala real (voraz con FFT)
    q = 4; hm = mascara(host_px, W // q, H // q, (0, 0), 1 / q)
    gx = [x for p in guest_px for x, _ in p]; gy = [y for p in guest_px for _, y in p]; bw, bh = max(gx) - min(gx), max(gy) - min(gy)
    tw, th = int(bw / q) + 3, int(bh / q) + 3; gm = mascara(guest_px, tw, th, (-min(gx), -min(gy)), 1 / q)
    if gm.sum() < 1: gm[th // 2, tw // 2] = 1
    libre = hm.copy(); pos = []
    for k in range(n):
        fit = signal.fftconvolve(libre, gm[::-1, ::-1], mode='same') - 0.9 * signal.fftconvolve(1 - hm, gm[::-1, ::-1], mode='same') - 3.5 * signal.fftconvolve(hm - libre, gm[::-1, ::-1], mode='same')
        fit[ndimage.binary_erosion(hm > 0, iterations=2) == 0] = -1e9  # el centro de cada copia siempre dentro del país grande
        j, i = np.unravel_index(np.argmax(fit), fit.shape); cx, cy = i * q, j * q
        pos.append([float(cx), float(cy)])
        sub = np.zeros_like(hm); y0, x0 = j - th // 2, i - tw // 2
        ys_, xs_ = slice(max(0, y0), min(hm.shape[0], y0 + th)), slice(max(0, x0), min(hm.shape[1], x0 + tw))
        sub[ys_, xs_] = gm[ys_.start - y0:ys_.stop - y0, xs_.start - x0:xs_.stop - x0]; libre = np.clip(libre - sub, 0, 1)
    return pos, [min(gx) + bw / 2, min(gy) + bh / 2]
fmt = lambda v: (f'{v:,.1f}'.replace(',', ' ').replace('.', ',').replace(',0', '') if v < 100 else f'{round(v):,}'.replace(',', ' '))
rondas = []
for i, (A, B) in enumerate(SH['rondas']):
    ra, rb = anillos(A), anillos(B); lon0, lat0 = area_y_centro(ra); pa = proy(ra, lon0, lat0)
    xs = [x for p in pa for x, _ in p]; ys = [y for p in pa for _, y in p]
    s = min(900 / (max(xs) - min(xs)), 1050 / (max(ys) - min(ys)))  # px por km
    cy = 1080; ccx, ccy = (max(xs) + min(xs)) / 2, (max(ys) + min(ys)) / 2
    lon_c, lat_c = (float(v) for v in laea_inv(np.array(ccx), np.array(ccy), lon0, lat0))
    pa = proy(ra, lon_c, lat_c); host = [[(round(W / 2 + x * s, 1), round(cy - y * s, 1)) for x, y in p] for p in pa]
    ratio = S['km2'][A] / S['km2'][B]; modo = 'piezas' if ratio <= 6.6 else 'mosaico' if ratio <= 90 else 'absurdo'
    guest = []; pos = []
    if modo != 'absurdo':
        big = max(rb, key=lambda r: abs(sum(x1 * y2 - x2 * y1 for (x1, y1), (x2, y2) in zip(r, r[1:]))))
        bx, by = area_y_centro([big]); rb = [r for r in rb if math.hypot((area_y_centro([r])[0] - bx) * math.cos(math.radians(by)), area_y_centro([r])[1] - by) < 9]  # sin islas lejanas (Canarias, etc.)
        lb, ltb = area_y_centro(rb); pb = proy(rb, lb, ltb); guest = [[(round(x * s, 1), round(-y * s, 1)) for x, y in p] for p in pb]
        n = math.floor(ratio) if modo == 'piezas' else round(ratio); n = max(1, n); pos, ctr = colocar(host, guest, n + (1 if modo == 'piezas' and ratio - n > .15 else 0), 0)
        guest = [[(round(x - ctr[0], 1), round(y - ctr[1], 1)) for x, y in p] for p in guest]
    fondo(lon_c, lat_c, s, cy).save(OUT / f'fondo{i}.jpg', quality=92)
    texto = fmt(ratio) if modo != 'absurdo' else ((f'{ratio / 1e6:.1f}'.replace('.', ',').replace(',0', '') + ' MILLONES') if ratio >= 1e6 else fmt(ratio))
    rondas.append(dict(A=A, B=B, isoA=S['iso'][A], isoB=S['iso'][B], nomA=S['nombre'][A], nomB=S['nombre'][B], ratio=ratio, texto=texto, modo=modo,
                       fondo=f'fondo{i}.jpg', host=host, guest=guest, pos=pos, parcial=round(ratio - math.floor(ratio), 2) if modo == 'piezas' else 0,
                       **({'dur': SH['dur'][i]} if 'dur' in SH else {}), **({'t1': SH['t1'][i]} if 't1' in SH else {})))
    print(A, B, modo, texto, len(pos), 'copias')
json.dump(dict(id=SH['id'], gancho=SH['gancho'], rondas=rondas), open(OUT / 'escena.json', 'w'), ensure_ascii=False)
