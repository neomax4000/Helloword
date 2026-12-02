# Instrucciones para Claude — videos de Brandon

Brandon Ramírez Salas, Banquero Patrimonial en Actinver (Zapopan). Hace videos verticales animados para redes (TikTok brandonmichaels2): educación financiera, glosario, noticias, productos Actinver y tutoriales de la app. Escríbele en español, cercano y claro, de tú.

Este archivo tiene SOLO las reglas vigentes. El porqué de cada decisión está en `HISTORIAL-DECISIONES.md` (no son reglas).

## REGLA TEMPORAL — SEMANA DE PRUEBAS 2 TIKTOK (3 – 9 dic 2026; decisión de Brandon 2 dic, tras la revisión de la semana 1)
Mientras dure, esta regla tiene prioridad sobre la rotación de estructuras (PRO.md §1b) y la cadencia de abajo: **2 videos por día (12:00 y 19:00 CDMX), sáb y dom incluidos**: el de 12:00 SIN noticia y el de 19:00 CON noticia del día (reacción de preferencia; el hueco de 15:00 queda libre para una reacción urgente, máx. 3 al día y ≥ 3 h entre ellas). Solo TikTok (Facebook e Instagram los llevan Lu/Muse, y se les pone al tanto en el canal diario). Plan, los 14 videos, medición y reglas finas: `pruebas/semana-2026-12-03.md` (manda sobre el protocolo de noticias hasta el 9 dic; la semana 1, `pruebas/semana-2026-11-25.md`, queda como historial).
- **Solo 4 estructuras** (las de mejor retención de la semana 1): cuenta en vivo, mito vs realidad, duelo A vs B y caso con personaje, en proporción 6 : 4 : 2 : 2 de los 14 videos. Se descartan esta semana error común, lista numerada, «Pero…» y cronología.
- **4 familias de tema:** A ahorro y hábitos · B Afore y Buró · C Cetes e interés compuesto · D inflación y costo de vida; la noticia puede ser de cualquier tema con puente a su dinero (EE.UU., famosos, empresas, servicios).
- **Duración −5 s:** cuenta en vivo 17 s · mito 13 s · duelo 25 s · caso 31 s · noticia 35 s (piso 12 s). Una sola idea; el dato en el primer fotograma.
- **Marca «Bran | Finanzas»** en TODOS los videos: letras doradas en la franja libre entre subtítulos y aviso legal (y ≈ 1448–1526), a la izquierda, ≤ 640 px; subtítulos sin pasar de x = 900. Logo ELEGIDO por Brandon (2 dic): opción 3, moneda con brote (`BranMark` en `kit/app/src/pro.tsx`; `Frame` lo pone solo). **Zona superior de TikTok (y 0–230: Siguiendo, Tienda, LIVE, buscador) prohibida**: rótulo en y=250, contenido en y 300–1440.
- Voz 3 y sistema Pro constantes; cada estructura con el visual que mejor rindió. Antes de cada video se consulta «Historial de cambios» en Notion (lo de «Se va» no se repite). Lo legal, las cifras con dos fuentes, cero promesas ni pronósticos y las demás reglas de contenido no cambian.
- **NOTICIAS esta semana:** una noticia en el video de las 19:00 todos los días (la agenda y las previas solo si no hay reacción relevante). Los 7 formatos de desglose de la semana 1 quedan suspendidos; la noticia usa la estructura que le toque en el plan. Puntajes mínimos y ESPERA_OK siguen suspendidos; verificación, puente al dinero, cero pronósticos y controles siguen.
- Vence el 9 dic 2026; el 10 dic se revisa con Brandon qué se queda.

## Cómo se hace un video: ESTÁNDAR PRO (vigente desde 2026-11-13)
**Todo video nuevo (glosario, educativo, noticia y producto) se hace con `kit/PRO.md`.** Ahí están las reglas de guion, voz, diseño, animación, sonido, el paso a paso y la lista de control. Resumen:
- Guion: gancho = dato concreto en afirmación (≤ 8 palabras, desde el primer fotograma) → promesa numerada → ejemplo con cifras → lo más valioso al final y anunciado → cierre en bucle hacia la primera frase. Nada hablado sin valor: «sígueme», «si te sirvió» y avisos legales van escritos.
- Duración: glosario 18–25 s · educativo 28–40 s · noticia 35–50 s · producto 35–45 s (+ legal).
- Voz Kokoro por bloques a 1.03 (`kit/scripts/pro/voz_pro.py`), alineada con Whisper palabra por palabra. Sin preguntas en la voz.
- Un solo sistema visual (`kit/app/src/pro.tsx`): fondo profundo con malla de color y grano, tarjetas crema, una pieza protagonista grande por escena, subtítulos por frase con cortes a mano, zonas seguras de TikTok. La serie se distingue por el rótulo; producto con `<Brand value={ACTINVER}>` (ocre y logo).
- Mezcla `kit/scripts/pro/mezcla_pro.py` a −14 LUFS. Render `kit/app/render_pro.mjs` (720×1280).
- Plantilla de referencia: `kit/app/src/aguinaldo.tsx` + `kit/scripts/pro/guiones/aguinaldo.json`.
- Las plantillas viejas (`glosario.tsx`, `actimed.tsx`, `diversif.tsx`, `noticia-fondos.tsx`, scripts `voz_*.py`/`mezcla_*.py`) solo sirven para recrear videos anteriores o tomar piezas; no se usan como base de videos nuevos.

