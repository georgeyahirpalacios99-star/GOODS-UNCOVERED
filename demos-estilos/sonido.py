"""Sonido sintetizado (sin derechos) para las demos: base rítmica + efectos sincronizados con los eventos de la escena.
    python3 demos-estilos/sonido.py <escena>   → demos-estilos/salida/<escena>/<escena>.mp4
"""
import json, subprocess, sys, wave
from pathlib import Path
import numpy as np
from scipy import signal
SR = 48000; rng = np.random.default_rng(5)
D = Path(__file__).resolve().parent / 'salida' / sys.argv[1]; info = json.load(open(D / 'eventos.json')); dur = info['dur']; N = int((dur + 1.5) * SR)
tt = lambda d: np.arange(int(d * SR)) / SR; nz = lambda d: rng.standard_normal(int(d * SR))
def filt(x, k, f, o=2): return signal.sosfilt(signal.butter(o, f, btype=k, fs=SR, output='sos'), x)
def norm(x): m = np.abs(x).max(); return x / m if m else x
L = np.zeros(N); R = np.zeros(N)
def put(t0, s, g, p=0.):
    i = int(max(0, t0) * SR); j = min(N, i + len(s)); s = s[:j - i]; L[i:j] += g * s * np.cos((p + 1) * np.pi / 4) * 1.41; R[i:j] += g * s * np.sin((p + 1) * np.pi / 4) * 1.41
ESC = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21]  # pentatónica
def pluck(f, d=.45): t = tt(d); return norm(sum(np.sin(2 * np.pi * f * k * t) / k ** 1.6 for k in range(1, 6)) * np.exp(-t * 9) * np.minimum(1, t / .002))
def whoosh(d=.6): t = tt(d); x = nz(d); return norm(filt(x, 'band', [500, 3500]) * np.sin(np.pi * t / d) ** 2)
def boom(d=1.1): t = tt(d); return norm(np.sin(2 * np.pi * (42 + 110 * np.exp(-t * 10)) * t) * np.exp(-t * 3.5) + filt(nz(d), 'low', 300) * np.exp(-t * 12) * .4)
def golpe(): t = tt(.35); return norm(np.sin(2 * np.pi * (70 + 160 * np.exp(-t * 30)) * t) * np.exp(-t * 14) + filt(nz(.35), 'band', [1500, 6000]) * np.exp(-t * 40) * .5)
def tic(): t = tt(.03); return norm(np.sin(2 * np.pi * 2400 * t) * np.exp(-t * 220))
def tic3(): t = tt(.25); return norm(np.sin(2 * np.pi * 880 * t) * np.exp(-t * 14) + np.sin(2 * np.pi * 1760 * t) * np.exp(-t * 20) * .4)
def ding(): t = tt(1.4); return norm(sum(np.sin(2 * np.pi * f * t) * np.exp(-t * (3 + i)) for i, f in enumerate([1046.5, 1318.5, 1568, 2093])))
def pop(): t = tt(.12); return norm(np.sin(2 * np.pi * (300 + 900 * t / .12) * t) * np.exp(-t * 35))
def riser(d=1.2): t = tt(d); return norm(filt(nz(d), 'band', [800, 5000]) * (t / d) ** 2 + np.sin(2 * np.pi * np.cumsum(300 + 900 * t / d) / SR) * (t / d) ** 2 * .3)
def latido(): t = tt(.5); a = np.sin(2 * np.pi * 55 * t) * np.exp(-t * 18); b = np.sin(2 * np.pi * 48 * t) * np.exp(-np.maximum(0, t - .2) * 20) * (t > .2); return norm(filt(a + .7 * b, 'low', 180))
def escapa(): return norm(np.concatenate([riser(.25), pop()]))
# base rítmica suave (kick + hat + bajo), salvo en la de física (solo rebotes, tipo ASMR)
if sys.argv[1] != 'fisica':
    bpm = 104 if sys.argv[1] != 'cinetico' else 72; beat = 60 / bpm; k = 0
    bajo = [55, 55, 65.4, 49]
    while k * beat < dur:
        t0 = k * beat
        if sys.argv[1] != 'cinetico':
            put(t0, golpe(), .22); put(t0 + beat / 2, filt(nz(.05), 'high', 7000) * np.exp(-tt(.05) * 80), .08, .3)
            tb = tt(beat * .9); put(t0, np.sin(2 * np.pi * bajo[(k // 4) % 4] * tb) * np.exp(-tb * 2.5), .2)
        k += 1
    pad = tt(dur + 1); ac = [220, 261.6, 329.6]; put(0, sum(np.sin(2 * np.pi * f * pad) for f in ac) * np.minimum(1, pad / 2) * np.minimum(1, (dur + 1 - pad) / 1.5) / 3, .05)
G = {'whoosh': (whoosh, .45), 'boom': (boom, .7), 'golpe': (golpe, .6), 'tic': (tic, .25), 'tic3': (tic3, .5), 'ding': (ding, .45), 'pop': (pop, .35), 'riser': (riser, .3), 'latido': (latido, .9), 'escapa': (escapa, .5)}
ult = -1
for e in info['eventos']:
    if e['tipo'] == 'rebote':
        if e['t'] - ult < .025: continue
        ult = e['t']; nota = ESC[int(e['v'] / 36) % len(ESC)]; put(e['t'], pluck(392 * 2 ** (nota / 12)), .35, (e['v'] / 180 - 1) * .6)
    elif e['tipo'] in G: f, g = G[e['tipo']]; put(e['t'], f(), g)
mix = np.stack([L, R])[:, :int(dur * SR)]; mix /= max(1e-9, np.abs(mix).max()) / .9
with wave.open(str(D / 'audio.wav'), 'w') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix.T * 32767).astype(np.int16).tobytes())
out = D / f'{sys.argv[1]}.mp4'
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', str(D / f'{sys.argv[1]}-mudo.mp4'), '-i', str(D / 'audio.wav'), '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-af', 'loudnorm=I=-14:TP=-1.5', '-ar', '48000', '-c:a', 'aac', '-b:a', '192k', '-shortest', str(out)], check=True)
print('listo', out)
