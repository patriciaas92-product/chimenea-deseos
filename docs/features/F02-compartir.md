# F02 · Compartir la chimenea

| Campo | Valor |
| --- | --- |
| Versión | 1.1 |
| Fecha | 26/12/2026 |
| Estado | APROBADO (1.0: D21; 1.1: D32) |
| Se basa en | mvp.md v1.0 · backlog.md v1.1 · decision-log D1-D20 · F01 · F05 · código en main |
| Restricciones que le afectan | R2 datos mínimos (la analítica de canal es anónima) |

> **Ficha a posteriori.** Describe lo que hace hoy el código publicado.

## 1. Historia y problema

Como dueña, quiero compartir mi chimenea por donde hablo con mis amigos (WhatsApp, historias, correo), en un toque, para recibir muchos sobres.

Resuelve **P2**: sin compartir no hay sobres. La métrica norte (sobres recibidos) depende de esto.

## 2. Alcance

| Entra | No entra (dónde va) |
| --- | --- |
| Enlace con «Copiar» | Publicar por la dueña en redes (lo hace ella) |
| «Compartir…» del móvil (si el navegador lo permite) | Recordatorio del 30/12 (F18) |
| WhatsApp con mensaje y enlace | |
| Imagen vertical para historia de Instagram o estado, con el enlace escrito | |
| Imagen cuadrada para descargar | |
| Correo con asunto y mensaje | |
| Mensaje para copiar y pegar, siempre a la vista (fuera de «Más opciones») | |
| Marca de canal en el enlace (?d=wa, ig, correo, copia, nativo) | |

## 3. Reglas de negocio

| Regla | Cómo se aplica aquí |
| --- | --- |
| Se comparte el enlace, nunca el código | Ningún botón incluye el código privado |
| Analítica anónima | El canal se cuenta sin saber quién ni qué chimenea |

## 4. Criterios de aceptación

| ID | Dado… cuando… entonces… | Se comprueba |
| --- | --- | --- |
| F02-CA1 | Cuando pulsa «Copiar», entonces el enlace queda en el portapapeles y el botón dice «Copiado ✓» | Pantalla |
| F02-CA2 | En un móvil con «Compartir…», cuando lo pulsa, se abre el menú del sistema con el mensaje y el enlace | Pantalla |
| F02-CA3 | Cuando pulsa WhatsApp, se abre WhatsApp con «He encendido mi chimenea de deseos 🔥 ¿Me dejas un sobre con tu deseo para 2027? Se abre el 1 de enero:» y el enlace con ?d=wa | Pantalla |
| F02-CA4 | Cuando pulsa «Historia de Instagram o estado», se comparte o se descarga una imagen vertical con su chimenea y el enlace escrito, y ve la nota del sticker «Enlace» | Pantalla |
| F02-CA5 | Cuando pulsa «Descargar imagen con mi enlace», se descarga «mi-chimenea-2027.png» y ve «Imagen descargada, con tu enlace escrito. Compártela donde quieras.» | Pantalla |
| F02-CA6 | Cuando pulsa «Correo», se abre su correo con el asunto «¿Me dejas un deseo para 2027?» y el enlace con ?d=correo | Pantalla |
| F02-CA7 | Cuando pulsa «Copiar mensaje», copia el mensaje y el enlace y dice «Mensaje copiado ✓» | Pantalla |
| F02-CA8 | Cuando alguien llega por un enlace con ?d=…, la visita se cuenta con ese canal | Sistema |
| F02-CA9 | Ninguna imagen ni mensaje contiene el código privado | Pantalla + sistema |
| F02-CA10 | Al compartir el enlace, la vista previa (WhatsApp, redes) muestra la imagen de su chimenea | Pantalla |
| F02-CA11 | La chimenea de la historia, la imagen cuadrada y la vista previa es la de la web: su pared y guirnalda, los sobres de la repisa como se eligieron y la cesta si hay más de 12; sin dibujar los huecos vacíos (D32) | Imagen. Probado en local el 26/12 con las 6 paredes |

## 5. Estados y textos

| ID | Estado | Texto literal (ES) |
| --- | --- | --- |
| F02-EP1 | Botones | «Copiar» / «Copiado ✓» · «Compartir…» · «WhatsApp» · «Historia de Instagram o estado» · «Descargar imagen con mi enlace» · «Más opciones» · «Correo» · «Mensaje para copiar y pegar» · «Copiar mensaje» / «Mensaje copiado ✓» |
| F02-EP2 | Notas | «Tu enlace ya está copiado: en Instagram, añade el sticker «Enlace» y pégalo.» · «Imagen descargada. Súbela a tu historia y añade el sticker «Enlace» con tu enlace, que ya está copiado.» · «Imagen descargada, con tu enlace escrito. Compártela donde quieras.» |

## 6. Datos

- **Lee:** el enlace, el nombre y la pared, para las imágenes.
- **Escribe:** solo el evento anónimo de canal.
- **No se guarda:** a quién se comparte.

## 7. Medición

| EV | Cuándo | Propiedades |
| --- | --- | --- |
| EV04 compartir | Pulsa un botón | canal: copiar_enlace, nativo, whatsapp, historia, descargar, correo, mensaje |
| EV05 visita | Llega alguien | canal de llegada (?d=) |

## 8. Para probarla

Necesita F01. La parte de WhatsApp, menú del sistema e Instagram se comprueba en un móvil real; el resto, en el navegador.

## 9. Abierto

- Nada bloqueante.

## Historial

| Versión | Fecha | Cambio |
| --- | --- | --- |
| 0.1 | 26/12/2026 | Propuesta a posteriori desde el código publicado |
| 0.2 | 26/12/2026 | Mensaje para copiar y pegar a la vista, pedido por Patricia (verificación) |
| 1.0 | 26/12/2026 | Aprobada por Patricia (D21), tras la verificación |
| 1.1 | 26/12/2026 | Imágenes de compartir con la chimenea fiel a la web (D32) |
