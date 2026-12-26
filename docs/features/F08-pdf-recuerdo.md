# F08 · PDF de recuerdo

| Campo | Valor |
| --- | --- |
| Versión | 1.1 |
| Fecha | 26/12/2026 |
| Estado | APROBADO (1.0: D18; 1.1: D29) |
| Se basa en | mvp.md v1.0 · backlog.md v1.1 · decision-log D1-D15 · F07 v1.0 · código en main (fb904bb) |
| Restricciones que le afectan | R1 sin cuentas (solo con el código) · RN2 solo desde la apertura · RN6 borrado el 31/01/2027 |

> **Ficha a posteriori.** Describe lo que hace hoy el código publicado. Lo que no hace bien está en «Abierto».

## 1. Historia y problema

Como dueña de una chimenea, quiero descargar todos mis deseos en un PDF bonito para guardarlos o imprimirlos después de que la web los borre.

Resuelve **P1** en su parte de «conservarlos»: sin el PDF, los deseos desaparecen el 31/01/2027 como los mensajes sueltos. Sirve para medir **DU1** (¿se valora el PDF?).

## 2. Alcance

| Entra | No entra (dónde va) |
| --- | --- |
| Botón del PDF solo cuando ha abierto todos los sobres (D17) | Leer los deseos (F07) |
| Portada: fecha, «Los deseos de {nombre} para 2027», dibujo de su chimenea con los colores de sus sobres y el recuento | Imprimir y enviar en papel (no previsto) |
| Página «Las 12 uvas» y página «De la cesta» con cada deseo, su sobre tal como se personalizó (forma, tamaño, color, acabado y lacre) y su firma | Elegir qué deseos salen (no previsto) |
| Cierre «¡Feliz 2027!» e invitación al año que viene | Compartir el PDF desde la web (no previsto) |
| Firma «by Patricia Álvarez» con enlace a su portfolio | |
| En el idioma que tenga elegido la dueña | |

## 3. Reglas de negocio

| RN | Cómo se aplica aquí |
| --- | --- |
| RN2 | El PDF solo se genera desde la apertura. Antes, el servidor lo rechaza aunque el código sea bueno |
| RN3 | Los nombres solo salen en el PDF, que solo puede pedir la dueña con su código |
| RN6 | El aviso «el 31 de enero borramos…» acompaña al botón |

## 4. Criterios de aceptación

| ID | Dado… cuando… entonces… | Se comprueba |
| --- | --- | --- |
| F08-CA1 | Dada una chimenea abierta con todo leído, entonces ve el botón «Descargar mis deseos en PDF» y debajo «Guárdalos: el 31 de enero borramos todas las chimeneas y sus deseos.» | Pantalla |
| F08-CA2 | Dada una chimenea abierta con algún sobre sin abrir, entonces no ve ninguna opción de PDF (D17) | Pantalla |
| F08-CA3 | Cuando pulsa el botón, entonces el texto cambia a «Preparando tu PDF…» y se descarga «mis-deseos-2027.pdf» («my-wishes-2027.pdf» en inglés) | Pantalla |
| F08-CA4 | Dado el PDF, entonces la portada muestra «1 DE ENERO DE 2027», «Los deseos de {nombre}», «para 2027», su chimenea dibujada como en la web (pared, guirnalda, los 12 sobres de la repisa con su aspecto y, si hay, la cesta con su etiqueta) y «{n} deseos de {p} personas que te quieren» (con 1 persona: «1 persona»; con 1 deseo: «1 deseo de alguien que te quiere») | PDF |
| F08-CA5 | Dados 3 sobres, entonces hay una página «Las 12 uvas» con «UVA 1» a «UVA 3» en orden de llegada, cada una con el texto completo y «— {firma}», y el cierre «¡Feliz 2027!» | PDF |
| F08-CA6 | Dados 15 sobres, entonces la página de la cesta tiene «CESTA · 1» a «CESTA · 3», y el cierre va al final de la cesta | PDF |
| F08-CA7 | Dado un deseo de 500 caracteres, entonces sale entero y no se parte entre dos páginas | PDF |
| F08-CA8 | Dada la dueña en inglés, entonces todo el PDF sale en inglés | PDF |
| F08-CA9 | Dada una chimenea cerrada, cuando se pide el PDF al servidor con el código correcto, entonces responde «cerrada» y no hay PDF | Sistema |
| F08-CA10 | Dado un código erróneo, o más de 30 intentos en 10 minutos, entonces no hay PDF | Sistema |
| F08-CA11 | Si falla la generación, entonces ve «No hemos podido preparar el PDF. Inténtalo de nuevo.» y puede reintentar | Pantalla |
| F08-CA12 | Dada cada descarga, entonces queda un evento pdf, sin nada que identifique a la dueña | Sistema |
| F08-CA13 | Dado un deseo con emojis («✨🎉❤️»), entonces el PDF los muestra o, como mínimo, no muestra símbolos raros | PDF. Arreglado (D16); probado en local: ✨🎉❤️, tonos de piel y banderas se ven |
| F08-CA14 | Dados sobres con distintas formas, tamaños, colores, acabados y lacres en cualquiera de las 6 paredes, entonces la portada y cada deseo los muestran como se eligieron (D29) | PDF. Probado en local el 26/12 con las 6 paredes, ES y EN |