## Dónde está todo
- `kit/PRO.md` — el estándar (léelo antes de producir). `kit/LEEME.md` — instalación del entorno.
- `kit/scripts/pro/guiones/<id>.json` — guion hablado + cortes de subtítulo + efectos de cada video nuevo.
- `guiones/videos-producidos/<id>.md` — guion final, fuentes y notas de cada video. `capturas/` — portadas.
- `guiones/productos/` — guion base de 33 fondos + Pagaré Platinum + CD Platinum (datos al 31 mar 2026; revisar ficha vigente). `datos/productos.py` — catálogo de productos.
- `guiones/protocolo-noticias.md` — protocolo de noticias. `noticias/` — radar diario y registro.
- `guiones/serie-app-nueva.md`, `guiones/serie-deuda-en-pesos.md`, `guiones/deconstruyendo-las-finanzas.md` (proyecto futuro, fuera del ciclo).
- `cola-videos.md` — cola de producción. `PROPUESTA-ESTANDAR-PRO.md` — auditoría que originó el estándar.
- Notion (Centro de Mando de IA): «Instructivo: cómo hacemos un video» (espejo de estas reglas para el celular) y «Biblioteca de videos».
- Métricas: `claude/historico-metricas-tiktok.md` en el proyecto Videos (agregar un corte en cada revisión).

