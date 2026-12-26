# Revisión de seguridad · La chimenea de deseos 2027

| Campo | Valor |
| --- | --- |
| Versión | **2.1** |
| Estado | **PROPUESTA** (pendiente de revisión de la PM) |
| Modo | **Pre-producción** (todos los controles, todo el proyecto) |
| Rama | `main` |
| Commit probado | `6a8c08a` (es también el despliegue de producción actual en Vercel, `dpl_33r2…FbT`) |
| Fecha | 26/12/2026 |
| Revisor | Subagente independiente (sin contexto de construcción) |
| Stack | Next.js 16.5.3 (rutas de servidor) + Supabase `hivltfqgffrzdgekoqlr` (RLS sin políticas, todo vía funciones `SECURITY DEFINER` llamadas con la clave publicable desde el servidor) + Vercel + Resend |
| Límites de la prueba | Solo un proyecto de Supabase (producción): contra la BD solo `SELECT` sobre catálogos y recuentos agregados. Contra la web: solo GET pasivos y peticiones inválidas. El contenedor no tiene salida directa a `chimeneadedeseos.app`; los sondeos se hicieron con el fetch de Vercel (MCP) y el bundle se revisó con un build local del mismo commit. |

## Historial

| Versión | Fecha | Commit | Resultado |
| --- | --- | --- | --- |
| 1.0 | 22/12/2026 | `d6cb51a` | 1 Alta en FALLA (sin rate limit), 2 Medias en FALLA (spam, cabeceras). |
| 1.1 | 22/12/2026 | `36fa122` | Corregidos: límites de intentos (tabla `limites`), 25 sobres con `for update`, cabeceras, código fuera de la URL, recuperación en dos pasos, trampa para robots, `Object.hasOwn`. |
| 1.2 | 23/12/2026 | `e7900d0` | Dominio propio verificado en Resend y `EMAIL_FROM`. |
| 2.0 | 26/12/2026 | `6a8c08a` | Revisión completa tras migraciones 0005-0010 (consentimiento, baja, opiniones, eventos, panel, crons). Ningún Crítico ni Alto en FALLA. 2 Medias en FALLA (S5.6 cron sin secreto, S5.7 límites solo en la capa web). |
| **2.1** | **26/12/2026** | **`8e9e280`** | Repaso por cambios (f014ea1→8e9e280, 13 archivos de código). 0 hallazgos nuevos Críticos, Altos ni Medios; 1 Baja informativa (S5.13). |

## Tabla de controles

