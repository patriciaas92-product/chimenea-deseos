# F12 · Antiabuso: límites de intentos y trampa para robots

| Campo | Valor |
| --- | --- |
| Versión | 1.0 |
| Fecha | 26/12/2026 |
| Estado | APROBADO |
| Se basa en | mvp.md v1.0 · backlog.md v1.1 · decision-log D1-D20 · código en main |
| Restricciones que le afectan | R2 (solo huellas de IP, nunca en claro) |

> **Ficha a posteriori.** Describe lo que hace hoy el código publicado.

## 1. Historia y problema

Como responsable, quiero que nadie pueda llenar chimeneas ajenas, probar códigos a lo bruto ni gastar los correos, sin pedir nada molesto a las personas reales.

Protege **P1** y el límite de correos (DU3).

## 2. Alcance

| Entra | No entra (dónde va) |
| --- | --- |
| Límites por conexión (huella de IP) y por correo | Captcha / Turnstile (F20, solo si hay spam) |
| Campo invisible para robots y tiempo mínimo de 2 s, medido en el navegador (D19) | |
| Si falla la tabla de límites, las acciones sensibles se bloquean (no se abren) | |

## 3. Reglas de negocio

| Acción | Límite |
| --- | --- |
| Crear | 10 por hora por conexión · 5 al día por correo |
| Sobre | 30 por hora por conexión · 15 al día por conexión y chimenea (D20) |
| Código (entrar, pared, PDF, confirmar recuperación) | 30 cada 10 min por conexión |
| Recuperar | 5 por hora por conexión · 3 correos al día por dirección |
| Avísame | 10 por hora por conexión · 3 al día por correo |
| Opinión | 5 al día por conexión |
| Ver chimenea | 120 cada 10 min por conexión |
| Baja | 20 por hora por conexión |

## 4. Criterios de aceptación

| ID | Dado… cuando… entonces… | Se comprueba |
| --- | --- | --- |
| F12-CA1 | Al superar cualquier límite, el servidor responde «demasiados intentos» (429) y la pantalla muestra «Demasiados intentos seguidos…» donde aplica | Sistema |
| F12-CA2 | Con el campo invisible relleno, se rechaza | Sistema |
| F12-CA3 | Enviado en menos de 2 s desde que se abrió el formulario, se rechaza | Sistema |
| F12-CA4 | Una persona con el reloj del ordenador adelantado no es rechazada (D19) | Sistema |
| F12-CA5 | No se guarda ninguna IP en claro | Sistema |
| F12-CA6 | Cada límite saltado deja el evento limite (para el parte diario) | Sistema |

## 5. Estados y textos

«Demasiados intentos seguidos. Espera un rato y vuelve a probar.»

## 6. Datos

Huella de IP (HMAC) con contador y caducidad. Se borra sola.

## 7. Medición

EV17 limite.

## 8. Para probarla

Llamadas directas al servidor repetidas (contra producción solo las imprescindibles y con datos de prueba).

## 9. Abierto

- Hallazgos de esta revisión arreglados: D19 (reloj) y D20 (cenas con un mismo wifi).

## Historial

| Versión | Fecha | Cambio |
| --- | --- | --- |
| 0.1 | 26/12/2026 | Propuesta a posteriori desde el código publicado |
| 1.0 | 26/12/2026 | Aprobada por Patricia (D21), tras la verificación |
