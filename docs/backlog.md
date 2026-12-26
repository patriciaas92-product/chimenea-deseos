# Backlog · La chimenea de deseos

| Campo | Valor |
| --- | --- |
| Versión | 1.1 |
| Fecha | 26/12/2026 |
| Estado | APROBADO |
| Se basa en | mvp.md v1.0 |

## Reglas del backlog

- Identificadores estables desde F01 (F00 reservado para el entorno). No se renumeran.
- Documentación a posteriori: lo construido figura como «Construida». Pasará a «Verificada» solo con criterios de aceptación y evidencia de prueba.

## Resumen

| ID | Feature | Tipo | Prioridad | Estado |
| --- | --- | --- | --- | --- |
| F01 | Crear chimenea (nombre, pared, correo, código privado) | Con pantalla | Must | Construida |
| F02 | Compartir (móvil, WhatsApp, historia, imagen, correo, copiar) | Con pantalla | Must | Construida |
| F03 | Dejar un sobre personalizado (tamaño, forma, color, acabado, lacre; deseo de 500) | Con pantalla | Must | Construida |
| F04 | Escena de la chimenea (6 paredes, repisa de 12, cesta, máximo 25) | Con pantalla | Must | Construida |
| F05 | Mi chimenea: entrar con código, «N de 12 uvas», cambiar pared, nombres ocultos | Con pantalla | Must | Construida |
| F06 | Recuperar el código (enlace de un solo uso, 30 min) | Con pantalla | Must | Construida |
| F07 | Apertura del 1 de enero: campanadas, sobres uno a uno, cesta ([ficha](features/F07-apertura-1-enero.md) aprobada) | Con pantalla | Must | Construida |
| F08 | PDF de recuerdo con todos los deseos ([ficha](features/F08-pdf-recuerdo.md), propuesta) | Con pantalla | Must | Construida |
| F09 | Correos: bienvenida y aviso del 1 de enero | Solo datos | Must (bienvenida) / Should (aviso) | Construida |
| F10 | Español e inglés | Con pantalla | Must | Construida |
| F11 | Privacidad, consentimiento, baja con un clic y preguntas frecuentes | Con pantalla | Must | Construida |
| F12 | Antiabuso: límites de intentos y trampa para robots | Solo datos | Must | Construida |
| F13 | Temporada cerrada y «Avísame» para 2028 | Con pantalla | Should | Construida |
| F14 | Opinión del 1 de enero con casilla para publicar | Con pantalla | Should | Construida |
| F15 | Analítica anónima y panel privado de KPIs | Medición | Should | Construida |
| F16 | Vigilancia diaria de salud | Medición | Could | Construida |
| F18 | Recordatorio del 30/12 a las dueñas (sin las creadas en las últimas 24 h) | Correo | Should | Construida (se activa al aplicar 0010) |

## Now

F01 a F16 (todas construidas). Dependencias principales: F03 y F05 dependen de F01; F07 y F08 de F05; F09 de F01 y F07; F15 alimenta F16.

## Next (enero 2027)

| ID | Feature | Motivo |
| --- | --- | --- |
| F17 | Resumen anónimo de la personalización antes del borrado del 31/01 | Que los datos de diseño sobrevivan para 2028 |

## Later (edición 2028)

| ID | Feature | Motivo |
| --- | --- | --- |
| F19 | Doble confirmación de novedades | Decidido por Patricia el 26/12: para el año que viene |
| F21 | Huella de códigos con sal (HMAC) y validación propia en anular_novedades y limite | Seguridad, D8 y D12 |
| F20 | Cloudflare Turnstile | Solo si la vigilancia detecta spam o saturación (Patricia, 26/12) |

## Fuera del backlog

Borrar un sobre ya dejado (decidido no); Buy Me a Coffee (descartado); cifrado de los deseos (decidido no).

## Historial

- v1.1 (26/12/2026): F21 en Later (seguridad para 2028, D8 y D12).
- v1.0 (26/12/2026): aprobado por Patricia (D5, D6).
- v0.2 (26/12/2026): F18 pasa de Later a Now y se construye este año, a petición de Patricia (commit 74014fc).

| Versión | Fecha | Cambio |
| --- | --- | --- |
| 0.1 | 26/12/2026 | Propuesta inicial |
