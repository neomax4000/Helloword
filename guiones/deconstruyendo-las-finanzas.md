# Deconstruyendo las finanzas (tipo de video aparte, proyecto futuro)

Tipo de video propio, distinto de noticias, productos, educativos y glosario. NO entra al ciclo diario ni a la cola automática hasta que Brandon lo decida. Cada video toma una pieza del sistema financiero, la desarma y la construye pieza por pieza: aparece una situación, se explica cómo se arma la solución y al final se le pone nombre. Cada solución trae el siguiente problema.

Estilo de referencia: videos que "deconstruyen" algo (cómo se hace un pozo de agua, cómo funcionan los frenos).

## Reglas del guion
- La situación se cuenta como si estuviera pasando, sin "puede pasar".
- Primero se explica qué es y cómo se arma; al final se da el nombre ("Ahora ya tienes…", "Ese es…", "Esa es…").
- Ninguna palabra se usa antes de explicarla.
- Sin preguntas retóricas, sin analogías, sin ejemplos y sin pasos numerados.
- Se narra para el público; no se le explica al espectador de forma personal.
- Sin referencias a un país.
- Cada párrafo, salvo el primero y el cierre, empieza con el conector "Pero".
- Totalmente explicativo.
- Notion: Centro de Mando de IA → «Deconstruyendo las finanzas».

## Reglas de animación (solo para Deconstruyendo las finanzas)
- Animación continua: sin saltos de escena, sin cortes de cámara y sin cambios de escena. Un solo mundo corrido de principio a fin.
- Títulos grandes desde el primer fotograma; cambian sobre la misma escena, sin cortarla.
- La persona que invierte está desde el primer fotograma; la historia avanza caminando y la cámara la sigue.
- Cada problema aparece dentro del mismo mundo (p. ej. una barrera que bloquea el camino) y cada solución se arma ahí, a la vista.
- Paleta de la serie: Abyss #014E6A, Nebula #28AFCB, Pulse #FF3D8E (Pulse = acento: protagonista, problema, sellos de nombre). Mood `abyss` en `kit/app/src/pro.tsx`.
- Al nombrar una pieza aparece un sello con su nombre. Sin marca ni productos de Actinver; nota «Contenido educativo, no es recomendación de inversión».
- Estas reglas aplican solo a esta serie; el resto de los videos sigue el Estándar Pro.
- Voz: Baldur (XTTS), generada fuera de esta sesión (ver manual). Respaldo: Kokoro voz 3.
- Video terminado del guion 1: `kit/app/src/deconstruyendo-fondos.tsx` (ficha y fuentes en `guiones/videos-producidos/deconstruyendo-fondos.md`).

## Manual de producción (cómo se hace un episodio)

### 1. Identidad visual
- **Paleta.** Abyss `#014E6A` (fondo y volúmenes), Nebula `#28AFCB` (monedas, luces, edificios encendidos, tarjetas DATO), Pulse `#FF3D8E` (protagonista, letreros de problema, sellos de nombre). Derivados en `C` dentro de `deconstruyendo-fondos.tsx`: abyssDD `#011E2B`, nebulaL `#8FE0F0`, nebulaLL `#D8F5FB`, pulseD `#C42A6C`, pulseL `#FFB3D1`.
- **Fondo.** Mood `abyss` de `pro.tsx` con grano. Tipografía Poppins (FONT de `pro.tsx`).
- **Marco.** El rótulo «DECONSTRUYENDO LAS FINANZAS», el chip «PIEZA n» (cuenta las piezas nombradas) y la nota «Contenido educativo, no es recomendación de inversión».
- **Personajes** en vista lateral (SVG):
  - Inversionista protagonista: camisa Pulse.
  - Los otros inversionistas: blanco, Nebula claro y Pulse claro.
  - El personal de las instituciones va de camisa oscura (azules y gris) con gafete Nebula claro.

