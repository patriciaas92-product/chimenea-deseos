# F15 · Analítica anónima y panel privado

| Campo | Valor |
| --- | --- |
| Versión | 1.0 |
| Fecha | 26/12/2026 |
| Estado | APROBADO |
| Se basa en | mvp.md v1.0 · backlog.md v1.1 · decision-log D1-D20 · código en main |
| Restricciones que le afectan | R2 · sin IP, sin cookies, sin vínculo con personas ni chimeneas |

> **Ficha a posteriori.** Describe lo que hace hoy el código publicado.

## 1. Historia y problema

Como Patricia, quiero saber si se cumplen mis hipótesis (portada→crea 10-20 %, factor K 0,2-0,4, 20 chimeneas, media de 4 sobres) sin vigilar a nadie.

Mide la métrica de resultado (sobres por chimenea) y las dudas DU1 y DU2.

## 2. Alcance

| Entra | No entra (dónde va) |
| --- | --- |
| Eventos anónimos EV01-EV18 con canal y móvil/ordenador | Seguimiento entre webs o cookies |
| Personalización anónima (paredes y sobres elegidos) | Datos personales en el panel |
| Panel /panel con clave (PANEL_KEY) | Vigilancia diaria (F16) |
| Vercel Web Analytics (visitas) | |

## 3. Reglas de negocio

| Regla | Cómo se aplica aquí |
| --- | --- |
| Anónimo | Ningún evento lleva IP, identificador, chimenea ni correo |
| Clave | El panel solo responde con PANEL_KEY (16+ caracteres), comparada de forma segura |
| Borrado | 31/01/2028 |

## 4. Criterios de aceptación

| ID | Dado… cuando… entonces… | Se comprueba |
| --- | --- | --- |
| F15-CA1 | Cada acción del embudo deja su evento con el nombre de mvp.md | Sistema |
| F15-CA2 | Ningún evento guarda IP, chimenea, correo ni texto | Sistema |
| F15-CA3 | /panel sin clave o con clave errónea no muestra datos | Pantalla + sistema |
| F15-CA4 | Con la clave, muestra el embudo, el factor K, sobres por chimenea, canales, dispositivo, personalización y opiniones | Pantalla |
| F15-CA5 | Las cifras del panel cuadran con una consulta directa a la base | Sistema |

## 5. Estados y textos

Panel: pedir clave, clave errónea, datos.

## 6. Datos

Ver data-model v1.0 (eventos, configuraciones, opiniones).

## 7. Medición

Es la medición.

## 8. Para probarla

Tras las pruebas de las demás features, comparar el panel con una consulta SQL. Patricia tiene la clave.

## 9. Abierto

- La analítica no distingue personas: pdf o mi_entra pueden contar dos veces a la misma dueña en dispositivos distintos. Asumido.

## Historial

| Versión | Fecha | Cambio |
| --- | --- | --- |
| 0.1 | 26/12/2026 | Propuesta a posteriori desde el código publicado |
| 1.0 | 26/12/2026 | Aprobada por Patricia (D21), tras la verificación |
