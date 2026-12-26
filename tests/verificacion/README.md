# Pruebas de verificación (26/12/2026)

Prueban cada criterio de aceptación de `docs/features/` contra una **copia local** de la base de datos, nunca contra la real.

1. Postgres 16 local en el puerto 5433 con roles `anon`, `authenticated`, `service_role` y un `cron` simulado; se aplican `supabase/migrations/0001…0011` en orden. Antes de probar se comparó con la base real: mismas columnas (huella md5 idéntica) y mismas funciones (salvo comentarios).
2. PostgREST 12 en el puerto 3301, detrás de un proxy en el 3300 que quita `/rest/v1` (así lo llama `@supabase/supabase-js`). La clave es un JWT local con rol `service_role`.
3. La web compilada (`npm run build`) en el 3100 con `arrancar.sh 3100`, y otra en el 3101 con el reloj del servidor movido (`arrancar.sh 3101 2027-01-01T00:30:00Z`) para probar el 1 de enero, el 30/12 y el 31/12.
4. `mailcap.js` intercepta las llamadas a Resend: guarda cada correo en `/tmp/v/mails.jsonl` y no envía nada.
5. `node g1.js`, `g1b.js`, `g2.js`, `g3.js`, `g3b.js`, `g4.js`, `g4b.js`, `g5.js` (Playwright). Cada línea dice PASA o FALLA con su evidencia.

Resultados y evidencias: `docs/quality/F*-verificacion.md` e `docs/quality/informe-verificacion.md`.

## PDF con las 6 paredes (D29)

`pdf-paredes.tsx` genera 7 PDF en `/tmp/pdf-paredes/` para revisarlos a ojo. Como `src/lib/pdf.tsx` importa `server-only`, se lanza con un tsconfig que lo mapea a un archivo vacío: `{"extends": "<repo>/tsconfig.json", "compilerOptions": {"baseUrl": "<repo>", "paths": {"@/*": ["./src/*"], "server-only": ["/tmp/empty.ts"]}}}` y `npx tsx --tsconfig ese.json tests/verificacion/pdf-paredes.tsx`.
