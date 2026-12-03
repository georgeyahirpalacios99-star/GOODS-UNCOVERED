# Canal de océano (formato tipo Depth Theory, con identidad propia)

## Concepto
- **Idioma:** inglés (paga varias veces más por vista que el español). Después, la misma edición doblada al español en un segundo canal.
- **Nombre propuesto:** **Abyss Report** (ES: *Reporte Abismo*). No se parece a "Depth Theory" y dice de qué va.
- **Formato:** documental de 10–14 min sobre UN animal marino peligroso o extraño, contado como un expediente: qué es, cómo caza, por qué es peligroso y qué pasaría si te lo encontraras.
- **Lo que lo hace propio (y difícil de copiar):**
  1. **Medidor de profundidad** fijo en pantalla, que baja mientras el video avanza hacia aguas más hondas.
  2. **Comparaciones de tamaño en 3D** con un humano, un autobús y un buzo (nuestro motor de escala 3D).
  3. **Mapas animados** de dónde vive y hasta dónde llega (nuestro motor de mapas).
  4. **Ficha de peligro** en cada capítulo: tamaño, velocidad, mordida, profundidad, encuentros registrados.
- **Títulos:** no usamos su fórmula exacta ("Why You'd Never Want To Meet A…"). Patrones propios:
  - "The [Animal]: [dato imposible]"
  - "What Happens If You Meet A [Animal] At [X] Meters"
  - "The Shark That [hecho sorprendente]"
- **Reglas:** datos con fuente (NOAA, Smithsonian, FAO, estudios); tensión sin sangre ni ataques gráficos a personas; "Contenido alterado: Sí" porque las escenas son de IA.

## Cómo se produce cada video
| Parte | Quién | Tiempo |
|---|---|---|
| Investigación, guion en inglés (~1 800–2 200 palabras), capítulos | Claude | — |
| Lista de tomas y prompts de Flow (≈60–80 imágenes + 8–12 clips) | Claude | — |
| Generar imágenes y clips en Flow | George | ≈1–1,5 h |
| Voz del narrador en ElevenLabs (bloques) | George | ≈15 min |
| Montaje: movimiento de cámara sobre cada imagen, medidor de profundidad, mapas, comparaciones 3D, fichas, sonido de océano, música | Claude | — |
| Miniatura, título, descripción, capítulos | Claude | — |

**Créditos de Flow:** usar **Nano Banana 2** para la mayoría de las imágenes y **Pro** solo para las tomas héroe y la miniatura. Cada imagen se usa 6–10 s con movimiento, así que no hacen falta cientos.

## Episodio 1 · "The Shark That Swims Into Rivers" (tiburón toro)
**Por qué este primero:** es un dato que sorprende, el canal modelo todavía no lo ha hecho y conecta con mapas (ríos de América).

| Cap. | Contenido | Dato con fuente |
|---|---|---|
| 0 · Gancho | Un río de agua dulce, lejos del mar… y una aleta | Se han registrado tiburones toro en Iquitos, Perú, a unos 4 000 km del mar por el Amazonas |
| 1 · El expediente | Tamaño, peso, dónde vive | Hembras de hasta ~3,5 m; aguas cálidas costeras de todo el mundo (FAO) |
| 2 · El truco del agua dulce | Riñones y glándula rectal que controlan la sal | Es de los pocos tiburones que viven en agua dulce y salada (Smithsonian SERC) |
| 3 · Hasta dónde llegan | Mapa: Amazonas, Misisipi, Lago de Nicaragua | Misisipi: registro en Alton, Illinois (1937), ~1 800 km río arriba |
| 4 · La mordida | Comparación de mordida con el tiburón blanco | Mayor fuerza de mordida por peso de 13 especies comparadas (Habegger et al., 2012; cálculo teórico) |
| 5 · Por qué es peligroso | Aguas turbias, costas pobladas, poca visibilidad | Uno de los tiburones con más incidentes registrados junto al blanco y el tigre (Florida Museum, ISAF) |
| 6 · Qué hacer si lo ves | Consejos reales de seguridad | Evitar aguas turbias, desembocaduras y nadar al amanecer/anochecer (ISAF) |
| 7 · Cierre | Pregunta para comentar | — |

---

## Lote 1 de Flow: muestra de 60 s (gancho + capítulos 0–1)
Con este lote armo una **muestra de 1 minuto** con narración, medidor de profundidad, mapa del Amazonas y comparación de tamaño, para que veas cómo quedaría antes de producir el episodio completo.

**Configuración:** Nano Banana Pro (las de este lote) · **16:9** · 2 variantes · Veo 3.1 Fast · Frames to Video · 8 s · audio apagado. Nombres: `S01.jpg`, `S02.jpg`… `V01.mp4`… Carpeta de Drive: `ABYSS-001`.

**BLOQUE ESTILO** (idéntico en todas):
```
Photorealistic wildlife documentary still in the style of a high-end nature film, shot underwater on a full-frame cinema camera with natural light, realistic water particles and light rays, accurate anatomy, muted blue-green color grade, subtle film grain.
```
**EXCLUSIONES** (al final de todas):
```
Avoid: text, letters, logos, watermarks, blood, gore, people being attacked, cartoon look, extra fins, distorted anatomy.
```

