---
name: prompts-maestros
description: Sistema para escribir prompts precisos para Google Flow (Nano Banana Pro / 2 / Lite y Veo 3.1), Higgsfield y ElevenLabs para el canal Lo Que el Mapa No Dice. Incluye fórmulas por herramienta, bloques fijos de estilo, plantillas, revisión de calidad, tabla de fallas y arreglos, y estrategia de créditos. Úsalo SIEMPRE antes de escribir cualquier prompt de imagen, video o voz, o cuando George pida "prompts para Flow", "prompts de video", "la voz para ElevenLabs" o "un antes y después realista".
---

# Prompts maestros · Lo Que el Mapa No Dice

**Promesa honesta:** ningún prompt garantiza el 100 % en la primera tirada, porque los modelos tienen azar. Lo que este sistema garantiza es el **proceso**: especificación cerrada, prompt con fórmula, revisión con lista y arreglo con tabla. Así la toma buena sale en la 1.ª o 2.ª tirada y no se gastan créditos a ciegas.

## 0. Antes de escribir un solo prompt (ficha de la toma)
Llena esto por cada toma. Si falta algún dato, el prompt todavía no está listo.

| Campo | Ejemplo |
|---|---|
| ID y uso | `TC03` · PRINCIPAL (pantalla completa) o RECUADRO (tarjeta sobre el mapa) |
| Qué debe entender el espectador en 1 s | "Tenochtitlan era una ciudad sobre un lago" |
| Herramienta y modelo | Nano Banana Pro, 9:16 · o Veo 3.1 Fast, Frames to Video, 8 s |
| Formato | 9:16 (Shorts) o 16:9 (videos largos). Se decide antes; no se recorta después |
| Sujeto + UNA acción | "canoes crossing a canal" |
| Lugar real y época | Valle de México, 1519, chinampas, volcanes al fondo |
| Cámara | plano, ángulo, lente y altura |
| Luz y hora | amanecer brumoso, hora dorada, noche con antorchas |
| Bloques fijos | ESTILO + SIN TEXTO (+ SIN PERSONAS si aplica) |
| Riesgos | texto, caras, banderas, anacronismos, deformación |

**Datos históricos o técnicos:** se verifican con fuente antes del prompt, porque el modelo inventa con seguridad. Si la imagen es una recreación, en pantalla dice "Recreación con IA".

## 1. Reglas universales (todas las herramientas)
1. **Inglés para el prompt**, español solo para el texto que debe salir escrito (y ese casi nunca va en la imagen).
2. **Párrafo narrativo, no lista de palabras.** Google indica que la descripción en frases supera a la lista de palabras clave.
3. **Empieza con verbo + plano** ("Create a wide aerial photograph of…", "A slow drone push-in over…").
4. **Un sujeto, una acción, máximo 3 elementos de fondo.** Cada elemento extra es una oportunidad de error.
5. **Redacción positiva:** "an empty street", no "no cars". Las exclusiones van **una sola vez al final** como lista corta (ver §6).
6. **Sustantivos concretos y materiales:** "weathered adobe walls with lime plaster", no "old house".
7. **Prohibido el relleno:** beautiful, epic, amazing, stunning, 4k, 8k, masterpiece, ultra detailed, trending, hyperrealistic. No mejoran nada y empujan a la estética de póster.
8. **Bloques fijos copiados idénticos** en todas las tomas de un video. Un cambio de una sola palabra cambia el look.
9. **Un cambio por intento.** Si falla, se cambia una sola cosa (tabla §7) y se regenera. Máximo 2 reintentos; luego se rediseña la toma.
10. **Nada de personas reales reconocibles, marcas, logos, armas ni violencia gráfica.** Personas = de espaldas, lejos, en silueta o desenfocadas.

## 2. Nano Banana (imágenes en Flow)
| Modelo | Cuándo | Notas |
|---|---|---|
| **Nano Banana Pro** (Gemini 3 Pro Image) | Tomas principales, miniaturas, texto en imagen, consistencia con referencias | Más fiel a instrucciones complejas. Hasta 14 referencias. 1K/2K/4K |
| **Nano Banana 2** (Gemini 3.1 Flash Image) | Iterar barato, recuadros, variantes | Rápido; igual fórmula |
| **Lite** | Gratis en Flow; solo estilo ilustrado simple | 1 sujeto, 1 referencia como máximo, sin texto, máx. 1K. No editar en varios turnos: regenerar |

**Fórmula (orden fijo):**
```
[Verbo + tipo de imagen y plano] of [sujeto + una acción] in [lugar real + época], [composición: primer plano / medio / fondo].
[Cámara y lente]. [Luz y hora]. [Materiales y texturas clave].
[BLOQUE ESTILO]
[BLOQUE SIN TEXTO]
Avoid: [lista corta de exclusiones].
```

