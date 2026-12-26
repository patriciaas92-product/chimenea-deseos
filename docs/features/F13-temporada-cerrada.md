# F13 · Temporada cerrada y «Avísame» para 2028

| Campo | Valor |
| --- | --- |
| Versión | 1.0 |
| Fecha | 26/12/2026 |
| Estado | APROBADO |
| Se basa en | mvp.md v1.0 · backlog.md v1.1 · decision-log D1-D20 · código en main |
| Restricciones que le afectan | RN7 · R2 · consentimiento con prueba · borrado 31/01/2028 |

> **Ficha a posteriori.** Describe lo que hace hoy el código publicado.

## 1. Historia y problema

Como persona que llega después del 1 de enero, quiero entender que la chimenea de este año ya pasó y apuntarme para la del año que viene, en vez de crear una que nacería vacía y abierta.

Evita una mala experiencia y guarda interés para 2028 (P2 del año siguiente).

## 2. Alcance

| Entra | No entra (dónde va) |
| --- | --- |
| Desde el 1/1 en la hora local, portada «La chimenea de 2027 ya se ha apagado» con «Avísame» | Lectura de las dueñas (F07) |
| Botón «Ya tengo chimenea: leer mis deseos» | Correos de 2028 (cuando toque) |
| En chimeneas ajenas ya abiertas, «Avísame» bajo el aviso de abierta | |
| Correo de confirmación con baja | |
| El servidor no crea chimeneas («cerrada») | |
| Vista previa con ?vista=2027 | |

## 3. Reglas de negocio

| RN | Cómo se aplica aquí |
| --- | --- |
| RN7 | Desde el 1/1 en la zona de quien llega, no se crea y se ofrece «Avísame» |
| Consentimiento | Se guarda la prueba (texto «aviso-v1», fecha, huella de IP) y el correo lleva baja con un clic |

## 4. Criterios de aceptación

| ID | Dado… cuando… entonces… | Se comprueba |
| --- | --- | --- |
| F13-CA1 | Con ?vista=2027 (o desde el 1/1), la portada muestra «Hasta diciembre», «La chimenea de 2027 ya se ha apagado», «Vuelve en diciembre para encender la de 2028. Si quieres, te avisamos.», el formulario y «Ya tengo chimenea: leer mis deseos» | Pantalla |
| F13-CA2 | Con un correo válido, cuando pulsa «Avísame», ve «Apuntado. Te hemos enviado un correo de confirmación.» y le llega «Te avisaremos de la chimenea de 2028» con enlace de baja | Pantalla + correo |
| F13-CA3 | Con un correo no válido, ve «No hemos podido apuntarte. Revisa el correo y vuelve a intentarlo.» | Pantalla |
| F13-CA4 | Queda la prueba del consentimiento con la versión aviso-v1-2026-12-25 | Sistema |
| F13-CA5 | Desde el 1/1, el servidor rechaza crear con «cerrada» | Sistema |
| F13-CA6 | En una chimenea ajena ya abierta, el visitante ve «{nombre} ya está leyendo sus deseos. La chimenea de 2028 se enciende en diciembre: si quieres, te avisamos.» y el formulario | Pantalla |
| F13-CA7 | Robots y límites como en F12 | Sistema |

## 5. Estados y textos

«Hasta diciembre» · «La chimenea de 2027 ya se ha apagado» · «Avísame» / «Apuntando…» · «Apuntado. Te hemos enviado un correo de confirmación.» · «Te escribiremos para avisarte de la chimenea de 2028 y de los próximos proyectos de Patricia Álvarez. Puedes darte de baja con un clic. Al apuntarte aceptas la política de privacidad y confirmas que tienes 14 años o más.» · «No hemos podido apuntarte…» · «Ya tengo chimenea: leer mis deseos».

## 6. Datos

Correo, idioma, desde qué chimenea (si viene de una) y la prueba del consentimiento. Hasta la baja o el 31/01/2028.

## 7. Medición

EV11 aviso_ok (portada / chimenea) · EV12 apagada.

## 8. Para probarla

?vista=2027 en la portada y una chimenea con apertura forzada. Correo de prueba, borrado después.

## 9. Abierto

- Nada bloqueante.

## Historial

| Versión | Fecha | Cambio |
| --- | --- | --- |
| 0.1 | 26/12/2026 | Propuesta a posteriori desde el código publicado |
| 0.2 | 26/12/2026 | CA4 con la versión exacta |
| 1.0 | 26/12/2026 | Aprobada por Patricia (D21), tras la verificación |
