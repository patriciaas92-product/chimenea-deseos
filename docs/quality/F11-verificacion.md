# Verificación F11 · Privacidad, consentimiento, baja y preguntas frecuentes

- **Versión:** 1.0 · **Fecha:** 26/12/2026 · **Estado:** EN VERDE
- **Commit probado:** c7e7f8d (main) · **Ficha:** [F11-privacidad.md](../features/F11-privacidad.md) v0.1
- **Entorno:** copia local idéntica a la base real (migraciones 0001-0011) + web compilada; reloj del servidor movido para las fechas. Cómo repetirlo: `tests/verificacion/README.md`.
- **Resultado:** 7 de 7 criterios pasan.

| Criterio | Resultado | Evidencia |
| --- | --- | --- |
| F11-CA1 | PASA | pie de portada: /preguntas; ES y EN en las dos páginas; preguntas enlaza la política: true · la política se enlaza desde preguntas y desde cada formulario, no desde el pie de la portada |
| F11-CA2 | PASA | contiene Patricia Álvarez, hola@chimeneadedeseos.app, Supabase, Vercel, Resend, 31 de enero, consentimiento, interés legítimo |
| F11-CA3 | PASA | al abrir el enlace sigue suscrita hasta pulsar |
| F11-CA4 | PASA | fila tras la baja: ∅/∅/t/v2-2026-12-25 |
| F11-CA5 | PASA | enlace inválido: aviso con hola@ ✓. Enlace ya usado: vuelve a decir «Listo, ya no te escribiremos» (inofensivo; la ficha debe decir eso) |
| F11-CA6 | PASA | base real: tarea purgar-cada-hora «15 * * * *»; 3 ejecuciones correctas desde la migración, la última hoy 09:15 UTC |
| F11-CA7 | PASA | crear: true; sobre: true; Avísame (?vista=2027): true |