**Con referencias (Ingredients o imagen adjunta):** dale **un trabajo a cada referencia** y dilo:
```
Use image 1 only for the color palette and film grade. Use image 2 only for the layout of the city. [prompt normal]
```

**Editar una imagen ya buena:** di primero qué se queda igual:
```
Keep the exact same camera angle, composition, lighting and every building. Change only: [un cambio].
```

**Texto dentro de la imagen** (solo miniaturas, y mejor ponerlo en edición): palabras entre comillas, fuente y posición: `the words "¿SIN COLOMBIA?" in bold condensed white sans-serif, top left`. Siempre se revisa la ortografía letra por letra.

## 3. Veo 3.1 (video en Flow)
| Modo | Para qué | Regla |
|---|---|---|
| **Frames to Video (1 cuadro)** | Animar una imagen aprobada. **Modo por defecto del canal** | La imagen es el primer cuadro; el prompt solo describe movimiento |
| **Frames to Video (inicio + final)** | Antes → después del mismo lugar, transformaciones | Las 2 imágenes con **el mismo ángulo y encuadre**; si no, se deforma |
| **Ingredients to Video** | Mantener un objeto/estilo en varios clips | Máximo 3 referencias, una función por cada una |
| **Text to Video** | Solo cuando no importa la continuidad | El que más varía; evitar en tomas clave |
| **Extend** | Alargar un clip desde su último segundo | Pierde calidad (720p) y deriva; preferir cortar y unir en edición |

**Calidad / costo:** iterar en **Fast** o **Lite**; usar **Quality** solo para la toma héroe ya resuelta. Clip de 4, 6 u 8 s.

**Fórmula (máx. ~120 palabras):**
```
[UN movimiento de cámara, lento y nombrado] [sobre/hacia el sujeto]. [UNA acción del sujeto, descrita físicamente]. [UN detalle de ambiente que se mueve: humo, agua, aves, nubes].
[Luz y atmósfera]. [BLOQUE ESTILO VIDEO].
Audio: [ambiente concreto], [1-2 efectos con su momento]. No music, no dialogue, no subtitles.
```

**Vocabulario de cámara que Veo obedece:** `slow push-in`, `slow pull-back`, `slow lateral tracking shot`, `slow orbit around`, `crane up revealing`, `top-down drone rise`, `static locked-off shot`, `subtle handheld`. **Uno por clip.** Nunca "then cut to", ni dos movimientos.

**Para el primer cuadro (gancho):** lo que importa pasa en el segundo 0–1: `The motion starts immediately in the first frame.`

**Audio de Veo:** se apaga si va voz de ElevenLabs encima. Si se usa, se describe el ambiente; los diálogos van sin comillas (`a man says: we arrived at dawn`) porque las comillas tienden a generar subtítulos. Siempre `no subtitles, no on-screen text`.

**Antes → después (inicio + final), plantilla probada:**
```
Smooth continuous time-lapse transformation of the same place, camera locked in the exact same position and angle for the whole clip. The scene from the first frame gradually transforms into the scene of the last frame: [qué aparece / qué desaparece, en orden]. Lighting shifts from [luz A] to [luz B]. No camera movement, no cuts, no morphing of the horizon line, no text.
```

## 4. Bloques fijos del canal (copiar idénticos)

**ESTILO REALISTA DOCUMENTAL (imagen):**
```
Shot as a candid documentary photograph on a full-frame cinema camera, natural light, realistic textures and natural imperfections, muted teal-and-amber color grade, subtle film grain, high dynamic range.
```
**ESTILO RECREACIÓN HISTÓRICA (imagen):**
```
Historically accurate reconstruction based on archaeological descriptions, shot as if it were a real documentary photograph on a full-frame cinema camera, natural light, realistic materials, muted earthy color grade, subtle film grain.
```
**ESTILO VIDEO:**
```
Photorealistic documentary footage, natural motion with real-world physics, stable and smooth camera, muted teal-and-amber grade, subtle film grain.
```
**SIN TEXTO (siempre):**
```
All surfaces, signs, boats and buildings are plain and unmarked.
```
**PERSONAS (si salen):**
```
People appear small in the distance or seen from behind, faces not visible.
```
**EXCLUSIONES (una sola línea al final):**
```
Avoid: text, letters, logos, flags, watermarks, distorted hands, extra limbs, cartoon look, 3D render look, oversaturated colors.
```

## 5. ElevenLabs (voz)
| Ajuste | Valor del canal |
|---|---|
| Modelo | **Eleven v3** para Shorts y relatos con emoción (Audio Tags). **Multilingual v2** para videos largos donde importa que la voz no cambie. Si aparece un modelo más nuevo en la lista, se prueba con un bloque antes de cambiar |
| Estabilidad (v3) | **Natural** por defecto; **Creative** solo para frases de gancho (más emoción, más riesgo de errores); **Robust** si cambia de voz o inventa sonidos |
| Similitud | 0,75–0,85 |
| Longitud por generación | Bloques de 1–3 párrafos (≈ 300–600 caracteres). Bloques largos derivan en tono y velocidad |

