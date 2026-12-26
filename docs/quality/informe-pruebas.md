# Informe de pruebas · La chimenea de deseos

- **Versión:** 1.0 · **Fecha:** 26/12/2026 · **Estado:** PROPUESTA · **Commit probado:** a8c29de
- **Se basa en:** informe-verificacion.md v1.3 (D30), regresion-2026-12-26.md, seguridad.md v2.1 (D26), auditoría en tech/entorno.md. Versión editable: https://claude.ai/artifact/FyUTEGxMF92ZYVWvSjk5W5

## Resumen

La web publicada (commit a8c29de) pasa las 146 comprobaciones automáticas de 16 features, más 6 pruebas en la web real. No queda ningún fallo abierto.

| Bloque | Pruebas | Resultado |
| --- | --- | --- |
| Criterios de aceptación automáticos (8 guiones) | 146 | 146 pasan |
| Pruebas en la web real | 6 | 6 pasan |
| Revisión visual del PDF (6 paredes, ES y EN) | 7 PDF | Correctos |
| Revisión de seguridad v2.0 y repaso v2.1 | Todo el proyecto | Sin hallazgos críticos, altos ni medios |
| Auditoría de la base de datos | 10 tablas | 0 bloquean, 0 a corregir, 5 avisos menores |
| Dependencias (npm audit) | — | 0 vulnerabilidades |

Veredicto: 16 features Verificadas. F16 (vigilancia diaria) queda pendiente del primer parte, el 27/12 a las 12:47.

## Cómo se probó

Casi todo se probó en una copia local para no crear datos en la web real, que solo tiene una base de datos.

- **Copia local:** Postgres 16 con las mismas migraciones que producción y la web compilada. Columnas y funciones se comprobaron iguales a las de producción.
- **Reloj movido:** un servidor con la fecha del 1/1/2027, el 30/12 o el 31/12 para probar la apertura, los recordatorios y el cierre de temporada.
- **Correos capturados:** se generan y se revisan, pero no se envían por Resend.
- **Navegador automático:** Playwright (Chromium de ordenador y móvil emulado). Cada comprobación deja PASA o FALLA con su evidencia.
- **Web real:** solo lecturas y pruebas concretas aprobadas por Patricia, con datos temporales @example.com que se borraron después.

Los guiones están en el repo, en tests/verificacion/, para repetirlos cuando haya cambios.

## Resultados por feature

Todas las comprobaciones automáticas pasan en la última ejecución, el 26/12 por la tarde, sobre la versión publicada.

| Feature | Comprobaciones | Resultado | Qué se comprobó, en resumen |
| --- | --- | --- | --- |
| F01 Crear chimenea | 14 | 14 pasan | Pasos, título y pared; código que solo se guarda como huella; casilla de novedades con prueba de consentimiento; cierre el 1/1 según la zona horaria (Madrid 410, Nueva York 200); límites de intentos; trampa para robots |
| F02 Compartir | 10 + 1 visual | 11 pasan | Copiar enlace y mensaje, WhatsApp, correo, compartir del móvil; imagen de historia 1080×1920 y cuadrada; vista previa del enlace; el código nunca aparece; imagen fiel a la chimenea con las 6 paredes (CA11) |
| F03 Dejar un sobre | 15 | 15 pasan | Opciones del sobre y vista previa; 500 caracteres como máximo; valores no permitidos rechazados; dos personas a la vez por el sobre 25 (una entra, la otra ve el aviso); 15 sobres al día por conexión |
| F04 Escena | 7 | 7 pasan | 6 paredes y guirnaldas; colores reales de los sobres; cesta desde el sobre 13 con su etiqueta; móvil de 390 px con 2 filas |
| F05 Mi chimenea | 11 | 11 pasan | Entrar con el código y quedarse dentro; contador de uvas sin nombres ni textos; cuenta atrás exacta; cambiar de pared; salir; límite de 30 intentos |
| F06 Recuperar el código | 8 | 8 pasan | Correo con enlace de un solo uso; misma respuesta exista o no el correo; el código anterior deja de valer; caduca a los 30 min |
| F07 Apertura del 1 de enero | 15 | 15 pasan | Cerrada hasta la medianoche local; uvas de una en una y luego la cesta; se abre sola sin recargar; móvil con el reloj adelantado |
| F08 PDF de recuerdo | 14 + 1 visual | 15 pasan | Solo al leer todos los sobres; textos de portada; orden de uvas y cesta; emojis como dibujos; deseo de 500 caracteres; ES y EN; sobres y chimenea como se eligieron (CA14) |
| F09 Correos | 8 | 8 pasan | Bienvenida con código y enlace; baja solo con casilla; aviso del 1/1 en tandas de 80 al día sin repetir; ruta protegida con clave |
| F10 Idiomas | 7 | 7 pasan | Idioma del navegador; cambio sin recargar; los tres correos en el idioma elegido |
| F11 Privacidad | 7 | 6 en local + 1 en la web real | Política completa en ES y EN; baja con un clic; enlace de baja ya usado; borrado automático cada hora (CA6, en producción) |
| F12 Antiabuso | 6 | 6 pasan | Límites con aviso en pantalla; campo trampa y tiempo mínimo en los 4 formularios; ninguna IP guardada en claro |
| F13 Temporada cerrada | 8 | 8 pasan | Portada apagada desde el 1/1; formulario «Avísame» con su correo y su baja; límite y trampa |
| F14 Opinión | 6 | 6 pasan | Solo tras abrir; nombre solo con permiso; límite de envíos |
| F15 Analítica y panel | 5 | 5 pasan | 19 tipos de evento, todos previstos; panel con clave; 39 de 39 contadores iguales a la consulta directa |
| F16 Vigilancia diaria | 1 | Pendiente | Se comprueba con el primer parte, el 27/12 a las 12:47 |
| F18 Recordatorio 30 y 31/12 | 6 | 6 pasan | 25 correos el 30 y 25 el 31, las más antiguas primero; no a las creadas hace menos de 24 h; fuera de fecha no envía |

