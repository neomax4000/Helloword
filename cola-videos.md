# Cola de videos programados (2 al día desde 2026-11-07: glosario diario + educativo, educativo, producto en ciclo; ver CLAUDE.md)

Reglas: voz Kokoro. Horarios de producción (CDMX): 2:00 glosario · 11:00 video principal (educativo o SERIE de productos según el ciclo). Las rutinas de 5:00 y 17:00 se pausaron.
Cada corrida toma el PRIMER pendiente `[ ]` de su lista, lo produce, lo marca `[x]` con fecha y hace commit + push.
NOTICIA DEL DÍA (opcional): radar a las 7:00 CDMX según `guiones/protocolo-noticias.md`. Antes de producir, la corrida de las 11:00 lee `noticias/AAAA-MM-DD.md`: si el estado es APROBADA, la noticia es el video principal y NO se toma ningún pendiente de las listas (el desplazado sigue de primero). El ciclo sigue por fecha. Si el estado es ESPERA_OK o NO_GO, la corrida de las 11:00 produce normal.

## SERIE (productos Actinver, tipo 1, marca Actinver) — guion base en guiones/productos/<NOMBRE>.md; se produce con el Estándar Pro (`kit/PRO.md`, `<Brand value={ACTINVER}>`)
(ACTIREN y ORION: guion en guiones/serie-deuda-en-pesos.md)
- [x] ACTIREN (2026-11-04)
- [x] ORION (2026-11-04)
- [x] ACTI500 (2026-11-05)
- [x] ACTIEUR (2026-11-05)
- [x] ACTIAI (2026-11-06)
- [x] ACTIRVT (2026-11-06)
- [x] JPMRVUS (2026-11-09; guion `guiones/videos-producidos/jpmrvus.md`, portada `capturas/37_JPMRVUS_portada.png`)
- [x] ROBOTIK (2026-11-16; guion `guiones/videos-producidos/robotik.md`, portada `capturas/56_ROBOTIK_portada.png`; SIN PROGRAMAR: el 16-nov ya no había hueco de producto (18:00 ocupado en Buffer, 10:00 pasado); MP4 entregado por SendUserFile)
- [ ] TEMATIK
- [ ] MAXIMO
- [ ] DINAMO
- [ ] OPORT1
- [ ] ESFERA
- [ ] SALUD
- [ ] ACT2030
- [ ] ACT2035
- [ ] ACT2040
- [ ] ACT4560
- [ ] ACTIG+
- [ ] ACTIG+2
- [ ] ACTIPLU
- [ ] ACTVIDA
- [ ] ALTERN
- [ ] ESCALA
- [ ] IMPULSA
- [ ] Pagaré Platinum
- [ ] CD Platinum