**Reglas de texto (la voz lee lo que ve):**
1. **Números y fechas en letras:** "mil novecientos cincuenta", "tres coma cinco millones", "diecisiete coma siete millones de kilómetros cuadrados". Nada de "1950", "3.5 M" ni "km²".
2. **Siglas** como se dicen: "la ONU", "el FMI" (o deletreadas con guiones si se leen letra por letra).
3. **Pausas con puntuación**, no con etiquetas: punto = pausa corta; "…" = suspenso; párrafo nuevo = pausa larga. v3 no acepta SSML `<break>`.
4. **Audio Tags con moderación**, máximo una por frase y en inglés entre corchetes: `[curious]`, `[excited]`, `[whispers]`, `[serious]`, `[pause]`, `[laughs]`. Si la voz suena plana con la etiqueta, bajar la estabilidad a Creative o Natural.
5. **Nombres difíciles** escritos como suenan: "Tenochtitlán (Te-noch-ti-tlán)" solo en la prueba; en el bloque final, la forma que salió bien.
6. Generar 2–3 tomas por bloque y elegir. Si una frase sale mal, se regenera **solo ese bloque**.

## 6. Higgsfield
Conectado desde esta sesión (puedo generar directo), pero el plan gratis tiene pocos créditos (9,85 al 2 dic 2026). Se usa solo para **probar un prompt** antes de gastarlo en Flow, o cuando George recargue. Mismas fórmulas que Nano Banana y Veo.

## 7. Revisión de calidad y arreglos
**Imagen, pasa solo si:** 1) no hay letras ni logos ni banderas; 2) manos, caras y cuerpos están bien o no se ven; 3) parece foto real (no render ni póster); 4) el lugar y la época son creíbles; 5) coincide con la ficha; 6) en RECUADRO se entiende a 480 px.

**Video, pasa solo si:** 1) el primer cuadro respeta la imagen; 2) nada se deforma, aparece ni desaparece; 3) un solo movimiento suave; 4) el horizonte no se dobla; 5) sin texto ni subtítulos; 6) sirve con 8 s o se puede recortar.

| Falla | Arreglo (un cambio por intento) |
|---|---|
| Letras, letreros o subtítulos | Añadir el bloque SIN TEXTO; quitar del prompt palabras como sign, store, newspaper, banner, screen; en video `no subtitles` |
| Caras raras o reconocibles | Bloque PERSONAS; o encuadre más abierto |
| Manos o dedos deformes | `hands out of frame` o cambiar a plano general |
| Se ve render 3D / póster | `candid documentary photograph, natural imperfections`; quitar "dramatic", "cinematic masterpiece" |
| Colores chillones | `muted, desaturated color grade` |
| Anacronismo (cables, autos, vidrio en 1519) | Nombrar los materiales de la época y añadir el objeto moderno a `Avoid:` |
| Clichés regionales | Describir la calle, la vegetación y las casas reales del lugar |
| Video que se deforma | Movimiento más lento, `static locked-off shot`, o clip de 4–6 s |
| La cámara hace otra cosa | Poner el movimiento como primera frase y borrar cualquier otro verbo de cámara |
| Antes/después que se deforma | Rehacer las dos imágenes con el mismo ángulo: generar la 2.ª **editando** la 1.ª ("keep the exact same camera…") |
| Estilo distinto entre tomas | Bloques idénticos + la toma aprobada como referencia de estilo |
| Voz que cambia de tono entre bloques | Misma voz, mismo modelo y estabilidad; bloques más cortos; Multilingual v2 |

## 8. Estrategia de créditos
1. Probar la toma héroe primero, en modelo rápido y 1 variante.
2. Cuando el prompt funciona, generar el resto con el mismo esqueleto.
3. Video solo de imágenes ya aprobadas (Frames to Video), nunca a ciegas.
4. Quality / 4K solo para la toma final de la miniatura o el gancho.
5. Registrar en la lista: prompt final que funcionó + modelo + intento en el que salió. Ese registro mejora los siguientes videos.

## 9. Entrega de prompts a George (formato)
Por cada toma:
```
TC03 · PRINCIPAL · Nano Banana Pro · 9:16 · ⭐ prioridad
QUÉ DEBE VERSE: …
PROMPT:
<bloque copiable, completo, con los bloques fijos ya dentro>
VIDEO (si aplica) · Veo 3.1 Fast · Frames to Video · 8 s · audio apagado:
<bloque copiable>
REVISAR: 2-3 riesgos concretos de esta toma
```
