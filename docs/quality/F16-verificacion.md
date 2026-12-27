# Verificación F16 · Vigilancia diaria de salud

- **Versión:** 1.0 · **Fecha:** 26/12/2026 · **Estado:** CON PENDIENTES
- **Commit probado:** c7e7f8d (main) · **Ficha:** [F16-vigilancia.md](../features/F16-vigilancia.md) v0.1
- **Entorno:** copia local idéntica a la base real (migraciones 0001-0011) + web compilada; reloj del servidor movido para las fechas. Cómo repetirlo: `tests/verificacion/README.md`.
- **Resultado:** 2 de 3 criterios pasan.

| Criterio | Resultado | Evidencia |
| --- | --- | --- |
| F16-CA1 | PASA | Primer parte publicado en el hilo el 27/12 a las 12:49 Canarias: alertas, cifras del día y totales frente a las hipótesis, solo cifras (sin correos, nombres, enlaces ni deseos). |
| F16-CA2 | PASA | Configuración de la tarea revisada: alerta con correo_error, más de 20 límites, más de 80 correos y errores repetidos en Vercel. |
| F16-CA3 | PASA | La tarea solo cuenta; añadida la regla expresa «el parte no incluye correos, nombres, enlaces ni textos» (26/12). |

**F16-CA1 comprobado** con el primer parte (27/12, 12:49 Canarias).
