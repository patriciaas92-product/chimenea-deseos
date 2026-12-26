# Verificación F13 · Temporada cerrada y «Avísame» para 2028

- **Versión:** 1.0 · **Fecha:** 26/12/2026 · **Estado:** EN VERDE
- **Commit probado:** c7e7f8d (main) · **Ficha:** [F13-temporada-cerrada.md](../features/F13-temporada-cerrada.md) v0.1
- **Entorno:** copia local idéntica a la base real (migraciones 0001-0011) + web compilada; reloj del servidor movido para las fechas. Cómo repetirlo: `tests/verificacion/README.md`.
- **Resultado:** 8 de 8 criterios pasan.

| Criterio | Resultado | Evidencia |
| --- | --- | --- |
| F13-CA1 | PASA | todos los textos y el formulario |
| F13-CA1b | PASA | servidor y navegador en 01/01/2027 01:30 Madrid: la portada sale apagada sin ?vista |
| F13-CA2 | PASA | correo «Te avisaremos de la chimenea de 2028» con baja |
| F13-CA3 | PASA | correo no válido |
| F13-CA4 | PASA | versión guardada «aviso-v1-2026-12-25» (la ficha dice aviso-v1: es la misma, con fecha) |
| F13-CA5 | PASA | ver F01-CA10: con el reloj en 1/1, crear responde 410 «cerrada» |
| F13-CA6 | PASA | chimenea ajena abierta, ya en temporada cerrada: texto de 2028 y formulario «Avísame» |
| F13-CA7 | PASA | 10/h por conexión: 200,200,200,200,200,200,200,200,200,200,429; trampa 400 |
