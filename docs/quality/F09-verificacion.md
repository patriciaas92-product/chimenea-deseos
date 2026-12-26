# Verificación F09 · Correos: bienvenida y aviso del 1 de enero

- **Versión:** 1.0 · **Fecha:** 26/12/2026 · **Estado:** EN VERDE
- **Commit probado:** c7e7f8d (main) · **Ficha:** [F09-correos.md](../features/F09-correos.md) v0.1
- **Entorno:** copia local idéntica a la base real (migraciones 0001-0011) + web compilada; reloj del servidor movido para las fechas. Cómo repetirlo: `tests/verificacion/README.md`.
- **Resultado:** 9 de 9 criterios pasan.

| Criterio | Resultado | Evidencia |
| --- | --- | --- |
| F09-CA1 | PASA | asunto «🔥 Tu chimenea está encendida. Guarda tu código»; código, botón y enlace dentro |
| F09-CA2 | PASA | entra sin código; eventos desde_correo/bienvenida 5→6 |
| F09-CA3 | PASA | con casilla lleva baja; sin casilla no |
| F09-CA4 | PASA | sin «Te hemos enviado»; mensaje: «Guárdalo también aquí por si acaso.» |
| F09-CA5 | PASA | asunto «🎆 Tus deseos de 2027 ya se pueden abrir» (y en inglés para la dueña en EN); 82 dueñas con sobres → 82 correos, 82 distintas; sin sobres o aún cerrada: no reciben |
| F09-CA6 | PASA | día 1: {"enviados":80}; otra vez el mismo día: {"enviados":0,"motivo":"ya_hoy"}; día 2: {"enviados":2}; día 3: {"enviados":0} |
| F09-CA7 | PASA | sin clave 401; clave mala 401 |
| F09-CA8 | PASA | correo_ok/apertura +82 |
| F09-CA8b | PASA | un envío rechazado deja correo_error y el servidor avisa a la pantalla (emailSent=false) |

**Cambio D24 (26/12):** tandas más pequeñas. Repetido: F09-CA6 día 1: 50, mismo día: ya_hoy, día 2: 32, día 3: 0 → PASA.

**Cambio D25 (26/12):** aviso de nuevo a 80/día. Repetido F09-CA6: día 1: 80, mismo día: ya_hoy, día 2: 2, día 3: 0 → PASA.