| ID | Control | Estado | Severidad | Evidencia | Nota |
| --- | --- | --- | --- | --- | --- |
| S1.1 | Secretos en código actual | PASS | Crítica | `grep -rnE` de `service_role`, `sb_secret_`, `re_…`, `sk_…`, JWT `eyJ…`, `password=` en todo el repo (sin `node_modules`, `.next`): solo coincidencias textuales en este informe. Claves solo vía `process.env` (`src/lib/server.ts:8-9`, `src/lib/email.ts`, rutas). | |
| S1.2 | Secretos en historial Git | PASS | Crítica | `git log --all -p` (48 commits, todo el historial): 0 apariciones de los patrones ni de los valores reales de la clave publicable (`sb_p…EE8I`) y de `RECOVERY_SECRET` (`n7bj…CcEe`). Ningún `.env*` añadido nunca (`git log --diff-filter=A`). | |
| S1.3 | Bundle de cliente sin secretos | PASS | Crítica | `npx next build` del commit desplegado: `grep -rlF` en `.next/static` de clave publicable, secreto, ref del proyecto, `supabase.co`, `sb_secret_`, `service_role`, `RESEND`, `RECOVERY_SECRET`, `PANEL_KEY`, `CRON_SECRET` → 0 ficheros. 0 ficheros `.map`. HTML de `/` en producción: sin referencias a Supabase. | No se descargaron los chunks de producción uno a uno (red del contenedor bloqueada a ese dominio); producción = mismo commit que el build local. |
| S2.1 | URL/clave de Supabase por variables | PASS | Alta | `src/lib/server.ts:7-12`; `import 'server-only'`. Vercel: `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY` (plain), `RESEND_API_KEY` (sensitive, production), `RECOVERY_SECRET` (sensitive, production+preview), `EMAIL_FROM`, `SITE_URL`. | `SUPABASE_PUBLISHABLE_KEY` es *plain*: ver S5.7. |
| S2.2 | Ninguna variable secreta con `NEXT_PUBLIC_` | PASS | Alta | `grep NEXT_PUBLIC_ src/`: 0 usos. Ninguna variable de Vercel con ese prefijo. | |
| S2.3 | `.env*` en `.gitignore` | PASS | Alta | `.gitignore`: `.env*`; `git ls-files` no lista ningún `.env`. `.env.local` solo en local. | |
| S2.4 | Separación de entornos | N/A (desviación aceptada) | Alta | Un solo Supabase: Preview y Development apuntan a producción; `RECOVERY_SECRET` también en Preview (protegido por SSO de Vercel). | Registrado desde la v1.0. |
| S2.5 | Variables operativas presentes | RIESGO (Media) | Media | En Vercel **no existen** `CRON_SECRET` ni `PANEL_KEY`. Sin `PANEL_KEY`, `/api/panel` responde siempre 401 (`key.length < 16`, `panel/route.ts:14`): falla cerrado, no es un agujero, pero el panel no funciona en producción. Sin `CRON_SECRET`: ver S5.6. | |
| S3.1 | RLS activado en todas las tablas | PASS | Crítica | `pg_class.relrowsecurity = true` en las 10 tablas: `app_config, chimeneas, configuraciones, diario, eventos, limites, opiniones, recuperaciones, sobres, suscriptores`. Sin vistas. Advisor `rls_enabled_no_policy` (INFO ×10): esperado. | |
| S3.2 | Sin políticas ni grants de tabla a anon/authenticated | PASS | Crítica | `pg_policies` en `public`: 0. `information_schema.role_table_grants` para `anon/authenticated/PUBLIC`: 0 filas. | |
| S3.3 | `SECURITY DEFINER` con `search_path` fijo | PASS | Crítica | Las 23 funciones definer tienen `search_path=public` o `public, extensions`; `unlock_at` (invoker) `pg_catalog`. | |
| S3.4 | Funciones de anon con datos personales o estado sensible exigen secreto o código | PASS (con 2 observaciones Bajas) | Crítica | anon puede ejecutar 20 funciones (advisor `anon_security_definer_function_executable`, WARN ×20); authenticated ninguna; `secreto_ok`, `purgar`, `baja_por_correo`, `unlock_at` no ejecutables por anon. **Con `secreto_ok(p_secret)` al inicio:** `avisos_pendientes` y `recordatorios_pendientes` (devuelven correos), `chimeneas_de_correo`, `crear_token`, `usar_token` (cambia el código), `kpis` (opiniones con nombre), `marcar_avisos`, `marcar_recordatorios`. **Con código o token:** `abrir_chimenea`, `cambiar_pared` (huella del código), `darse_de_baja` (huella del token). **Sin secreto, solo inserción validada:** `crear_chimenea`, `dejar_sobre`, `dejar_opinion`, `registrar_consentimiento`, `registrar_evento`, `registrar_config`, `ver_chimenea` (pública, sin datos sensibles). | Obs. 1: `anular_novedades(p_slug)` (0009) pone `news_optin=false` a **cualquier** chimenea solo con el slug, sin secreto. Obs. 2: `limite(p_k,p_max,p_secs)` permite insertar filas arbitrarias o borrar los registros de una clave (`p_secs` pequeño); las claves son HMAC con `RECOVERY_SECRET`, así que no se puede apuntar a una clave concreta, pero sí llenar la tabla. Ambas solo con la clave publicable (S5.7). |
| S3.5 | Auth / Storage | N/A | Media | No se usa Supabase Auth (acceso por código). Sin buckets. | |
| S4.1 | Vista pública sin nombres ni textos | PASS | Crítica | `pg_get_functiondef(ver_chimenea)`: devuelve `slug, owner_name, wall, lang, unlock_at, open, sobres[id, from_name=null, size, shape, color, finish, seal, seal_color]`. Nunca `msg`, `email`, `code_hash`, `tz`. `from_name` es `null` siempre (nombre sorpresa, 0008). | `owner_name` es público por diseño. |
| S4.2 | Sin IDOR cambiando el slug | PASS | Crítica | `abrir_chimenea(p_code)` y `cambiar_pared(p_code, …)` buscan **solo** por `code_hash = sha256(upper(trim(code)))`; no reciben slug. `/api/mi`, `/api/pdf`, `/api/pared` no aceptan slug. `usar_token` busca por huella del token. `dejar_sobre` recibe slug pero solo inserta. | |
| S4.3 | Deseos solo a partir del 1/1 en la zona del dueño | PASS | Crítica | `abrir_chimenea`: `v_open := now() >= coalesce(unlock_override, unlock_at(tz))`; `msg` y `from_name` = `null` si no `v_open`. `unlock_at(tz)` = `2027-01-01 00:00 at time zone tz`. `/api/pdf` 403 si `!open` (`pdf/route.ts:16`). `unlock_override` no lo puede fijar ninguna función expuesta; hoy 0 chimeneas con override. | El `tz` lo elige quien crea; solo afecta a su propia chimenea. |
| S4.4 | Rechazos en producción | PASS | Crítica | `GET /api/chimenea/zz'or1=1` → 404 `no_existe` (regex `^[a-z0-9-]{4,40}$`, `chimenea/[slug]/route.ts:6`). `GET /api/mi` → 405. | |
| S4.5 | Fuerza bruta de códigos | PASS (riesgo residual Bajo) | Alta | Código de 8 caracteres de 31 (~39,6 bits). Límite `codigo:<ip>` 30/10 min compartido por `/api/mi`, `/api/pdf`, `/api/pared`, `/api/recuperar/confirmar`. Slugs con 8 caracteres aleatorios (~39,6 bits) y lectura pública limitada a 120/10 min por IP. | Ver S5.7 (el límite se salta llamando al RPC directo con la clave publicable) y S5.8 (falla abierto). |
| S5.1 | Límites de negocio en BD | PASS | Alta | `dejar_sobre`: `for update` de la chimenea, `cerrada` si ya abrió, `llena` si ≥ 25 sobres. `CHECK` en BD: `owner_name`/`from_name` 1-30, `msg` 1-500, listas cerradas de pared/tamaño/forma/color/acabado/lacre, slug con regex. `dejar_opinion` 1-500. | |
| S5.2 | Temporada cerrada (410) | PASS (con observación) | Alta | `/api/crear` → 410 si `temporadaCerrada(now, tz)` (`crear/route.ts:17`). | `crear_chimenea` en SQL no comprueba la fecha: por RPC directo (S5.7) se podrían crear chimeneas fuera de temporada. Bajo. |
| S5.3 | Validación de entradas en servidor | PASS (con observación) | Alta | `cleanText` quita caracteres de control y recorta (`server.ts:44-45`); `has()` y `Object.hasOwn` para listas (`sobre/route.ts:8-10`); `validEmail`; regex de código, token y slug; `lang` con `isLang`. | Los textos largos se **recortan** en silencio en vez de rechazarse (400). Bajo. |
| S5.4 | Sin `dangerouslySetInnerHTML` con datos de usuario | PASS | Alta | `grep` en `src/`: 0 usos de `dangerouslySetInnerHTML`, `innerHTML` o `eval`. El único en el HTML servido es el estilo de la página 404 interna de Next. | |
| S5.5 | Escape de HTML en correos | PASS | Alta | `esc()` (`email.ts:9`) escapa `& < > " '`. Nombre del dueño (`:146, :201, :228`), código, enlaces, `unsub` y nombres en recuperación (`:169-170`) pasan por `esc`. Asuntos fijos, sin datos de usuario. Los números (`n`) son enteros. | |
| S5.6 | Crons protegidos | **FALLA** | Media | `CRON_SECRET` no existe en Vercel, así que `/api/cron/aviso-apertura` y `/api/cron/recordatorio` son públicas (`aviso-apertura/route.ts:14-15`, `recordatorio/route.ts:17-18`). Mitigación existente: tope global 1 tanda / 20 h (`limitar('cron:…', 1, 72000)`) y la ventana de fechas en el recordatorio. | Cualquiera puede adelantar el envío masivo (p. ej. el aviso a las 00:00 UTC del 1/1 en vez de a las 11:00, o el recordatorio a las 00:00 del 30/12) y consumir la tanda del día. Con S5.8 (límite que falla abierto), un fallo de la BD en `limite` permitiría repetir tandas. No se llamó a las rutas para no disparar envíos reales. |
| S5.7 | Límites e invariantes solo en la capa web | **FALLA** | Media | Todos los límites (`limitar`), la trampa para robots (`pareceRobot`) y la temporada cerrada viven en Next. Las funciones de BD son ejecutables por `anon` en `https://<ref>.supabase.co/rest/v1/rpc/*` con la clave publicable, que Supabase considera **no secreta** y que en Vercel es *plain* (visible para todo el equipo, y en Preview/Development). | Quien tenga esa clave puede probar códigos con `abrir_chimenea`/`cambiar_pared` sin límite, crear chimeneas fuera de temporada, rellenar chimeneas ajenas con `dejar_sobre` (hasta 25), anular novedades de cualquier slug y llenar `limites`/`eventos`. Hoy la clave no está en el bundle ni en Git, por eso Media y no Alta. |
| S5.8 | Rate limit que falla abierto | RIESGO (Media) | Media | `limitar()`: `if (error) return true;` (`src/lib/server.ts:65`). Si la RPC `limite` falla (BD caída, timeout, saturación de `limites`), todos los límites, incluido el de códigos y el del cron, dejan de aplicarse. | Elección consciente («para no tumbar la web»), pero convierte un fallo de disponibilidad en fallo de seguridad. |
| S5.9 | Comparación timing-safe de `PANEL_KEY` | PASS | Alta | `panel/route.ts:4-7`: `timingSafeEqual(sha256(a), sha256(b))`; mínimo 16 caracteres; límite 20/10 min por IP; además `kpis` exige `RECOVERY_SECRET`. La clave del panel se guarda en `sessionStorage` (`Panel.tsx:46`). | `PANEL_KEY` no definida en Vercel (S2.5). |
| S5.10 | Recuperación y baja | PASS | Alta | `/api/recuperar` responde siempre `{ok:true}` y trabaja en `after()`; límites 5/h por IP y 3/día por correo; token de 24 bytes, guardado como SHA-256, 30 min, un solo uso (`usar_token` con `for update`). `/api/baja` por POST con token. | |
| S5.11 | Huella del código en BD | RIESGO (Baja) | Baja | `code_hash = sha256(code)` sin sal ni clave (`abrir_chimenea`, `crear_chimenea`, `usar_token`). Con ~40 bits, una copia filtrada de la tabla permite recuperar todos los códigos offline en minutos. | Solo con acceso a la BD (no por la API). |
| S5.12 | Código en el navegador | RIESGO (Baja) | Baja | El correo enlaza con `#c=<código>` (fragmento, no llega a servidores ni logs); `Mine.tsx:72-78` limpia la URL; el código queda en `localStorage` (`Mine.tsx:51`) hasta «Salir». | Aceptable para el modelo; en ordenadores compartidos persiste. |
| S6.1 | Cabeceras HTTP de producción | PASS (con observación) | Media | `GET /` y `/api/*` en producción: `strict-transport-security: max-age=63072000`, `content-security-policy: frame-ancestors 'none'`, `x-frame-options: DENY`, `x-content-type-options: nosniff`, `referrer-policy: strict-origin-when-cross-origin`, `permissions-policy: camera=(), microphone=(), geolocation=()`. | CSP solo con `frame-ancestors` (sin `script-src`/`object-src`/`base-uri`). Las páginas estáticas llevan `access-control-allow-origin: *` (por defecto de Vercel; las API no). Bajo. |
| S6.2 | Source maps públicos | PASS | Media | `…/chunks/2_v26ta2ehn_z.js.map` en producción → 403. Build local: 0 `.map`. | |
| S6.3 | Dependencias (`npm audit --omit=dev`) | PASS | Media | `found 0 vulnerabilities`. | |
| S6.4 | Datos de prueba en producción | PASS | Media | 7 chimeneas, 2 sobres, 0 con `unlock_override`, 0 abiertas, 0 tokens de recuperación vivos. Las chimeneas de prueba de la v1.0 ya no están. | |
| S6.5 | Borrado programado | PASS | Media | `cron.job`: `purgar-cada-hora` (`15 * * * *`); `purgar()` borra chimeneas desde el 01/02/2027 y el resto desde el 01/02/2028; no ejecutable por anon. | |

