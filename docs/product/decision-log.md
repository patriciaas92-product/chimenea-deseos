# Registro de decisiones · La chimenea de deseos

| ID | Fecha | Decisión | Motivo | Alternativas descartadas | Enlaces |
| --- | --- | --- | --- | --- | --- |
| D1 | 26/12/2026 | Aprobado el resumen de evidencias v1.0 | Es la base de partida: sin evidencia previa, con 6 hipótesis de Patricia | — | evidence-summary.md |
| D2 | 26/12/2026 | P1 principal, P2 secundario, P3 aparcado | P1 es la razón de existir; P2 es la condición para que P1 funcione | Elegir solo P1; P3 como principal | problem.md |
| D3 | 26/12/2026 | Métrica de resultado: sobres recibidos por chimenea (media 4, 20 chimeneas), confirmada por % que vuelve el 1/1 y % que descarga el PDF | Alinear con la métrica norte ya fijada por Patricia | Deseos leídos por persona + % PDF (propuesta inicial de Claude) | problem.md |
| D4 | 22/12/2026 | Construir con código propio + Supabase + Vercel, web pensada para móvil | Más control y sin coste | Lovable | mvp.md (registrada a posteriori el 26/12) |
| D5 | 26/12/2026 | Aprobado el MVP v1.0 como descripción de lo construido (F01-F16 y F18) | Documenta a posteriori lo publicado en chimeneadedeseos.app | — | mvp.md, backlog.md |
| D6 | 26/12/2026 | Horizontes: F18 (recordatorio 30/12, sin las creadas en las últimas 24 h) se hace este año; F19 doble confirmación, el año que viene; F20 Turnstile solo si hay spam o saturación | Empujón final antes de las campanadas; MVP sin piezas que no hagan falta | F18 en 2028 (propuesta inicial de Claude) | mvp.md, backlog.md |
| D7 | 26/12/2026 | El servidor usa la clave secreta de Supabase (desviación de la regla de modelo-de-datos) | Sin cuentas, es lo que cierra la base a internet; la clave solo vive en Vercel (sensitive) y la cuenta tiene doble verificación | Clave publicable con funciones abiertas a anon | data-model.md, seguridad.md S5.7 |
| D8 | 26/12/2026 | Riesgo aceptado: huella de los códigos sin sal (S5.11). Para 2028 | Solo importa si roban la base, que ya está cerrada; tocar crear/abrir/recuperar antes del lanzamiento es más arriesgado | Arreglarlo ahora con HMAC | seguridad.md |
| D9 | 26/12/2026 | Riesgo aceptado: el código queda en el navegador hasta «Salir» (S5.12) | Permite volver sin teclearlo; antes del 1/1 no se ven deseos ni nombres | Pedirlo siempre; guardarlo 30 días | seguridad.md |
| D10 | 26/12/2026 | Textos que superan el máximo dan error en vez de recortarse (S5.3) | No perder parte de un texto sin avisar | Dejar el recorte | commit f5a3ace |
| D11 | 26/12/2026 | CSP con object-src 'none', base-uri 'self' y form-action 'self' (S6.1) | Red de seguridad ante código colado, sin efecto visible | Dejar solo frame-ancestors | commit f5a3ace |
| D12 | 26/12/2026 | Cerradas anular_novedades y limite sin validación propia (S3.4). Blindarlas, para 2028 | Ya solo las llama el servidor; validar ahora podría bloquear altas y códigos si falla | Añadir comprobaciones en SQL ya | seguridad.md |
| D13 | 26/12/2026 | Aprobado el modelo de datos v1.0 (documentado a posteriori desde la base real) | Encaja con las migraciones 0001-0011; las reglas clave las garantiza la base | — | data-model.md |
| D14 | 26/12/2026 | Recarga de medianoche como mucho cada 10 s y sin echar a la dueña por un error (F07-CA15) | Con el reloj del móvil adelantado, agotaba el límite de intentos justo a las 00:00 | Dejarlo como riesgo aceptado | F07-apertura-1-enero.md |
| D15 | 26/12/2026 | Aprobada la ficha F07 v1.0 (apertura del 1 de enero) | Describe lo construido con 15 criterios verificables | — | F07-apertura-1-enero.md |
| D16 | 26/12/2026 | Emojis del PDF dibujados como imágenes (F08-CA13) | El PDF es el recuerdo que se guarda y salían símbolos raros | Quitarlos del PDF; dejarlo así | F08-pdf-recuerdo.md |
| D17 | 26/12/2026 | El PDF solo se ofrece cuando se han abierto todos los sobres (sustituye el enlace pequeño previo del 22/12) | Que nadie se destripe la sorpresa leyendo el PDF antes | Mantener el enlace pequeño | F08-pdf-recuerdo.md |
| D18 | 26/12/2026 | Aprobada la ficha F08 v1.0 (PDF de recuerdo) | Describe lo construido con 13 criterios verificables | — | F08-pdf-recuerdo.md |
| D19 | 26/12/2026 | La trampa para robots mide en el navegador cuánto lleva abierto el formulario, en vez de comparar relojes (crear, sobre, Avísame) | Rechazaba a personas reales con el reloj adelantado | Dejarlo así | F01, F03, F13 |
| D20 | 26/12/2026 | Límite de sobres por conexión y chimenea: de 6 a 15 al día | En Nochevieja toda la familia deja deseos desde el mismo wifi | Dejarlo en 6 | F03-dejar-sobre.md |
| D21 | 26/12/2026 | Aprobadas las fichas F01-F06, F09-F16 y F18 v1.0 | Describen lo construido y su verificación salió en verde (150/151; F16-CA1 pendiente del primer parte) | Aprobar por grupos | informe-verificacion.md |
| D22 | 26/12/2026 | El recordatorio del 30/12 lleva el enlace público y un botón de WhatsApp con el mensaje listo, para compartir sin entrar | El código no se puede enviar (solo se guarda su huella) y lo que busca el recordatorio es que compartan | Enlace de entrada de un solo uso (migración en producción a 4 días); dejarlo como estaba | F18-recordatorio.md |
| D23 | 26/12/2026 | Aprobado el informe de verificación v1.2 y la revisión de seguridad v2.1 | 150/151 criterios en verde también sobre la versión publicada (9fcce42) y sin hallazgos críticos ni altos | — | informe-verificacion.md, seguridad.md |
