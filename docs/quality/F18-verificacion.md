# Verificación F18 · Recordatorio del 30 de diciembre

- **Versión:** 1.0 · **Fecha:** 26/12/2026 · **Estado:** EN VERDE
- **Commit probado:** c7e7f8d (main) · **Ficha:** [F18-recordatorio.md](../features/F18-recordatorio.md) v0.1
- **Entorno:** copia local idéntica a la base real (migraciones 0001-0011) + web compilada; reloj del servidor movido para las fechas. Cómo repetirlo: `tests/verificacion/README.md`.
- **Resultado:** 6 de 6 criterios pasan.

| Criterio | Resultado | Evidencia |
| --- | --- | --- |
| F18-CA1 | PASA | asunto «⏳ Quedan muy pocos días para abrir tu chimenea»; 82 chimeneas cerradas de hace 3 días → 82 correos, sin repetir; la ya abierta no recibe |
| F18-CA2 | PASA | la creada hace 2 horas no recibe |
| F18-CA3 | PASA | botón /mi?o=recordatorio; pantalla: pide el código · el correo no lleva el código: entra sola solo si ya entró antes en ese navegador |
| F18-CA4 | PASA | 29/12: {"enviados":0,"motivo":"fuera_de_fecha"}; 1/1: {"enviados":0,"motivo":"fuera_de_fecha"} |
| F18-CA5 | PASA | sin clave 401 |
| F18-CA6 | PASA | 30/12: {"enviados":80}; otra vez el 30: {"enviados":0,"motivo":"ya_hoy"}; 31/12: {"enviados":2} |

**Cambio D22 (26/12):** el correo lleva enlace público y botón de WhatsApp. F18-CA1 a CA6 se volvieron a pasar tras el cambio (todos pasan); el correo se ve en `recordatorio.png`.

**Cambio D24 (26/12):** tandas más pequeñas. Repetido: F18-CA1: 82 cerradas → 80 correos en dos días, sin repetir; F18-CA6: 30/12: 40, otra vez el 30: ya_hoy, 31/12: 40 → PASA.

**Cambio D25 (26/12):** tandas de 25. Repetido F18-CA1: 82 cerradas → 50 correos en dos días, sin repetir; F18-CA6: 30/12: 25, otra vez: ya_hoy, 31/12: 25 → PASA.