### 2. Un solo plano, sin cortes
- **El mundo.** Es una calle horizontal; la cámara sigue a la caravana. En la escala 0.85, la cabeza de la caravana queda en x≈366 de pantalla y el suelo en y≈1130.
- **La caravana.** La forman los inversionistas y «el fondo», un tubo de vidrio con monedas y la línea de PRECIO. Camina 800 px entre estaciones y tarda 2.3 s.
- **Cada pieza del guion es una estación**, y cada una sigue este orden:
  1. El problema aparece como letrero rosa en un poste. Al mismo tiempo, un título rosa grande arriba.
  2. Con la solución, el letrero se voltea y queda a la vista, encendida, la institución o el anuncio que la representa.
  3. Cuando la voz dice el nombre, entra un sello rosa con ese nombre.
  4. Medio segundo después, la medalla de la pieza vuela al tablero de 25 medallas (abajo de los personajes).
- **La gente que se suma** sale del edificio y camina a las filas de atrás de la caravana, con una etiqueta de su rol. Los inversionistas pueden entrar (suscripción) y salir (reembolso).
- **Dinero y documentos que viajan** (monedas, constancias) hacen visible cada acción: comisión → operadora, retención → SAT, reinversión → tubo.
- **Tarjeta DATO.** Va abajo (y≈1378, sobre la nota legal), con 1 o 2 datos por pieza: leyes, años, cifras, curiosidades. Cada cifra lleva dos fuentes. Al final, una tarjeta «TU TURNO» con la pregunta para comentarios (escrita, nunca en la voz).
- **Cierre.** La cámara vuela al principio de la calle y la recorre iluminando cada institución cuando la voz la nombra. En «Todo junto» se aleja hasta mostrar toda la calle con sus luces, y entra el sello final.

### 3. Voz (Baldur, XTTS)
1. En una sesión de Code con acceso a Hugging Face, generar el guion completo con Baldur (velocidad 1.1, hasta 5 tomas por bloque, la mejor según Whisper). Script: `kit/scripts/pro/voz_xtts.py` (rama `voz-xtts`). Subir el audio a una rama, nunca a `main`.
2. Aquí: transcribir TODO el audio con Whisper y compararlo con el guion. **XTTS a veces mete sílabas sin sentido.** En el guion 1 hubo 5 s de balbuceo entre dos bloques que hubo que cortar. Buscar huecos donde Whisper no casa palabras pero sí hay volumen.
3. Alinear por bloques (difflib entre el guion y Whisper). Esto deja `voz.wav` y `words.json` en `kit/app/public/<id>/`.
4. Correr `kit/scripts/pro/estaciones_fondos.py`, que calcula por bloque los tiempos de aparición, solución, nombre y medalla, y escribe los efectos (pop, stamp, ding) en el guion JSON. Para un tema nuevo, copiarlo y cambiar la tabla de piezas.
5. Mezclar con `kit/scripts/pro/mezcla_pro.py <id>` a −14 LUFS.

### 4. Animación y render
- **Archivo.** Copiar `kit/app/src/deconstruyendo-fondos.tsx` como base y cambiar:
  - La apertura (bloques 0–5).
  - `INST`: tipo de edificio por pieza (`torre`, `gob`, `boveda`, `sala`, `pantallas`, `bolsa`, `reloj` o `anuncio` con contenido propio en `Board`).
  - `JOIN`: quién se suma a la caravana.
  - `FLY`: lo que viaja.
  - `DAT`: datos en pantalla.
  - `GL`: símbolos de las medallas.
  - Los objetivos del cierre.
- **Composiciones.** Registrar `<Id>` y `<Id>Cover` en `Root.tsx`.
- **Revisión.** Revisar capturas de cada estación con `node kit/app/st.mjs <Id> <carpeta> 0.35 <segundos…>` (el tercer argumento es la escala).
- **Render.** `node kit/app/render_pro.mjs <Id> salida.mp4` (720×1280). Para 6 min tarda alrededor de 1 h; correrlo en segundo plano.
- **Portada.** Composición `<Id>Cover`:
  - Rótulo de la serie.
  - Título «Así se arma un…» con el nombre del tema en sello rosa.
  - Gancho «N piezas, una por una».
  - Tres instituciones con la caravana al frente.
  - El tablero de medallas encendido.
  - La parte de abajo libre para la interfaz de TikTok.

  Guardarla en `capturas/<id>.png`.
