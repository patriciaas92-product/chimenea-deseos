# Verificación F03 · Dejar un sobre personalizado

- **Versión:** 1.0 · **Fecha:** 26/12/2026 · **Estado:** EN VERDE
- **Commit probado:** c7e7f8d (main) · **Ficha:** [F03-dejar-sobre.md](../features/F03-dejar-sobre.md) v0.1
- **Entorno:** copia local idéntica a la base real (migraciones 0001-0011) + web compilada; reloj del servidor movido para las fechas. Cómo repetirlo: `tests/verificacion/README.md`.
- **Resultado:** 15 de 15 criterios pasan.

| Criterio | Resultado | Evidencia |
| --- | --- | --- |
| F03-CA1 | PASA | pressed por defecto: ES/Grande/Rectangular//Liso/Corazón/; aria del color: Rosa |
| F03-CA2 | PASA | la vista previa cambia: true; grupo de color de lacre visible tras «Sin lacre»: 0 |
| F03-CA3 | PASA | largo aceptado 500; contador «500/500»: true |
| F03-CA4 | PASA | aviso, «Crea la tuya», contador 1 de 12 y 1 sobre en la base |
| F03-CA5 | PASA | sin nombre ni deseo |
| F03-CA6 | PASA | 501 caracteres: HTTP 400 |
| F03-CA7 | PASA | color «fucsia»: HTTP 400 |
| F03-CA8 | PASA | 2 envíos simultáneos al 25.º: 200/409 ([{"id":"f7a29f8c-c20c-4c7d-87f1-23e920c9fc26"},{"error":"llena"}]); total 25 |
| F03-CA8b | PASA | mensaje para quien pierde la carrera del 25.º |
| F03-CA9 | PASA | /c/no-existe-zzzz |
| F03-CA10 | PASA | pantalla sin formulario; servidor 409 {"error":"cerrada"} |
| F03-CA11 | PASA | misma chimenea y conexión: 200,200,200,200,200,200,200,200,200,200,200,200,200,200,200,429; 31 a varias desde una conexión, el 31.º: 429 |
| F03-CA12 | PASA | trampa 400; 0,9 s 400; reloj +5 min 200 |
| F03-CA13 | PASA | respuesta pública: {"slug":"lucia-dkbuwrfs","owner_name":"Lucía","wall":"madera","lang":"es","unlock_at":"2026-12-31T23:00:00+00:00","open":false,"sobres":[{"id":"fe9a6127-a0de-44 |
| F03-CA14 | PASA | URL tras «Crea la tuya»: / |

**Nota 26/12 17:55 (D33, F03 v1.1):** pantalla de gracias tras dejar el sobre. Repetidas en local g1b (35/35, F03-CA4 nuevo: panel de gracias sin formulario, «Crea la tuya», «Dejar otro sobre» vuelve al formulario con el contador; F03-CA14 sigue contando «tras_sobre»), g1 (13/13) y g3b (12 PASA + F11-CA6, que solo se comprueba en producción). Capturas en ordenador y en iPhone 13.

**Nota 27/12 (D36, F03 v1.2):** «Crea la tuya» abre directo el formulario. En local: abre «Paso 1 de 2» sin pasar por la portada, visitas a portada +0, crear_inicio +1 con el canal conservado (wa), crear_ok tras_sobre +1. g1b 35/35 y g1 13/13.
