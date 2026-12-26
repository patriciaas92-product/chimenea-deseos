# F09 · Correos: bienvenida y aviso del 1 de enero

| Campo | Valor |
| --- | --- |
| Versión | 1.2 |
| Fecha | 26/12/2026 |
| Estado | APROBADO |
| Se basa en | mvp.md v1.0 · backlog.md v1.1 · decision-log D1-D20 · código en main |
| Restricciones que le afectan | R2 datos mínimos · límite gratuito de Resend (~100 al día, DU3) · RN8 |

> **Ficha a posteriori.** Describe lo que hace hoy el código publicado.

## 1. Historia y problema

Como dueña, quiero recibir mi código por correo al crear la chimenea y un aviso el 1 de enero cuando mis deseos se puedan abrir, para no perder el código y no olvidarme de volver.

Protege **P1** (no perder los deseos) y es la vuelta del 1/1, que mide si la sorpresa funciona.

## 2. Alcance

| Entra | No entra (dónde va) |
| --- | --- |
| Bienvenida al crear: código, enlace para entrar, enlace público e imagen | Recordatorio del 30/12 (F18) |
| Aviso del 1/1 a mediodía (España) a las dueñas con al menos 1 sobre, en tandas de 80 al día | Correo de recuperación (F06) |
| Enlace de baja en la bienvenida si marcó la casilla | Confirmación de «Avísame» (F13) |
| En el idioma elegido al crear | |

## 3. Reglas de negocio

| RN | Cómo se aplica aquí |
| --- | --- |
| RN8 | El aviso sale a las 11:00 UTC (12:00 en España), como mucho 80 al día (desde el 1/1 ya no se crean chimeneas; quedan ~20 para recuperaciones y Avísame; Resend gratis: 100/día, D25), y cada dueña lo recibe una sola vez |
| Solo con sobres | Las chimeneas vacías no reciben aviso |
| Solo Vercel | La tarea del aviso solo responde con la clave secreta del cron |

## 4. Criterios de aceptación

| ID | Dado… cuando… entonces… | Se comprueba |
| --- | --- | --- |
| F09-CA1 | Cuando crea una chimenea, le llega «🔥 Tu chimenea está encendida. Guarda tu código» con su código, el botón para entrar y su enlace | Correo |
| F09-CA2 | El botón del correo entra en su chimenea sin escribir el código, y la visita cuenta como «desde_correo: bienvenida» | Pantalla + sistema |
| F09-CA3 | Si marcó la casilla, el correo lleva el enlace de baja; si no, no | Correo |
| F09-CA4 | Si el correo falla, la pantalla «¡Está encendida!» no dice «Te hemos enviado el código», y el código sigue a la vista | Pantalla |
| F09-CA5 | El 1/1 a las 11:00 UTC, cada dueña con sobres y chimenea abierta recibe «🎆 Tus deseos de 2027 ya se pueden abrir», una sola vez | Sistema + correo |
| F09-CA6 | Con más de 80 pendientes, el primer día salen 80 y el resto en los días siguientes | Sistema |
| F09-CA7 | Sin la clave del cron, la tarea responde «no autorizado» y no envía nada | Sistema |
| F09-CA8 | Cada envío deja correo_ok o correo_error en la analítica | Sistema |

## 5. Estados y textos

Sin pantalla propia. Asuntos: «🔥 Tu chimenea está encendida. Guarda tu código» · «🎆 Tus deseos de 2027 ya se pueden abrir» (y sus versiones en inglés).

## 6. Datos

Lee el correo, el nombre, el idioma y el número de sobres. Escribe cuándo se envió el aviso. No se guarda el contenido de los correos.

## 7. Medición

EV15 desde_correo (bienvenida, aviso) · EV16 correo_ok / correo_error.

## 8. Para probarla

Una chimenea con un correo de prueba al que se tenga acceso. El aviso del 1/1 se prueba con una chimenea con apertura forzada y llamando a la tarea con la clave (o esperando al 1/1), borrándola antes.

## 9. Abierto

- **DU3:** si un día se crean más de ~100 chimeneas, algunas bienvenidas no saldrán (el código sigue en pantalla). Lo vigila el parte diario.

## Historial

| Versión | Fecha | Cambio |
| --- | --- | --- |
| 0.1 | 26/12/2026 | Propuesta a posteriori desde el código publicado |
| 1.0 | 26/12/2026 | Aprobada por Patricia (D21), tras la verificación |
| 1.1 | 26/12/2026 | Tanda del aviso de 80 a 50 al día, para reservar cupo de Resend a las bienvenidas (D24) |
| 1.2 | 26/12/2026 | Aviso de nuevo a 80 al día: el 1/1 ya no hay bienvenidas que proteger (D25) |
