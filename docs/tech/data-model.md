# Modelo de datos · La chimenea de deseos

| Campo | Valor |
| --- | --- |
| Versión | 1.2 |
| Fecha | 29/12/2026 |
| Estado | APROBADO |
| Se basa en | mvp.md v1.0 · backlog.md v1.0 · problem.md v1.0 · migraciones 0001-0011 |
| Restricciones que le afectan | R1 a R5 (problem.md): sin cuentas, datos mínimos, borrado 31/01/2027 y 31/01/2028, deseos ocultos hasta el 1/1 |

> **Documentación a posteriori.** La base ya existe en Supabase (ref hivltfqgffrzdgekoqlr) y este documento la describe tal cual, leída del catálogo el 26/12/2026. No hay fichas de feature, así que todo es **Derivado** (sale del MVP y de las migraciones), salvo lo marcado como Supuesto. La migración no la escribió Lovable: está en `supabase/migrations/`.

## 1. Entidades

| T | Producto | Técnico | Qué representa | La crea | La leen |
| --- | --- | --- | --- | --- | --- |
| T1 | Chimenea | chimeneas | La chimenea de una dueña | F01 | F02, F04, F05, F07, F08, F09, F18 |
| T2 | Sobre | sobres | Un deseo dejado en una chimenea | F03 | F04, F07, F08 |
| T3 | Recuperación | recuperaciones | Enlace de un solo uso para cambiar el código (30 min) | F06 | F06 |
| T4 | Suscriptor | suscriptores | Alta en «próximos proyectos» o «Avísame», con prueba del consentimiento | F01, F11, F13 | Envíos de novedades |
| T5 | Límite | limites | Intentos recientes por huella (antiabuso) | F12 | F12 |
| T6 | Configuración interna | app_config | Huella de RECOVERY_SECRET | Migración | secreto_ok() |
| T7 | Evento | eventos | «Pasó esto», anónimo (EV01-EV18) | F15 | F15, F16 |
| T8 | Personalización | configuraciones | Pared, sobre y lacre elegidos, anónimo | F03, F01 | F15 |
| T9 | Opinión | opiniones | Comentario del 1/1, con nombre solo si autoriza publicar | F14 | F15 |
| T10 | Diario | diario | Acciones de lanzamiento de Patricia | Patricia (SQL) | Patricia (SQL) |

## 2. Campos principales

**T1 chimeneas:** id (uuid) · slug (texto 4-40, `[a-z0-9-]`, único) · owner_name (texto 1-30) · wall (lista: madera, ladrillo, vichy, rayas, universo, fiesta) · email (texto ≤254, obligatorio) · code_hash (huella SHA-256 del código; el código nunca se guarda) · tz (zona horaria de la dueña) · lang (es, en) · news_optin (sí/no) · unlock_override (fecha, solo pruebas) · created_at · aviso_apertura_at · recordatorio_at.

**T2 sobres:** id · chimenea_id → T1 · from_name (1-30) · msg (1-500) · size (grande, pequeno) · shape (rect, cuadrado) · color (crema, rosa, terracota, burdeos, mostaza, salvia, noche, lavanda) · finish (liso, estampado, satinado) · seal (corazon, estrella, flor, ninguno) · seal_color (rojo, dorado, verde) · created_at.

**T3 recuperaciones:** token_hash · chimenea_id → T1 · expires_at · used_at.

**T4 suscriptores:** id · email · name · lang · chimenea_slug · consent_at · consent_text · consent_version · ip_hash (HMAC) · user_agent · unsub_token_hash (único) · unsubscribed_at. Al darse de baja, email y name pasan a vacío y queda solo la prueba.

**T5 limites:** k (HMAC de la clave, nunca IP ni correo en claro) · at.

**T7 eventos:** id · at · tipo · dato (`[a-z0-9_]`) · lang · canal (wa, ig, correo, copia, nativo, directo, li) · disp (movil, ordenador). Sin IP, cookie, correo ni id de chimenea.

**T8 configuraciones:** id · at · tipo (sobre, chimenea) · wall, size, shape, color, finish, seal, seal_color · distintos (0-10) · toques (0-200) · largo (0-600, caracteres; nunca el texto).

**T9 opiniones:** id · at · texto (1-500) · nombre (1-30, solo si publicar) · publicar (sí/no) · consent_text · lang.

**T10 diario:** id · at · accion (1-300) · canal.

## 3. Relaciones

- Una chimenea tiene de 0 a 30 sobres; al borrar la chimenea se borran sus sobres.
- Una chimenea tiene de 0 a n recuperaciones; se borran con ella.
- Un suscriptor puede venir de una chimenea (chimenea_slug, sin clave ajena, para que sobreviva al borrado del 31/01/2027).
- T5 a T10 no se relacionan con nada, a propósito: así no se puede saber de quién son.

```
chimeneas 1 ──< sobres (≤30)
chimeneas 1 ──< recuperaciones
suscriptores ··· chimenea_slug (texto, sin clave)
eventos · configuraciones · opiniones · diario · limites · app_config (sueltas)
```

## 4. Reglas que garantiza la base de datos

