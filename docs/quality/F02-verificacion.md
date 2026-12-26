# Verificación F02 · Compartir la chimenea

- **Versión:** 1.0 · **Fecha:** 26/12/2026 · **Estado:** EN VERDE
- **Commit probado:** c7e7f8d (main) · **Ficha:** [F02-compartir.md](../features/F02-compartir.md) v0.1
- **Entorno:** copia local idéntica a la base real (migraciones 0001-0011) + web compilada; reloj del servidor movido para las fechas. Cómo repetirlo: `tests/verificacion/README.md`.
- **Resultado:** 10 de 10 criterios pasan.

| Criterio | Resultado | Evidencia |
| --- | --- | --- |
| F02-CA1 | PASA | portapapeles: http://localhost:3100/c/lucia-pk7jd2gf?d=copia |
| F02-CA2 | PASA | {"title":"Mi chimenea de deseos","text":"He encendido mi chimenea de deseos 🔥 ¿Me dejas un sobre con tu deseo para 2027? Se abre el 1 de enero:","url":"http://localhost:3100/c/lucia-pk7jd2gf?d=nativo"} |
| F02-CA3 | PASA | texto: He encendido mi chimenea de deseos 🔥 ¿Me dejas un sobre con tu deseo para 2027? Se abre el 1 de enero: http://localhost:3100/c/lucia-pk7jd2gf?d=wa |
| F02-CA4 | PASA | imagen 1080×1920 (mi-chimenea-2027-historia.png); nota: Imagen descargada. |
| F02-CA5 | PASA | archivo mi-chimenea-2027.png |
| F02-CA6 | PASA | mailto:?subject=¿Me dejas un deseo para 2027?&body=¡Hola!  He encendido mi chimenea de deseos 🔥 ¿Me dejas un sobre con tu deseo para 2027? Se abre el 1 de enero:  http://localhost:3100/c/lucia-pk7jd2 |
| F02-CA7 | PASA | portapapeles: He encendido mi chimenea de deseos 🔥 ¿Me dejas un sobre con tu deseo para 2027? Se abre el 1 de enero: http://localhost:3100/c/lucia-pk7jd2 |
| F02-CA8 | PASA | eventos con canal wa: 0 → 1 (visita) |
| F02-CA9 | PASA | el código no está en enlace, mensajes ni rutas de imagen (); las imágenes solo reciben el enlace público |
| F02-CA10 | PASA | og:image /c/lucia-pk7jd2gf/opengraph-image?df960f61c8bdfbc9 → 200 image/png |

**Cambio pedido por Patricia (070ea94):** el «Mensaje para copiar y pegar» sale siempre a la vista, fuera de «Más opciones». F02-CA7 se volvió a comprobar tras el cambio.
