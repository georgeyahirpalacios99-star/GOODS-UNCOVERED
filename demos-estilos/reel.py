"""Reel de estilos: junta las demos nuevas y las existentes en un solo video vertical con etiqueta de cada estilo.
    python3 demos-estilos/reel.py   → entregas-partes/Reel de estilos para Shorts.mp4
"""
import subprocess
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
R = Path(__file__).resolve().parents[1]; D = Path(__file__).resolve().parent; S = D / 'salida'; T = S / '.reel'; T.mkdir(parents=True, exist_ok=True)
FU = R / 'motor-mapa/datos/fuentes'; EP = R / 'entregas-partes'
anton = lambda s: ImageFont.truetype(str(FU / 'Anton.woff2'), s); barlow = lambda s: ImageFont.truetype(str(FU / 'BarlowCondensed-700.woff2'), s)
# (archivo, inicio, duración, nombre, descripción corta)
CLIPS = [(S / 'fisica/fisica.mp4', 0, 7.5, 'FÍSICA SATISFACTORIA', 'simulación 2D · sonido por rebote'),
         (S / 'escala/escala.mp4', 0, 10.5, 'ESCALA 3D', 'cámara que se aleja · tamaño real'),
         (S / 'quiz/quiz.mp4', 0, 9.5, 'QUIZ CON CUENTA REGRESIVA', 'pregunta · votación · revelación'),
         (S / 'carrera/carrera.mp4', 1.5, 9.5, 'CARRERA DE DATOS', 'barras animadas con banderas'),
         (S / 'explicador/explicador.mp4', 0, 12, 'EXPLICADOR 2D PLANO', 'subtítulos palabra por palabra + lupa'),
         (S / 'cinetico/cinetico.mp4', 0, 8.5, 'TEXTO CINÉTICO', 'un dato · contador · golpes de texto'),
         (EP / 'Video largo 008 Argentina vs Brasil - FINAL.mp4', 50.5, 8, 'MAPA 3D CON CARAS', 'el estilo del canal · estadio 3D'),
         (EP / 'Demo munequitos - Mexico pierde la mitad.mp4', 8, 7, 'MUÑEQUITOS SOBRE MAPA', 'historia con personajes'),
         (EP / 'Demo palitos - campesino medieval.mp4', 8, 7, 'MUÑECOS DE PALITOS', '"un día en la vida de…"'),
         (EP / 'Demo animado con voz - La Letra Chica.mp4', 12, 7, 'ILUSTRADO CON PERSONAJE', 'negocios · fondos dibujados'),
         (EP / 'Demo estilo cine con voz - La Letra Chica.mp4', 8, 7, 'ESTILO CINE', 'luz de escenario · dato en grande')]
def etiqueta(i, nombre, desc):
    im = Image.new('RGBA', (1080, 1920)); g = ImageDraw.Draw(im); fn, fd = anton(58), barlow(38)
    w = max(g.textlength(nombre, font=fn), g.textlength(desc, font=fd)) + 190; x0 = (1080 - w) / 2; y0 = 1690
    g.rounded_rectangle((x0, y0, x0 + w, y0 + 150), 26, fill=(8, 12, 18, 235)); g.rounded_rectangle((x0, y0, x0 + 140, y0 + 150), 26, fill=(255, 210, 63, 255)); g.rectangle((x0 + 100, y0, x0 + 140, y0 + 150), fill=(255, 210, 63, 255))
    g.text((x0 + 70, y0 + 75), str(i), font=anton(92), fill=(8, 12, 18), anchor='mm'); g.text((x0 + 170, y0 + 48), nombre, font=fn, fill='white', anchor='lm'); g.text((x0 + 170, y0 + 112), desc, font=fd, fill=(255, 210, 63), anchor='lm')
    p = T / f'et{i}.png'; im.save(p); return p
partes = []
for i, (f, a, d, n, desc) in enumerate(CLIPS, 1):
    w, h = map(int, subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', str(f)], capture_output=True, text=True).stdout.strip().split(','))
    base = ('[0:v]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=30:2,eq=brightness=-0.18[bg];[0:v]scale=1080:-2[fg];[bg][fg]overlay=0:(H-h)/2-80[v0]' if w > h else '[0:v]scale=1080:1920[v0]')
    fc = f"{base};[v0]fps=30,format=yuv420p[v1];[1:v]format=rgba,fade=t=out:st=2.6:d=0.4:alpha=1[e];[v1][e]overlay=0:0:enable='lt(t,3)'[v];[0:a]aformat=sample_rates=48000:channel_layouts=stereo,afade=t=in:d=0.08,afade=t=out:st={d - .25:.2f}:d=0.25[a]"
    o = T / f'p{i:02d}.mp4'; subprocess.run(['ffmpeg', '-y', '-v', 'error', '-ss', str(a), '-t', str(d), '-i', str(f), '-loop', '1', '-t', str(d), '-i', str(etiqueta(i, n, desc)), '-filter_complex', fc, '-map', '[v]', '-map', '[a]',
                   '-c:v', 'libx264', '-crf', '20', '-preset', 'medium', '-r', '30', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', str(o)], check=True); partes.append(o); print('parte', i, n)
(T / 'lista.txt').write_text(''.join(f"file '{p}'\n" for p in partes))
out = EP / 'Reel de estilos para Shorts.mp4'
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', str(T / 'lista.txt'), '-c:v', 'copy', '-af', 'loudnorm=I=-14:TP=-1.5', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', str(out)], check=True)
print('listo', out)
