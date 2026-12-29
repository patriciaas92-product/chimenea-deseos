# MVP · La chimenea de deseos

| Campo | Valor |
| --- | --- |
| Versión | 1.3 |
| Fecha | 29/12/2026 |
| Estado | APROBADO |
| Se basa en | problem.md v1.0 · decision-log.md (D1-D24) |
| Restricciones que le afectan | R1 a R5 |

> **Documentación a posteriori.** El producto ya está construido y publicado en chimeneadedeseos.app. Este documento describe lo construido con el método de Product Builder. Por eso las features figuran como «Construida» y no como «Propuesta», que es como nacerían en un proyecto nuevo. Ninguna está «Verificada»: hubo pruebas de punta a punta, pero no hay criterios de aceptación escritos contra los que verificar.

## 1. Decisión de partida

| Decisión | Fuente |
| --- | --- |
| Web pensada para móvil, con código propio + Supabase + Vercel, sin Lovable | Decisión de Patricia, 22/12/2026 (D4) |
| Experiencia 2,5D (ilustración + fuego animado + sobres en SVG), no 3D | Propuesta aceptada, 18/12/2026 |

Alternativas: «no hacer nada» es la situación de hoy (deseos dispersos por WhatsApp, Instagram y correo; P1). Copiarlos a mano es posible pero nadie lo hace (HP3). Como producto existente se tomó abeto.app como referente de formato, no como solución: es de Navidad y no permite conservar los mensajes.

## 2. Veredictos por patrón

No hay benchmark.md: se salta este paso. Referente usado de forma informal: abeto.app (regalos que dejan los amigos y se abren en una fecha → **Adaptar** al fin de año; panel parecido al de abeto → **No copiar**, por decisión de Patricia del 22/12).

## 3. Objetivo y métrica

Tomados de problem.md: resolver P1 (reunir y conservar los deseos) apoyándose en P2. Métrica norte: **sobres recibidos por chimenea**, objetivo medio de 4 con 20 chimeneas; la confirman el % que vuelve el 1 de enero y el % que descarga el PDF. Sin línea base.

## 4. Flujos imprescindibles

**Dueña**
1. Entra en la portada y pulsa «Crear mi chimenea».
2. Escribe su nombre, elige pared y deja su correo (recibe el código privado).
3. Comparte su enlace (compartir del móvil, WhatsApp, historia, correo, copiar).
4. Vuelve con su código para ver cuántos sobres lleva, sin saber qué dicen ni de quién son.
5. El 1 de enero (o al recibir el aviso a mediodía) abre los sobres uno a uno, como las uvas, y luego la cesta.
6. Descarga el PDF con todos los deseos.
7. Opcional: deja su opinión.

**Visitante**
1. Abre el enlace que le han pasado.
2. Personaliza su sobre (tamaño, forma, color, acabado, lacre) y escribe su deseo.
3. Lo deja en la repisa o en la cesta.
4. Opcional: crea su propia chimenea.

## 5. Alcance

| Horizonte | Qué | Motivo |
| --- | --- | --- |
| Now (construido) | F01 a F16 y F18 (recordatorio del 30/12) | Lanzamiento 27-28/12, empujón final antes de las campanadas y apertura el 1/1 |
| Next (enero 2027) | Resumen anónimo de la personalización antes del borrado; entrevistas; actualizar problema con datos | Aprender antes de que R2 borre los datos |
| Later (edición 2028) | Lanzar antes; F19 doble confirmación de novedades (Patricia, 26/12: el año que viene); F20 Cloudflare Turnstile solo si la vigilancia ve spam o saturación (Patricia, 26/12); responder como hola@; F21 huella de códigos con sal (D8, D12); F22 ajustes menores de la base (auditoría 26/12) | Dependen de lo que digan los datos de 2027 |
| Fuera, sin fecha | Borrar un sobre ya dejado (D: Patricia, 25/12); Buy Me a Coffee (descartado, 25/12); cifrar los deseos (decidido no cifrar, 25/12) | Decisiones vigentes |

## 6. PRD breve

- **Usuarios:** dueña de la chimenea (recibe) y visitante (escribe). 14 años o más.
- **Problema:** P1 principal, P2 secundario (problem.md).
- **Valor:** la ilusión de ver la chimenea llenarse sin saber quién escribe; cuesta poco y es divertido; queda como una carta bonita para conservar.
- **Reglas de negocio**

