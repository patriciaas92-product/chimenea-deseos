# F01 · Crear la chimenea

| Campo | Valor |
| --- | --- |
| Versión | 1.1 |
| Fecha | 26/12/2026 |
| Estado | APROBADO (1.0: D21; 1.1: D34) |
| Se basa en | mvp.md v1.0 · backlog.md v1.1 · decision-log D1-D18, D34 · data-model v1.0 · código en main (a8c5c48) |
| Restricciones que le afectan | R1 sin cuentas · R2 datos mínimos (nombre y correo) · RN6 borrado 31/01/2027 · RN7 no se crean desde el 1/1 |

> **Ficha a posteriori.** Describe lo que hace hoy el código publicado. Lo que no hace bien está en «Abierto».

## 1. Historia y problema

Como persona que quiere juntar los deseos de sus amigos, quiero encender mi chimenea en un minuto y sin registrarme, para compartirla esa misma noche.

Es la puerta de **P1**: sin chimenea no hay dónde dejar los deseos. También alimenta **P2** (que la gente se anime), porque es el paso con más fricción del embudo.

## 2. Alcance

| Entra | No entra (dónde va) |
| --- | --- |
| Portada con «Crear mi chimenea» y «Ya tengo una» | Compartir (F02) |
| Formulario: nombre, papel de pared (6), correo y casilla opcional de novedades | La escena en sí (F04) |
| Vista previa de la chimenea con el nombre mientras se escribe | Correo de bienvenida (F09) |
| Enlace público y código privado de 8 caracteres (ABCD-2345) | Portada «apagada» desde el 1/1 (F13) |
| Pantalla «¡Está encendida!» con el código y los botones de compartir | Antiabuso (F12), solo se comprueba aquí |
| Se guarda el código en el navegador para no tener que escribirlo | |

## 3. Reglas de negocio

| RN | Cómo se aplica aquí |
| --- | --- |
| RN2 | Se guarda la zona horaria del navegador al crear: decide cuándo se abre |
| RN6 | Se informa en la política; la chimenea se borra el 31/01/2027 |
| RN7 | Desde el 1/1 (en la zona de quien crea) el servidor no crea y responde «cerrada» |
| Consentimiento | Solo si marca la casilla se guarda la prueba (fecha, texto, versión, huella de IP). Sin prueba, la casilla se anula |

## 4. Criterios de aceptación

| ID | Dado… cuando… entonces… | Se comprueba |
| --- | --- | --- |
| F01-CA1 | Dada la portada, cuando pulsa «Crear mi chimenea», entonces ve «Paso 1 de 2 · Enciende tu chimenea» con nombre, pared, correo y casilla | Pantalla |
| F01-CA2 | Dado el formulario, cuando escribe el nombre, entonces la vista previa muestra «La chimenea de {nombre}». Al cambiar la pared, cambian la pared y la guirnalda | Pantalla |
| F01-CA3 | Dado nombre y correo válidos, cuando pulsa «Encender mi chimenea», entonces ve «Paso 2 de 2 · ¡Está encendida!», su código (formato ABCD-2345) y «Te hemos enviado el código a {correo}» | Pantalla |
| F01-CA4 | Dada la chimenea creada, entonces su enlace /c/{enlace} abre la chimenea vacía, y /mi entra sin pedir el código en ese navegador | Pantalla |
| F01-CA5 | Sin nombre o con un correo no válido, entonces ve «Escribe tu nombre y un correo válido para seguir.» y no se crea nada | Pantalla + sistema |
| F01-CA6 | Con un nombre de más de 30 caracteres enviado directamente al servidor, entonces responde error y no se crea | Sistema |
| F01-CA7 | Con la casilla marcada, entonces queda la prueba del consentimiento con el texto exacto y la versión. Sin marcarla, no queda ninguna | Sistema |
| F01-CA8 | El código nunca se guarda en claro: en la base solo está su huella | Sistema |
| F01-CA9 | Dos chimeneas con el mismo nombre tienen enlaces distintos | Sistema |
| F01-CA10 | Desde el 1/1 en su zona horaria, el servidor no crea («cerrada») | Sistema |
| F01-CA11 | Con más de 10 chimeneas por hora desde la misma conexión, o 5 al día con el mismo correo, no se crean más | Sistema |
| F01-CA12 | Si el campo invisible para robots viene relleno, o el formulario se envía en menos de 2 segundos, no se crea. Con el reloj del ordenador adelantado, una persona real sí puede crear (D19) | Sistema |
| F01-CA13 | Si algo falla en el servidor, ve «No hemos podido encender tu chimenea. Inténtalo de nuevo en un momento.» | Pantalla |
| F01-CA14 | Quien llega tras dejar un sobre y crea la suya queda contada como «tras_sobre» en la analítica (factor K) | Sistema |

