# F18 · Recordatorio del 30 de diciembre

| Campo | Valor |
| --- | --- |
| Versión | 1.3 |
| Fecha | 26/12/2026 |
| Estado | APROBADO |
| Se basa en | mvp.md v1.0 · backlog.md v1.1 · decision-log D1-D20 · código en main |
| Restricciones que le afectan | R2 datos mínimos · límite de Resend (DU3) |

> **Ficha a posteriori.** Describe lo que hace hoy el código publicado.

## 1. Historia y problema

Como dueña, quiero un empujón antes de Nochevieja para volver a compartir mi chimenea y recibir más sobres antes de que se abra.

Resuelve **P2** en el momento de más actividad (D6).

## 2. Alcance

| Entra | No entra (dónde va) |
| --- | --- |
| Correo «⏳ Quedan muy pocos días para abrir tu chimenea» el 30/12 a las 11:00 UTC, y el 31/12 para las que no cupieron | Recordatorios en otras fechas |
| Solo a chimeneas cerradas creadas hace más de 24 horas | |
| Una sola vez por dueña, en tandas de 25 el 30 y el 31/12 (hasta 50 dueñas, las más antiguas primero; prioridad a los correos de bienvenida, D25) | |

## 3. Reglas de negocio

| Regla | Cómo se aplica aquí |
| --- | --- |
| D6 | Se hace este año; se excluyen las creadas en las últimas 24 horas |
| Fecha | Fuera del 30 y 31/12 la tarea no envía nada |
| Solo Vercel | Sin la clave del cron responde «no autorizado» |

## 4. Criterios de aceptación

| ID | Dado… cuando… entonces… | Se comprueba |
| --- | --- | --- |
| F18-CA1 | El 30/12 a las 11:00 UTC, cada dueña con chimenea cerrada creada hace más de 24 h recibe el recordatorio, una vez (dentro del tope de CA6) | Sistema + correo |
| F18-CA2 | Una chimenea creada hace 2 horas no lo recibe | Sistema |
| F18-CA3 | El correo lleva el enlace público de su chimenea escrito, un botón «Enviar por WhatsApp» con el mensaje y el enlace (?d=wa) y «Ver mi chimenea» (/mi?o=recordatorio, que cuenta como «desde_correo: recordatorio»). No lleva el código: solo se guarda su huella (D22) | Correo + sistema |
| F18-CA4 | Llamada fuera del 30-31/12, responde «fuera_de_fecha» sin enviar | Sistema |
| F18-CA5 | Sin la clave del cron, responde «no autorizado» | Sistema (comprobado en producción el 26/12: 401) |
| F18-CA6 | El 30/12 salen como mucho 25 y el 31/12 otros 25; si hay más de 50 pendientes, las más recientes no lo reciben | Sistema |

## 5. Estados y textos

Sin pantalla. Asunto: «⏳ Quedan muy pocos días para abrir tu chimenea» / «⏳ Only a few days left until your fireplace opens».

## 6. Datos

Lee correo, nombre, idioma y número de sobres. Escribe cuándo se envió.

## 7. Medición

EV15 desde_correo (recordatorio) · EV16 correo_ok / correo_error.

## 8. Para probarla

Antes del 30/12 solo se puede comprobar la protección (CA4, CA5) y la selección de chimeneas con una consulta. El envío real se comprueba el 30/12 en el parte diario.

## 9. Abierto

- Nada bloqueante.

## Historial

| Versión | Fecha | Cambio |
| --- | --- | --- |
| 0.1 | 26/12/2026 | Propuesta a posteriori desde el código publicado |
| 0.2 | 26/12/2026 | CA3 ajustado a lo construido tras verificar |
| 1.0 | 26/12/2026 | Aprobada por Patricia (D21), tras la verificación |
| 1.1 | 26/12/2026 | El recordatorio lleva enlace y botón de WhatsApp para compartir sin entrar (D22) |
| 1.2 | 26/12/2026 | Tandas de 40 al día (máximo 80 dueñas), para reservar cupo de Resend a las bienvenidas (D24) |
| 1.3 | 26/12/2026 | Tandas de 25 al día (máximo 50 dueñas) para priorizar los correos de bienvenida (D25) |
