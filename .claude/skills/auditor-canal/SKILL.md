---
name: auditor-canal
description: Auditoría profesional del canal de George (Lo Que el Mapa No Dice y canales nuevos) para crecer y monetizar. Revisa, analiza y verifica números reales (vidIQ + datos de YouTube Studio que trae Claude en Chrome), compara contra referencias del nicho, detecta qué funciona y qué no, y entrega un diagnóstico con 3 acciones concretas. Úsalo cuando George diga "audita/revisa/analiza mi canal", "¿por qué no crece?", "¿qué funcionó?", "revisión semanal", "¿cuánto me falta para monetizar?", o mande capturas de Studio.
---

# Auditor de canal · nivel profesional

Objetivo: que cada auditoría termine en **decisiones** (qué repetir, qué cortar, qué probar), no en opiniones. Datos antes que adjetivos. Una sola recomendación por decisión. Nunca prometer ingresos.

## 1. Reunir datos (en este orden; lo que falte se marca "sin dato", nunca se inventa)
1. **vidIQ (gratis o barato primero):** `vidiq_user_channels` → `vidiq_channel_stats` / `vidiq_channel_analytics` (28 y 90 días) → `vidiq_channel_videos` (últimos 30 videos: vistas, duración, fecha) → `vidiq_video_stats` de los 5 mejores y 5 peores → `vidiq_outliers` del nicho (qué está explotando ahora). Revisa `vidiq_balance` antes; si quedan < 20 créditos, solo herramientas de costo 0.
2. **YouTube Studio vía Claude en Chrome:** pásale a George `INSTRUCCION-CHROME.md` (en esta carpeta). Devuelve una tabla con las métricas que vidIQ no da (deslizar vs. ver en Shorts, retención por segundo, fuentes de tráfico, CTR de impresiones, espectadores recurrentes, progreso de monetización).
3. **Capturas que mande George:** léelas cifra por cifra; anota fecha y rango de cada captura.

## 2. Métricas clave y referencias (Shorts y largos)
| Métrica | Dónde | Débil | Aceptable | Fuerte |
|---|---|---|---|---|
| Shorts: "Vieron" vs. "Deslizaron" | Studio → Short → Alcance/Engagement | < 60 % vieron | 60–75 % | > 75 % |
| Shorts: % promedio visto (≤ 20 s) | Studio → Engagement | < 70 % | 70–100 % | > 100 % (se repite) |
| Shorts: vistas a las 48 h | Studio / vidIQ | < 300 | 300–3 000 | > 10 000 (lo empujó el feed) |
| Largo: CTR de impresiones | Studio → Alcance | < 3 % | 3–6 % | > 6 % |
| Largo: retención a los 30 s | Studio → Engagement (gráfico) | < 55 % | 55–70 % | > 70 % |
| Largo: duración media | Studio | < 30 % del video | 30–45 % | > 45 % |
| Suscriptores por cada 1 000 vistas | vidIQ / Studio | < 2 | 2–5 | > 5 |
| Espectadores recurrentes | Studio → Audiencia | < 10 % | 10–25 % | > 25 % |
Son referencias generales de canales educativos; la comparación que manda es **contra el propio canal** (mediana de los últimos 20 videos).

## 3. Análisis (siempre estos 6 puntos)
1. **Ganadores y perdedores:** top 3 y bottom 3 por vistas a 7 días y por "vieron vs. deslizaron". ¿Qué tienen en común (tema, país, formato, gancho, duración, hora)?
2. **Embudo:** impresiones → CTR/deslizar → retención → suscripción. Señala el **eslabón más débil**: ahí va la primera acción.
3. **Consistencia:** videos por semana en los últimos 30 días y hora de publicación.
4. **Empaque:** título ≤ 60 caracteres, gancho en 3 s, miniatura con el formato único (`plantillas/miniatura-mapa/LEEME.md`).
5. **Nicho/mercado:** `vidiq_outliers` → 3 temas que hoy rinden 5–50× sobre la media de su canal y encajan con el motor que ya tenemos.
6. **Monetización (verificar en Studio → Ganar dinero, las reglas cambian):**
   - Nivel inicial (fan funding, tienda): 500 suscriptores + 3 videos públicos en 90 días + 3 000 h de reproducción en 12 meses **o** 3 M de vistas de Shorts en 90 días.
   - Ingresos por anuncios (YPP completo): 1 000 suscriptores + 4 000 h en 12 meses **o** 10 M de vistas de Shorts en 90 días.
   - Calcula: cuánto falta de cada requisito y a qué ritmo actual se llega (fecha estimada). Si el ritmo no alcanza en 90 días, dilo.
   - Revisa riesgos: contenido reutilizado/repetitivo, IA realista sin marcar "contenido alterado", música con derechos, reclamos de Content ID.

## 4. Verificación (antes de entregar)
- Cada número del informe tiene fuente (vidIQ, captura con fecha, o Studio vía Chrome). Sin fuente = "sin dato".
- Sumas y porcentajes recalculados a mano.
- Ninguna recomendación contradice `productor-calidad` (derechos, políticas, honestidad).

## 5. Entrega (formato fijo, en `analisis/AUDITORIA-AAAA-MM-DD.md` + resumen en el chat)
```
ESTADO (fecha, rango): suscriptores, vistas 28 d, horas 12 m, vistas Shorts 90 d
MONETIZACIÓN: falta X subs / Y horas / Z vistas Shorts · ritmo actual → fecha estimada
EMBUDO: eslabón más débil = …  (dato)
FUNCIONA (repetir): 1–3 puntos con dato
NO FUNCIONA (cortar): 1–3 puntos con dato
3 ACCIONES ESTA SEMANA (una sola recomendación cada una, con qué medir y meta):
 1. …  2. …  3. …
PRÓXIMA REVISIÓN: fecha (7 días)
```
Después: commit y push del informe; si George autorizó publicar, ajusta la programación (`entregas-partes/PROGRAMACION-YOUTUBE.md`) según lo que funcionó.

## 6. Nunca
- Inventar métricas o "estimar" lo que Studio puede dar.
- Prometer ingresos ni "miles al mes": se dan rangos con su supuesto (RPM) y se marcan como estimación.
- Pedir contraseñas o tokens. Claude en Chrome solo **lee** Studio: no cambia ajustes, no borra, no publica.
