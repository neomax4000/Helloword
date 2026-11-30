# Fraude: cómo reconocer un mensaje falso del banco (T12, semana de pruebas) — 28.5 s
Producido 2026-11-30 · Código: `kit/app/src/fraude-mensaje.tsx` (Root: `FraudeMensaje` / `FraudeMensajeCover`) · Guion: `kit/scripts/pro/guiones/fraude-mensaje.json` · Voz 5, 1.03 (Whisper, 2 palabras interpoladas) · Mezcla −14.0 LUFS, pico −2.7 dBTP · Portada `capturas/75_FRAUDE_MENSAJE_portada.png`
Programado: Buffer, lun 30 nov 19:00 CDMX (post 6b0d65e493c27e513dfa27c7). MP4 en `publicar-temp/v/fraude_mensaje.mp4` (borrar con `git rm` cuando salga).

## Etiquetas de la prueba
- **ID:** T12
- **Apertura:** mensaje falso en pantalla ya empezado (el SMS ya se está escribiendo en el cuadro 0)
- **Texto:** medio (señales marcadas 1·2·3, alertas, lista «lo correcto»)
- **Estructura:** error común (tocar el enlace → qué cuesta → cómo se hace bien)
- **Fondo y animación:** interfaz de alerta roja (pantalla oscura de mensajes, banner de alerta, borde rojo que pulsa, línea de escaneo, página de acceso falsa, candado que se abre; cambia a verde en «lo correcto»)
- **Duración objetivo:** 30 s (real 28.5 s)
- **Voz:** 5 (narradora)

## Guion hablado
Este mensaje | del banco | es falso.
Y casi todos | cometen el mismo error: | tocan el enlace | para cancelar el cargo.
Ahí aparece | una página que copia al banco | y te pide usuario, | contraseña | y código del token.
Con eso, | otra persona | puede entrar | a tu cuenta.
Reconócelo | por tres señales: | prisa, | un enlace, | y datos que no se comparten | por mensaje.
Lo correcto: | no toques nada, | entra a la app oficial, | y llama | al número de tu tarjeta.
Revisa tu cuenta | solo por tus canales | de siempre, | porque → (bucle: «Este mensaje del banco es falso.»)
Escrito: pregunta «¿QUÉ MENSAJE FALSO RECIBISTE?», «＋ SÍGUEME», nota legal.

## Cifras y fuentes
Sin cifras de pérdidas ni porcentajes (las que aparecieron —8.1 millones de fraudes ENVIPE, 72,873 reclamaciones— solo estaban en una nota de segunda mano y no se usaron). El monto «$8,450» y el enlace «banco-aviso.example» son del mensaje de ejemplo inventado.
- Señales (urgencia, enlace, datos) y portal falso que pide usuario, contraseña y supertoken: IDC Online, alerta CONDUSEF (7-jul-2026, https://idconline.mx/corporativo/2026/07/07/condusef-emite-alerta-de-phishing-bancario-asi-operan-los-fraudes-para-robar-cuentas); El Imparcial, CONDUSEF y mensajes masivos (24-ago-2026); UnoTV con SSC CDMX (18-oct-2026, https://www.unotv.com/estados/ciudad-de-mexico/ojo-alertan-por-fraude-con-falso-mensaje-de-banco-asi-evitas-caer/).
- No compartir NIP, contraseñas ni códigos; no abrir el enlace ni llamar al número del mensaje; verificar por apps o líneas oficiales: IDC Online, UnoTV/SSC CDMX, El Imparcial. «El número de tu tarjeta» como canal oficial es la práctica general recomendada; las notas no traen la línea textual.
- No se leyó el comunicado oficial de CONDUSEF directo (solo notas que lo citan).

## Descripción
Si un mensaje "del banco" te mete prisa, trae un enlace y te pide NIP o códigos, desconfía. No toques nada: entra a la app oficial o llama al número de tu tarjeta. Mensaje y banco de ejemplo, inventados. ¿Qué mensaje falso recibiste? Contenido educativo, no es recomendación de inversión.
#fraude #seguridadfinanciera #phishing #educacionfinanciera #CONDUSEF

## Puntos por vigilar
- Banco, enlace y monto son ficticios (rotulado en la nota legal); sin logos reales ni marca Actinver.
- Fuentes de CONDUSEF son notas de prensa; confirmar en condusef.gob.mx si se reusa.
- El cierre en bucle no es idéntico al primer cuadro (entran la pregunta y el chip SÍGUEME).
