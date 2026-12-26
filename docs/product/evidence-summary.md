# Resumen de evidencias · La chimenea de deseos

| Campo | Valor |
| --- | --- |
| Versión | 1.1 |
| Fecha | 26/12/2026 |
| Estado | PROPUESTA (1.0 aprobado por Patricia el 26/12, D1; 1.1 añade el origen de la idea) |
| Se basa en | Conversación con Patricia (PM) del 18/12 al 26/12/2026; referente abeto.app (capturas aportadas por Patricia el 18/12) |
| Restricciones que le afectan | R1 a R5 (ver «Restricciones detectadas») |

> **Aviso:** el proyecto parte de una idea. No hay entrevistas, encuestas ni datos de uso todavía. Todo lo que sigue son hipótesis (HP) afirmadas por la PM, y lo que se construya encima hereda esa incertidumbre. El producto ya está construido y se lanza el 27-28/12/2026: el lanzamiento y el 1 de enero serán la primera fuente de evidencia real.

## 1. Material leído y cómo se cita

| Fuente | Qué es | Tipo de evidencia | Límite |
| --- | --- | --- | --- |
| [PM-18/12] | Idea inicial de Patricia: «algo como abeto.app pero con deseos de año nuevo» | Afirmación de la PM | Una persona, sin datos |
| [PM-26/12] | Problema contado por Patricia: «en fin de año siempre nos damos buenos deseos pero los olvidamos» | Afirmación de la PM | Una persona, sin datos |
| [PM-26/12b] | Propuesta de valor acordada: ilusión de ver la chimenea llenarse sin saber quién escribe, cuesta poco, es divertido y queda como una carta bonita | Afirmación de la PM | Una persona, sin datos |
| [PM-26/12c] | Origen contado por Patricia: en Nochebuena (24/12/2026) su madre abrió los deseos de otra app y dijo que iba a hacer una captura de pantalla para guardarlos, porque le encantaba lo que le había escrito | Observación de la PM (una persona, su madre), contada de primera mano | Un solo caso, en su entorno cercano |
| [ABETO] | abeto.app: árbol de Navidad que llenan los amigos con regalos-mensaje que se abren el 25/12 | Referente de producto (existe y se usa) | No dice nada de su uso real ni de sus métricas; es inspiración, no evidencia de necesidad |

## 2. Mapa de actores y necesidades (hipotético)

| Actor | Qué intenta hacer | Fuente |
| --- | --- | --- |
| Quien recibe los deseos (dueña de la chimenea) | Recibir los buenos deseos de su gente y poder volver a ellos | HP1, HP2 |
| Quien deja un deseo (amigo, familiar) | Felicitar el año de forma más especial que un mensaje más | HP4, HP5 |
| Patricia (creadora) | Aprender analítica y SQL con datos reales (motivo principal del ejercicio), además de producto y visibilidad profesional | [PM-26/12], [PM-26/12c] |

## 3. Hallazgos (H)

| ID | Actor | Tarea | Contexto | Fricción | Solución actual | Consecuencia | Fuente | Tipo |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| H1 | Madre de Patricia, que recibió deseos en una app de mensajes que se abren en una fecha | Conservar los mensajes que le escribieron | Nochebuena, al abrirlos | La app no deja descargarlos ni guardarlos | Hacer una captura de pantalla | Los deseos quedan como una imagen suelta en el carrete | [PM-26/12c] | Observación indirecta (contada por la PM), 1 caso |

Es un único caso y del entorno cercano: apoya HP3 (querer conservarlos) pero no lo valida. Es el origen de la función de descarga en PDF (F08).

## 4. Interpretaciones (I) e hipótesis (HP), no validadas

| ID | Enunciado | Quién lo afirma |
| --- | --- | --- |
| HP1 | En fin de año la gente se manda muchos buenos deseos (WhatsApp, en persona) | Patricia [PM-26/12] |
| HP2 | Esos deseos se pierden entre mensajes y se olvidan en pocos días; no queda nada que volver a leer | Patricia [PM-26/12] |
| HP3 | A quien los recibe le gustaría conservarlos; podría copiarlos a mano, pero no lo hace | Patricia [PM-26/12, matiz 00:15] |
| HP4 | No saber qué dicen ni quién los ha escrito hasta el 1 de enero genera ilusión | Patricia [PM-26/12b] |
| HP5 | Dejar un deseo cuesta poco y resulta divertido, lo suficiente para hacerlo en vez de (o además de) un WhatsApp | Patricia [PM-26/12b] |
| HP6 | Recibir los deseos como una carta bonita los hace más especiales que un mensaje | Patricia [PM-26/12b] |
| I1 | El mayor riesgo no es el problema sino el esfuerzo: un WhatsApp cuesta cero | Claude (interpretación) |
| I2 | El formato de abeto (regalos que se abren en una fecha) es trasladable al fin de año | Claude, a partir de [ABETO] |

