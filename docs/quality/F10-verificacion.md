# Verificación F10 · Español e inglés

- **Versión:** 1.0 · **Fecha:** 26/12/2026 · **Estado:** EN VERDE
- **Commit probado:** c7e7f8d (main) · **Ficha:** [F10-idiomas.md](../features/F10-idiomas.md) v0.1
- **Entorno:** copia local idéntica a la base real (migraciones 0001-0011) + web compilada; reloj del servidor movido para las fechas. Cómo repetirlo: `tests/verificacion/README.md`.
- **Resultado:** 7 de 7 criterios pasan.

| Criterio | Resultado | Evidencia |
| --- | --- | --- |
| F10-CA1 | PASA | en-US: true; es-ES: true |
| F10-CA2 | PASA | cambia sin recargar y sigue en EN en /mi |
| F10-CA4 | PASA | bienvenida: «🔥 Your fireplace is lit. Keep your code» |
| F10-CA4b | PASA | aviso en inglés: «🎆 Your 2027 wishes are ready to open» |
| F10-CA4c | PASA | recordatorio en inglés: «⏳ Only a few days left until your fireplace opens» |
| F10-CA5 | PASA | ES: «Los correos te llegarán en español.» · EN: «Your emails will arrive in English.» |
| F10-CA6 | PASA | lang: es → en |
