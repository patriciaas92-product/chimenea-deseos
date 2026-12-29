# F04 · Escena de la chimenea

| Campo | Valor |
| --- | --- |
| Versión | 1.1 |
| Fecha | 29/12/2026 |
| Estado | APROBADO |
| Se basa en | mvp.md v1.0 · backlog.md v1.1 · decision-log D1-D20 · código en main |
| Restricciones que le afectan | RN1 12 + cesta hasta 30 · RN3 nombres ocultos |

> **Ficha a posteriori.** Describe lo que hace hoy el código publicado.

## 1. Historia y problema

Como dueña o visitante, quiero ver una chimenea bonita que se va llenando de sobres, para que dejar un deseo se sienta especial y no como un formulario.

Sostiene **P1** (más ilusión que un mensaje suelto) y **P2** (ganas de participar).

## 2. Alcance

| Entra | No entra (dónde va) |
| --- | --- |
| 6 paredes (madera, ladrillo, vichy rosa, rayas oliva, universo, fiesta) con su guirnalda «Feliz 2027» | Cambiar la pared (F01, F05) |
| Fuego animado | Abrir sobres (F07) |
| Repisa con 12 sobres y cesta con el resto, hasta 30 | |
| Cada sobre con su tamaño, forma, color, acabado y lacre | |
| Placa con «La chimenea de {nombre}» | |
| En el móvil, en dos filas | |

## 3. Reglas de negocio

| RN | Cómo se aplica aquí |
| --- | --- |
| RN1 | Los 12 primeros en la repisa, por orden de llegada; del 13 al 25 en la cesta, con su etiqueta |
| RN3 | Los sobres solo se describen como «Sobre cerrado» antes del 1/1 |

## 4. Criterios de aceptación

| ID | Dado… cuando… entonces… | Se comprueba |
| --- | --- | --- |
| F04-CA1 | Con cada una de las 6 paredes, se ve su fondo y su guirnalda con buen contraste | Pantalla |
| F04-CA2 | Con 0 sobres, la repisa está vacía y la cesta dice «La cesta · desde el sobre 13» | Pantalla |
| F04-CA3 | Con 5 sobres, hay 5 en la repisa en orden de llegada, cada uno con su aspecto | Pantalla |
| F04-CA4 | Con 13 sobres, la cesta dice «+1 sobre»; con 15, «+3 sobres» | Pantalla |
| F04-CA5 | En un móvil (390 px), la escena se ve entera, con la repisa en dos filas | Pantalla |
| F04-CA6 | Para lectores de pantalla, antes del 1/1 cada sobre se anuncia como «Sobre cerrado» y la cesta como «Cesta con {n} sobres más» | Pantalla |
| F04-CA7 | La placa muestra «La chimenea de {nombre}» (en inglés, «{nombre}'s fireplace») | Pantalla |

## 5. Estados y textos

| ID | Estado | Texto literal (ES) |
| --- | --- | --- |
| F04-EP1 | Cesta vacía | «La cesta» · «desde el sobre 13» |
| F04-EP2 | Cesta con sobres | «+1 sobre» · «+{n} sobres» |
| F04-EP3 | Accesibilidad | «Sobre cerrado» · «Cesta con {n} sobres más» · «Guirnalda: Feliz 2027» |

## 6. Datos

Solo lee: pared, nombre y aspecto de cada sobre. No escribe nada.

## 7. Medición

Sin evento propio.

## 8. Para probarla

Chimeneas de prueba con 0, 5, 13 y 15 sobres, una por pared.

## 9. Abierto

- Nada bloqueante.

## Historial

| Versión | Fecha | Cambio |
| --- | --- | --- |
| 0.1 | 26/12/2026 | Propuesta a posteriori desde el código publicado |
| 1.0 | 26/12/2026 | Aprobada por Patricia (D21), tras la verificación |
| 1.1 | 29/12/2026 | Tope de sobres de 25 a 30 (D37) |