## Repaso por cambios v2.1 (26/12/2026, 10:30 · commit `8e9e280`, producción)

Modo «por feature» sobre todo lo que cambió desde la v2.0: compartir, recordatorio del 30/12, recuperar código, PDF, trampa para robots, límite de sobres, recarga de medianoche y CSP.

| ID | Control | Estado | Severidad | Evidencia |
| --- | --- | --- | --- | --- |
| S1.1b | Secretos en los commits nuevos | PASS | Crítica | `git log -p 6a8c08a..HEAD` sin claves (solo menciones de texto en este informe). Ningún `.env*` añadido. `tests/verificacion/` solo lleva claves falsas de la copia local (`cron-local-…`, `panel-local-…`); el JWT local se lee de `/tmp`, no está en el repo. |
| S1.3b | Bundle de cliente | PASS | Crítica | Build de 9fcce42: `grep` de secretos, ref y `supabase.co` en `.next/static` → 0 ficheros; 0 `.map`. |
| S3.1b | RLS y funciones en producción | PASS | Crítica | Advisors: solo INFO «RLS sin políticas» (intencionado). SQL: 0 tablas sin RLS, 0 funciones ejecutables por `anon`, 0 `SECURITY DEFINER` sin `search_path`. |
| S5.10 | Correo del recordatorio (D22) | PASS | Alta | El enlace se construye con `SITE_URL` (no con la cabecera Host) y un slug generado por el servidor; todo pasa por `esc()`. No lleva el código privado ni datos de nadie más: cada correo, solo su chimenea. |
| S5.11b | Recuperar código | PASS | Alta | El enlace se lee una vez y se borra de la barra de direcciones (no queda en el historial ni sale como referer). Sigue siendo de un solo uso y 30 min. |
| S5.12b | Textos largos (D10) | PASS | Alta | `cleanText` devuelve vacío si pasa del máximo → 400. Cuenta caracteres reales (emojis). |
| S5.8b | Límite de sobres (D20) | PASS | Media | 15/día por conexión y chimenea, más 30/hora por conexión y el tope de 25 por chimenea en la base (`for update`). |
| S5.13 | Trampa para robots con `ms` (D19) | RIESGO BAJO | Baja | `ms` lo manda el navegador, así que un robot hecho a medida puede falsearlo. Ya pasaba con `t0`: la trampa solo frena robots genéricos. Lo que protege de verdad son los límites por conexión y correo. Si hubiera spam: Turnstile (ya previsto). |
| S5.14 | Emojis del PDF (D16) | PASS | Baja | El servidor pide imágenes a una dirección fija (Twemoji v15.1.0 en GitHub) formada solo con el código del emoji: el usuario no puede elegir otra dirección. Si GitHub falla, el emoji se omite. |
| S6.2b | Cabeceras y dependencias | PASS | Media | CSP con `frame-ancestors`, `object-src`, `base-uri`, `form-action` (D11); `Referrer-Policy strict-origin-when-cross-origin`. `npm audit --omit=dev`: 0 vulnerabilidades. |