**S01 · Río de agua dulce, gancho** ⭐
```
Create a 16:9 wide photograph of a calm brown jungle river in the Amazon at golden hour, seen from water level, with dense green rainforest on both banks, a small wooden fishing canoe tied to the shore, and a single grey shark dorsal fin breaking the surface in the middle of the river. Photorealistic wildlife documentary still in the style of a high-end nature film, shot on a full-frame cinema camera with natural light, realistic water, muted blue-green color grade, subtle film grain. Avoid: text, letters, logos, watermarks, blood, gore, people being attacked, cartoon look, extra fins, distorted anatomy.
```

**S02 · Tiburón toro bajo el agua turbia** ⭐
```
Create a 16:9 underwater photograph of an adult bull shark swimming toward the camera through murky green-brown river water, its thick stout body, short blunt rounded snout and small eyes clearly visible, light rays fading into the haze. Photorealistic wildlife documentary still in the style of a high-end nature film, shot underwater on a full-frame cinema camera with natural light, realistic water particles and light rays, accurate anatomy, muted blue-green color grade, subtle film grain. Avoid: text, letters, logos, watermarks, blood, gore, people being attacked, cartoon look, extra fins, distorted anatomy.
```

**S03 · Perfil para ficha técnica**
```
Create a 16:9 underwater photograph of a bull shark in clear blue coastal water seen in full side profile from head to tail, centered with empty water around it, showing its grey back, white belly, blunt snout and tall first dorsal fin. Photorealistic wildlife documentary still in the style of a high-end nature film, shot underwater on a full-frame cinema camera with natural light, realistic water particles and light rays, accurate anatomy, muted blue-green color grade, subtle film grain. Avoid: text, letters, logos, watermarks, blood, gore, people being attacked, cartoon look, extra fins, distorted anatomy.
```

**S04 · Ciudad junto al río (Iquitos, contexto)**
```
Create a 16:9 aerial photograph of a riverside city in the Amazon rainforest at sunset, with low colorful houses and stilt homes along a wide brown river, wooden boats docked at the shore, and endless green jungle to the horizon. Shot as a documentary aerial photograph on a full-frame camera, natural light, realistic, muted teal-and-amber grade, subtle film grain. All signs and boats are plain and unmarked. Avoid: text, letters, logos, watermarks, cartoon look.
```

**S05 · Desembocadura (agua dulce contra salada)**
```
Create a 16:9 aerial photograph of a large river mouth meeting the ocean, with a sharp visible line where the brown freshwater meets the deep blue sea, waves breaking along the line and a mangrove coast on one side. Shot as a documentary aerial photograph on a full-frame camera, natural light, realistic, muted teal-and-amber grade, subtle film grain. Avoid: text, letters, logos, watermarks, cartoon look.
```

**S06 · Ojo y hocico (detalle)**
```
Create a 16:9 extreme close-up underwater photograph of a bull shark's head, showing its small round dark eye, rough grey skin texture and blunt snout, with murky green water behind. Photorealistic wildlife documentary still in the style of a high-end nature film, shot underwater on a full-frame cinema camera with natural light, realistic water particles and light rays, accurate anatomy, muted blue-green color grade, subtle film grain. Avoid: text, letters, logos, watermarks, blood, gore, people being attacked, cartoon look, extra fins, distorted anatomy.
```

**S07 · Bañistas en agua turbia (riesgo, sin ataque)**
```
Create a 16:9 photograph of a murky brown river beach at dusk with a few people wading knee-deep far in the distance, seen from behind, calm water, a warning mood with dim light. Shot as a candid documentary photograph on a full-frame camera, natural light, realistic, muted teal-and-amber grade, subtle film grain. People are small, seen from behind, faces not visible. Avoid: text, letters, logos, watermarks, sharks attacking, blood, cartoon look.
```

**S08 · Miniatura base (héroe)** ⭐
```
Create a 16:9 split-level photograph, half above and half below the water line of a brown jungle river: above, green rainforest and a small wooden canoe under a stormy sky; below, a large bull shark swimming close beneath the canoe in murky green water, light rays from the surface. Photorealistic wildlife documentary still in the style of a high-end nature film, shot on a full-frame cinema camera with natural light, realistic water particles and light rays, accurate anatomy, muted blue-green color grade, subtle film grain. Avoid: text, letters, logos, watermarks, blood, gore, people being attacked, cartoon look, extra fins, distorted anatomy.
```

**V01 · Aleta en el río** (desde S01)
```
Slow push-in toward the dorsal fin as it glides slowly across the calm river, small ripples spreading behind it; the canoe rocks gently. Photorealistic documentary footage, natural motion with real-world physics, stable and smooth camera, muted blue-green grade, subtle film grain. No subtitles, no on-screen text.
```
**V02 · Se acerca a la cámara** (desde S02)
```
Static locked-off underwater shot. The bull shark swims slowly toward the camera and turns away at the last moment, tail sweeping; particles drift in the murky water. Photorealistic documentary footage, natural motion with real-world physics, accurate anatomy, muted blue-green grade, subtle film grain. No subtitles, no on-screen text.
```
**V03 · Bajo la canoa** (desde S08)
```
Very slow lateral tracking shot along the water line. Below the surface the shark glides slowly beneath the canoe; above, the canoe rocks gently and rain begins to fall. Photorealistic documentary footage, natural motion with real-world physics, accurate anatomy, muted blue-green grade, subtle film grain. No subtitles, no on-screen text.
```

**Revisar en cada una:** anatomía del tiburón toro (hocico corto y redondo, cuerpo grueso, sin aletas de más); nada de sangre; sin letras ni logos; en S08 el tiburón debe verse grande pero sin atacar.