- **Ficha.** Guion, fuentes y notas en `guiones/videos-producidos/<id>.md`.

## Cómo llegamos al formato (bitácora del guion 1)
1. **13–14 nov.** Brandon pidió «deconstruir» un fondo como los videos de cómo se hace un pozo o unos frenos, con dos videos de referencia. Salieron las reglas del guion (situación → solución → nombre, sin analogías ni preguntas, «Pero» al inicio de cada párrafo). Se guardó en memoria, Notion y GitHub como serie aparte.
2. **19 nov, primer fragmento (5.9 s).** Se hizo en escenas separadas con el estilo Pro. Brandon lo corrigió: tiene que ser **una animación continua, sin cortes ni cambios de escena**, con títulos grandes desde el primer fotograma y la persona que saca su dinero y camina a invertir hasta toparse con una barrera.
3. **19 nov, paleta.** Brandon mandó la paleta Abyss / Nebula / Pulse.
4. **19 nov, fragmento continuo (18.7 s, Kokoro).** Barrera «ACCIONES $$$$», tubo con línea de PRECIO, más inversionistas que juntan su dinero y sello «SOCIEDAD DE INVERSIÓN». Brandon: «Exacto eso es lo que quería».
5. **19 nov, voz.** Brandon quería XTTS (Brandon A y luego Baldur). Aquí Hugging Face está bloqueado, así que la voz se genera en Code y se integra aquí (`voz_xtts.py`). La configuración de Kokoro quedó respaldada en la rama `respaldo-voz-kokoro`.
6. **19–20 nov, video completo v1 (5:55).** Apertura más 23 estaciones con letrero, insignia, sello y tablero de medallas. Brandon: en pantalla no aparecían los elementos que se mencionan.
7. **20 nov, v2 (5:50).** Aparecen las instituciones de cada pieza, el personal que se suma a la caravana, la inversionista que entra por la casa de bolsa, el inversionista que sale con su reembolso, el dinero y los documentos viajando, las tarjetas DATO con leyes, años y cifras verificadas, y el recorrido final por toda la calle. Se cortó el balbuceo de XTTS.
8. **25 nov, portada.**

### Lecciones
- **Composición.** La institución va a la derecha, en el lugar del letrero. Atrás de la caravana queda tapada.
- **Audio.** Escuchar o transcribir el audio completo de XTTS antes de animar.
- **Pendientes de mejora.** Las filas de personal se ven apretadas, y en la toma final los edificios quedan muy chicos (se leen como luces).

## Temas planeados
- [x] Fondos de inversión (guion abajo)
- [ ] La bolsa de valores
- [ ] Las casas de bolsa
- [ ] Las acciones
- [ ] Los pagarés
- [ ] Los bonos
- [ ] Los CETES
- [ ] Otros por definir

---

## Guion 1 — Deconstruyendo los fondos de inversión

Quieres poner tu dinero en algo que crezca. En ese momento te conviertes en un **inversionista**.

Pero vas al mercado a comprar acciones y las que quieres están caras. Tu dinero no alcanza. Entonces te juntas con más inversionistas y cada uno pone una parte. Ahora ya tienes una **sociedad de inversión**.

Pero cada inversionista aportó una cantidad distinta. Entonces divides todo el dinero reunido en partes iguales, y cada inversionista recibe las partes que corresponden a lo que puso. Esas partes son los **títulos**.

Pero la sociedad de inversión no puede operar solo porque varias personas juntaron su dinero. Tiene que constituirse legalmente y recibir la autorización de la autoridad. Ya constituida y autorizada, ahora ya tienes un **fondo de inversión**.

Pero el fondo no puede comprar y vender directamente en la bolsa. Necesita una empresa autorizada que lo administre y opere por cuenta del fondo. Esa es la **sociedad operadora**.

Pero los inversionistas no se ponen de acuerdo en qué comprar. Entonces escriben reglas que definen en qué tipo de activos se invierte el dinero y cuáles son sus límites. Ahora ya tienes tu **política de inversión**.

