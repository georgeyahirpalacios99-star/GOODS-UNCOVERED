"""Música enérgica sintetizada (sin derechos) + efectos sincronizados para la serie "Tamaño real".
    python3 motor-tamano/sonido.py tamano-01
"""
import json, subprocess, sys, wave
from pathlib import Path
import numpy as np
from scipy import signal
D = Path(__file__).resolve().parent / 'salida' / sys.argv[1]; I = json.load(open(D / 'eventos.json')); dur = I['dur']; SR = 48000; N = int((dur + 1) * SR); rng = np.random.default_rng(7)
tt = lambda d: np.arange(int(d * SR)) / SR; nz = lambda d: rng.standard_normal(int(d * SR))
def filt(x, k, f, o=2): return signal.sosfilt(signal.butter(o, f, btype=k, fs=SR, output='sos'), x)
def norm(x): m = np.abs(x).max(); return x / m if m else x
M = np.zeros(N); S = np.zeros(N)
def put(b, t0, s, g): i = int(max(0, t0) * SR); j = min(N, i + len(s)); b[i:j] += g * s[:j - i]
def kick(): t = tt(.35); return norm(np.sin(2 * np.pi * (45 + 140 * np.exp(-t * 28)) * t) * np.exp(-t * 9))
def clap(): t = tt(.2); return norm(filt(nz(.2), 'band', [900, 4000]) * (np.exp(-t * 30) + .6 * np.exp(-np.abs(t - .015) * 300)))
def hat(): t = tt(.05); return norm(filt(nz(.05), 'high', 7000) * np.exp(-t * 90))
def bajo(f, d): t = tt(d); return np.tanh(2.2 * np.sin(2 * np.pi * f * t) * np.exp(-t * 2.2)) * .8
def campana(f, d=.22): t = tt(d); return norm((np.sign(np.sin(2 * np.pi * f * t)) * .5 + np.sign(np.sin(2 * np.pi * f * 1.48 * t)) * .5) * np.exp(-t * 16))
def whoosh(d=.4): t = tt(d); return norm(filt(nz(d), 'band', [600, 4500]) * np.sin(np.pi * t / d) ** 2)
def golpe(): t = tt(.3); return norm(np.sin(2 * np.pi * (60 + 200 * np.exp(-t * 35)) * t) * np.exp(-t * 12) + filt(nz(.3), 'band', [1500, 6000]) * np.exp(-t * 40) * .5)
def pop(v): t = tt(.12); f0 = 420 * 2 ** (v / 6); return norm(np.sin(2 * np.pi * (f0 + 900 * t / .12) * t) * np.exp(-t * 32))
def tic(): t = tt(.03); return norm(np.sin(2 * np.pi * 2800 * t) * np.exp(-t * 200))
def boom(): t = tt(1.4); return norm(np.sin(2 * np.pi * (38 + 110 * np.exp(-t * 8)) * t) * np.exp(-t * 2.8) + filt(nz(1.4), 'low', 500) * np.exp(-t * 6) * .6)
def sticker(): t = tt(.5); return norm(sum(np.sin(2 * np.pi * f * t) * np.exp(-t * 9) for f in [1318.5, 1760]))
bpm = 140; b = 60 / bpm; k = 0; notas = [55, 55, 65.4, 49]; mel = [880, 0, 880, 988, 0, 784, 880, 0]
while k * b / 2 < dur:
    t0 = k * b / 2
    if k % 4 == 0: put(M, t0, kick(), .9)
    if k % 4 == 2: put(M, t0, clap(), .45)
    put(M, t0, hat(), .18)
    if k % 8 == 0: put(M, t0, bajo(notas[(k // 8) % 4], b * 3.5), .5)
    if mel[k % 8]: put(M, t0, campana(mel[k % 8] * (1.12 if (k // 16) % 2 else 1)), .16)
    k += 1
G = {'whoosh': (whoosh, .5), 'golpe': (golpe, .55), 'golpe2': (golpe, .4), 'tic': (tic, .25), 'boom': (boom, .9), 'sticker': (sticker, .3)}
for e in I['eventos']:
    if e['tipo'] == 'pop': put(S, e['t'], pop(e['v']), .45)
    elif e['tipo'] in G: f, g = G[e['tipo']]; put(S, e['t'], f(), g)
VZ = Path(__file__).resolve().parent / 'voces' / f'voz-{sys.argv[1]}.mp3'; V = np.zeros(N)
if VZ.exists() and '--sin-voz' not in sys.argv:  # voz al frente; la música baja cuando habla (ducking)
    v = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', str(VZ), '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).astype(float)
    put(V, 0, norm(v), 1); env = np.convolve(np.abs(V), np.ones(int(.08 * SR)) / int(.08 * SR), 'same'); duck = 1 - .55 * np.clip(env / (env.max() * .25 + 1e-9), 0, 1)
    duck = np.convolve(duck, np.ones(int(.15 * SR)) / int(.15 * SR), 'same'); M *= duck; S *= .5 + .5 * duck
mix = norm(M)[:int(dur * SR)] * (.4 if V.any() else .55) + norm(S)[:int(dur * SR)] * (.6 if V.any() else .8) + V[:int(dur * SR)] * 1.0; mix = np.stack([mix, mix]); mix /= np.abs(mix).max() / .9
with wave.open(str(D / 'audio.wav'), 'w') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix.T * 32767).astype(np.int16).tobytes())
out = D / f'{sys.argv[1]}.mp4'
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', str(D / f'{sys.argv[1]}-mudo.mp4'), '-i', str(D / 'audio.wav'), '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-af', 'loudnorm=I=-14:TP=-1.5', '-ar', '48000', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', str(out)], check=True)
print('listo', out)
