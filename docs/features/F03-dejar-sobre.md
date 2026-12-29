# F03 · Dejar un sobre personalizado

| Campo | Valor |
| --- | --- |
| Versión | 1.3 |
| Fecha | 29/12/2026 |
| Estado | APROBADO (1.0: D21; 1.1: D33; 1.2: D36) |
| Se basa en | mvp.md v1.0 · backlog.md v1.1 · decision-log D1-D19, D33, D36 · data-model v1.0 · F01 · código en main (becd297) |
| Restricciones que le afectan | R1 sin cuentas (quien deja el sobre no se registra ni da su correo) · RN1 30 sobres · RN3 nombres ocultos · RN4 500 caracteres · RN5 no se borra |

> **Ficha a posteriori.** Describe lo que hace hoy el código publicado. Lo que no hace bien está en «Abierto».

## 1. Historia y problema

Como amiga de la dueña, quiero dejarle un deseo en un sobre que elijo yo, sin registrarme, para que lo abra el 1 de enero y sepa que pensé en ella.

Resuelve **P1** (los deseos quedan juntos en un solo sitio) y es la métrica de resultado: **sobres recibidos por chimenea**.

## 2. Alcance

| Entra | No entra (dónde va) |
| --- | --- |
| Elegir tamaño (2), forma (2), color (8), acabado (3), lacre (4) y color del lacre (3), con vista previa | Ver la escena (F04) |
| Nombre (máx. 30) y deseo (máx. 500) con contador | Borrar o editar un sobre (descartado: RN5) |
| El sobre aparece en la repisa al momento | Avisar a la dueña de cada sobre (no previsto) |
| Aviso «¿Quieres una chimenea para ti?» al dejarlo (bucle viral) | Leer el deseo (F07) |
| Estados: no existe, llena, ya abierta | |

## 3. Reglas de negocio

| RN | Cómo se aplica aquí |
| --- | --- |
| RN1 | Máximo 25. El sobre 26 se rechaza, también si dos personas lo envían a la vez |
| RN2 | Desde la apertura no se admiten sobres |
| RN3 | La escena pública no muestra el nombre de nadie, ni siquiera el propio después de enviarlo, salvo en esa misma pantalla |
| RN4 | Deseo de 500 caracteres como máximo; si llega más largo al servidor, se rechaza entero (no se recorta: D10) |
| RN5 | No hay forma de borrar un sobre |

## 4. Criterios de aceptación

| ID | Dado… cuando… entonces… | Se comprueba |
| --- | --- | --- |
| F03-CA1 | Dado el enlace de una chimenea cerrada, entonces ve «Deja tu deseo a {nombre}», «{n} de 12 uvas» y el sobre de serie (grande, rectangular, rosa, liso, corazón rojo) | Pantalla |
| F03-CA2 | Cuando cambia cualquier opción, entonces la vista previa cambia al momento. Con «Sin lacre» desaparece el color del lacre | Pantalla |
| F03-CA3 | Cuando escribe el deseo, entonces el contador muestra «{n}/500» y no deja pasar de 500 | Pantalla |
| F03-CA4 | Con nombre y deseo, cuando pulsa «Dejar mi sobre en la repisa», entonces el sobre aparece en la repisa con lo elegido y el panel cambia a la pantalla de gracias (F03-EP4), sin formulario, con «Crea la tuya» y «Dejar otro sobre». Al pulsar «Dejar otro sobre» vuelve el formulario con el contador al día (D33) | Pantalla |
| F03-CA5 | Sin nombre o sin deseo, entonces ve «Escribe tu nombre y tu deseo para dejar el sobre.» | Pantalla |
| F03-CA6 | Con un deseo de 501 caracteres enviado al servidor, entonces se rechaza y no se guarda nada | Sistema |
| F03-CA7 | Con opciones que no existen (color «fucsia») enviadas al servidor, entonces se rechaza | Sistema |
| F03-CA8 | Con 30 sobres, cuando entra alguien, entonces ve «Esta chimenea ya está llena» y «{nombre} ya tiene sus 30 sobres esperando al 1 de enero. ¿Y si enciendes la tuya?». Si dos personas envían el 30.º a la vez, solo entra uno y la otra ve «Esta chimenea ya está llena: tiene sus 30 sobres.» | Pantalla + sistema |
| F03-CA9 | Con un enlace que no existe, entonces ve «No encontramos esta chimenea» y «Revisa el enlace que te han enviado. O enciende la tuya.» | Pantalla |
| F03-CA10 | Con la chimenea ya abierta, entonces ve «Esta chimenea ya se ha abierto» y no hay formulario. El servidor responde «cerrada» | Pantalla + sistema |
| F03-CA11 | Con más de 15 sobres al día a la misma chimenea (D20), o 30 por hora desde la misma conexión, entonces ve «Demasiados intentos seguidos…» | Sistema |
| F03-CA12 | Si el campo para robots viene relleno o se envía en menos de 2 segundos, se rechaza. Con el reloj adelantado, una persona real sí puede (D19) | Sistema |
| F03-CA13 | Cuando otra persona abre el enlace, ve el sobre en la repisa con su aspecto pero sin nombre | Pantalla + sistema |
| F03-CA14 | Quien deja un sobre y después crea su chimenea desde el aviso queda contada como «tras_sobre» (F01-CA14). «Crea la tuya» abre directamente el formulario de crear (sin pasar por la portada ni contar como visita a ella; D36) | Pantalla + sistema |

