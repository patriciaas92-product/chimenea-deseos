# F14 · Opinión del 1 de enero

| Campo | Valor |
| --- | --- |
| Versión | 1.0 |
| Fecha | 26/12/2026 |
| Estado | APROBADO |
| Se basa en | mvp.md v1.0 · backlog.md v1.1 · decision-log D1-D20 · código en main |
| Restricciones que le afectan | R2 · el nombre solo con permiso expreso |

> **Ficha a posteriori.** Describe lo que hace hoy el código publicado.

## 1. Historia y problema

Como dueña que acaba de leer sus deseos, quiero decirle a Patricia qué me ha parecido; y Patricia quiere comentarios reales, algunos publicables, para su portfolio.

Aprendizaje para 2028 y prueba social para el portfolio.

## 2. Alcance

| Entra | No entra (dónde va) |
| --- | --- |
| Caja «¿Te ha gustado?» tras leer al menos un sobre | Publicar automáticamente (lo hace Patricia a mano) |
| Texto de hasta 500 caracteres | |
| Casilla para publicar con nombre (nombre editable) | |
| Se ve en el panel (F15) | |

## 3. Reglas de negocio

| Regla | Cómo se aplica aquí |
| --- | --- |
| Nombre solo con permiso | Si no marca la casilla, el nombre no se guarda |
| Sin vínculo | La opinión no se une a la chimenea ni al correo |

## 4. Criterios de aceptación

| ID | Dado… cuando… entonces… | Se comprueba |
| --- | --- | --- |
| F14-CA1 | Tras abrir al menos un sobre, ve «¿Te ha gustado?» y «Cuéntaselo a Patricia Álvarez…» | Pantalla |
| F14-CA2 | Con texto y sin casilla, cuando pulsa «Enviar», ve «¡Gracias! Patricia lo leerá con mucha ilusión.» y se guarda sin nombre | Pantalla + sistema |
| F14-CA3 | Con la casilla «Puedes publicar mi comentario con mi nombre…», se guarda el nombre y el texto del permiso | Sistema |
| F14-CA4 | Sin texto, no se envía | Pantalla |
| F14-CA5 | Si falla, ve «No se ha podido enviar. Vuelve a intentarlo.» | Pantalla |
| F14-CA6 | Más de 5 al día desde la misma conexión se bloquean | Sistema |

## 5. Estados y textos

«¿Te ha gustado?» · «Cuéntaselo a Patricia Álvarez, que ha hecho esta chimenea. Le ayuda mucho saber qué te ha parecido.» · «Lo que más me ha gustado…» · «Tu nombre» · «Puedes publicar mi comentario con mi nombre en tus redes y en tu portfolio.» · «Enviar» · «¡Gracias! Patricia lo leerá con mucha ilusión.» · «No se ha podido enviar. Vuelve a intentarlo.»

## 6. Datos

Texto, idioma y, solo con permiso, nombre y texto del permiso. Hasta el 31/01/2028.

## 7. Medición

EV13 opinion_ok (publicable / privada).

## 8. Para probarla

Necesita F07 (chimenea abierta con sobres).

## 9. Abierto

- El nombre viene relleno con el nombre de la dueña: se puede cambiar.

## Historial

| Versión | Fecha | Cambio |
| --- | --- | --- |
| 0.1 | 26/12/2026 | Propuesta a posteriori desde el código publicado |
| 1.0 | 26/12/2026 | Aprobada por Patricia (D21), tras la verificación |
