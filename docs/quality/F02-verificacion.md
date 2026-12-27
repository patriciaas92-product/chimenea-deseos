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

## 26/12/2026 · Imágenes fieles (D32)

Historia, cuadrada y vista previa generadas en local con las 6 paredes (ES y EN, 3 a 14 sobres) y por la ruta real de la web compilada (/c/[slug]/historia: 200 en 0,9 s). g2: 22/22 PASA. F02-CA11 PASA. Capturas: /mnt/project-files/chimenea/diseno/historias-fiel-6-paredes.png y cuadrada-y-vista-previa-fiel.png.

**Nota 27/12 (F02, arreglo):** «Historia de Instagram o estado» a veces descargaba la imagen en iPhone: Safari solo abre el menú de compartir justo al tocar, y el botón esperaba antes a generar la imagen. Ahora la imagen se prepara al abrir la pantalla y, si se cierra el menú, no descarga. Simulado en local con el bloqueo de Safari (antes: descarga; ahora: abre el menú) y g2 22/22. Confirmado por Patricia en su iPhone el 27/12 a las 09:35: funciona.
