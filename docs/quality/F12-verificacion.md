# Verificación F12 · Antiabuso: límites de intentos y trampa para robots

- **Versión:** 1.0 · **Fecha:** 26/12/2026 · **Estado:** EN VERDE
- **Commit probado:** c7e7f8d (main) · **Ficha:** [F12-antiabuso.md](../features/F12-antiabuso.md) v0.1
- **Entorno:** copia local idéntica a la base real (migraciones 0001-0011) + web compilada; reloj del servidor movido para las fechas. Cómo repetirlo: `tests/verificacion/README.md`.
- **Resultado:** 6 de 6 criterios pasan.

| Criterio | Resultado | Evidencia |
| --- | --- | --- |
| F12-CA1 | PASA | servidor 429 {"error":"limite"}; pantalla: «Demasiados intentos seguidos.» |
| F12-CA2 | PASA | campo trampa en crear/sobre/avisame/opinión: 400,400,400,400 |
| F12-CA3 | PASA | en 0,5 s: 400,400,400,400 |
| F12-CA4 | PASA | navegador con el reloj 10 min adelantado deja su sobre |
| F12-CA5 | PASA | filas con una IP de prueba (10.0.x.x) en claro en límites, eventos, suscriptores u opiniones: 0 |
| F12-CA6 | PASA | evento limite (dato codigo) |