| Regla | Cómo |
| --- | --- |
| Máximo 30 sobres por chimenea, también con dos personas a la vez | dejar_sobre() bloquea la chimenea (`for update`) antes de contar |
| Deseos ocultos hasta el 1/1 00:00 en la zona de la dueña (RN) | abrir_chimenea() solo devuelve textos si `now() >= unlock_at(tz)` |
| La vista pública no da textos ni nombres | ver_chimenea() devuelve solo el aspecto de los sobres |
| Slug único | UNIQUE + reintento en el servidor |
| Listas cerradas y longitudes | CHECK en cada columna |
| Un enlace de recuperación sirve una vez y anula los demás | usar_token() |
| Borrado de chimeneas el 01/02/2027 y del resto el 01/02/2028 | purgar(), pg_cron cada hora |

## 5. Acceso y seguridad

No hay cuentas (R1). Se entra así:
- **Dueña:** con su código privado (8 caracteres). El servidor compara su huella.
- **Visitante:** con el enlace público (slug). Solo puede dejar sobres y ver su aspecto.
- **Patricia:** el panel, con PANEL_KEY. Y el editor SQL de Supabase para el diario.

**Matriz** (RLS activado en las 10 tablas y 0 políticas: nadie puede leer ni escribir tablas directamente):

| Quién | Tablas | Funciones |
| --- | --- | --- |
| anon / authenticated (clave publicable) | Nada | Nada (desde 0011) |
| service_role (servidor de Vercel, clave secreta) | Nada directo | Todas; las sensibles exigen además RECOVERY_SECRET o el código |
| Patricia en el editor SQL | Todo | Todo |

**Lo que una fila oculta:** el correo de la dueña y el nombre de quien firma solo salen con el código y desde el 1/1. Los correos de envío solo los ven las funciones con secreto (avisos_pendientes, recordatorios_pendientes).

**Operaciones enteras en el servidor:** crear chimenea con consentimiento, dejar sobre con límite, recuperar código, darse de baja, marcar envíos.

**Funciones auxiliares** (también solo service_role): `chimeneas_de_correo` (busca las chimeneas de un correo para enviar el enlace de recuperación; exige RECOVERY_SECRET), `kpis` (cifras agregadas del panel /panel; exige RECOVERY_SECRET) y `registrar_config` (guarda una fila anónima en T8 configuraciones).

**Desviación aceptada:** la skill pide que la clave de servicio no se use desde la aplicación. Aquí el servidor (nunca el navegador) usa la clave secreta, porque no hay cuentas y así ninguna función queda expuesta en internet (revisión de seguridad 26/12, S5.7). → DP1.

## 6. Fechas y horas

Todo se guarda en UTC (`timestamptz`). Cada chimenea guarda su zona horaria (tz), y la apertura se calcula como el 1/1/2027 00:00 en esa zona. El panel agrupa por hora de Madrid.

## 7. Datos de ejemplo

No hay fichas que los definan. Para probar: una chimenea «Lucía» (vichy, Europe/Madrid) con 3 sobres de colores distintos, una con 30 sobres (límite) y una con unlock_override en el pasado. Siempre con correos @example.com y borradas antes de cualquier envío programado.

## 8. Medición

EV01-EV18 de mvp.md se guardan en T7 con tipo = nombre del evento y dato = detalle (canal, origen…). La personalización va en T8.

## 9. Qué no se guarda

El código en claro · IP en claro (solo HMAC para límites y consentimiento) · cookies o identificadores entre visitas · el texto del deseo en la analítica · el nombre en opiniones sin permiso · ningún vínculo entre eventos y personas o chimeneas.

## 10. Regla de negocio → dónde se garantiza

| RN | Dónde |
| --- | --- |
| Deseos ocultos hasta el 1/1 | BD: abrir_chimenea |
| Nombres ocultos en la vista pública | BD: ver_chimenea |
| 30 sobres como máximo | BD: dejar_sobre (con bloqueo) |
| 500 caracteres | BD: CHECK + servidor |
| No se puede borrar un sobre | No existe ninguna función que lo haga |
| No se crean chimeneas desde el 1/1 | Servidor (410). No en BD: tras 0011 solo el servidor llama a crear_chimenea |
| Borrado 31/01/2027 y 31/01/2028 | BD: purgar + pg_cron |
| Antiabuso | Servidor: limitar() + trampa para robots; BD: tabla limites |

## Decisiones para el PM

| ID | Decisión |
| --- | --- |
| DP1 | ~~Aceptar que el servidor use la clave secreta~~ → Aceptado por Patricia (D7, 26/12) |

## Historial

| Versión | Fecha | Cambio |
| --- | --- | --- |
| 0.1 | 26/12/2026 | Propuesta: modelo leído de la base real tras aplicar 0009-0011 |
| 0.2 | 26/12/2026 | DP1 resuelta (D7) |
| 1.0 | 26/12/2026 | Aprobado por Patricia (D13). Sin copia de seguridad (plan gratis): asumido para el MVP; si en 2028 hay cuentas, rehacer |
| 1.1 | 26/12/2026 | Tras la auditoría de la base: nombradas las funciones auxiliares chimeneas_de_correo, kpis y registrar_config. Solo documentación, sin cambios en la base (Patricia, «vale») |
| 1.2 | 29/12/2026 | Tope de 30 sobres en dejar_sobre y canal «li» en eventos (migraciones 0012 y 0013, aplicadas el 29/12; D37) |