El detalle de cada criterio, con su evidencia, está en el repo: docs/quality/F\*-verificacion.md y docs/quality/regresion-2026-12-26.md.

## Pruebas en la web real

Las 6 pruebas hechas en chimeneadedeseos.app salieron bien, y los datos temporales se borraron.

| Fecha | Prueba | Resultado |
| --- | --- | --- |
| 26/12 | PDF fiel: chimenea temporal con pared de fiesta y 14 sobres | 200 en 2,6 s (ES) y 1,3 s (EN), 4 páginas, guirnalda y sobres correctos; se arregló la etiqueta de la cesta en inglés. Borrada, base a 0 |
| 26/12 | Vista previa del enlace con la chimenea nueva | 200 en 0,6 s, guirnalda y letras correctas |
| 26/12 | PDF con 13 sobres, emojis y un deseo de 500 caracteres | 200 en 3,5 s (ES) y 1,8 s (EN), 4 páginas. Borrada, base a 0 |
| 26/12 | Borrado automático cada hora (F11-CA6) | Ejecutado a las 08:15, 09:15 y 10:15 UTC |
| 26/12 | Recuperar el código con un correo real | Funciona; lo comprobó Patricia |
| 26/12 | Safari en un iPhone real | Correcto; lo comprobó Patricia |

## Seguridad y base de datos

No hay hallazgos críticos, altos ni medios abiertos. Quedan 3 riesgos bajos, 2 de ellos aceptados por Patricia para arreglarlos en 2028.

| Revisión | Resultado |
| --- | --- |
| Secretos en el código, el historial de Git y lo que descarga el navegador | Ninguno; sin source maps públicos |
| Acceso a los datos | Seguridad por filas en las 10 tablas; ninguna tabla ni función accesible sin la clave del servidor (sin clave, 401) |
| Funciones de la base | Las 24 fijan su ruta de búsqueda y solo las ejecuta el servidor |
| Entradas | Validadas en el servidor; textos demasiado largos rechazados (D10); sin HTML inyectable |
| Cabeceras de la web | Política de contenido ampliada (D11) |
| Avisos de Supabase | Solo el informativo «tablas sin políticas», que es intencionado |
| Dependencias | 0 vulnerabilidades, también con fontkit, que es nueva |
| Auditoría de la base frente al modelo de datos | 10 tablas iguales al modelo; 0 bloquean, 0 a corregir, 5 avisos menores pasados a 2028 (F22) |

**Riesgos bajos que quedan:**

- Huella del código sin sal (D8): aceptado, se arregla en 2028.
- El código se guarda en el navegador hasta pulsar «Salir» (D9): aceptado.
- La trampa para robots se puede falsear con un robot hecho a medida (D19). Si hubiera spam, el siguiente paso es Cloudflare Turnstile.

## Fallos encontrados y arreglados

Las pruebas encontraron 7 fallos de la web y 1 de configuración. Todos están arreglados y publicados.

| Qué fallaba | Feature | Arreglo |
| --- | --- | --- |
| El enlace para recuperar el código decía «caducado» nada más abrirlo | F06 | d652ff0, confirmado en producción por Patricia |
| La recarga de medianoche saturaba el servidor y echaba a la dueña | F07 | D14 |
| Los emojis salían como símbolos raros en el PDF | F08 | D16 |
| El PDF decía «2 deseos de 1 persona que te quieren» | F08 | c7e7f8d |
| La trampa para robots rechazaba a personas con el reloj adelantado | F01, F03, F12 | D19 |
| 6 sobres al día por wifi era poco para una cena familiar | F03 | D20 (ahora 15) |
| La etiqueta de la cesta del PDF se quedaba corta en inglés | F08 | 9a79636 |
| Una publicación intermedia falló por un error de tipos en un guion de prueba; la web siguió con la versión anterior | — | 00f7e9a |

Además se corrigieron 7 comprobaciones del propio guion de pruebas que estaban desfasadas respecto a las fichas aprobadas. No eran fallos de la web.

## Lo que las pruebas no cubren

Hay cuatro huecos conocidos. Ninguno bloquea el lanzamiento.

- **Envío real de los correos del 30/12, 31/12 y 1/1:** se generaron y se revisaron capturados, sin enviarlos. Resend sí envía de verdad la bienvenida y la recuperación del código.
- **Tareas programadas de Vercel (11:00 UTC):** se probó la ruta con la fecha simulada, no que Vercel la lance sola el día. El borrado de Supabase sí consta ejecutado cada hora.
- **Navegadores:** Chromium automático y Safari en un iPhone real. No se probaron Firefox ni Safari de ordenador.
- **Carga:** no se probó con muchas personas a la vez. El límite real es Resend gratis, con 100 correos al día, ya repartidos en tandas (D25).

**Pendiente:** F16-CA1, el primer parte diario del 27/12 a las 12:47. Si sale bien, F16 pasa a Verificada.