## 5. Contradicciones (X)

| ID | Tipo | Descripción |
| --- | --- | --- |
| X1 | Tensión | HP2 dice que los deseos se olvidan; HP5 supone que la gente hará un esfuerzo extra para escribirlos en otro sitio. Las dos pueden ser ciertas, pero si el esfuerzo pesa más que el valor, la solución no funciona aunque el problema exista |

## 6. Vacíos (V)

| ID | Qué no se sabe | Cómo se averiguaría |
| --- | --- | --- |
| V1 | Si la gente de verdad olvida o echa de menos sus deseos de fin de año | 3 entrevistas tras el 1 de enero: «¿Recuerdas qué deseos te mandaron el año pasado? ¿Te habría gustado guardarlos?» |
| V2 | Si quien deja un sobre lo vive como divertido o como una molestia | Media de sobres por chimenea y % que personaliza el sobre (panel); entrevistas |
| V3 | Si la sorpresa aporta ilusión real | % de dueñas que vuelven el 1 de enero y leen todo; opiniones |
| V4 | Si se valora conservar los deseos | % de quien lee todo que descarga el PDF |
| V5 | Si el producto se difunde solo | Factor K (chimeneas creadas tras dejar un sobre) |

## 7. Preguntas por validar (Q)

| ID | Pregunta | A quién | Cierra |
| --- | --- | --- | --- |
| Q1 | ¿Qué haces normalmente con los mensajes de fin de año que recibes? ¿Vuelves a leerlos? | Dueñas, tras el 1 de enero | V1 |
| Q2 | ¿Por qué dejaste el sobre? ¿Qué te costó más? | Quien dejó sobres | V2, X1 |
| Q3 | ¿Qué sentiste al abrir los sobres a medianoche o al día siguiente? | Dueñas | V3 |
| Q4 | ¿Has guardado el PDF? ¿Para qué? | Dueñas | V4 |
| Q5 | ¿Por qué creaste (o no) tu propia chimenea después de dejar un sobre? | Quien dejó sobres | V5 |

## 8. Restricciones detectadas

| ID | Restricción | Origen |
| --- | --- | --- |
| R1 | No guardar más datos personales de los necesarios; analítica sin cookies ni identificadores | Decisión de Patricia y política de privacidad (25/12) |
| R2 | Chimeneas y deseos se borran el 31/01/2027; correos de novedades, como máximo el 31/01/2028 | Decisión de Patricia (23/12) |
| R3 | Edad mínima de 14 años | RGPD / LOPDGDD, decisión de Patricia (25/12) |
| R4 | Coste de infraestructura cero (planes gratuitos: Vercel, Supabase, Resend ~100 correos/día) | Decisión de Patricia |
| R5 | Ventana temporal fija: solo tiene sentido del lanzamiento al 1 de enero | Naturaleza del producto |

## 9. Problemas candidatos

| ID | Enunciado |
| --- | --- |
| P1 | Los buenos deseos de fin de año llegan dispersos por varios canales (WhatsApp, Instagram, correo); se agradecen en el momento y luego se pierden, porque nadie se pone a recopilarlos a mano. |
| P2 | Felicitar el año se ha vuelto un mensaje más entre cientos, y quien felicita no tiene una forma sencilla de hacerlo especial. |
| P3 | Quien recibe felicitaciones las lee de una en una y deprisa, sin un momento para disfrutarlas juntas. |

## Historial

| Versión | Fecha | Cambio |
| --- | --- | --- |
| 0.1 | 26/12/2026 | Primer borrador |
| 1.0 | 26/12/2026 | Aprobado por Patricia (D1) |
| 1.1 | 26/12/2026 | H1: origen de la idea (la madre de Patricia hace una captura para guardar sus deseos, Nochebuena); el aprendizaje de analítica y SQL, motivo principal del ejercicio |
| 0.2 | 26/12/2026 | P1 y HP3 con el matiz de Patricia: los deseos están dispersos por canales, no es que no se puedan conservar |
