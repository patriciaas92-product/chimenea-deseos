# F11 · Privacidad, consentimiento, baja y preguntas frecuentes

| Campo | Valor |
| --- | --- |
| Versión | 1.0 |
| Fecha | 26/12/2026 |
| Estado | APROBADO |
| Se basa en | mvp.md v1.0 · backlog.md v1.1 · decision-log D1-D20 · código en main |
| Restricciones que le afectan | R2 datos mínimos · RGPD · RN6 borrado 31/01/2027 y 31/01/2028 |

> **Ficha a posteriori.** Describe lo que hace hoy el código publicado.

## 1. Historia y problema

Como persona que deja su correo o su deseo, quiero saber qué se guarda, para qué y cuándo se borra, y poder darme de baja con un clic.

Condición legal y de confianza para todo el producto.

## 2. Alcance

| Entra | No entra (dónde va) |
| --- | --- |
| Política de privacidad (ES/EN) | Borrado a petición (se hace a mano, ver decisiones del 26/12) |
| Preguntas frecuentes | Doble confirmación de novedades (F19, 2028) |
| Casilla de novedades con prueba del consentimiento | |
| Baja con un clic (botón, no al abrir el enlace) | |
| Borrado automático: chimeneas el 31/01/2027; novedades y analítica el 31/01/2028 | |

## 3. Reglas de negocio

| Regla | Cómo se aplica aquí |
| --- | --- |
| RN6 | Una tarea cada hora borra lo que toca desde el 01/02/2027 y el 01/02/2028 |
| Prueba del consentimiento | Fecha, texto exacto, versión y huella de IP; al darse de baja se borran nombre y correo y queda solo la prueba |
| Baja por POST | Los antivirus que abren enlaces no dan de baja a nadie |

## 4. Criterios de aceptación

| ID | Dado… cuando… entonces… | Se comprueba |
| --- | --- | --- |
| F11-CA1 | /privacidad y /preguntas se ven en los dos idiomas; el pie de la portada enlaza «Preguntas frecuentes», y la política se enlaza desde las preguntas y desde cada formulario | Pantalla |
| F11-CA2 | La política nombra a la responsable (Patricia Álvarez), el contacto hola@, cada dato, su base legal, sus plazos y los proveedores | Pantalla |
| F11-CA3 | Cuando abre el enlace de baja, no se da de baja hasta pulsar el botón | Pantalla + sistema |
| F11-CA4 | Cuando pulsa el botón, ve la confirmación, y su nombre y correo desaparecen de todas sus suscripciones; queda la prueba | Pantalla + sistema |
| F11-CA5 | Con un enlace de baja inválido, ve el aviso con el contacto hola@. Con uno ya usado, vuelve a ver «Listo, ya no te escribiremos» (la baja ya está hecha) | Pantalla |
| F11-CA6 | La tarea de borrado existe y se ejecuta cada hora | Sistema |
| F11-CA7 | Los formularios de crear, sobre y «Avísame» enlazan la política y piden confirmar 14 años o más | Pantalla |

## 5. Estados y textos

Textos de la política y de las preguntas en la propia web. Baja: botón, confirmación, enlace no válido y error.

## 6. Datos

Ver data-model v1.0 § Qué no se guarda.

## 7. Medición

Sin evento.

## 8. Para probarla

Una suscripción de prueba (@example.com) con su enlace de baja.

## 9. Abierto

- La política habla de «copias de seguridad automáticas del proveedor». Con el plan gratis de Supabase conviene confirmar si existen; si no, la frase sobra pero no perjudica.

## Historial

| Versión | Fecha | Cambio |
| --- | --- | --- |
| 0.1 | 26/12/2026 | Propuesta a posteriori desde el código publicado |
| 0.2 | 26/12/2026 | CA1 y CA5 ajustados a lo construido tras verificar |
| 1.0 | 26/12/2026 | Aprobada por Patricia (D21), tras la verificación |
