# F16 · Vigilancia diaria de salud

| Campo | Valor |
| --- | --- |
| Versión | 1.0 |
| Fecha | 26/12/2026 |
| Estado | APROBADO |
| Se basa en | mvp.md v1.0 · backlog.md v1.1 · decision-log D1-D20 · código en main |
| Restricciones que le afectan | Solo lee datos anónimos y agregados |

> **Ficha a posteriori.** Describe lo que hace hoy el código publicado.

## 1. Historia y problema

Como Patricia, quiero un parte diario corto durante el lanzamiento para enterarme si algo falla (correos, límites, errores) sin tener que mirarlo yo.

Protege la operación del 27/12 al 05/01, cuando pasa todo.

## 2. Alcance

| Entra | No entra (dónde va) |
| --- | --- |
| Tarea programada diaria (27/12–05/01) que publica un parte en el hilo del proyecto | Alertas en tiempo real |
| Cifras del día: chimeneas, sobres, correos ok/error, límites saltados, errores de Vercel | Arreglar solo (propone, Patricia decide) |

## 3. Reglas de negocio

Solo lectura. Hora: 12:47 Canarias (tras el envío de las 11:00 UTC).

## 4. Criterios de aceptación

| ID | Dado… cuando… entonces… | Se comprueba |
| --- | --- | --- |
| F16-CA1 | Cada día del 27/12 al 05/01 aparece el parte en el hilo | Hilo |
| F16-CA2 | El parte avisa si hay correo_error, límites saltados fuera de lo normal o errores en Vercel | Hilo |
| F16-CA3 | El parte no incluye correos ni nombres | Hilo |

## 5. Estados y textos

Sin pantalla en la web.

## 6. Datos

Lee eventos y conteos. No escribe.

## 7. Medición

—

## 8. Para probarla

Se verifica con el primer parte (27/12).

## 9. Abierto

- No es código de la web sino una tarea programada de Claude; su verificación es ver el parte.

## Historial

| Versión | Fecha | Cambio |
| --- | --- | --- |
| 0.1 | 26/12/2026 | Propuesta a posteriori desde el código publicado |
| 1.0 | 26/12/2026 | Aprobada por Patricia (D21), tras la verificación |