## EDUCATIVO (tipo 2, sin marca; Estándar Pro, `kit/PRO.md`)
Los títulos de abajo son el TEMA, no el gancho: el gancho se reescribe como dato concreto en afirmación (ver PRO.md §1). Sin cifras de rendimiento ni promesas; fuentes institucionales (Banxico, CONDUSEF, CNBV, IPAB).
- [x] ¿Por qué tu dinero en el colchón pierde valor? (inflación) (2026-11-04)
- [x] ¿Qué es el IPAB y de verdad protege tu dinero? (2026-11-05)
- [x] ¿Qué es el Buró de Crédito y por qué no es una lista negra? (2026-11-06)
- [x] ¿Qué es la tasa de interés y por qué mueve todo? (2026-11-07; guion `guiones/videos-producidos/tasa.md`, portada `capturas/32_TASA_portada.png`)
- [x] ¿Qué es el CAT y por qué deberías mirarlo antes de pedir un crédito? (2026-11-08; guion `guiones/videos-producidos/catedu.md`, portada `capturas/35_CATEDU_portada.png`)
- [x] ¿Qué es una Afore y quién la maneja? (2026-11-10; guion `guiones/videos-producidos/afore.md`, portada `capturas/41_AFORE_portada.png`)
- [x] ¿Qué es el fondo de emergencia y de cuánto debería ser? (2026-11-11; guion `guiones/videos-producidos/fondo.md`, portada `capturas/44_FONDO_portada.png`)
- [x] ¿Qué diferencia hay entre ahorrar e invertir? (2026-11-12; guion `guiones/videos-producidos/ahorrar.md`, portada `capturas/46_AHORRAR_portada.png`)
- [x] ¿Qué es la diversificación? («no pongas todos los huevos en la misma canasta») (2026-11-13; guion `guiones/videos-producidos/diversif.md`, portada `capturas/49_DIVERSIF_portada.png`)
- [x] Aguinaldo: no es un regalo, es ley (2026-11-13; PILOTO del Estándar Pro, aprobado; guion `guiones/videos-producidos/aguinaldo.md`, portada `capturas/50_AGUINALDO_portada.png`; programado en Metricool el 16-nov-2026 13:00, id 427761458)
- [x] ¿Qué es la deuda buena y la deuda mala? (2026-11-14; guion `guiones/videos-producidos/deuda.md`, portada `capturas/52_DEUDA_portada.png`; programado en Buffer el 17-nov-2026 18:00 CDMX, post 6af9438d76c23bf1c75de095; el de Metricool 428178066 quedó en borrador. PENDIENTE: borrar `v/deuda_educativo.mp4` de `publicar-temp` (`git rm`) DESPUÉS de que salga)
- [x] ¿Qué es el SPEI y por qué es instantáneo? (2026-11-15; guion `guiones/videos-producidos/spei-edu.md`, portada `capturas/54_SPEI_EDU_portada.png`; PROGRAMADO en Buffer el 15-nov-2026 21:00 CDMX (post 6afa4f07ff465c57dac1776d; movido de 18-nov a hoy por pedido de Brandon, 4.º del día). PENDIENTE: borrar `v/spei_educativo.mp4` de `publicar-temp` (`git rm`) DESPUÉS de que salga)
- [x] ¿Qué es un seguro de vida y cuándo sí lo necesitas? (2026-11-17; guion `guiones/videos-producidos/seguro-vida.md`, portada `capturas/58_SEGURO_VIDA_portada.png`; SIN PROGRAMAR: el 17-nov ya no había hueco educativo (18:00 ocupado en Buffer, 10:00 pasado); MP4 entregado por SendUserFile)
- [x] ¿Por qué la tarjeta de crédito no es dinero tuyo? (2026-11-18; guion `guiones/videos-producidos/tarjeta-credito.md`, portada `capturas/60_TARJETA_CREDITO_portada.png`; PROGRAMADO en Buffer el 18-nov-2026 18:00 CDMX, post 6afddd424b233b0b898aac82. PENDIENTE: borrar `v/tarjeta_educativo.mp4` y `.png` de `publicar-temp` (`git rm`) DESPUÉS de que salga)
- [x] ¿Qué es una tasa real vs. nominal? (2026-11-20; guion `guiones/videos-producidos/tasa-real.md`, portada `capturas/61_TASA_REAL_EDU_portada.png`; PROGRAMADO en Buffer el 20-nov-2026 18:00 CDMX, post 6b00814c6f199ec35b6926ce. PENDIENTE: borrar `v/tasa_real_educativo.mp4` y `.png` de `publicar-temp` (`git rm`) DESPUÉS de que salga)
- [x] ¿Qué son las UDIS? (2026-11-24; guion `guiones/videos-producidos/udis.md`, portada `capturas/63_UDIS_portada.png`; PROGRAMADO en Buffer el 24-nov-2026 18:00 CDMX, post 6b05c6c2bd6e90a3281a16dc. PENDIENTE: borrar `v/udis_educativo.mp4` y `.png` de `publicar-temp` (`git rm`) DESPUÉS de que salga; verificar la cifra IPAB en ipab.gob.mx)
- [ ] CETES: ¿siguen pagando lo de antes? (idea de Lu/Muse 2026-11-24; gancho propuesto «CETES paga seis por ciento hoy»; VERIFICAR tasa vigente en Banxico/Finanzas para Bienestar antes de escribir; estructura sugerida: cuenta en vivo o duelo A vs B)
- [x] Tu Afore no alcanza para retirarte (idea de Lu/Muse 2026-11-24; gancho «Cuatro de diez ahorran para el retiro»; VERIFICAR fuente de la cifra en CONSAR/INEGI; estructura sugerida: caso con personaje) → PRODUCIDO 2026-12-21 (S17) con otro ángulo: «a tu Afore sí le puedes poner dinero extra» (`guiones/videos-producidos/s17-afore-extra.md`)
- [x] Reto de ahorro de 52 semanas (2026-12-20, S16, `guiones/videos-producidos/s16-reto-52.md`) (idea de Lu/Muse 2026-11-24; semana 1 = $10, cada semana +$10; total $13,780 verificado con la fórmula 10×52×53/2; posible serie semanal; estructura sugerida: cuenta en vivo)
- [ ] Tu PPR te regresa impuestos (idea de Lu/Muse 2026-11-24; es tema de PRODUCTO/mixto: VERIFICAR topes y beneficio con SAT/LISR art. 151 y pantalla legal literal antes de producir)

