# F07 · Apertura del 1 de enero

| Campo | Valor |
| --- | --- |
| Versión | 1.0 |
| Fecha | 26/12/2026 |
| Estado | APROBADO |
| Se basa en | mvp.md v1.0 · backlog.md v1.1 · decision-log D1-D13 · data-model.md v1.0 · código en main (bae63e7) |
| Restricciones que le afectan | R1 sin cuentas (se entra con el código) · RN2 apertura a las 00:00 de la zona de la dueña · RN3 nombres ocultos hasta el 1/1 · RN6 borrado el 31/01/2027 |

> **Ficha a posteriori.** La feature ya está construida y publicada. La ficha describe lo que hace hoy el código, para poder verificarlo con verificar-feature. Lo que el código no hace bien está en «Abierto».

## 1. Historia y problema

Como dueña de una chimenea, quiero abrir el 1 de enero los deseos que me dejaron, uno a uno y como si fueran las campanadas, para vivirlos juntos y con ilusión en vez de leerlos sueltos.

Resuelve **P1** (los deseos llegan dispersos y se pierden). Es el momento de valor del producto: todo lo anterior existe para llegar aquí.

## 2. Alcance

| Entra | No entra (dónde va) |
| --- | --- |
| Cuenta atrás hasta las 00:00 del 1/1 en la zona de la dueña | Correo del 1/1 (F09) |
| Al llegar la hora con la página abierta, se abre sola | PDF de recuerdo (F08) |
| Sobres de la repisa (12) uno a uno, en orden de llegada («uvas») | Opinión «¿Te ha gustado?» (F14) |
| Cesta con los sobres 13 a 25, después de la repisa | Portada «apagada» y «Avísame» (F13) |
| Carta con el deseo y la firma, y botón para pasar al siguiente | Responder o dar las gracias a quien escribió (no previsto) |
| Lista de deseos ya leídos, para volver a abrirlos | Leer en otro dispositivo con lo leído recordado (no previsto) |
| Mensaje para la chimenea sin sobres | |
| Visitantes: la chimenea abierta ya no admite sobres | |

## 3. Reglas de negocio

| RN | Cómo se aplica aquí |
| --- | --- |
| RN1 | 12 sobres en la repisa y hasta 13 más en la cesta (25 en total) |
| RN2 | La apertura es el 1/1/2027 a las 00:00 en la zona horaria guardada al crear la chimenea. Lo decide el servidor, no el reloj del móvil |
| RN3 | Antes de esa hora ni la dueña ve los nombres ni los textos. La vista pública no muestra nombres nunca, ni después |
| RN5 | Ningún sobre se puede borrar, tampoco abierto |
| RN6 | Los deseos se pueden leer hasta el 31/01/2027 |

## 4. Criterios de aceptación

| ID | Dado… cuando… entonces… | Se comprueba |
| --- | --- | --- |
| F07-CA1 | Dada una chimenea cerrada, cuando la dueña entra con su código, entonces ve «N de 12 uvas» y la cuenta atrás, y ningún sobre muestra nombre ni texto, ni en pantalla ni en la respuesta del servidor | Pantalla + sistema |
| F07-CA2 | Dada una chimenea cerrada, cuando alguien pide sus datos directamente al servidor con el código correcto, entonces no recibe textos ni nombres | Sistema |
| F07-CA3 | Dada una chimenea abierta, cuando la dueña entra, entonces ve «¡Feliz 2027, {nombre}!», «Has leído 0 de N» y el botón «Empezar las campanadas» | Pantalla |
| F07-CA4 | Dada una chimenea abierta con sobres, cuando pulsa «Empezar las campanadas», entonces se abre la carta de la uva 1 (el primer sobre que llegó) con «Uva 1 de M», el deseo y la firma | Pantalla |
| F07-CA5 | Dada una carta abierta, cuando pulsa «Siguiente uva», entonces se abre el siguiente sobre no leído de la repisa, en orden de llegada | Pantalla |
| F07-CA6 | Dada una chimenea con más de 12 sobres, cuando ha leído los 12 de la repisa, entonces la cesta brilla y aparece «Abrir la cesta». Las cartas de la cesta dicen «De la cesta · i de n» | Pantalla |
| F07-CA7 | Dada una chimenea abierta, cuando toca un sobre cualquiera de la escena, entonces se abre ese, aunque no sea el siguiente | Pantalla |
| F07-CA8 | Dada una lectura a medias, cuando cierra la página y vuelve en el mismo navegador, entonces lo leído sigue marcado y el contador sigue donde lo dejó | Pantalla |
| F07-CA9 | Dados todos los sobres leídos, entonces ve «Has leído todos tus deseos.» y el botón grande del PDF (F08), y queda el evento leidos_todos una sola vez | Pantalla + sistema |
| F07-CA10 | Dada una chimenea abierta sin sobres, cuando entra la dueña, entonces ve «Este año la repisa se ha quedado vacía…» y ningún botón de campanadas | Pantalla |
| F07-CA11 | Dada la página abierta a las 23:59:50 del 31/12 en la zona de la dueña, cuando llega la hora, entonces la chimenea se abre sola sin recargar a mano | Pantalla |
| F07-CA12 | Dadas dos dueñas en zonas distintas (Madrid y Canarias), entonces la de Canarias abre una hora después que la de Madrid | Sistema |
| F07-CA13 | Dada una chimenea abierta, cuando un visitante entra por el enlace público, entonces ve «Esta chimenea ya se ha abierto», no ve nombres ni textos y no puede dejar sobre. Si lo intenta llamando al servidor, recibe el error «cerrada» | Pantalla + sistema |
| F07-CA14 | Dado un código incorrecto, cuando lo escribe, entonces ve «Ese código no corresponde a ninguna chimenea…». Con más de 30 intentos en 10 minutos, ve «Demasiados intentos seguidos…» | Pantalla + sistema |
| F07-CA15 | Dada la página abierta en la cuenta atrás con el reloj del móvil adelantado un minuto, cuando el móvil llega a 00:00, entonces la página sigue en la cuenta atrás o espera sin echar a la dueña a la pantalla del código, y se abre cuando el servidor lo permite | Pantalla. Arreglado (D14); prueba en local con el servidor simulado: 5 peticiones en 28 s y no sale de la chimenea con error 429 |

