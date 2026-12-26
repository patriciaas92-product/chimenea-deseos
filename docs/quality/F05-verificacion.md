# Verificación F05 · Mi chimenea (antes del 1 de enero)

- **Versión:** 1.0 · **Fecha:** 26/12/2026 · **Estado:** EN VERDE
- **Commit probado:** c7e7f8d (main) · **Ficha:** [F05-mi-chimenea.md](../features/F05-mi-chimenea.md) v0.1
- **Entorno:** copia local idéntica a la base real (migraciones 0001-0011) + web compilada; reloj del servidor movido para las fechas. Cómo repetirlo: `tests/verificacion/README.md`.
- **Resultado:** 11 de 11 criterios pasan.

| Criterio | Resultado | Evidencia |
| --- | --- | --- |
| F05-CA1 | PASA | entra con el código y ve «3 de 12 uvas» |
| F05-CA2 | PASA | URL tras entrar: /mi |
| F05-CA3 | PASA | al recargar entra sola |
| F05-CA4 | PASA | sin nombres ni textos en pantalla; uvas encendidas: 3 |
| F05-CA5 | PASA | 15 sobres: true; 25: true |
| F05-CA6 | PASA | respuesta: {"slug":"lucia-g76jura3","owner_name":"Lucía","wall":"madera","unlock_at":"2026-12-31T23:00:00+00:00","open":false,"sobres":[{"id":"eb88d612-cb87-4173-93d4-555cc01861c9","from_name":null,"size":"grand |
| F05-CA7 | PASA | guardada «rayas»; tras recargar «Rayas oliva»; si falla el guardado queda «Rayas oliva» |
| F05-CA8 | PASA | vuelve a la pantalla del código y al recargar sigue fuera |
| F05-CA9 | PASA | código ZZZZ-9999 |
| F05-CA10 | PASA | intento 30: 404; intento 31: 429 |
| F05-CA11 | PASA | pantalla «Se abren en 5 d 13 h 19 min»; esperado 5 d 13 h 19 min hasta 1/1 00:00 Madrid |