## SERIE «TU NUEVA APP ACTINVER» (8 capítulos + video largo; ritmo aprobado 2026-11-10: UN capítulo en cada día de PRODUCTO, junto al video del fondo; plan en `guiones/serie-app-nueva.md`)
Fuente: video interno de capacitación (Acelera Talent). Cada capítulo 35–45 s con el Estándar Pro y marca Actinver (`<Brand value={ACTINVER}>`). Al terminar los 8 se arma el video largo (~6–7 min).
- [ ] 1/8 Qué cambia y qué NO (contraseña y Actipass iguales)
- [ ] 2/8 Tres secciones: Banco, Inversiones, Productos
- [ ] 3/8 Banco: saldo disponible, ocultar saldos, alias y cuenta principal
- [ ] 4/8 Tarjetas y accesos directos (apagar/prender, CVV dinámico, «¿Qué quieres hacer hoy?»)
- [ ] 5/8 Movimientos y Patrimonio total
- [ ] 6/8 Inversiones: tu portafolio (saldo total, desglose, posiciones)
- [ ] 7/8 Inversiones: accesos según tu contrato y resumen por mercado
- [ ] 8/8 Productos: retiro, créditos y seguros, «Pensados para ti»
- [ ] VIDEO LARGO: los 8 capítulos + cierre «qué es y qué NO es»

