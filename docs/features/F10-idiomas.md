# F10 · Español e inglés

| Campo | Valor |
| --- | --- |
| Versión | 1.0 |
| Fecha | 26/12/2026 |
| Estado | APROBADO |
| Se basa en | mvp.md v1.0 · backlog.md v1.1 · decision-log D1-D20 · código en main |
| Restricciones que le afectan | — |

> **Ficha a posteriori.** Describe lo que hace hoy el código publicado.

## 1. Historia y problema

Como persona que habla inglés, quiero usar la chimenea y recibir los correos en mi idioma, para participar aunque la dueña escriba en español.

Amplía **P2**: amigos de otros países también pueden dejar sobres.

## 2. Alcance

| Entra | No entra (dónde va) |
| --- | --- |
| Selector ES / EN en todas las pantallas | Otros idiomas (Later) |
| Idioma inicial según el navegador; se recuerda la elección | Traducir los deseos |
| Correos en el idioma elegido al crear la chimenea | |
| PDF en el idioma en que se descarga | |
| Política, preguntas frecuentes y portada en los dos idiomas | |

## 3. Reglas de negocio

| Regla | Cómo se aplica aquí |
| --- | --- |
| Cada persona ve la web en su idioma | La visitante ve su idioma, no el de la dueña |
| Los correos van en el idioma de la dueña al crear | Se guarda con la chimenea |

## 4. Criterios de aceptación

| ID | Dado… cuando… entonces… | Se comprueba |
| --- | --- | --- |
| F10-CA1 | Con el navegador en inglés, la primera visita sale en inglés; con el navegador en español, en español | Pantalla |
| F10-CA2 | Cuando cambia a EN, toda la pantalla cambia sin recargar y al volver sigue en EN | Pantalla |
| F10-CA3 | Ninguna pantalla muestra textos del otro idioma ni claves sin traducir | Pantalla + código (todas las claves existen en los dos idiomas) |
| F10-CA4 | Una dueña que crea en inglés recibe la bienvenida, el recordatorio y el aviso en inglés | Correo |
| F10-CA5 | El formulario de crear dice en qué idioma llegarán los correos | Pantalla |
| F10-CA6 | La etiqueta de idioma de la página cambia (para lectores de pantalla) | Sistema |

## 5. Estados y textos

Selector «ES» / «EN» con la etiqueta «Idioma» / «Language». El resto de textos, en el diccionario de la web.

## 6. Datos

Escribe el idioma con la chimenea y con la suscripción. En el navegador, la elección del idioma.

## 7. Medición

El idioma viaja en crear_ok y pdf.

## 8. Para probarla

Navegador en inglés y en español; una chimenea creada en inglés con un correo de prueba.

## 9. Abierto

- Nada bloqueante.

## Historial

| Versión | Fecha | Cambio |
| --- | --- | --- |
| 0.1 | 26/12/2026 | Propuesta a posteriori desde el código publicado |
| 1.0 | 26/12/2026 | Aprobada por Patricia (D21), tras la verificación |
