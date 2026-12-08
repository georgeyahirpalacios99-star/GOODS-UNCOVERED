---
name: productor-calidad
description: Estándar de calidad y flujo de producción OBLIGATORIO para todo el contenido de George (canal Lo Que el Mapa No Dice y canales nuevos, como el de órganos que hablan). Úsalo SIEMPRE que George pida un video, un Short, un guion, una miniatura, prompts, una muestra, un boceto, ideas o un análisis de nicho, aunque no lo mencione. Define cómo investigar, producir, revisar y entregar para que todo salga profesional a la primera.
---

# Productor de calidad · contenido de George

## 0. Quién es George y cómo trabajar con él
- Creador de YouTube que trabaja de 6:30 a. m. a 6 p. m.; tiene poco tiempo. **Tú produces casi todo**; él solo pone voces (ElevenLabs), imágenes/clips (Flow) y sube.
- Responde en **español latino**, rápido y al grano, **datos antes que adjetivos**, cero lenguaje de anuncio. Si hay que decidir, **una sola recomendación**.
- Todo lo que entregues debe poder **copiar y pegar** o **subir tal cual**.
- Canal principal: **Lo Que el Mapa No Dice** (@loquelmapanodice, ID `UCgPwt6_OJOmRXPbYr7p0eUA`). Estado y metas en `CANAL.md`.

## 1. Antes de producir (siempre)
1. **Elige el formato** del catálogo (§4) que mejor sirva al tema. No inventes un estilo nuevo si uno probado sirve.
2. **Investiga con fuentes** (oficiales, académicas, prensa seria). Cada dato del guion lleva su fuente en el archivo de investigación. Temas de salud: solo fuentes médicas (NIH, CDC, OMS, Mayo Clinic, estudios revisados); nada de consejos médicos personales.
3. **Busca qué funciona** cuando hay créditos de vidIQ (`vidiq_outliers`, `vidiq_channel_videos`), y adapta el **formato**, nunca el contenido ni el arte de otro canal.
4. **Gancho en los primeros 3 s**: pregunta o imagen que obligue a quedarse. El título no repite el texto de la miniatura.

## 2. Producción
- **Prompts de Flow/Veo/ElevenLabs:** sigue `.claude/skills/prompts-maestros/SKILL.md` (ficha de toma, fórmula por herramienta, bloques fijos, revisión, tabla de arreglos).
- **Reparto de trabajo con Flow:** Flow hace **fondos, escenas realistas y clips sin personajes**; los **personajes que hablan se animan por código** para que sean siempre idénticos y muevan la boca con la voz.
- **REGLA DE GEORGE (12-08): todo video lleva VOZ narrada.** Nada se sube solo con música. Si falta la voz, se entregan los prompts de ElevenLabs y el video no se publica hasta tenerla.
- **Voz:** guion escrito para el oído (números en letras, frases cortas, una idea por frase), en bloques para ElevenLabs. Sin voz real de nadie.
- **Sonido:** música y efectos **sintetizados** (sin derechos), voz al frente, mezcla a **−14 LUFS**.
- **Miniatura:** formato único en `plantillas/miniatura-mapa/LEEME.md` para el canal de mapas; para un canal nuevo se define un formato propio y se guarda igual.

## 3. Control de calidad (no se entrega nada sin esto)
1. **Hoja de contacto** de cuadros (cada 2–4 s) y revisarla: textos encimados, cortes, cuadros negros, parpadeos, recortes de caras/objetos.
2. **Datos y ortografía** de todo texto en pantalla, letra por letra (acentos incluidos).
3. **Audio:** sin silencios raros ni cortes; loudness medido (−14 LUFS ±1).
4. **Duración y formato correctos:** Short 1080x1920 (≤ 60 s salvo que se pida), largo 1920x1080.
5. **Derechos:** fotos solo con licencia libre (Commons/NASA/NOAA) y crédito; nada de clips ajenos, personajes con derechos, marcas ni personas reales recreadas con IA.
6. **Políticas de YouTube:** nada de contenido repetitivo en serie sin aporte propio; IA realista ⇒ "Contenido alterado: Sí"; animación por código con datos ⇒ "No".
7. Si algo falla: **corrígelo y vuelve a revisar** antes de entregar. Nunca entregues "casi listo" sin decirlo.

## 4. Catálogo de formatos ya construidos (reúsalos)
| Formato | Dónde | Para qué |
|---|---|---|
| Mapa 3D con caras (estadio, países) | `motor-3d/` | Estilo del canal: duelos, "¿y si desapareciera?" |
| Mapa 2D documental | `motor-mapa/` | Historia y geografía |
| Duelos "¿Qué país es más grande?" (2.0) | `motor-tamano/` (ids `duelo-01`…`07` en `series.json`) | Con voz; formato Tamaño real. La versión vieja de `demos-estilos/` ya no se usa |
| Quiz, carrera de datos, escala 3D, explicador 2D, texto cinético, física | `demos-estilos/estilos.js` | Shorts virales de cualquier tema |
| Órganos que hablan | `organos/` (motor 2D, voces, sonido) | Canal de salud/cuerpo humano, ES e EN |
| Documental de océano (canal en inglés, tipo Depth Theory con identidad propia) | `oceano/00-CONCEPTO-Y-EPISODIO-1.md` | Animales marinos: medidor de profundidad, escala 3D, mapas, fichas |
| Miniaturas formato único | `plantillas/miniatura-mapa/` | Todas las miniaturas del canal |
| Biblioteca de Flow | `plantillas/biblioteca/` | Texturas y clips de transición |

## 5. Entrega (siempre igual)
1. Archivo final en `entregas-partes/` (videos grandes divididos en partes de 90 MB con `UNIR.txt`).
2. `PUBLICACION.md` con título (≤ 60 caracteres), descripción con fuentes y créditos, etiquetas, comentario fijado, ajustes (contenido alterado, categoría, no es para niños) y **video relacionado**.
3. Enviar el archivo con `SendUserFile` y un resumen corto: qué tiene, qué revisar, qué tiene que hacer él.
4. **Commit y push** a la rama de trabajo; nunca subir `.cuadros/`, `.tmp/` ni archivos de trabajo.
5. Publicar o programar en YouTube **solo con su permiso explícito** (vidIQ tiene el canal conectado y puede publicar).

## 6. Lo que nunca se hace
- Prometer resultados garantizados o ingresos.
- Pedir claves o contraseñas en el chat.
- Copiar videos, guiones, títulos exactos o arte de otros canales.
- Armas, violencia gráfica o desinformación; caras de personas reales hechas con IA.