## GLOSARIO FINANCIERO (mini videos 18–25 s, tipo 2 sin marca, una palabra por video)
Desde 2026-11-19: 2 publicaciones por semana (lun y jue, 12:00 CDMX en Buffer); solo se produce uno nuevo si la reserva queda por debajo de 3 (ver CLAUDE.md y `guiones/procedimiento-glosario.md`). Antes (2026-11-15 al 18): 3 producciones al día, 1 publicación al día; el resto EN RESERVA (MP4 en `publicar-temp`, sin post). Ver `guiones/procedimiento-glosario.md`. Estados: `[ ]` pendiente · `[~]` en producción · `[x]` producido (EN RESERVA o PROGRAMADO).
Formato (Estándar Pro desde 2026-11-14, `kit/PRO.md`): gancho con dato concreto en afirmación → qué es en una frase → ejemplo con cifras → consejo corto → cierre en bucle hacia la primera frase. Rótulo «GLOSARIO FINANCIERO», voz D, CTA solo escritos. Sin cifras de rendimiento ni promesas; datos oficiales verificados en la web.
- [x] CAT (2026-11-06; versión final 2026-11-08 con voz D y solo hechos, `guiones/videos-producidos/cat.md`)
- [x] CETES (2026-11-07, mini video 2; guion `guiones/videos-producidos/cetes.md`, portada `capturas/31_CETES_portada.png`)
- [x] Liquidez (2026-11-08; guion `guiones/videos-producidos/liquidez.md`, portada `capturas/34_LIQUIDEZ_portada.png`)
- [x] Diversificar (2026-11-09; guion `guiones/videos-producidos/diversificar.md`, portada `capturas/36_DIVERSIFICAR_portada.png`)
- [x] Value (inversión en valor) (2026-11-10; guion `guiones/videos-producidos/value.md`, portada `capturas/40_VALUE_portada.png`) — — nota 2026-11-09: explicar qué es en simple (empresas sólidas que cotizan a buen precio frente a lo que valen). Pronunciar «valiu». Verificar definición en fuente (CNBV/Bolsa/gestora) y sin promesas de rendimiento. Enlaza con el video de JPMRVUS (programado 2026-11-13).
- [x] Growth (inversión en crecimiento) (2026-11-11; guion `guiones/videos-producidos/growth.md`, portada `capturas/43_GROWTH_portada.png`) — nota 2026-11-09: explicar qué es en simple (empresas que crecen rápido; suelen reinvertir utilidades y pueden ser más volátiles). Pronunciar «grouz». Verificar definición en fuente y sin promesas de rendimiento. Pareja de «Value»; idealmente salen en días seguidos, antes del 2026-11-13.
- [x] Tasa real (2026-11-12; guion `guiones/videos-producidos/tasa-real.md`, portada `capturas/45_TASA_REAL_portada.png`)
- [x] Inflación (versión mini) (2026-11-13; guion `guiones/videos-producidos/inflacion-mini.md`, portada `capturas/48_INFLACION_portada.png`)
- [x] UDI — FORMATO DE PRUEBA (ver CLAUDE.md «PRUEBA DE FORMATO DEL GLOSARIO»). **PRODUCIDO (v2, 30 s) y PROGRAMADO en Buffer el 2026-11-13** (post 6af72ca15d42e353d99c162a, estado scheduled, 15-nov-2026 13:10 CDMX, 10 min después de Inflación; excede el tope de 3/día por decisión de Brandon). Título «UDI en 30 segundos», isAiGenerated true. **PENDIENTE: borrar `v/udi_prueba_glosario.mp4` de `publicar-temp` (`git rm`, commit normal) DESPUÉS de que se publique el 15-nov** (Buffer aún apunta a la URL raw, no la re-hospedó). «Hoy vale más de 8»: sitio de terceros marca 8.90 el 12-nov-2026; falta confirmar en Banxico/DOF.
- [x] SPEI (2026-11-14, Estándar Pro; guion `guiones/videos-producidos/spei.md`, portada `capturas/51_SPEI_portada.png`) — PROGRAMADO en Buffer (post 6af81aa74b28296eb1445686, 17-nov-2026 12:00 CDMX). MP4 borrado de publicar-temp el 2026-11-18 (post sent).
- [x] Interés compuesto (mini) (2026-11-15, Estándar Pro, turno 2; guion `guiones/videos-producidos/interes-compuesto.md`, portada `capturas/53_INTERES_COMPUESTO_portada.png`) — PROGRAMADO en Buffer (post 6afd6030805b2f3bff3f6f59, publicado 18-nov-2026 12:00 CDMX; MP4 borrado de publicar-temp el 2026-11-19)
- [x] Plazo (2026-11-16, Estándar Pro, turno 2; guion `guiones/videos-producidos/plazo.md`, portada `capturas/55_PLAZO_portada.png`) — PROGRAMADO en Buffer (post 6afead4db7fe0c41dda9cc97, 19-nov-2026 12:00 CDMX; MP4 queda en publicar-temp hasta que salga)
- [x] Comisión (2026-11-17, Estándar Pro, turno 2; guion `guiones/videos-producidos/comision.md`, portada `capturas/57_COMISION_portada.png`) — PROGRAMADO en Buffer (post 6b03f7ac51038c931ba4b871, 23-nov-2026 12:00 CDMX; MP4 queda en publicar-temp hasta que salga)
- [x] Riesgo y volatilidad (2026-11-18, Estándar Pro, turno 2; guion `guiones/videos-producidos/riesgo-volatilidad.md`, portada `capturas/59_RIESGO_portada.png`) — EN RESERVA
- [x] Horizonte de inversión (2026-11-23, Estándar Pro; guion `guiones/videos-producidos/horizonte.md`, portada `capturas/62_HORIZONTE_portada.png`) — EN RESERVA
- [ ] Fondo de inversión
- [ ] Afore
- [x] Buró de Crédito (2026-11-25, T02 semana de pruebas, `guiones/videos-producidos/buromito.md`, portada `capturas/65_BUROMITO_portada.png`; programado 19:00)
- [ ] Pagaré
- [ ] Dividendo
- [ ] ETF
- [ ] Deuda buena vs mala