Pero todo ese dinero no se puede quedar en la casa de alguien ni en cualquier lugar. Entonces buscas una entidad que lo guarde a nombre de los inversionistas, separado del dinero de la sociedad operadora. Ese es el **custodio**.

Pero el custodio no sabe qué parte le corresponde a cada inversionista. Entonces lleva una lista con los títulos que tiene cada quien. Ese es el **registro de títulos**.

Pero la sociedad operadora usa el dinero en algo distinto a lo que dice la política de inversión. Entonces reúne a un grupo de personas con experiencia en inversiones que revisa cada decisión de compra y venta. Ahora ya tienes un **comité de inversión**.

Pero aun con el comité, el fondo se sale de sus límites. Entonces la sociedad operadora reúne a otro grupo de personas que solo revisa esos límites todos los días y reporta lo que se sale para corregirlo. Ahora ya tienes un **área de cumplimiento**.

Pero las inversiones crecen. El dinero del fondo sube y el número de títulos sigue siendo el mismo, así que cada título vale más. Ese es el **precio del título**.

Pero ese precio cambia todos los días. Entonces cada día se suma lo que vale el fondo, se le resta lo que debe y se divide entre los títulos. Esa es la **valuación**.

Pero algunos activos del fondo no tienen un precio claro en el mercado. Entonces una empresa independiente calcula su valor con una metodología pública, para que la sociedad operadora no fije el precio por su cuenta. Ese es el **proveedor de precios**.

Pero otras personas quieren entrar al fondo y no tienen dónde comprar títulos. Entonces una institución autorizada los ofrece al público. Esa es la **casa de bolsa**.

Pero la persona necesita convertir su dinero en títulos. Entonces entrega su dinero a la casa de bolsa y recibe títulos al precio del día. Esa es la **suscripción**.

Pero un inversionista quiere salir. Entonces entrega sus títulos y recibe su dinero al precio del día. Ese es el **reembolso**.

Pero para pagar el reembolso el fondo necesita efectivo, y cada activo tarda un tiempo distinto en convertirse en dinero. Entonces el fondo guarda una parte en activos que se convierten en efectivo rápido. Esos son los **activos líquidos**.

Pero el mercado opera en un horario fijo, y el fondo recibe órdenes solo hasta cierta hora del día. Un inversionista pide su reembolso después de esa hora, y su orden se procesa con el precio del día siguiente. Esa es la **hora de corte**.

Pero el dinero del reembolso no sale ese mismo día, porque el fondo tiene que convertir sus activos en efectivo. Los días que tarda ese pago son el **plazo de liquidación**.

Pero alguien administra el fondo, y ese trabajo tiene un costo. Entonces se destina un pequeño porcentaje del dinero del fondo, que se descuenta cada día del precio del título, para pagar a quienes lo administran. Esa es la **comisión de administración**.

Pero el fondo genera intereses y dividendos. Entonces esos rendimientos se quedan dentro, se vuelven a invertir y suben el precio del título. Esa es la **reinversión**.

Pero el gobierno ve que los inversionistas ganan dinero, y cada ganancia paga un impuesto. Entonces el fondo aparta una parte y la entrega a la autoridad a nombre de cada inversionista. Esa es la **retención de impuestos**.

Pero al final del año cada inversionista necesita comprobar lo que ganó y lo que se le retuvo. Entonces recibe un documento con esa información. Esa es la **constancia fiscal**.

Pero las personas que quieren entrar necesitan conocer todo esto antes de poner su dinero. Entonces el fondo publica un documento con su política de inversión, sus límites, sus comisiones, sus plazos y sus riesgos. Ese es el **prospecto**.

Pero todas estas piezas tienen que cumplir sus reglas. Entonces una autoridad supervisa al fondo, a la sociedad operadora, al custodio y a la casa de bolsa, y sanciona a quien no cumple. Ese es el **regulador**.

Inversionistas, títulos, sociedad operadora, política de inversión, custodio, comité, cumplimiento, valuación, liquidez, comisiones, impuestos, prospecto y regulador. Todo junto, eso es un **fondo de inversión**.
