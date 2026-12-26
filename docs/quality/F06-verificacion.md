# Verificación F06 · Recuperar el código

- **Versión:** 1.0 · **Fecha:** 26/12/2026 · **Estado:** EN VERDE
- **Commit probado:** c7e7f8d (main) · **Ficha:** [F06-recuperar-codigo.md](../features/F06-recuperar-codigo.md) v0.1
- **Entorno:** copia local idéntica a la base real (migraciones 0001-0011) + web compilada; reloj del servidor movido para las fechas. Cómo repetirlo: `tests/verificacion/README.md`.
- **Resultado:** 8 de 8 criterios pasan.

| Criterio | Resultado | Evidencia |
| --- | --- | --- |
| F06-CA1 | PASA | correo capturado: asunto «Crea un código nuevo para tu chimenea» |
| F06-CA2 | PASA | respuesta idéntica {"ok":true}; correos nuevos: 0 |
| F06-CA3 | PASA | pantalla y código sin cambiar |
| F06-CA4 | PASA | código anterior: HTTP 404 |
| F06-CA5 | PASA | segundo uso del mismo enlace |
| F06-CA6 | PASA | enlace con más de 30 min: HTTP 410 |
| F06-CA7 | PASA | 2 enlaces; uso del 1.º 200; luego el 2.º 410 |
| F06-CA8 | PASA | misma conexión: 200,200,200,200,200,429; 4 peticiones al mismo correo → 3 correos |

**Fallo encontrado y arreglado (d652ff0):** en la web real, el enlace del correo decía «ya se ha usado o ha caducado» nada más abrirlo, porque la página volvía a leer la dirección después de limpiarla. Arreglado con el sí de Patricia y **comprobado por ella en producción el 26/12 a las 09:51**: crear chimenea → «¿Has perdido el código?» → correo → «Este es tu código nuevo».