## SEMANA DE PRUEBAS (25 nov – 1 dic): ver `pruebas/semana-2026-11-25.md`
- [x] T01 Reto 52 semanas (2026-11-25, `guiones/videos-producidos/reto52.md`, portada `capturas/64_RETO52_portada.png`) — programado 12:00
- [x] T04 Dividendo (2026-11-26, `guiones/videos-producidos/dividendo.md`, portada `capturas/67_DIVIDENDO_portada.png`) — programado 19:00
- [x] T02 Buró mito (2026-11-25) — programado 19:00
- [x] T05 Pagar solo el mínimo (2026-11-27, `guiones/videos-producidos/minimo-tarjeta.md`, portada `capturas/68_MINIMO_TARJETA_portada.png`) — programado 12:00
- [x] T06 CETES: ¿siguen pagando lo de antes? (2026-11-27, `guiones/videos-producidos/cetes-antes.md`, portada `capturas/69_CETES_ANTES_portada.png`) — programado 19:00
- [x] T07 Cómo funciona un fondo (2026-11-28, `guiones/videos-producidos/fondo-maqueta.md`, portada `capturas/70_FONDO_MAQUETA_portada.png`) — programado 12:00
- [x] T08 ETF (2026-11-28, `guiones/videos-producidos/etf-celular.md`, portada `capturas/71_ETF_CELULAR_portada.png`) — programado 19:00
- [x] T09 Deuda buena vs mala (2026-11-29, `guiones/videos-producidos/deuda-papel.md`, portada `capturas/72_DEUDA_PAPEL_portada.png`) — programado 12:00
- [x] T10 Gasto hormiga: café (2026-11-29, `guiones/videos-producidos/hormiga-cafe.md`, portada `capturas/73_HORMIGA_CAFE_portada.png`) — programado 19:00
- [x] T11 Inflación en tu súper (2026-11-30, `guiones/videos-producidos/super-inflacion.md`, portada `capturas/74_SUPER_INFLACION_portada.png`) — PROGRAMADO Buffer 12:00 (6b0d64ee9a70944e1abc0096). PENDIENTE: `git rm` de `v/super_inflacion.mp4`/.png en publicar-temp cuando salga
- [x] T12 Fraude: mensaje falso del banco (2026-11-30, `guiones/videos-producidos/fraude-mensaje.md`, portada `capturas/75_FRAUDE_MENSAJE_portada.png`) — PROGRAMADO Buffer 19:00 (6b0d65e493c27e513dfa27c7). PENDIENTE: `git rm` de `v/fraude_mensaje.mp4`/.png en publicar-temp cuando salga
- [x] T13 Tarjeta: fecha de corte y fecha límite (2026-12-01, `guiones/videos-producidos/tarjeta-calendario.md`, portada `capturas/76_TARJETA_CALENDARIO_portada.png`) — PROGRAMADO Buffer 12:00 (6b0eb745cc8653a46696b576). Tema cambiado: «qué pasa si no pagas tu tarjeta (día 1 a 90)» sigue pendiente (falta fuente oficial legible). PENDIENTE: `git rm` de `v/tarjeta_calendario.mp4`/.png en publicar-temp cuando salga
- [x] T14 Ahorro: el 10 % de tu sueldo, pareja gemela (2026-12-01, `guiones/videos-producidos/ahorro-diez.md`, portada `capturas/77_AHORRO_DIEZ_portada.png`) — PROGRAMADO Buffer 19:00 (6b0eb7e6d93b98915f08d264). PENDIENTE: `git rm` de `v/ahorro_diez.mp4`/.png en publicar-temp cuando salga
- [x] T03 Afore: semanas (2026-11-26, `guiones/videos-producidos/afore-semanas.md`, portada `capturas/66_AFORE_SEMANAS_portada.png`) — programado 12:00

