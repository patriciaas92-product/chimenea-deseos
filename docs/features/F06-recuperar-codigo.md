# F06 · Recuperar el código

| Campo | Valor |
| --- | --- |
| Versión | 1.0 |
| Fecha | 26/12/2026 |
| Estado | APROBADO |
| Se basa en | mvp.md v1.0 · backlog.md v1.1 · decision-log D1-D19 · F05 · seguridad.md v2.0 · código en main |
| Restricciones que le afectan | R1 sin cuentas · no revelar qué correos tienen chimenea |

> **Ficha a posteriori.** Describe lo que hace hoy el código publicado.

## 1. Historia y problema

Como dueña que ha perdido su código, quiero recuperarlo con mi correo para no perder mis deseos, sin que nadie más pueda hacerlo por mí.

Protege **P1**: si se pierde el código, se pierden los deseos.

## 2. Alcance

| Entra | No entra (dónde va) |
| --- | --- |
| Pedir un enlace escribiendo el correo | Cambiar el correo (no previsto) |
| Correo con un enlace por chimenea (hasta 10) | Recuperar sin acceso al correo (por hola@, a mano) |
| Enlace de un solo uso que caduca en 30 minutos | |
| Al pulsar el botón del enlace se crea un código nuevo y el anterior deja de valer | |

## 3. Reglas de negocio

| Regla | Cómo se aplica aquí |
| --- | --- |
| No revelar quién tiene chimenea | La respuesta es siempre la misma, exista el correo o no |
| Un solo uso | Al usar un enlace se anulan los demás de esa chimenea |
| Caducidad | 30 minutos |
| El código no cambia solo | Solo cambia al pulsar «Crear mi código nuevo», no al abrir el enlace (los antivirus de correo abren enlaces) |

## 4. Criterios de aceptación

| ID | Dado… cuando… entonces… | Se comprueba |
| --- | --- | --- |
| F06-CA1 | Dado el correo de una dueña, cuando lo escribe en «¿Has perdido el código?» y pulsa «Enviar», entonces ve «Enviado ✓» y «Si ese correo tiene alguna chimenea, te llegará un enlace…», y le llega el correo | Pantalla + correo |
| F06-CA2 | Dado un correo sin chimenea, entonces ve exactamente lo mismo y no llega nada | Pantalla + sistema |
| F06-CA3 | Cuando abre el enlace, entonces ve «Crea un código nuevo» y «Al pulsar el botón, tu código anterior dejará de funcionar…», y su código todavía no ha cambiado | Pantalla + sistema |
| F06-CA4 | Cuando pulsa «Crear mi código nuevo», entonces ve «Este es tu código nuevo», el código y «Guárdalo bien. Ya está guardado también en este navegador.» El código anterior ya no entra | Pantalla + sistema |
| F06-CA5 | Cuando vuelve a usar el mismo enlace, entonces ve «Este enlace ya se ha usado o ha caducado…» y «Pedir otro enlace» | Pantalla |
| F06-CA6 | Con un enlace de hace más de 30 minutos, entonces ve el mismo mensaje de enlace caducado | Sistema |
| F06-CA7 | Con dos enlaces pedidos, cuando usa uno, entonces el otro deja de valer | Sistema |
| F06-CA8 | Con más de 5 peticiones por hora desde la misma conexión, se bloquea. Con más de 3 al día al mismo correo, no se envían más correos (sin avisar) | Sistema |

## 5. Estados y textos

| ID | Estado | Texto literal (ES) |
| --- | --- | --- |
| F06-EP1 | Pedir | «¿Has perdido el código?» · «Escribe el correo con el que la creaste y te enviamos uno nuevo.» · «Enviar» |
| F06-EP2 | Pedido | «Enviado ✓» · «Si ese correo tiene alguna chimenea, te llegará un enlace para crear un código nuevo. Caduca en 30 minutos. Mira también en spam.» |
| F06-EP3 | Enlace válido | «Crea un código nuevo» · «Al pulsar el botón, tu código anterior dejará de funcionar y tendrás uno nuevo.» · «Crear mi código nuevo» / «Creando…» |
| F06-EP4 | Hecho | «Este es tu código nuevo» · «Guárdalo bien. Ya está guardado también en este navegador.» · «Ver mi chimenea» |
| F06-EP5 | Enlace malo | «Este enlace ya se ha usado o ha caducado. Pide otro desde «¿Has perdido el código?».» · «Pedir otro enlace» |

## 6. Datos

- **Lee:** las chimeneas de ese correo (solo el servidor, con secreto).
- **Escribe:** la huella del enlace (no el enlace), su caducidad y, al usarlo, la huella del código nuevo.
- **No se guarda:** el enlace ni el código en claro.

## 7. Medición

Sin evento propio. Los correos cuentan como EV16 correo_ok / correo_error.

## 8. Para probarla

Necesita F01 y la llegada real del correo (Resend). Una chimenea con un correo de prueba al que se tenga acceso, borrada después.

## 9. Abierto

- Si alguien escribe mal su correo al crear, no podrá recuperar el código: queda la vía manual por hola@.

## Historial

| Versión | Fecha | Cambio |
| --- | --- | --- |
| 0.1 | 26/12/2026 | Propuesta a posteriori desde el código publicado |
| 1.0 | 26/12/2026 | Aprobada por Patricia (D21), tras la verificación |
