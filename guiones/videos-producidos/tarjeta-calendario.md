# Tu tarjeta te da unos veinte días: fecha de corte y fecha límite (T13, semana de pruebas) — 31.5 s
Producido 2026-12-01 · Código: `kit/app/src/tarjeta-calendario.tsx` (Root: `TarjetaCal` / `TarjetaCalCover`) · Guion: `kit/scripts/pro/guiones/tarjeta-calendario.json` · Voz 5, 1.03 (Whisper, 10 palabras interpoladas) · Mezcla −14.0 LUFS · Portada `capturas/76_TARJETA_CALENDARIO_portada.png`
Programado: Buffer, mar 1 dic 12:00 CDMX (post 6b0eb745cc8653a46696b576).

## CAMBIO DE TEMA (anotado a propósito)
El plan decía «qué pasa si no pagas tu tarjeta (día 1 a 90)». NO se pudo verificar con fuente oficial: CONDUSEF/CNBV/Profeco no se pudieron leer (robots/errores) y BBVA y Nu se contradicen (reporte a Buró a los 30 días solo en BBVA; permanencia 72 meses vs 6 años en la misma página de BBVA; sin dato de cartera vencida). Por la regla de la semana se cambió el tema a «fecha de corte y fecha límite» y se conservó TODO el estilo que se probaba (cronología en línea del tiempo, calendario que se llena, reloj/cuenta regresiva, voz 5). El tema original queda pendiente en la cola educativa (falta fuente oficial legible: LRSIC art. 23, CNBV Anexo 33 criterio B-6).

## Etiquetas de la prueba
- **ID:** T13
- **Apertura:** cuenta regresiva / reloj («20» que baja a 0 sobre el calendario, en el primer cuadro)
- **Texto:** medio (etiquetas de día, sellos CORTE y LÍMITE, cifras, chip de pregunta)
- **Estructura:** cronología en línea del tiempo (día 1 corte → día 24 límite; ejemplo corte 4 / límite 24)
- **Fondo y animación:** calendario de pared que se llena día por día (Remotion, pro.tsx); el 24 queda sellado, los días siguientes se pintan de coral al hablar de intereses; el último cuadro vuelve a «20» (bucle)
- **Duración objetivo:** 40 s (real 31.5 s)
- **Voz:** 5 (narradora)

## Guion hablado ( | = corte de subtítulo)
Tu tarjeta | te da unos | veinte días | para pagar | sin intereses.
Pero casi nadie | sabe cuándo | empiezan a contar.
Día uno: | la fecha de corte. | El banco cierra | la cuenta de | todo lo que compraste.
Si tu corte | es el día cuatro, | tu fecha límite | es el veinticuatro.
Si compraste | tres mil pesos, | tienes hasta | el veinticuatro | para pagar | los tres mil.
Eso se llama | pago para no | generar intereses.
Si pagas | solo el mínimo, | tu tarjeta | sigue al corriente, | pero los intereses | sí corren.
Busca tu fecha límite | en tu estado de cuenta | y ponla | en tu calendario, | porque → (bucle: «Tu tarjeta te da unos veinte días…»)
Escrito: pregunta final «¿CUÁL ES TU FECHA LÍMITE?», nota legal. (Whisper transcribe el «porque» final como «¿por qué?» por la entonación: no hay pregunta en la voz.)

## Cifras y fuentes
- «Unos veinte días» después del corte: CONDUSEF, folleto «Crédito. ¡Úsalo responsablemente!» (SHCP/CONDUSEF, 2016): «Tienes hasta 20 días naturales después de tu fecha de corte para pagar» (https://www.condusef.gob.mx/documentos/275553_Cr_dito.pdf) y Banamex: «dicha fecha es 20 días después de tu fecha de corte», con el ejemplo corte 4 → límite 24 (https://www.banamex.com/mis-finanzas/tarjetas-de-credito/que-es-la-fecha-de-corte-en-la-tarjeta-de-credito.html). OJO: BBVA dice «20 días hábiles» (https://www.bbva.mx/educacion-financiera/creditos/tarjeta-de-credito/que-es-la-fecha-de-corte-en-tu-tarjeta-de-credito.html, 30-nov-2026) y el Acuerdo de la CONDUSEF no fija días (solo «fecha límite»). Por eso se dice «unos veinte» y la nota legal remite al contrato y estado de cuenta.
- «Pago para no generar intereses» y «pago mínimo» (el mínimo mantiene el crédito «al corriente»; el otro evita intereses ordinarios y moratorios y comisiones por pago tardío en el siguiente periodo): Acuerdo CONDUSEF, DOF 29-dic-2022, estado de cuenta estandarizado (https://www.condusef.gob.mx/documentos/marco_legal/Acuerdo_estado_de_cuenta.pdf); «si solo realizas el pago mínimo, terminarás pagando más intereses»: folleto CONDUSEF 2016.
- $3,000 de compras: cifra hipotética (ejemplo, sin tasas ni rendimientos).

## Descripción
Tu tarjeta te da unos 20 días después del corte para pagar sin intereses. Busca tu fecha límite en tu estado de cuenta y ponla en tu calendario. ¿Cuál es la tuya? 👇 Contenido educativo, no es recomendación de inversión.
#tarjetadecredito #educacionfinanciera #finanzaspersonales #fechadecorte #finanzas

## Puntos por vigilar
- El plazo de ~20 días varía por contrato (días naturales vs hábiles según la fuente): está en la nota legal en pantalla. Cifra «20» con dos fuentes que coinciden (CONDUSEF 2016 y Banamex), una discrepante (BBVA).
- El folleto de CONDUSEF es de 2016; confirmar si hay versión más reciente.
- Whisper deja 10 palabras interpoladas. Sin marca Actinver, sin promesas ni rendimientos.