## DECONSTRUYENDO LAS FINANZAS (tipo aparte, proyecto futuro; NO entra al ciclo diario)
Reglas, temas planeados y guion 1 (fondos de inversión, terminado) en `guiones/deconstruyendo-las-finanzas.md`. Todavía no se produce ningún video de este tipo; esperar la instrucción de Brandon.

## RANKING / TIER LIST (idea de Brandon, 2 dic 2026: lo vio en un video de ranking de cafeteras; TODOS VAN a producción)
Formato: cada elemento aparece uno por uno y cae a su nivel (variante de la «cuenta en vivo»; 100 % animado, sin cara). Niveles con nombres propios de la serie (p. ej. Aliado / Aceptable / Cuidado / Evítalo, o «Más barata → Más cara»). Reglas: se ordenan categorías con un criterio objetivo (costo, liquidez, impacto, cuánto sube, cuánto se deduce), NUNCA «el mejor fondo/producto» ni rendimientos; sin marca ni productos de Actinver; cada cifra con dos fuentes y fecha; pregunta escrita al final («¿en qué nivel pondrías…?»). Primera prueba: R2 sustituye al S07 de `pruebas/semana-2026-12-03.md` (OK de Brandon, 2 dic). Si rinde, más lugar en la semana 3.
- [ ] R1 · Deudas de la más cara a la más barata (familia D). Tarjeta, departamentales, crédito personal, nómina, auto, hipoteca por CAT. Fuente: Banxico / CONDUSEF (VERIFICAR cifras vigentes).
- [ ] R2 · Productos del súper que más subieron (familia D). Fuente: INEGI INPC genéricos (VERIFICAR periodo). Candidato a S07.
- [ ] R3 · Dónde puede estar tu dinero, por qué tan rápido lo recuperas (familia C). Efectivo, cuenta, Cetes, pagaré, fondos; criterio liquidez y plazo, NO rendimiento.
- [ ] R4 · Seguros por «qué pasa si no lo tienes» (vida, gastos médicos, auto, hogar, mascotas); criterio impacto en el bolsillo; educativo, sin vender ni marcas.
- [ ] R5 · Gastos hormiga y suscripciones que más se comen tu quincena (familia A).
- [ ] R6 · Frases de dinero de la familia: cierto / medio cierto / mito (familia A o B).
- [ ] R7 · La noticia del día por cuánto te pega (gasolina, tarjeta, ahorro, súper); para el video de las 19:00.
- [ ] R8 · Mejores deducciones personales para sueldos y salarios (SAT). Dos versiones del criterio: «cuál deduce más» y «cuál es más fácil de deducir». Candidatas: gastos médicos y dentales, primas de gastos médicos mayores, intereses reales de hipoteca, donativos, aportaciones complementarias de retiro, colegiaturas (con tope por nivel), transporte escolar, gastos funerarios. VERIFICAR TODO en SAT/LISR: tope global (el menor entre 5 UMA anuales y 15 % de los ingresos), UMA vigente, requisitos (CFDI, pago no en efectivo), qué sí y qué no entra, fecha de la declaración anual. Sin asesoría fiscal personal: «consulta tu caso con un contador». Temporada fuerte: dic–abr (cierre de año y declaración anual); conviene producirlo en diciembre.