## 5. Estados y textos

| ID | Estado | Texto literal (ES) |
| --- | --- | --- |
| F01-EP1 | Portada | «Nochevieja 2026» · «Tu chimenea de deseos» · «Enciéndela, compártela y deja que tus amigos te dejen sus deseos en sobres. Se abren el 1 de enero, uno por cada uva.» · «Crear mi chimenea» · «Ya tengo una» · «Gratis y sin registrarte. Solo te pedimos un correo para guardarte el código.» |
| F01-EP2 | Formulario | «Paso 1 de 2» · «Enciende tu chimenea» · «Tu nombre» (ejemplo «Como te conocen tus amigos») · «Papel de pared» · «La guirnalda cambia con la pared.» · «Tu correo» · «Te enviamos tu código privado…» · «Los correos te llegarán en español.» · «Quiero enterarme de los próximos proyectos de Patricia Álvarez. Es opcional.» · «Al crearla aceptas la política de privacidad y confirmas que tienes 14 años o más.» |
| F01-EP3 | Enviando | «Encendiendo…» |
| F01-EP4 | Datos que faltan | «Escribe tu nombre y un correo válido para seguir.» |
| F01-EP5 | Error | «No hemos podido encender tu chimenea. Inténtalo de nuevo en un momento.» |
| F01-EP6 | Creada | «Paso 2 de 2» · «¡Está encendida!» · «Te hemos enviado el código a {correo}. Guárdalo también aquí por si acaso.» · «Tu código privado» · «Con este código ves tus sobres y los abres el 1 de enero. No lo compartas: lo que compartes es el enlace.» · «Comparte tu chimenea» · «Ver mi chimenea» |

## 6. Datos

- **Escribe:** nombre (máx. 30), pared, correo, huella del código, zona horaria, idioma y si quiere novedades. Si marca la casilla: la prueba del consentimiento.
- **Analítica anónima:** pared elegida y si la cambió (sin vínculo con la chimenea).
- **No se guarda:** el código en claro, la IP en claro, apellidos, teléfono ni nada más.

## 7. Medición

| EV | Cuándo | Propiedades |
| --- | --- | --- |
| EV01 portada | Primera vista de la portada en ese navegador | — |
| EV02 crear_inicio | Pulsa «Crear mi chimenea» | — |
| EV03 crear_ok | Chimenea creada | directo / tras_sobre, idioma, canal de llegada (wa, ig, correo, copia, nativo o directo; D34) |

## 8. Para probarla

No depende de otras features. Todo con correos @example.com, borrados después.

| Dato de ejemplo | Para |
| --- | --- |
| «Lucía», vichy, lucia@example.com | CA1-CA4, CA8 |
| «Lucía» otra vez, otro correo | CA9 |
| «Lucía» con casilla marcada | CA7 |
| Nombre de 31 caracteres | CA6 |

## 9. Abierto

- **Hallazgo (F01-CA12), arreglado (D19, 26/12):** la trampa para robots comparaba la hora del navegador con la del servidor y rechazaba a personas con el reloj adelantado. Ahora el navegador manda cuánto tiempo lleva abierto el formulario.
- Si falla por límite de intentos, se ve el error genérico (EP5), no «Demasiados intentos».

## Historial

| Versión | Fecha | Cambio |
| --- | --- | --- |
| 0.1 | 26/12/2026 | Propuesta a posteriori desde el código publicado |
| 1.0 | 26/12/2026 | Aprobada por Patricia (D21), tras la verificación |
| 1.1 | 26/12/2026 | crear_ok guarda también el canal de llegada (D34) |