Puerta: sigue abierta para producción. Siguen igual los riesgos bajos aceptados de la v2.0 (D8, D9).

## Puerta

Ningún control **Crítico** ni **Alto** en FALLA: el aislamiento (deseos solo con código y desde el 1/1, vista pública sin textos ni nombres, sin IDOR por slug), RLS, secretos y escape de salidas están bien. Hay **dos Medios en FALLA** (S5.6, S5.7) y dos riesgos Medios (S2.5, S5.8). Con la regla de la skill, se puede promover con esos riesgos **si la PM los acepta de forma expresa** en `decision-log.md`; S5.6 es barato de corregir y conviene hacerlo **antes del 30/12** (primer envío del recordatorio).

## Correcciones propuestas (por prioridad)

1. **(Media · S5.6, S2.5) Crons y panel.** En Vercel (Production), crear `CRON_SECRET` (≥ 32 caracteres aleatorios, *sensitive*) y `PANEL_KEY` (≥ 16, *sensitive*); redesplegar. Además, que los crons fallen cerrado: `if (!cron || req.headers.get('authorization') !== \`Bearer ${cron}\`) return 401` en `aviso-apertura/route.ts:15` y `recordatorio/route.ts:18`, comparando con `timingSafeEqual` como en el panel.
2. **(Media · S5.7) Sacar las funciones de `anon`.** Pasar el servidor a una clave secreta (`sb_secret_…`, variable *sensitive*, solo Production) y en una migración `revoke execute on all functions in schema public from anon` + `grant execute … to service_role` para las que usa la app. Alternativa mínima si se mantiene la clave publicable: marcarla *sensitive* en Vercel y quitarla de Development; añadir en SQL un límite propio a `abrir_chimenea`/`cambiar_pared` (p. ej. contador global de fallos por minuto en `limites`) y la comprobación de temporada en `crear_chimenea`; revocar `anular_novedades` de anon y llamarla con secreto.
3. **(Media · S5.8) Fallar cerrado en las rutas sensibles.** En `limitar()` (`server.ts:65`) devolver `false` cuando `error` para las claves `codigo:`, `recuperar`, `crear` y `cron:` (por ejemplo, un parámetro `cerrado = true`), dejando abiertas solo `e:`, `ver:` e `img:`.
4. **(Baja · S3.4 obs. 2) `limite`.** Validar en SQL `p_max` 1-500 y `p_secs` 60-86400, y que `p_k` tenga formato hex de 64 caracteres.
5. **(Baja · S5.11) Huella con clave.** Guardar `code_hash = hmac(code, pepper)` con un secreto de `app_config` no legible por anon (requiere migrar los códigos existentes al primer uso o regenerar).
6. **(Baja · S5.3) Rechazar en lugar de recortar.** En `/api/sobre`, `/api/crear` y `/api/opinion`, 400 si el texto supera el máximo, para que el usuario no pierda parte del deseo sin saberlo.
7. **(Baja · S6.1) CSP completa.** Añadir `object-src 'none'; base-uri 'self'; form-action 'self'` (sin romper los scripts de Next) y quitar `access-control-allow-origin: *` de las páginas si no se necesita.


## Correcciones aplicadas (26/12/2026, 08:30)

| ID | Estado nuevo | Evidencia |
| --- | --- | --- |
| S5.6 | PASS | Crons fallan cerrado sin CRON_SECRET (commits f014ea1, 61327ae). `GET /api/cron/recordatorio` sin cabecera → 401 en producción |
| S2.5 | PASS | PANEL_KEY, CRON_SECRET y SUPABASE_SECRET_KEY creadas en Vercel (Production, sensitive) |
| S5.7 | PASS | Migración 0011: EXECUTE revocado a anon/authenticated en todas las funciones de public y concedido a service_role. RPC directa con la clave publicable → 401; la web (clave secreta) responde bien (`/api/chimenea/x` → 404 esperado) |
| S5.8 | PASS | `limitar()` falla cerrado en claves sensibles |
| S5.11 | RIESGO ACEPTADO (D8), para 2028 |
| S5.12 | RIESGO ACEPTADO (D9) |
| S5.3 | PASS (D10): texto largo → 400, probado en local |
| S6.1 | PASS (D11): CSP con object-src, base-uri y form-action, probado en local |
| S3.4 obs. | CERRADO (D12): solo service_role; blindaje en SQL para 2028 | Pendientes, no bloquean el lanzamiento |
