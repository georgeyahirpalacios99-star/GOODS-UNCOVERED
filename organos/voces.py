"""Voces de prueba (Piper, local) por personaje, línea por línea; arma la línea de tiempo y la envolvente para mover las bocas.
    python3 organos/voces.py organos/muestra-cafe
"""
import json, subprocess, sys, wave
from pathlib import Path
import numpy as np
D = Path(sys.argv[1]).resolve(); G = json.load(open(D / 'guion.json')); T = D / '.tmp'; T.mkdir(exist_ok=True)
V = Path('/tmp/claude-0/-home-user-GOODS-UNCOVERED/00733c55-a0e0-5c6f-8ba9-e1e3f637ca19/scratchpad/voces')
VOZ = {'cerebro': ('es_MX-ald-medium', 1.06, .92), 'corazon': ('es_AR-daniela-high', 1.08, .95), 'estomago': ('es_ES-davefx-medium', .86, 1.02)}  # modelo, tono, duración
SR = 22050; FPS = 30; INI = 2.6; t = INI; partes = []; lineas = []
def leer(p): 
    with wave.open(str(p)) as w: return np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768, w.getframerate()
for i, l in enumerate(G['lineas']):
    if 'rotulo' in l: lineas.append(dict(rotulo=l['rotulo'], a=round(t, 2), b=round(t + 1.4, 2))); t += 1.6; continue
    m, tono, dur = VOZ[l['quien']]; crudo, final = T / f'l{i}-crudo.wav', T / f'l{i}.wav'
    subprocess.run(['python3', '-m', 'piper', '-m', str(V / f'{m}.onnx'), '-f', str(crudo), '--length-scale', str(dur)], input=l['texto'].encode(), check=True, capture_output=True)
    sr0 = leer(crudo)[1]
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', str(crudo), '-af', f'asetrate={int(sr0 * tono)},aresample={SR},atempo={1 / tono:.4f},silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse', '-ac', '1', str(final)], check=True)
    x, _ = leer(final); d = len(x) / SR
    lineas.append(dict(quien=l['quien'], emo=l['emo'], texto=l['texto'], a=round(t, 2), b=round(t + d, 2))); partes.append((t, x)); t += d + .35
dur = t + 2.8; voz = np.zeros(int(dur * SR))
for t0, x in partes: i = int(t0 * SR); voz[i:i + len(x)] += x
voz = voz / (np.abs(voz).max() + 1e-9) * .9
with wave.open(str(T / 'voz.wav'), 'w') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((voz * 32767).astype(np.int16).tobytes())
n = int(dur * FPS); env = np.array([np.sqrt(np.mean(voz[int(k / FPS * SR):int((k + 1) / FPS * SR)] ** 2)) for k in range(n)]); env = np.clip(env / (np.percentile(env[env > 0], 95) + 1e-9), 0, 1)
json.dump(dict(titulo=G['titulo'], cierre=G['cierre'], duracion=round(dur, 2), lineas=lineas, boca=[round(float(v), 3) for v in env]), open(D / 'escena.json', 'w'), ensure_ascii=False)
print('duración', round(dur, 1), 's ·', len(partes), 'líneas')
