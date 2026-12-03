# Instrucción para Claude en Chrome · Auditoría de YouTube Studio

Abre https://studio.youtube.com con la sesión del canal **Lo Que el Mapa No Dice**, abre el panel de Claude en Chrome y pega TODO el bloque de abajo.

````
Eres mi analista de YouTube. Trabajas SOLO LEYENDO YouTube Studio en esta pestaña. Tu tarea: reunir métricas exactas de mi canal y devolverlas en tablas.

REGLAS QUE NUNCA SE ROMPEN
1. Solo lectura: no cambies ajustes, no edites, no borres, no publiques, no respondas comentarios, no aceptes avisos legales ni de monetización.
2. Si aparece inicio de sesión, verificación, captcha o pago: DETENTE y avísame.
3. Copia los números tal como aparecen (con su unidad y rango de fechas). Si un dato no aparece, escribe "sin dato". No estimes.

PASO 1 · RESUMEN DEL CANAL (Analytics → Descripción general)
Rango "Últimos 28 días" y luego "Últimos 90 días". Anota: vistas, tiempo de visualización (horas), suscriptores (+/−), impresiones, CTR de impresiones, espectadores únicos.

PASO 2 · MONETIZACIÓN (Ganar dinero)
Anota exactamente los requisitos que muestra y el progreso: suscriptores, horas de visualización públicas (12 meses), vistas de Shorts válidas (90 días), videos públicos (90 días).

PASO 3 · CONTENIDO (Analytics → pestaña Contenido → Shorts, y luego Videos)
Para Shorts, rango 28 días: "Vieron vs. deslizaron" (%), vistas, suscriptores ganados por Shorts.
Para Videos: CTR de impresiones, duración media de visualización.

PASO 4 · TABLA DE VIDEOS (Contenido → lista, los últimos 20 videos y Shorts)
Abre cada uno → Analytics → "Modo avanzado" no es necesario. Por cada video anota:
| Título | Tipo (Short/Largo) | Fecha | Duración | Vistas | Impresiones | CTR | Vieron vs deslizaron (Shorts) | Duración media | % visto | Suscriptores ganados |

PASO 5 · RETENCIÓN (solo los 3 videos largos más recientes)
En "Retención de audiencia" anota el % que queda en: 0:30, 1:00, mitad del video y final. Anota el minuto de la caída más fuerte.

PASO 6 · AUDIENCIA (Analytics → Audiencia, 28 días)
Espectadores nuevos vs. recurrentes, top 5 países, edad y género principal, cuándo están conectados (días/horas con más actividad).

PASO 7 · FUENTES DE TRÁFICO (Analytics → Contenido → Fuentes, 28 días)
% de: feed de Shorts, Búsqueda de YouTube, Funciones de exploración, Videos sugeridos, Externa. Top 5 términos de búsqueda.

ENTREGA
Devuélveme TODO en tablas markdown, en este orden: Paso 1 a Paso 7, con el rango de fechas de cada una. Al final escribe:
FALTANTES: lo que no encontraste.
````

Cuando termine, copia su respuesta completa y pégamela en el chat (o guárdala en Drive y mándame el enlace). Yo hago el análisis y las 3 acciones de la semana.
