# Regresión completa · 29/12/2026

- **Commit probado:** 8f14724 (main, publicado; código de e72d4a6). Cambios desde la última regresión: tope de 30 sobres (D37, migración 0012), canal «li» (migración 0013), pantalla de gracias (D33), canal en crear_ok (D34), «Crea la tuya» directo al formulario (D36), botón de historia en iPhone, `utm_content` en /p.
- **Cómo:** la copia local de siempre (tests/verificacion/), con 0012 y 0013 aplicadas en local; web compilada en 3100 y en 3101 con el reloj movido al 01/01/2027 00:30.

| Guion | Resultado |
| --- | --- |
| g1 (crear, fechas) | 13/13 PASA |
| g1b (sobre, tope) | 35/35 PASA, incluido F03-CA8 con dos envíos a la vez al 30.º (uno entra, el otro «llena») y F05-CA5 «llena: 30 sobres» |
| g2 (compartir) | 22/22 PASA |
| g3 (correos, crons) | 16/16 PASA |
| g3b | 12/12 PASA + F11-CA6 comprobado en producción (`purgar-cada-hora` correcto a las 10:15 UTC) |
| g4 (panel, temporada cerrada) | 17/17 PASA |
| g4b | 2/2 PASA |
| g5 (PDF, apertura) | 29/29 PASA |

**146/146 automáticas PASA.** `npm audit --omit=dev`: 0 vulnerabilidades.

## Producción (solo lectura)

- `dejar_sobre` corta en 30; `eventos_canal_check` y `registrar_evento` aceptan «li» (probado con un evento dentro de una transacción deshecha: no se guardó nada).
- Permisos: `dejar_sobre` y `registrar_evento` solo para service_role (anon no).
- Advisors de seguridad: solo el INFO «RLS sin políticas», intencionado (sin cambios).
- Vercel: despliegue de e72d4a6 READY, 0 errores de ejecución en la última hora.