## 5. Estados y textos

| ID | Estado | Texto literal (ES) |
| --- | --- | --- |
| F08-EP1 | Todo leído | Botón «Descargar mis deseos en PDF» · «Guárdalos: el 31 de enero borramos todas las chimeneas y sus deseos.» |
| F08-EP2 | A medias | Sin PDF (D17) |
| F08-EP3 | Generando | «Preparando tu PDF…» (botón desactivado) |
| F08-EP4 | Error | «No hemos podido preparar el PDF. Inténtalo de nuevo.» |
| F08-EP5 | Sin sobres | No se ofrece PDF (lo cubre F07-EP10) |
| F08-EP6 | PDF, cierre | «¡Feliz 2027!» · «Enciende otra chimenea el año que viene en chimeneadedeseos.app» |

## 6. Datos

- **Lee:** el nombre de la dueña, la pared y, de cada sobre, el aspecto, el deseo y la firma.
- **Escribe:** nada en la base, salvo el evento anónimo. El PDF se genera al momento y no se guarda en ningún sitio.
- **No se guarda:** el PDF, quién lo descargó ni cuántas veces lo descargó cada dueña.

## 7. Medición

| EV | Cuándo | Propiedades |
| --- | --- | --- |
| EV10 pdf | Cada vez que el servidor genera un PDF | idioma |
| EV14 portfolio | Clic en «by Patricia Álvarez» del PDF | origen pdf |

DU1 se mide como pdf / leidos_todos. Ojo: pdf cuenta descargas, no dueñas (una dueña puede descargarlo dos veces).

## 8. Para probarla

Necesita F07 y la apertura forzada de prueba, con los mismos datos de ejemplo de la ficha F07.

| Dato de ejemplo | Para |
| --- | --- |
| «Lucía», 3 sobres (Ana, Bea, Carlos), uno de 500 caracteres | CA4, CA5, CA7 |
| «Marta», 15 sobres | CA6 |
| «Lucía» en inglés | CA8 |
| «Lucía» sin apertura forzada | CA9 |
| Un sobre «Que 2027 te traiga luz ✨🎉 y salud ❤️» | CA13 |

## 9. Abierto

- **Hallazgo al escribir la ficha (F08-CA13).** Los emojis no salen bien en el PDF. Probado en local el 26/12: «luz ✨🎉 y salud ❤️» sale como «luz (‰ y salud d». En la web se ven bien, pero en el recuerdo que se guarda salen símbolos raros, y mucha gente escribe deseos con emojis. **Arreglado (D16, 26/12):** los emojis se dibujan como imágenes (Twemoji, versión fija). Si alguna no carga, ese emoji se omite y el PDF sale igual (probado).
- **Supuesto:** la letra elegante se descarga de Google Fonts al generar el PDF. Si falla, sale en Times: se lee, pero es menos bonito.
- **Supuesto (D17):** lo abierto se recuerda por navegador; en otro dispositivo tendría que abrir los sobres otra vez para ver el botón. El servidor no lo impide: solo se oculta en pantalla.
- **DU1** sigue abierta hasta tener datos tras el 1/1.

## Historial

| Versión | Fecha | Cambio |
| --- | --- | --- |
| 0.1 | 26/12/2026 | Propuesta a posteriori desde el código publicado |
| 0.2 | 26/12/2026 | CA13 arreglado (D16) |
| 0.3 | 26/12/2026 | PDF solo al abrir todos los sobres (D17) |
| 1.0 | 26/12/2026 | Aprobada por Patricia (D18) |
| 1.1 | 26/12/2026 | PDF fiel a lo personalizado: portada con la escena de la web y sobres completos (D29) |
