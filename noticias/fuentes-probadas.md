# Fuentes del radar: qué se puede leer y qué no

Se actualiza cada vez que se prueba una fuente. «LEE» = WebFetch funciona. «FALLA» = no usar con WebFetch; usar WebSearch con `allowed_domains`.

| Fecha | Fuente | Resultado | Nota |
|---|---|---|---|
| 2026-11-19 | Fed, comunicados (`federalreserve.gov/feeds/press_all.xml`) | LEE | Trae las minutas del FOMC del 18 nov 19:00 GMT |
| 2026-11-19 | BLS, indicadores (`bls.gov/feed/bls_latest.rss`) | LEE | Un solo ítem de resumen con los indicadores recientes (CPI oct +0.4 %, desempleo 4.1 %) |
| 2026-11-19 | SEC, comunicados (`sec.gov/news/pressreleases.rss`) | LEE | |
| 2026-11-09 | Google Trends MX (`trends.google.com/trending?geo=MX`) | LEE | El RSS de Trends devolvió una copia vieja: no usarlo |
| 2026-11-19 | Google News RSS (sección Negocios y búsqueda) | FALLA | robots.txt |
| 2026-11-19 | CNBC RSS finanzas | FALLA | error de cliente |
| 2026-11-19 | BBC Mundo RSS | FALLA | sitio bloqueado |
| 2026-11-19 | Downdetector México | FALLA | sitio bloqueado; usar WebSearch «caída de [servicio] hoy» |
| 2026-11-19 | TikTok Creative Center (hashtags) | VACÍO | necesita JavaScript |
| 2026-11-19 | CONDUSEF (páginas de contenido) | FALLA | robots.txt; los PDF de `condusef.gob.mx/documentos/` sí se leen |

| 2026-11-19 | Espresso Matutino (newsletter en Gmail de Brandon, llega ~5–6 am CDMX; `noticias@mail.espressomatutino.com`) | LEE | Gmail: search_threads `Espresso newer_than:2d` + get_thread (el texto es largo: extraer con python). Resume mercados, negocios y México; sirve de pista, la cifra se confirma con 2.ª fuente |

Pendiente de probar: Banxico (sala de prensa y calendario), INEGI (calendario), Emisnet/BMV, Reuters, El Financiero, El Economista, Expansión, Milenio, Infobae, páginas de estado de Microsoft, Google, AWS y Cloudflare.
| 2026-11-19 (tarde) | WebFetch/subagente web-fetch (Trends, Fed, Banxico) | FALLA | PROVENANCE_REQUIRED: permiso sin responder en corrida desatendida; Bloomberg Línea sí se leyó (artículo de 2025) |
| 2026-11-19 (tarde) | WebSearch con `allowed_domains` (infobae.com, milenio.com) | LEE (solo títulos y URL) | Sirve para detectar qué salió hoy, no para leer cifras; varios dominios juntos a veces dan PROXY_REJECTED |
| 2026-11-22 | WebFetch y subagente web-fetch (Trends MX/US, Fed, BLS, México Cómo Vamos, Bloomberg Línea, Expansión, Infobae, El Financiero, Milenio) | FALLA | PROVENANCE_REQUIRED en las 10 URLs (permiso sin responder en corrida desatendida) |
| 2026-11-22 | WebSearch standard (mercados, México economía, caídas de bancos, calendario semanal) | LEE (solo títulos/URL) | resultados mayormente de 2025 o de otros países; nada fechado el 21–22 nov 2026 |
| 2026-11-23 | Yahoo Finance topic/latest-news (subagente) | LEE | sin fecha absoluta, solo «hace X h»; Reuters directo: SITE_BLOCKED |
| 2026-11-23 | elceo.com mercados 23 nov (subagente) | FALLA | client_error |
| 2026-11-29 | INEGI calendario 2026 PDF (subagente web-fetch) | LEE | Texto completo, tablas aplanadas (fecha-producto parcialmente inferido); cabecera 06:00 |
| 2026-11-29 | BLS/Fed/Banxico (web-fetch) | FALLA | PROVENANCE_REQUIRED |

