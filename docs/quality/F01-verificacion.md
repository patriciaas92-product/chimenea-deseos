# Verificación F01 · Crear la chimenea

- **Versión:** 1.0 · **Fecha:** 26/12/2026 · **Estado:** EN VERDE
- **Commit probado:** c7e7f8d (main) · **Ficha:** [F01-crear-chimenea.md](../features/F01-crear-chimenea.md) v0.1
- **Entorno:** copia local idéntica a la base real (migraciones 0001-0011) + web compilada; reloj del servidor movido para las fechas. Cómo repetirlo: `tests/verificacion/README.md`.
- **Resultado:** 14 de 14 criterios pasan.

| Criterio | Resultado | Evidencia |
| --- | --- | --- |
| F01-CA1 | PASA | Paso 1 de 2Enciende tu chimeneaTu nombrePapel de pared Madera Ladrillo Vichy rosa Rayas oliva Universo FiestaLa guirnalda cambia con la pared.Tu correoTe enviamos tu código privado y un enlace para volver a tu chimenea cuando quieras. No lo usamos para nada más, salvo que marques la casilla de abajo |
| F01-CA2 | PASA | título «La chimenea de Marta»: true; la escena cambia al pulsar la 2.ª pared: true |
| F01-CA3 | PASA | código 2Q**-****; aviso de correo: true |
| F01-CA4 | PASA | /c/marta-hh3hhbwr: formulario de sobre; /mi entra sin código: true |
| F01-CA5 | PASA | mensaje visible y 0 chimeneas nuevas |
| F01-CA6 | PASA | HTTP 400 {"error":"datos"} |
| F01-CA7 | PASA | con casilla: v2-2026-12-25/161; sin casilla: 0 filas |
| F01-CA8 | PASA | columnas: id,slug,owner_name,wall,email,code_hash,tz,news_optin,unlock_override,created_at,lang,aviso_apertura_at,recordatorio_at; filas con el código en claro: 0 |
| F01-CA9 | PASA | lucia-6gb8q6x8 ≠ lucia-3tk4ts9x |
| F01-CA10 | PASA | reloj del servidor en 01/01/2027 00:30 UTC: Madrid (ya es 1/1) 410; Nueva York (aún 31/12) 200 |
| F01-CA11 | PASA | misma IP: 200,200,200,200,200,200,200,200,200,200,429; mismo correo: 200,200,200,200,200,429 |
| F01-CA12 | PASA | campo trampa: 400; 0,8 s: 400; reloj +5 min y 30 s escribiendo: 200 |
| F01-CA13 | PASA | servidor simulado con error 500 |
| F01-CA14 | PASA | evento crear_ok con dato tras_sobre +1 |

**Nota 26/12 18:10 (D34, F01 v1.1):** crear_ok guarda el canal. En local: desde la web tras dejar un sobre → crear_ok tras_sobre con canal «directo»; por API con canal «ig» → «ig»; con un canal inventado → vacío (lo filtra la base). g1 13/13 y g1b 35/35.
