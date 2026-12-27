# Informe de verificación · La chimenea de deseos

- **Versión:** 1.4 · **Fecha:** 27/12/2026 · **Estado:** APROBADO (1.2: D23; 1.3: D30; 1.4: D35)
- **Commit probado:** 9fcce42 (main, publicado en producción). La v1.0 probó c7e7f8d.
- **Se basa en:** fichas de `docs/features/` (F07 v1.0 y F08 v1.1 aprobadas, D18 y D29; el resto v1.0 aprobadas el 26/12, D21; F09 v1.1 y F18 v1.2 con las tandas de D24), `docs/tech/data-model.md` v1.1, `docs/quality/seguridad.md` v2.1 (repaso de los cambios, sin hallazgos críticos, altos ni medios) y las verificaciones `docs/quality/F*-verificacion.md`.
- **Cómo se probó:** copia local de la base real (mismas migraciones; se comprobó que columnas y funciones coinciden con producción) y la web compilada, con Playwright. Para el 1 de enero, el 30/12 y el 31/12 se movió el reloj del servidor y del navegador. Los correos se capturaron sin enviarlos. En producción no se creó ningún dato de prueba.

## Resultado

**152 de 152 criterios pasan (v1.4: F16-CA1 comprobado con el primer parte del 27/12).**

**Veredicto:** las 17 features **Verificadas**, también F16 con el primer parte. Seguridad v2.1 sin Críticos ni Altos en FALLA: nada impide seguir en producción.

| Feature | Criterios | Resultado | Estado propuesto |
| --- | --- | --- | --- |
| F01 Crear | 14 | 14 pasan | **Verificada** |
| F02 Compartir | 10 | 10 pasan | **Verificada** |
| F03 Dejar un sobre | 15 | 15 pasan | **Verificada** |
| F04 Escena | 7 | 7 pasan | **Verificada** |
| F05 Mi chimenea | 11 | 11 pasan | **Verificada** |
| F06 Recuperar el código | 8 | 8 pasan (tras arreglo; confirmado en producción por Patricia) | **Verificada** |
| F07 Apertura del 1/1 | 15 | 15 pasan | **Verificada** |
| F08 PDF | 15 | 15 pasan (CA14 añadido por D29) | **Verificada** |
| F09 Correos | 9 | 9 pasan | **Verificada** |
| F10 Idiomas | 7 | 7 pasan | **Verificada** |
| F11 Privacidad | 7 | 7 pasan | **Verificada** |
| F12 Antiabuso | 6 | 6 pasan | **Verificada** |
| F13 Temporada cerrada | 8 | 8 pasan | **Verificada** |
| F14 Opinión | 6 | 6 pasan | **Verificada** |
| F15 Analítica y panel | 5 | 5 pasan | **Verificada** |
| F16 Vigilancia diaria | 3 | 3 pasan | Verificada (27/12) |
| F18 Recordatorio | 6 | 6 pasan | **Verificada** |

## Repaso completo sobre 9fcce42 (26/12, 10:30)

Se repitió toda la batería tras los cambios de compartir (070ea94) y del recordatorio (06c3724, 9fcce42).

- **146 pruebas automáticas pasan, 0 fallan**, de F01 a F18. Además, F11-CA6 se comprobó en producción: el borrado programado corrió bien a las 08:15, 09:15 y 10:15 UTC.
- No apareció ningún fallo nuevo de la web. Sí se arreglaron 7 comprobaciones del propio guion de pruebas que estaban desfasadas respecto a las fichas aprobadas: F09-CA5 (el orden de los correos ES/EN no es fijo), F11-CA5 (un enlace usado dice «Listo», como pide la ficha), F13-CA4 (versión aviso-v1-2026-12-25), F15-CA2/CA4/CA5 (columnas y secciones actuales del panel) y la lectura del texto del PDF (F08-CA5/CA6). F04-CA1, F10-CA5 y F08-CA13 pasan a comprobarse solas, además de la revisión visual de las capturas.
- F16-CA1 comprobado el 27/12 con el primer parte diario (12:49 Canarias).

## Fallos encontrados hoy y arreglados

| Qué fallaba | Dónde | Arreglo |
| --- | --- | --- |
| La recarga de medianoche saturaba el servidor y echaba a la dueña | F07 | D14 (4857c20) |
| Emojis como símbolos raros en el PDF | F08 | D16 (cfe7298) |
| La trampa para robots rechazaba a personas con el reloj adelantado | F01, F03, F12 | D19 (becd297) |
| 6 sobres al día por wifi era poco para una cena familiar | F03 | D20 (daec447) |
| **El enlace para recuperar el código decía «caducado» nada más abrirlo** | F06 | d652ff0, confirmado en producción |
| «2 deseos de 1 persona que te quieren» en el PDF | F08 | c7e7f8d |

Además, a petición de Patricia: el mensaje para copiar y pegar sale siempre a la vista (070ea94).

## Fichas ajustadas a lo construido

F02 (mensaje a la vista), F11-CA1 (dónde se enlaza la política), F11-CA5 (un enlace de baja ya usado vuelve a decir «Listo»), F13-CA4 (versión exacta) y F18-CA3 (el recordatorio no lleva el código).

## Lo que estas pruebas no cubren

- Entrega real de correos: Resend no se llamó en las pruebas. La entrega real solo está comprobada con la recuperación del código (Patricia, 26/12) y con las pruebas de los días anteriores.
- Las tareas programadas de Vercel (11:00 UTC) y de Supabase se comprobaron por su configuración y por la ejecución de la ruta, no esperando a que salten solas. La de borrado sí consta como ejecutada cada hora en producción.
- Navegadores probados: Chromium (ordenador y móvil emulado). No Safari real.

## Repaso v1.3 · PDF fiel (D29)

- **Commit probado:** 9a79636. F08 v1.1 añade F08-CA14 (la portada y cada deseo muestran los sobres como se eligieron).
- **Local:** 7 PDF (6 paredes, ES y EN, todas las combinaciones de sobre) revisados a ojo contra la escena de la web; g5 29/29 PASA. Guion: `tests/verificacion/pdf-paredes.tsx`.
- **Producción:** chimenea temporal (prueba-pdf@example.com) creada por SQL, PDF descargado (200, 4 páginas, ES y EN) y borrada; base verificada a 0. Se arregló el ancho de la etiqueta de la cesta en inglés.
- **Seguridad:** el cambio no lee ni guarda datos nuevos; el servidor descarga además las fuentes Fraunces e Inter de Google Fonts, igual que ya hacía con Cormorant. Si fallan, el PDF sale con la fuente de reserva.

## Repaso v1.4 · F16 (27/12)

El primer parte de la «Vigilancia diaria» llegó al hilo el 27/12 a las 12:49 Canarias con alertas, cifras del día y totales frente a las hipótesis, y solo cifras. F16-CA1 pasa y F16 queda Verificada. Desde la v1.3 también se publicaron, con su propia nota de verificación: utm_content en /p (F15), pantalla de gracias (D33, F03 v1.1), canal en crear_ok (D34, F01 v1.1) y el arreglo del botón de historia en iPhone (F02, confirmado por Patricia).