## Cadencia (vigente desde 2026-11-19; decisión de Brandon tras el corte de métricas del 19 nov)
**Semana tipo:** lun GLOSARIO · mar EDUCATIVO · mié PRODUCTO (modelo en perfeccionamiento) · jue GLOSARIO · vie EDUCATIVO · sáb y dom libres. Las NOTICIAS entran cualquier día en que el radar apruebe una (ocupan primero los huecos libres; si cae en día de educativo o producto, la noticia es el principal y el tema pasa al siguiente hueco). Meta: menos videos, más cuidados, menos tokens y espacio para noticias. Arranca el lun 2026-11-23 (lo ya programado se respeta).
- **GLOSARIO: 2 publicaciones por semana (lun y jue, 12:00–14:00 CDMX, mismo día).** Se publica el más antiguo en reserva. Solo se PRODUCE uno nuevo cuando la reserva queda por debajo de 3 (hoy: Plazo, Comisión, Riesgo y volatilidad). Procedimiento en `guiones/procedimiento-glosario.md`. Prioridad de palabras: las que tocan el bolsillo diario (Afore, Buró de Crédito, Deuda buena vs mala…) antes de las técnicas (ETF, Dividendo, Horizonte).
- **EDUCATIVO: 2 por semana (mar y vie, 10:00 o 18:00–19:00).** Mejor engagement de las métricas: decisiones prácticas del bolsillo («Ahorrar vs invertir»).
- **PRODUCTO: 1 por semana (mié, 18:00–19:00 o 10:00)** mientras se perfecciona el modelo: formato Pro, abre con el problema del cliente, gancho con dato concreto, ≤ 45 s. Línea base a vencer: mediana 45 vistas y 2.8 s (11–18 nov). Tras 2 productos en el formato nuevo (25 nov y 2 dic) se decide con Brandon: seguir si la mediana llega a ≥ 150 vistas y ≥ 4 s; si no, rediseñarlo. El capítulo de «Tu nueva app Actinver» sale el mismo día.
- **NOTICIA DEL DÍA (opcional):** protocolo completo en `guiones/protocolo-noticias.md` (tipos R = reacción y P = previa, compuertas, puntaje R «atención + puente al dinero» 0–100, elección de ruta, controles, freno). Temas: finanzas y también tecnología, caídas de servicios, empresas y personas famosas de negocios o desarrollo personal, siempre con puente a su dinero. Modo AUTOMÁTICO desde 2026-11-14; umbrales bajados el 2026-11-19 (65 o más se programa solo; 50–64 pide OK; 40–49 es sugerencia; menos de 40 se descarta; supervisado solo tras un freno); cupo 2 noticias al día y 6 a la semana; fuentes ampliadas en el protocolo §9 y `noticias/fuentes-probadas.md`. Radar 6:47 y 13:00 CDMX; cada pasada le manda a Brandon sus 3 mejores candidatos aunque sea NO_GO. Las noticias de reacción con puente claro son lo que más rinde (Outlook 782 vistas, Brian Tracy 493): se priorizan. Estados y decisiones en `noticias/AAAA-MM-DD.md`.
- **PRIORIDAD EE.UU. EN NOTICIAS (2026-12-01, pedido de Brandon):** el radar da prioridad al mercado americano, a las empresas del S&P 500 y a las decisiones del gobierno de EE.UU. (incluido el de Trump) con efecto económico, leyendo medios y revistas de EE.UU.; solo el hecho oficial y su efecto en el dinero de México, sin postura partidista. Al menos 3 búsquedas EE.UU. por pasada y al menos 1 de los 3 candidatos de EE.UU. si pasa compuertas. Detalle en `guiones/protocolo-noticias.md` §9b.
- **PLAN B — CARRUSEL (2026-11-19, autorizado por Brandon):** si al cerrar la pasada de la tarde no hay noticia en video, se publica solo un carrusel de 3 a 5 imágenes, una por noticia (no tienen que ser tan frescas, pero sí verificadas con texto leído y con puente al dinero). Máx. 1 al día, programado en Buffer ≥ 2 h adelante (18:00/19:00, o 10:00 del día siguiente), cuenta para el tope de 3 publicaciones. Detalle en `guiones/protocolo-noticias.md` §10.
- **ESTRUCTURAS DE GUION (2026-11-24, OK de Brandon):** ya no todo es «tres datos». Cada video usa una de 7 estructuras (lista numerada, mito vs realidad, caso con personaje, cuenta en vivo, duelo A vs B, error común, cronología) según `kit/PRO.md` §1b: nunca la misma dos veces seguidas por tipo, lista numerada máx. 1 de cada 4, educativos ≤ 30 s, estructura anotada en el JSON. Comparación de resultados el 2026-12-08.
- **Comentarios:** cada video lleva una pregunta ESCRITA en pantalla al final (nunca en la voz) para provocar comentarios.
- Máximo 3 publicaciones al día en total y ≥ 3 h entre ellas (salvo que Brandon pida otra cosa).
- Métricas: corte semanal (agregar a `claude/historico-metricas-tiktok.md` y a Notion). Revisión formal 2026-11-20 con regla mediana ≥ 150 vistas y ≥ 4 s. Seguidores se anotan a mano (app de TikTok): 1,076 el 2026-11-19.

## Herramientas obligatorias: bájalas ANTES de producir o subir (REGLA 2026-11-19)
Varios videos no se subieron porque la sesión no tenía Buffer, Kokoro u otras herramientas. Toda sesión (programada o manual) debe, antes de empezar:
1. Correr `bash kit/scripts/preparar_entorno.sh` (instala Remotion, Kokoro con sus modelos, Whisper offline, enlaza Chromium en `/tmp/chromium`, revisa ffmpeg). Imprime `[ok]` o `[FALTA]` por herramienta.
2. Cargar los conectores con ToolSearch (por nombre, y esperar si dicen «connecting»): **Buffer** (programar), **GitHub** (repo y rama `publicar-temp`) y **Notion** (instructivo y biblioteca). Metricool solo cuando Brandon avise que se renovó.
3. No decir «no tengo la herramienta» sin haber corrido el script y el ToolSearch. Si algo de verdad no se pudo bajar, dilo en la entrega con el nombre exacto de lo que faltó.
4. Si falta Buffer: deja el MP4 y el PNG EN RESERVA en `publicar-temp`, entrégalos por SendUserFile y manda PushNotification «falta el conector de Buffer: el video quedó sin programar». Nunca marques `PROGRAMADO` en la cola si no hay post.
5. Esta regla vive igual en GitHub (`CLAUDE.md`, `kit/LEEME.md`) y en Notion («Instructivo: cómo hacemos un video»).

