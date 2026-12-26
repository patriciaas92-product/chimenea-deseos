# Problema · La chimenea de deseos

| Campo | Valor |
| --- | --- |
| Versión | 1.0 |
| Fecha | 26/12/2026 |
| Estado | APROBADO (Patricia, 26/12/2026; D2 y D3) |
| Se basa en | evidence-summary.md v1.0 |
| Restricciones que le afectan | R1 a R5 |

## Problem Statements

| ID | Papel | Enunciado |
| --- | --- | --- |
| P1 | **Principal** (fija la métrica) | Quien recibe felicitaciones de fin de año necesita reunir y conservar los buenos deseos de su gente, porque hoy le llegan dispersos por WhatsApp, Instagram y correo, los agradece en el momento y luego se pierden: recopilarlos a mano es posible, pero nadie lo hace. |
| P2 | Secundario | Quien felicita el año necesita una forma sencilla de que su deseo destaque, porque hoy su mensaje es uno más entre cientos y se lee deprisa. Se aborda a la vez porque sin gente que escriba P1 no se resuelve. |
| P3 | Aparcado | Quien recibe felicitaciones las lee de una en una y deprisa, sin un momento para disfrutarlas juntas. Se retoma si en las entrevistas pesa más la ilusión de abrirlos que la de conservarlos. |

P1 y P2 se refuerzan: cuantos más deseos se escriben (P2), más tiene cada persona que reunir y conservar (P1).

Agrupa: HP1, HP2, HP3, HP6 (P1); HP4, HP5 (P2). Le afectan X1 (esfuerzo frente al valor) y V1 a V5.

## Condiciones (C)

| ID | Condición |
| --- | --- |
| C1 | Dejar un deseo debe costar poco: sin registro, en el móvil, en alrededor de un minuto (X1) |
| C2 | Los deseos deben quedar reunidos en un solo sitio para quien los recibe |
| C3 | Quien recibe debe poder conservarlos fuera del producto, porque este se borra (R2) |
| C4 | Debe funcionar en español e inglés |

## Restricciones (R)

| ID | Restricción |
| --- | --- |
| R1 | Mínimos datos personales; analítica sin cookies ni identificadores |
| R2 | Chimeneas y deseos se borran el 31/01/2027; correos de novedades, como máximo el 31/01/2028 |
| R3 | Edad mínima de 14 años |
| R4 | Coste de infraestructura cero (planes gratuitos; Resend ~100 correos/día) |
| R5 | Ventana fija: del lanzamiento (27-28/12/2026) al 1 de enero |

## Supuestos (S)

| ID | Supuesto | Cómo se valida |
| --- | --- | --- |
| S1 | La gente pierde y echa de menos sus deseos de fin de año | Entrevistas tras el 1 de enero (Q1) |
| S2 | El esfuerzo de dejar un sobre compensa frente a un WhatsApp | Media de sobres por chimenea; % que personaliza (Q2) |
| S3 | Se valora conservar los deseos | % de quien lee todo que descarga el PDF (Q4) |
| S4 | No saber qué dicen ni quién escribe hasta el 1 de enero da ilusión | % que vuelve el 1 de enero; opiniones (Q3) |

## Métrica y línea base

| | Métrica | Objetivo | Línea base |
| --- | --- | --- | --- |
| Resultado (métrica norte) | **Sobres recibidos por chimenea** (media) | 4, con 20 chimeneas | No existe. Nadie sabe hoy cuántos deseos conserva la gente; se aproximaría con la pregunta Q1 en entrevistas |
| Confirma P1 | % de dueñas que vuelven a leerlos el 1 de enero | Por fijar | No existe |
| Confirma P1 | % de quien lee todo que descarga el PDF | Por fijar (criterio de Patricia para 2028) | No existe |

Las hipótesis numéricas del lanzamiento (portada → crea 10–20 %, factor K 0,2–0,4) están en la nota de hipótesis.

## Incertidumbre y qué sigue abierto

Alta. No hay evidencia previa; el lanzamiento y las entrevistas del 1 de enero serán la primera. Abiertos: V1 a V5 y Q1 a Q5 del resumen de evidencias.

## Historial

| Versión | Fecha | Cambio |
| --- | --- | --- |
| 1.0 | 26/12/2026 | Aprobado por Patricia. La métrica de resultado se alinea con la métrica norte ya fijada (sobres recibidos) a petición suya |