| ID | Regla | Origen |
| --- | --- | --- |
| RN1 | Máximo 30 sobres por chimenea: 12 en la repisa y el resto en la cesta | Patricia, 18/12 y 22/12; 30 desde el 29/12 (D37) |
| RN2 | Los sobres se abren el 1/1/2027 a las 00:00 en la zona horaria de la dueña | Patricia, 18/12 |
| RN3 | Hasta el 1 de enero nadie ve los nombres; la vista pública no los muestra nunca, solo la dueña con su código | Patricia, 25/12 |
| RN4 | El deseo tiene como máximo 500 caracteres | Patricia, 22/12 |
| RN5 | Un sobre dejado no se puede borrar | Patricia, 25/12 |
| RN6 | Chimeneas y deseos se borran el 31/01/2027 | Patricia, 23/12 |
| RN7 | Desde el 1/1 no se crean chimeneas; se ofrece «Avísame» para 2028 | Patricia, 25/12 |
| RN8 | El aviso del 1 de enero sale a mediodía (España), en tandas de 80 al día (recordatorio: 25 el 30 y 25 el 31/12, para priorizar las bienvenidas) | Patricia, 26/12 (D24, D25) |

- **Restricciones:** R1 a R5 (problem.md).
- **Criterios de éxito:** media de 4 sobres por chimenea con 20 chimeneas; portada → crea 10-20 %; factor K 0,2-0,4.
- **Dudas**

| ID | Duda | Qué la cierra | Feature |
| --- | --- | --- | --- |
| DU1 | ¿Se valora el PDF? | % de quien lee todo que lo descarga | F08 |
| DU2 | ¿Juega la gente con la personalización? | % de sobres personalizados | F03 |
| DU3 | ~~¿Bastan 100 correos al día de Resend?~~ Cerrada (D25): bastan, sin Resend Pro | Decisión de Patricia, vigilada en el parte diario | F09 |

## 7. Features (resumen)

Ver docs/backlog.md.

## 8. Eventos de medición

| ID | Nombre | Cuándo |
| --- | --- | --- |
| EV01 | portada | Primera vista de la portada (una vez por navegador) |
| EV02 | crear_inicio | Pulsa «Crear mi chimenea» |
| EV03 | crear_ok | Chimenea creada (dato: directo o tras_sobre) |
| EV04 | compartir | Pulsa un botón de compartir (dato: canal) |
| EV05 | visita | Abre una chimenea ajena (canal de llegada) |
| EV06 | sobre_inicio | Empieza a escribir un deseo |
| EV07 | sobre_ok | Deja un sobre |
| EV08 | mi_entra | La dueña entra (cerrada o abierta) |
| EV09 | leidos_todos | Lee todos sus sobres |
| EV10 | pdf | Descarga el PDF |
| EV11 | aviso_ok | Se apunta a «Avísame» |
| EV12 | apagada | Ve la portada «hasta diciembre» |
| EV13 | opinion_ok | Deja su opinión (publicable o privada) |
| EV14 | portfolio | Clic hacia la web de Patricia (web, correo, PDF) |
| EV15 | desde_correo | Llega desde un botón de correo (bienvenida, recordatorio, aviso) |
| EV16 | correo_ok / correo_error | Correo aceptado o rechazado por Resend |
| EV17 | limite | Salta un límite antiabuso |
| EV18 | pared_cambio | La dueña cambia la pared después |

Además: personalización anónima por sobre y chimenea (tabla configuraciones) y visitas de Vercel Web Analytics.

## 9. Decisiones para el PM

| ID | Decisión |
| --- | --- |
| DP1 | Aprobar este MVP como descripción de lo construido |
| DP2 | Confirmar los horizontes Next y Later (Later revisado con Patricia el 26/12) |

## Historial

| Versión | Fecha | Cambio |
| --- | --- | --- |
| 0.1 | 26/12/2026 | Propuesta: documentación a posteriori de lo construido |
| 0.2 | 26/12/2026 | F18 pasa a Now y se construye (correo del 30/12 a dueñas con la chimenea cerrada, sin las creadas en las últimas 24 h; commits 74014fc y 230684b). F19 y F20 se quedan en Later con el criterio de Patricia |
| 1.0 | 26/12/2026 | Aprobado por Patricia (D5, D6) |
| 1.2 | 26/12/2026 | RN8 con las tandas de D25; DU3 cerrada (D25) |
| 1.1 | 26/12/2026 | RN8 con las tandas de D24; F21 y F22 en Later; DU3 mitigada por D24 (revisión de coherencia) |
| 1.3 | 29/12/2026 | RN1: tope de 25 a 30 sobres (D37) |