## Semana de pruebas 2 (3–9 dic 2026)
- S01 `s01-aguinaldo-partes` · PROGRAMADO jue 3 dic 12:00 (Buffer 6b11593266568a95aa84e856)
- S02 `s02-adp-empleo` · PROGRAMADO jue 3 dic 19:00 (Buffer 6b115a2fec8c28dede8f1a7b)
- S03 `s03-afore-gratis` · PROGRAMADO vie 4 dic 12:00 (Buffer 6b12aa8f1aff23c60e6ca842)
- S04 `s04-empleo-eeuu` · PRODUCIDO vie 4 dic 19:00 (reacción empleo EE.UU.)
- S05 `s05-cetes-inflacion` · PROGRAMADO sáb 5 dic 12:00 (Buffer 6b13fde94720f928013888ba)
- S06 `s06-peso-mito` · PROGRAMADO sáb 5 dic 19:00 (Buffer 6b13fdeaf3705dcc30da7cbb)
- S07 `s07-super-ranking` · PROGRAMADO dom 6 dic 12:00 (Buffer 6b154e1f1835e1e9e946a41a); `git rm` de `v/s07_super_ranking.*` en publicar-temp cuando salga
- S08 `s08-nvidia-ana` · PROGRAMADO dom 6 dic 19:00 (Buffer 6b154f381835e1e9e947e03b); `git rm` de `v/s08_nvidia_ana.*` en publicar-temp cuando salga
- S11 `s11-buro-luis` · PROGRAMADO mar 8 dic 12:00 (Buffer 6b17f33133f1c4451dc8b6c7); `git rm` de `v/s11_buro_luis.*` en publicar-temp cuando salga
- S12 `s12-fed-duelo` · PROGRAMADO mar 8 dic 19:00 (Buffer 6b17f3329aa0706b3695303c); `git rm` de `v/s12_fed_duelo.*` en publicar-temp cuando salga
- S18 `s18-regla-72` · PROGRAMADO 22 dic 12:00 (Buffer 6b2a65b4567320170e73a5dc; `git rm` de `v/s18_regla_72.*` en publicar-temp cuando salga) (duelo A vs B, familia C; ver `guiones/videos-producidos/s18-regla-72.md`)
- S19 `s19-inflacion-cinco` · 23 dic 12:00 (cuenta en vivo, familia D; ver `guiones/videos-producidos/s19-inflacion-cinco.md`)
- S13 `s13-tiempo-dinero` · PROGRAMADO mié 9 dic 12:00 (Buffer 6b19418e73ef17ce773907ae); `git rm` de `v/s13-tiempo-dinero.*` en publicar-temp cuando salga
- S20 `s20-ahorro-cincuenta` · PROGRAMADO 24 dic 12:00 (Buffer 6b2d0906b187c1e57cbb0f5a; `git rm` de `v/s20_ahorro_cincuenta.*` en publicar-temp cuando salga) (mito vs realidad, familia A; ver `guiones/videos-producidos/s20-ahorro-cincuenta.md`)

- [x] S21 Afore: comisión 0.53 % ($530 por cada $100,000), cuenta en vivo, familia B, 12:00 del 25 dic (2026-12-25; `guiones/videos-producidos/s21-afore-comision.md`, portada `capturas/s21-afore-comision.png`)
- [x] S22 Cetes: bastan $100 para empezar, mito vs realidad, familia C, 12:00 del 26 dic (PROGRAMADO Buffer 6b2fab2973b72b98a417d1e3; `guiones/videos-producidos/s22-cetes-cien.md`)
- [x] Reto 3 · 52 semanas (2026-12-28, 12:00, `guiones/videos-producidos/reto-52sem.md`, portada `capturas/reto-52sem.png`; cuenta en vivo, familia A)
- [x] Reto 4 · El billete de $50 (2026-12-30, 12:00, `guiones/videos-producidos/reto-billete50.md`, portada `capturas/reto-billete50.png`; cuenta en vivo, familia A; PROGRAMADO Buffer 6b34f1e81ce30ac4b7ddccfb, 30 dic 12:00; `git rm` de `v/reto-billete50.mp4` en publicar-temp cuando salga)
- [x] Reto 5 · Cocina en casa (2027-01-01, 12:00, `guiones/videos-producidos/reto-cocina.md`, portada `capturas/reto-cocina.png`; cuenta en vivo, familia A) — PROGRAMADO Buffer 12:00 (6b37947f5871fb99d56287ed); `git rm` de `v/reto-cocina.*` en publicar-temp cuando salga
- [x] Reto 6 · Días cero (2027-01-02, 12:00, `guiones/videos-producidos/reto-diascero.md`, portada `capturas/reto-diascero.png`; duelo A vs B, familia A) — PROGRAMADO Buffer 12:00 (6b38e6096f411e80c7075e99); `git rm` de `v/reto-diascero.*` en publicar-temp cuando salga
