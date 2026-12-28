# Verificación F15 · Analítica anónima y panel privado

- **Versión:** 1.0 · **Fecha:** 26/12/2026 · **Estado:** EN VERDE
- **Commit probado:** c7e7f8d (main) · **Ficha:** [F15-analitica-panel.md](../features/F15-analitica-panel.md) v0.1
- **Entorno:** copia local idéntica a la base real (migraciones 0001-0011) + web compilada; reloj del servidor movido para las fechas. Cómo repetirlo: `tests/verificacion/README.md`.
- **Resultado:** 5 de 5 criterios pasan.

| Criterio | Resultado | Evidencia |
| --- | --- | --- |
| F15-CA1 | PASA | los 19 nombres de mvp.md (EV01-EV18) aparecen en la base tras las pruebas y ninguno más; portfolio con /p?o=web (302 a su web con UTM), correo_error con un envío rechazado |
| F15-CA2 | PASA | columnas de eventos: id, at, tipo, dato, lang, canal, disp; los valores de dato son solo categorías (directo, tras_sobre, wa, codigo…), sin correos, nombres ni enlaces |
| F15-CA3 | PASA | sin clave 401; clave mala 401; buena 200 |
| F15-CA4 | PASA | secciones: Salud de hoy, Embudo de quien crea (con factor K), Embudo de quien visita, Por dónde comparten, Por dónde llegan, Móvil u ordenador, Personalización, El 1 de enero, Opiniones (captura panel.png) |
| F15-CA5 | PASA | 35 de 35 contadores de eventos iguales a la consulta directa; chimeneas 90, sobres 6, con sobre 4, con 12: iguales en panel y base |

**Nota 26/12 17:27 (bc7a913):** /p añade `utm_content` con el origen ya validado (web, correo, pdf u otro). Comprobado en local los 4 casos (302 con utm_content correcto y evento portfolio igual que antes) y en producción /p?o=pdf → utm_content=pdf.

**Nota 28/12 (canal en la portada):** la portada lee `?d=` como ya hacían las chimeneas, y «li» (LinkedIn) es un canal nuevo en la web. En local: `/?d=wa` → portada y crear_inicio con canal «wa»; sin marca → «directo»; `?d=li` → vacío hasta aplicar la migración 0013, que añade «li» en la base. g1b 35/35.
