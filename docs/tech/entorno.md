# Entorno · La chimenea de deseos

- **Versión:** 0.1 · **Fecha:** 26/12/2026 · **Estado:** BORRADOR
- **Se basa en:** `docs/tech/data-model.md` v1.0, `docs/quality/seguridad.md` v2.1.
- **Nota:** el proyecto no siguió el recorrido Lovable: código propio en GitHub, un solo Supabase (producción) y Vercel. Este documento por ahora solo guarda las auditorías de datos.

## 1. Recursos

| Herramienta | Recurso | Identificador | Región | Estado |
| --- | --- | --- | --- | --- |
| Supabase | chimenea-deseos (único, producción) | hivltfqgffrzdgekoqlr | París | Hecho, comprobado |
| Vercel | chimenea-deseos | prj_EdBJAHF60FZyXrHJxdc4Q1vIIDgw | cdg1 | Hecho, comprobado |
| GitHub | patriciaas92-product/chimenea-deseos (main = producción) | — | — | Hecho, comprobado |

## 4. Auditorías de datos

| Fecha | Última migración | Modelo | Bloquea · Corregir · Aviso | Mapa |
| --- | --- | --- | --- | --- |
| 26/12/2026 12:15 | 20261226082917 solo_servidor | v1.0 | 0 · 0 · 5 | No publicado |

### Auditoría 26/12/2026 (solo lectura)

- 10 tablas, las 10 del modelo, con sus campos, tipos, obligatoriedad y listas cerradas (CHECK). Ni una columna de más ni de menos.
- Seguridad por filas activada en las 10, con 0 políticas. `anon` y `authenticated` no leen ninguna tabla ni ejecutan ninguna función; `service_role` ejecuta las 24. Las 23 funciones `SECURITY DEFINER` fijan `search_path`. 0 vistas.
- Reglas del modelo presentes: slug único, 25 sobres con `for update`, cascada de sobres y recuperaciones, borrado por `purgar()` (pg_cron cada hora, activo).
- Nada de lo que las restricciones excluyen: sin IP ni correo en claro en `limites` ni `eventos`; el código solo como huella.
- Filas: 1 chimenea (prueba de Patricia), 1 sobre, 2 suscriptores (1 activo), 79 eventos, 2 configuraciones, 78 límites, 1 recuperación. Ninguna con `unlock_override`.
- Clave de servicio en el código: solo en el servidor, por la variable `SUPABASE_SECRET_KEY` (desviación aceptada, D7).

| Gravedad | Dónde | Qué hay | Qué dice el modelo | Corrección |
| --- | --- | --- | --- | --- |
| Aviso | Historial de migraciones | 11 aplicadas con otros nombres: 0009 y 0010 se aplicaron juntas; `unlock_at_search_path` está dentro de 0002 | 11 archivos en `supabase/migrations/` | Ninguna: la réplica local con los archivos da columnas y funciones iguales a producción (26/12) |
| Aviso | limites | Sin clave primaria ni índice | — | Índice (k, at) si crece el tráfico; hoy se purga cada hora |
| Aviso | recuperaciones | Clave ajena sin índice | — | Índice en chimenea_id (opcional, tabla mínima) |
| Aviso | suscriptores.email | Sin CHECK de longitud | ≤254 en T1 | El servidor ya lo valida; añadir CHECK si se toca la tabla |
| Aviso (resuelto) | data-model §5 | Funciones `chimeneas_de_correo`, `kpis` y `registrar_config` no nombradas | — | Nombradas en data-model v1.1. Los otros 4 avisos van a F22 (backlog, 2028) |