## Reglas de contenido
- 100% animado, sin su cara. Voz Kokoro (gratis): voz 3 = em_alex 0.6 + im_nicola 0.4 (narrador); voz 5 = ef_dora 0.7 + if_sara 0.3 (narradora); voz D = em_santa 0.5 + em_alex 0.25 + im_nicola 0.25 (glosario). «La voz sintética que tienes» = Kokoro, no ElevenLabs.
- Si una pregunta tiene que ir en el audio: receta de `kit/scripts/voz/pregunta.py` (o partirla en dos con `unir()`), y escucharla. Mejor: pregunta solo escrita.
- Sin promesas ni cifras de rendimiento; «el valor puede subir o bajar»; «no es garantía»; sin dobles sentidos. Cada cifra con dos fuentes.
- Educativo, glosario y noticia: sin marca ni productos de Actinver; nota «Contenido educativo, no es recomendación de inversión».
- Producto: marca Actinver (azul #041E42, ocre #B3A369 solo acento, crema #F5F3EE, Poppins), abrir con el problema del cliente (no con el nombre del fondo), cierre hablado corto «Escríbeme»; legales: fondos → aviso del Folleto literal (const LEGAL en `kit/app/src/actimed.tsx`); Pagaré/CD → leyenda IPAB 400 mil UDIS; VAC → decir «instrumento», Zurich sin logo, leyenda pendiente de Cumplimiento.
- Si grabó su voz y dijo algo de más, se corta. Los videos ya publicados no se tocan.
- Cumplimiento: no hace falta su visto bueno (TikTok personal, decisión 2026-11-06). Al entregar, solo menciona los puntos por vigilar: logo Actinver, textos legales y cifras.

## Publicación automática
**REGLA 2026-11-15 (Brandon): programar SOLO videos que se publican EL MISMO DÍA de su producción** (nada de programar con días de anticipación). Hora en punto, ≥ 2 h en el futuro, de los horarios de cada tipo; si ese día ya no queda hueco (máx. 3 al día, ≥ 3 h entre publicaciones), no programes: entrega el MP4 y la portada por SendUserFile y dilo. No reprogramar los fallidos de Metricool (nómina y Afore del 14-nov).
**AVISO 2026-11-15: el límite mensual de Metricool se agotó. Por ahora TODO se programa en Buffer** (el paso 4 aplica a todos los videos, también educativo, noticia y producto; sigue el paso 2 para la URL raw y el MP4 se queda en `publicar-temp` hasta que salga el post, luego `git rm`). No uses Metricool hasta que Brandon avise que se renovó. Buffer no acepta portada: va en la entrega para ponerla a mano en TikTok.
Al terminar el render, programa el video sin preguntar.
1. Horario: `getBestTimeToPostByNetwork` (tiktok, 7 días), `getScheduledPosts` (Metricool) **y** `list_posts` status scheduled (Buffer). Hora en punto, ≥ 2 h en el futuro, libre, ≥ 3 h de otra publicación, máx. 3 al día. Glosario → 12:00–14:00; educativo → 10:00 o 18:00–19:00; producto → 18:00–19:00 o 10:00.
2. URL pública: MP4 (y PNG) a la rama temporal `publicar-temp` (worktree aparte, `git push origin <rama>:publicar-temp`, sin force): `https://raw.githubusercontent.com/neomax4000/Helloword/publicar-temp/v/<archivo>.mp4`. **Nunca preguntes por Google Drive** (solo si Brandon lo pide).
3. **Metricool** (marca 7551486, zona America/Mexico_City) para educativo, noticia y producto: `createScheduledPost` con network tiktok, autoPublish true, `tiktokData.isAigc` true, PNG como `videoThumbnailUrl`, texto = descripción + hashtags («el valor puede subir o bajar; no es garantía» en producto). Confirma media en `static.metricool.com` y borra el MP4 de la rama con `git rm` (commit normal).
4. **Buffer** (org 6aee2a5b736a55e56b275fe1, canal TikTok `6aee2b0fe29c69a171871113`) para el glosario: `create_post` mode customScheduled + dueAt, schedulingType automatic, assets video con la URL raw, metadata.tiktok.isAiGenerated true y title. Máx. 10 programadas en el plan gratis. Buffer NO re-hospeda al programar: el MP4 se queda en la rama hasta que el post salga; bórralo después.
5. Si una herramienta llega a su tope, usa la otra. Si algo falla, entrega el MP4 por SendUserFile y dilo. Nunca force-push ni borrar la rama.
- El MP4 nunca va en `main`; solo código, guiones y portadas.
- Entrega: MP4 720×1280 + portada PNG + descripción + hashtags + día y hora programados. Brandon sube los videos a Notion. La portada también se puede poner a mano en la app de TikTok.
