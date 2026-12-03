"""Mezcla de la muestra de órganos: voz + música ligera sintetizada + efectos sincronizados. Sin derechos de terceros.
    python3 organos/sonido.py organos/muestra-cafe
"""
import json, subprocess, sys, wave
from pathlib import Path
import numpy as np
from scipy import signal
D = Path(sys.argv[1]).resolve(); E = json.load(open(D / 'escena.json')); SR = 48000; dur = E['duracion']; N = int(dur * SR); rng = np.random.default_rng(4)
tt = lambda d: np.arange(int(d * SR)) / SR; nz = lambda d: rng.standard_normal(int(d * SR))
def filt(x, k, f, o=2): return signal.sosfilt(signal.butter(o, f, btype=k, fs=SR, output='sos'), x)
def norm(x): m = np.abs(x).max(); return x / m if m else x
M = np.zeros(N); S = np.zeros(N)
def put(buf, t0, s, g): i = int(max(0, t0) * SR); j = min(N, i + len(s)); buf[i:j] += g * s[:j - i]
def pluck(f, d=.35): t = tt(d); return sum(np.sin(2 * np.pi * f * k * t) / k ** 1.8 for k in range(1, 5)) * np.exp(-t * 11)
def pop(): t = tt(.1); return norm(np.sin(2 * np.pi * (500 + 1400 * t / .1) * t) * np.exp(-t * 40))
def whoosh(d=.6): t = tt(d); return norm(filt(nz(d), 'band', [500, 3500]) * np.sin(np.pi * t / d) ** 2)
def thump(): t = tt(.25); return norm(filt(np.sin(2 * np.pi * 52 * t) * np.exp(-t * 20), 'low', 160))
def zap(d=.5): t = tt(d); return norm(np.sign(np.sin(2 * np.pi * (900 - 600 * t / d) * t)) * np.exp(-t * 6) * .6 + filt(nz(d), 'high', 4000) * np.exp(-t * 9) * .4)
def burbuja(): t = tt(.12); return norm(np.sin(2 * np.pi * (380 + 900 * t / .12) * t) * np.exp(-t * 30))
def ding(): t = tt(1.2); return norm(sum(np.sin(2 * np.pi * f * t) * np.exp(-t * (3 + i)) for i, f in enumerate([1046.5, 1318.5, 1568])))
def glug(): t = tt(.18); return norm(np.sin(2 * np.pi * (180 + 120 * np.sin(t * 60)) * t) * np.exp(-t * 14))
def tic(): t = tt(.03); return norm(np.sin(2 * np.pi * 2600 * t) * np.exp(-t * 200))
# música: arpegio juguetón en Do mayor / La menor, 112 bpm
beat = 60 / 112; prog = [[261.6, 329.6, 392], [220, 261.6, 329.6], [174.6, 220, 261.6], [196, 246.9, 293.7]]; k = 0
while k * beat / 2 < dur:
    ac = prog[(k // 8) % 4]; put(M, k * beat / 2, pluck(ac[k % 3] * (2 if k % 4 == 3 else 1)), .5)
    if k % 2 == 0: put(M, k * beat / 2, pluck(ac[0] / 2, .5), .5)
    k += 1
L = [l for l in E['lineas'] if l.get('quien')]
put(S, .12, whoosh(.5), .5)
for i in range(6): put(S, 2.3 + i * .32, glug(), .35)
for l in E['lineas']:
    if 'rotulo' in l: put(S, l['a'] - .15, whoosh(.7), .6); [put(S, l['a'] + .1 + q * .12, tic(), .3) for q in range(10)]
    else: put(S, l['a'] - .05, pop(), .3)
ro = next(l['a'] for l in E['lineas'] if 'rotulo' in l); t = .3
while t < dur - 3: hz = 2.1 if t > ro else 1.2; put(S, t, thump(), .35); put(S, t + .16, thump(), .22); t += 1 / hz
lc = next(l for l in L if l['quien'] == 'cerebro' and l['emo'] == 'feliz'); [put(S, lc['a'] + q * .9, zap(), .22) for q in range(4)]
le = next(l for l in L if l['quien'] == 'estomago' and l['emo'] == 'enojo'); [put(S, le['a'] + q * .23, burbuja(), .25) for q in range(12)]
put(S, dur - 2.6, ding(), .45); put(S, dur - 2.65, whoosh(.5), .4)
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', str(D / '.tmp' / 'voz.wav'), '-ar', str(SR), '-ac', '1', str(D / '.tmp' / 'voz48.wav')], check=True)
with wave.open(str(D / '.tmp' / 'voz48.wav')) as w: v = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
v = np.pad(v, (0, max(0, N - len(v))))[:N]; env = filt(np.abs(v), 'low', 5); duck = 1 - .65 * np.clip(env / (np.percentile(env, 95) * .5 + 1e-9), 0, 1)
mix = v * 1.0 + norm(M) * .16 * duck + norm(S) * .5 * (1 - .4 * (1 - duck)); mix = np.stack([mix, mix]); mix /= np.abs(mix).max() / .9
with wave.open(str(D / '.tmp' / 'mezcla.wav'), 'w') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix.T * 32767).astype(np.int16).tobytes())
out = D / 'Muestra - Tus organos cuando tomas cafe.mp4'
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', str(D / 'muestra-mudo.mp4'), '-i', str(D / '.tmp' / 'mezcla.wav'), '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-af', 'loudnorm=I=-14:TP=-1.5', '-ar', '48000', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', str(out)], check=True)
print('listo', out)
