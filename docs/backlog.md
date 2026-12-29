# Backlog · La chimenea de deseos

| Campo | Valor |
| --- | --- |
| Versión | 1.9 |
| Fecha | 29/12/2026 |
| Estado | APROBADO |
| Se basa en | mvp.md v1.0 |

## Reglas del backlog

- Identificadores estables desde F01 (F00 reservado para el entorno). No se renumeran.
- Documentación a posteriori: lo construido figura como «Construida». Pasará a «Verificada» solo con criterios de aceptación y evidencia de prueba.

## Resumen

| ID | Feature | Tipo | Prioridad | Estado |
| --- | --- | --- | --- | --- |
| F01 | Crear chimenea (nombre, pared, correo, código privado) ([ficha](features/F01-crear-chimenea.md), aprobada) | Con pantalla | Must | Verificada ([informe](quality/informe-verificacion.md)) |
| F02 | Compartir (móvil, WhatsApp, historia, imagen, correo, copiar) ([ficha](features/F02-compartir.md), aprobada) | Con pantalla | Must | Verificada ([informe](quality/informe-verificacion.md)) |
| F03 | Dejar un sobre personalizado (tamaño, forma, color, acabado, lacre; deseo de 500) ([ficha](features/F03-dejar-sobre.md), aprobada) | Con pantalla | Must | Verificada ([informe](quality/informe-verificacion.md)) |
| F04 | Escena de la chimenea (6 paredes, repisa de 12, cesta, máximo 30) ([ficha](features/F04-escena.md), aprobada) | Con pantalla | Must | Verificada ([informe](quality/informe-verificacion.md)) |
| F05 | Mi chimenea: entrar con código, «N de 12 uvas», cambiar pared, nombres ocultos ([ficha](features/F05-mi-chimenea.md), aprobada) | Con pantalla | Must | Verificada ([informe](quality/informe-verificacion.md)) |
| F06 | Recuperar el código (enlace de un solo uso, 30 min) ([ficha](features/F06-recuperar-codigo.md), aprobada) | Con pantalla | Must | Verificada ([informe](quality/informe-verificacion.md)) |
| F07 | Apertura del 1 de enero: campanadas, sobres uno a uno, cesta ([ficha](features/F07-apertura-1-enero.md) aprobada) | Con pantalla | Must | Verificada ([informe](quality/informe-verificacion.md)) |
| F08 | PDF de recuerdo con todos los deseos ([ficha](features/F08-pdf-recuerdo.md) aprobada) | Con pantalla | Must | Verificada ([informe](quality/informe-verificacion.md)) |
| F09 | Correos: bienvenida y aviso del 1 de enero ([ficha](features/F09-correos.md), aprobada) | Solo datos | Must (bienvenida) / Should (aviso) | Verificada ([informe](quality/informe-verificacion.md)) |
| F10 | Español e inglés ([ficha](features/F10-idiomas.md), aprobada) | Con pantalla | Must | Verificada ([informe](quality/informe-verificacion.md)) |
| F11 | Privacidad, consentimiento, baja con un clic y preguntas frecuentes ([ficha](features/F11-privacidad.md), aprobada) | Con pantalla | Must | Verificada ([informe](quality/informe-verificacion.md)) |
| F12 | Antiabuso: límites de intentos y trampa para robots ([ficha](features/F12-antiabuso.md), aprobada) | Solo datos | Must | Verificada ([informe](quality/informe-verificacion.md)) |
| F13 | Temporada cerrada y «Avísame» para 2028 ([ficha](features/F13-temporada-cerrada.md), aprobada) | Con pantalla | Should | Verificada ([informe](quality/informe-verificacion.md)) |
| F14 | Opinión del 1 de enero con casilla para publicar ([ficha](features/F14-opinion.md), aprobada) | Con pantalla | Should | Verificada ([informe](quality/informe-verificacion.md)) |
| F15 | Analítica anónima y panel privado de KPIs ([ficha](features/F15-analitica-panel.md), aprobada) | Medición | Should | Verificada ([informe](quality/informe-verificacion.md)) |
| F16 | Vigilancia diaria de salud ([ficha](features/F16-vigilancia.md), aprobada) | Medición | Could | Verificada ([informe](quality/informe-verificacion.md)) |
| F18 | Recordatorio del 30/12 a las dueñas (sin las creadas en las últimas 24 h) ([ficha](features/F18-recordatorio.md), aprobada) | Correo | Should | Verificada ([informe](quality/informe-verificacion.md)) |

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
| F22 | Ajustes menores de la base: índice en limites (k, at), índice en recuperaciones.chimenea_id y CHECK de longitud en suscriptores.email | Avisos de la auditoría del 26/12; esperar a tener un Supabase de pruebas (Patricia, 26/12) |
| F20 | Cloudflare Turnstile | Solo si la vigilancia detecta spam o saturación (Patricia, 26/12) |
| F23 | Repisa con los sobres más recientes: a partir del 13.º, el nuevo se coloca en la repisa y el más antiguo pasa a la cesta, para que quien deja su sobre lo vea en la estantería (Propuesta) | Idea de Patricia (27/12): que los nuevos caigan en la cesta queda feo. Decidido (Patricia, 27/12): la repisa rota solo hasta la noche del 31/12; el 1 de enero las 12 uvas siguen siendo los 12 primeros sobres (premia a quien se animó antes), así que la escena del 1/1 vuelve a ese orden. Afecta también a F07 (orden de apertura), F08 (PDF) y las imágenes de compartir |

## Fuera del backlog

Borrar un sobre ya dejado (decidido no); Buy Me a Coffee (descartado); cifrado de los deseos (decidido no).

## Historial

- v1.8 (27/12/2026): F16 Verificada con el primer parte diario (D35); ya están todas verificadas.
- v1.7 (27/12/2026): F23 en Later, idea de Patricia para 2028 (repisa con los más recientes); las 12 uvas del 1/1 siguen siendo los 12 primeros.
- v1.6 (26/12/2026): idea para 2028: botón «Quitar este sobre» para la dueña (D31; este año se hace a mano por correo).
- v1.5 (26/12/2026): F08 sigue Verificada con su ficha v1.1 (PDF fiel, D29); solo cambia la referencia.
- v1.4 (26/12/2026): F22 en Later (avisos menores de la auditoría de la base, para 2028).
- v1.3 (26/12/2026): fichas aprobadas (D21); todas Verificada salvo F16 (Aprobada, falta el primer parte).
- v1.2 (26/12/2026): F07 y F08 pasan a Verificada (informe de verificación); solo cambia el estado.
- v1.1 (26/12/2026): F21 en Later (seguridad para 2028, D8 y D12).
- v1.0 (26/12/2026): aprobado por Patricia (D5, D6).
- v0.2 (26/12/2026): F18 pasa de Later a Now y se construye este año, a petición de Patricia (commit 74014fc).

| Versión | Fecha | Cambio |
| --- | --- | --- |
| 0.1 | 26/12/2026 | Propuesta inicial |
| 1.9 | 29/12/2026 | F04/RN1: tope de 30 sobres (D37) |