## 5. Estados y textos

| ID | Estado | Texto literal (ES) |
| --- | --- | --- |
| F07-EP1 | Cargando | «Buscando tu chimenea…» |
| F07-EP2 | Sin código o código erróneo | «Ese código no corresponde a ninguna chimenea. Revísalo o pide uno nuevo abajo.» |
| F07-EP3 | Demasiados intentos | «Demasiados intentos seguidos. Espera un rato y vuelve a probar.» |
| F07-EP4 | Cerrada (cuenta atrás) | «Se abren en {d h min}, el 1 de enero a las 00:00.» |
| F07-EP5 | Abierta, sin leer | Título «¡Feliz 2027, {nombre}!» · «Has leído 0 de {n}. Toca un sobre o sigue el orden de las uvas.» · botón «Empezar las campanadas» |
| F07-EP6 | Abierta, a medias | «Has leído {r} de {n}…» · botón «Abrir la siguiente uva» · lista «Deseos leídos» |
| F07-EP7 | Repisa leída, cesta pendiente | Botón «Abrir la cesta» y la cesta brilla |
| F07-EP8 | Carta | «Uva {i} de {n}» o «De la cesta · {i} de {n}» · «Un deseo de {nombre}» · texto · «— {nombre}» · botón «Siguiente uva» o «Sacar de la cesta» |
| F07-EP9 | Todo leído | «Has leído todos tus deseos.» + PDF (F08) |
| F07-EP10 | Vacía | «Este año la repisa se ha quedado vacía. ¿La encendemos antes el año que viene?» |
| F07-EP11 | Visitante, ya abierta | «Esta chimenea ya se ha abierto» · «{nombre} ya está leyendo sus deseos…» |
| F07-EP12 | Visitante intenta dejar sobre | «Esta chimenea ya se ha abierto: ya no admite sobres.» |

Los textos en inglés están en el diccionario de la web (F10).

## 6. Datos

- **Lee:** el nombre de la dueña, la pared, la hora de apertura y, para cada sobre, su aspecto. Desde la hora de apertura, también el deseo y la firma.
- **Escribe:** nada en la base. Lo leído se guarda solo en el navegador de la dueña.
- **No se guarda:** qué sobres ha leído ni cuándo (fuera del navegador), ni nada que una la lectura con la dueña. La analítica solo cuenta «alguien entró» y «alguien lo leyó todo».

## 7. Medición

| EV | Cuándo | Propiedades |
| --- | --- | --- |
| EV08 mi_entra | Al entrar, una vez por chimenea y estado en ese navegador | abierta / cerrada |
| EV09 leidos_todos | Al leer el último sobre, una vez | — |
| EV05 visita | Visitante que entra | abierta |
| EV15 desde_correo | Llega desde el botón del correo del 1/1 | aviso |

## 8. Para probarla

Necesita F01 (crear), F03 (dejar sobre) y F05 (entrar con código). Las pruebas no pueden esperar al 1/1: se usa la apertura forzada de prueba (fecha de apertura en el pasado), solo con correos @example.com y borrando todo antes del primer envío programado.

| Dato de ejemplo | Para |
| --- | --- |
| «Lucía», vichy, Madrid, 3 sobres (Ana, Bea, Carlos), apertura forzada | CA3-CA5, CA7-CA9 |
| «Marta», madera, Madrid, 15 sobres, apertura forzada | CA6 |
| «Pablo», ladrillo, sin sobres, apertura forzada | CA10 |
| «Lucía» sin apertura forzada | CA1, CA2, CA13 (antes) |
| Una chimenea en Madrid y otra en Canarias | CA12 (cálculo en el servidor) |

## 9. Abierto

- **Hallazgo al escribir la ficha (F07-CA15).** Cuando la cuenta atrás del móvil llega a cero, la página vuelve a preguntar al servidor cada segundo hasta que este dice «abierta». Si el reloj del móvil va adelantado más de unos 30 segundos, salta el límite de 30 intentos en 10 minutos. Entonces la página echa a la dueña a la pantalla del código, justo a medianoche, y durante un rato tampoco la deja entrar con el código. **Arreglado (D14, 26/12):** pregunta como mucho cada 10 segundos y no la echa por un error al recargar.
- **Supuesto:** lo leído se recuerda por navegador. Si la dueña abre en el móvil y luego en el ordenador, en el ordenador todo aparece sin leer. No se pierde ningún deseo.
- **DU1** (¿se valora el PDF?) se mide desde aquí, con leidos_todos y pdf.

## Historial

| Versión | Fecha | Cambio |
| --- | --- | --- |
| 0.1 | 26/12/2026 | Propuesta a posteriori desde el código publicado |
| 0.2 | 26/12/2026 | CA15 arreglado (D14) |
| 1.0 | 26/12/2026 | Aprobada por Patricia (D15) |
| 1.0.1 | 26/12/2026 | Corregidas dos referencias a features (F13, F14); sin cambio de contenido |
