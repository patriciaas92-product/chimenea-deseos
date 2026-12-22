# La chimenea de deseos 2027

Web para que tus amigos te dejen deseos en sobres que se abren el 1 de enero de 2027 a las 00:00 (en tu zona horaria).

- **Next.js** (App Router) en **Vercel**.
- **Supabase** (Postgres) para chimeneas y sobres. Todo pasa por funciones de la base de datos (`supabase/migrations`), que impiden leer los deseos antes de la apertura.
- **Resend** para el correo con el código.

## Variables de entorno

| Variable | Para qué |
| --- | --- |
| `SUPABASE_URL` | URL del proyecto de Supabase |
| `SUPABASE_PUBLISHABLE_KEY` | Clave publicable (solo permite llamar a las funciones) |
| `RECOVERY_SECRET` | Secreto para recuperar el código por correo. Su huella SHA-256 va en `app_config.recovery_secret_sha256` |
| `RESEND_API_KEY` | Clave de Resend. Sin ella no se envían correos |
| `EMAIL_FROM` | Remitente, p. ej. `La chimenea de deseos <hola@tudominio.com>` (dominio verificado en Resend) |
| `SITE_URL` | URL pública, p. ej. `https://chimeneadedeseos.app` (dominio propio; la web también responde en chimenea-deseos.vercel.app) |
| `NEXT_PUBLIC_COFFEE_URL` | Opcional: enlace de Buy Me a Coffee |

## Probar la apertura antes de tiempo

`update chimeneas set unlock_override = now() where slug = '...';` abre solo esa chimenea.

## Desarrollo

```bash
npm install
npm run dev
```
