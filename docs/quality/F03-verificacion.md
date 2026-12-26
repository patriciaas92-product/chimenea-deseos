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