| 2026-12-01 | PENDIENTE DE PROBAR (EE.UU., ver protocolo §9b): Reuters, Bloomberg, AP, WSJ, FT, CNBC, Barron's, MarketWatch, Yahoo Finance, Axios, Politico, NYT, WaPo; revistas Forbes, Fortune, Business Insider, Fast Company, Inc., Wired, Time, HBR; primarias whitehouse.gov, Federal Register, USTR, Tesoro, Commerce, BEA | — | probar con WebSearch `allowed_domains` y anotar LEE/FALLA |
- 2026-12-02: FALLA (PROVENANCE_REQUIRED) Fed/BLS/SEC feeds, Trends, CNBC, AP, Infobae, Milenio, El Financiero, Bloomberg Línea, Yahoo, Reuters. LEE: PDF calendario INEGI 2026.
- mexicocomovamos.mx/agenda-semanal (agenda semanal MX/EE.UU., fechas sin hora): LEE vía web-fetch (2026-12-08). Secundaria: confirmar horas en INEGI/Fed/BLS.
- 2026-12-10: LEE (web-fetch) BLS `news.release/cpi.nr0.htm` (en vivo, mejor que el RSS, que llegó atrasado), Trends MX, SEC RSS, Yahoo Finance, Excélsior, El Contribuyente, FactSet insight, Investing.com MX, Calcu.mx. Atrasados: Trends US y Fed RSS. FALLA: Morningstar.
- 2026-12-10: Newsletter GBM en Gmail (pedido de Brandon): `from:no-reply@email.gbm.com newer_than:2d` («The Morning» ~6:30 y «The Recap» ~16:15 CDMX). Sirve de pista y cuenta como medio; la cifra se confirma con otra fuente. Revisarlo en cada pasada.
- 2026-12-10 (pasada 12:47): FALLA (PROVENANCE_REQUIRED) web-fetch Trends MX/US y Yahoo latest-news; LEE Gmail GBM The Morning y Espresso Matutino; WebSearch solo títulos.

- 2026-12-11: LEE (web-fetch) La Jornada, Infobae, Nación321, Publimetro, Heraldo USA, BLS RSS, SEC RSS, Fed RSS, Trends US. Atrasados: Trends MX (copia del 27 oct) y Yahoo latest-news (17 oct). FALLA: Heraldo de México, El Financiero (PROVENANCE_REQUIRED), Investing MX (límite del servicio).

- 2026-12-14 LEE: https://www.bls.gov/schedule/news_release/ppi.htm y /schedule/ (hora del PPI). FALLA: blsmon1.bls.gov (ROBOTS_UNREACHABLE). Páginas de Trading Economics mezclan años (verificar fecha). financecalendar.com: consenso detrás de muro de pago.
- 2026-12-16: LEE (web-fetch) Nasdaq.com (Zacks), forexfundamentals (calendario), Census release_schedule, Investing ES, El Financiero (columna), Maya Comunicación; Gmail GBM The Morning y Espresso. FALLA: Chron (robots), Banxico anuncios (PROVENANCE_REQUIRED).
- 2026-12-17: LEE (web-fetch) Bloomberg Línea (Banxico), Mexican Times, calendario PDF 2026 de Banxico, Portfolio Terminal (cierre EE.UU.), ICIS; Gmail GBM The Morning y Espresso. FALLA: swingfolio (client_error).
- 2026-12-17 (13:00, Banxico): LEE (web-fetch) Excélsior, Bloomberg Línea, El Financiero (nota económica), Alto Nivel, ENfoque, Proceso, Publimetro, FXStreet, Maya. FALLA: mibolsillo (robots), El Financiero mercados (4xx), Banxico anuncios (PROVENANCE_REQUIRED).
- 2026-12-21: LEE (web-fetch) Nasdaq IR, Yahoo Finance, TipRanks, StockTitan, investingLive, La Jornada, Infobae, VC Post, Startup Fortune, calendario PDF INEGI; Gmail GBM y Espresso. FALLA: CNBC, UPI, Heraldo de México (client_error), Google Trends (PROVENANCE_REQUIRED).

## Cotizaciones de acciones (para el §4b del protocolo; probado 2027-01-01)
- LEE: `stockanalysis.com/stocks/<ticker>/history/` (EE.UU.; datos S&P Global, cierre diario y %; FCX 31 dic 2026: 56.30, +12.53 %, coincide con GBM → FCX queda con 2 fuentes). Máx./mín. 52 semanas y múltiplos: `/statistics/` (sin probar).
- FALLA/atrasado: Yahoo `GMEXICOB.MX/history` (copia del 21 oct 2026); `stockanalysis.com/quote/bmv/GMEXICOB/history/` (client_error). Grupo México sigue SIN 2.ª fuente (GBM +3.3 % vs agregadores ~5 %).
- Por probar para México: bmv.com.mx, Investing.com MX, El Economista/El Financiero (cierre del día), Emisnet. Para EE.UU.: Nasdaq.com, MarketWatch, CNBC con WebSearch `allowed_domains`.
