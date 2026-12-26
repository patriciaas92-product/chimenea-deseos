# Verificación F07 · Apertura del 1 de enero

- **Versión:** 1.0 · **Fecha:** 26/12/2026 · **Estado:** EN VERDE
- **Commit probado:** c7e7f8d (main) · **Ficha:** [F07-apertura-1-enero.md](../features/F07-apertura-1-enero.md) v1.0
- **Entorno:** copia local idéntica a la base real (migraciones 0001-0011) + web compilada; reloj del servidor movido para las fechas. Cómo repetirlo: `tests/verificacion/README.md`.
- **Resultado:** 15 de 15 criterios pasan.

| Criterio | Resultado | Evidencia |
| --- | --- | --- |
| F07-CA1 | PASA | cerrada: contador, cuenta atrás y nada de nombres ni textos |
| F07-CA2 | PASA | respuesta: open=false; campos del sobre: id,from_name,size,shape,color,finish,seal,seal_color,msg |
| F07-CA3 | PASA | saludo, contador y botón |
| F07-CA4 | PASA | ×Uva 1 de 3Un deseo de Amiga 1Deseo número 1 ✨🎉❤️— Amiga 1Siguiente uva |
| F07-CA5 | PASA | ×Uva 2 de 3Un deseo de Amiga 2Deseo número 2 ✨🎉❤️— Amiga 2Siguiente uva |
| F07-CA6 | PASA | antes de leer las 12: sin «Abrir la cesta» true; después: true; carta: «De la cesta · 1 de 3» |
| F07-CA7 | PASA | ×Uva 3 de 4Un deseo de Amiga 3Deseo número 3 ✨🎉❤️— Amiga 3Siguiente uva |
| F07-CA8 | PASA | tras recargar sigue «Has leído 2 de 3» |
| F07-CA9 | PASA | leidos_todos 0→1 (tras recargar sigue en uno) |
| F07-CA10 | PASA | sin sobres |
| F07-CA11 | PASA | se abrió sola 1 s después de la hora, sin recargar |
| F07-CA12 | PASA | Madrid y Canarias: 2026-12-31 23:00:00+00/2027-01-01 00:00:00+00 |
| F07-CA13 | PASA | visitante; servidor {"error":"cerrada"} |
| F07-CA14 | PASA | ver F05-CA9 y F05-CA10 (mismo formulario y límite) |
| F07-CA15 | PASA | móvil 60 s adelantado: echada a la pantalla del código: false; se abrió: true; peticiones a /api/mi limitadas por D14 |