## 5. Estados y textos

| ID | Estado | Texto literal (ES) |
| --- | --- | --- |
| F03-EP1 | Cargando | «Encendiendo…» |
| F03-EP2 | Formulario | «{n} de 12 uvas» (o «¡12 uvas! {n} sobres en total») · «Deja tu deseo a {nombre}» · «Elige tu sobre. Se quedará cerrado en la repisa hasta el 1 de enero.» · Tamaño · Forma · Color · Acabado · Sello de lacre · Color del lacre · «Tu nombre» («Cómo te conoce {nombre}») · «Tu deseo para 2027» («Que este año…») · «{n}/500» · «Al dejarlo aceptas la política de privacidad y confirmas que tienes 14 años o más.» · «Solo {nombre} podrá leerlo, a partir del 1 de enero. Hasta entonces tampoco sabrá que es tuyo.» |
| F03-EP3 | Enviando | «Dejando el sobre…» |
| F03-EP4 | Enviado (D33) | Sustituye al formulario: «Sobre entregado» · «¡Gracias, {firma}!» · «Tu sobre ya está en la repisa de {nombre}. Lo abrirá el 1 de enero, sin saber hasta entonces que es tuyo.» · su sobre en grande · «¿Quieres que también te dejen deseos a ti?» · «Crea la tuya» (principal) · «Dejar otro sobre». En el móvil la página sube para ver caer el sobre |
| F03-EP5 | Faltan datos | «Escribe tu nombre y tu deseo para dejar el sobre.» |
| F03-EP6 | Llena | «Esta chimenea ya está llena» · «{nombre} ya tiene sus 30 sobres…» · «Crear mi chimenea» |
| F03-EP7 | Ya abierta | «Esta chimenea ya se ha abierto» (ver F07-EP11) |
| F03-EP8 | No existe | «No encontramos esta chimenea» · «Revisa el enlace que te han enviado. O enciende la tuya.» |
| F03-EP9 | Error | «No hemos podido dejar tu sobre. Inténtalo de nuevo.» · Límite: «Demasiados intentos seguidos. Espera un rato y vuelve a probar.» |

## 6. Datos

- **Escribe:** el sobre (aspecto, nombre de quien firma, deseo) unido a la chimenea.
- **Analítica anónima:** opciones elegidas, cuántas cambió respecto a las de serie, cuántos toques y largo del deseo. Nunca el texto ni el nombre.
- **No se guarda:** correo, IP en claro ni nada que permita contactar a quien deja el sobre.

## 7. Medición

| EV | Cuándo | Propiedades |
| --- | --- | --- |
| EV05 visita | Abre la chimenea | canal de llegada; abierta / llena / cerrada |
| EV06 sobre_inicio | Empieza a escribir el deseo | — |
| EV07 sobre_ok | Sobre guardado | canal |

DU2 (¿juegan con la personalización?) se mide con las opciones distintas de las de serie.

## 8. Para probarla

Necesita F01. Correos @example.com, borrado después.

| Dato de ejemplo | Para |
| --- | --- |
| «Lucía» sin sobres | CA1-CA5, CA13 |
| «Marta» con 24 sobres | CA8 (el 25.º y el 26.º a la vez) |
| «Pablo» con apertura forzada | CA10 |
| Enlace «no-existe-xx» | CA9 |

## 9. Abierto

- **Hallazgo (F03-CA12):** arreglado en D19, igual que en F01.
- **Hallazgo, arreglado (D20, 26/12):** el límite era de 6 sobres al día por conexión y chimenea; en una cena con un mismo wifi, la séptima persona no podía. Subido a 15. Sigue el de 30 por hora por conexión: a vigilar en el parte diario.

## Historial

| Versión | Fecha | Cambio |
| --- | --- | --- |
| 0.1 | 26/12/2026 | Propuesta a posteriori desde el código publicado |
| 1.0 | 26/12/2026 | Aprobada por Patricia (D21), tras la verificación |
| 1.2 | 27/12/2026 | «Crea la tuya» lleva directo al formulario de crear, sin portada (D36) |
| 1.1 | 26/12/2026 | Pantalla de gracias tras dejar el sobre en vez del aviso pequeño (D33, feedback de una beta tester) |
| 1.3 | 29/12/2026 | Tope de sobres de 25 a 30 (D37) |
