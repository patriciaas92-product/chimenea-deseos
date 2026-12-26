# Verificación F08 · PDF de recuerdo

- **Versión:** 1.0 · **Fecha:** 26/12/2026 · **Estado:** EN VERDE
- **Commit probado:** c7e7f8d (main) · **Ficha:** [F08-pdf-recuerdo.md](../features/F08-pdf-recuerdo.md) v1.0
- **Entorno:** copia local idéntica a la base real (migraciones 0001-0011) + web compilada; reloj del servidor movido para las fechas. Cómo repetirlo: `tests/verificacion/README.md`.
- **Resultado:** 14 de 14 criterios pasan.

| Criterio | Resultado | Evidencia |
| --- | --- | --- |
| F08-CA1 | PASA | botón y aviso |
| F08-CA2 | PASA | con 1 sin abrir, opciones de PDF: 0 |
| F08-CA3 | PASA | archivo mis-deseos-2027.pdf |
| F08-CA4 | PASA | 3 deseos de 3 personas que te quieren |
| F08-CA4b | PASA | 1 deseo: «1 deseo de alguien que te quiere»; 2 de la misma persona salía «…de 1 persona que te quieren» → corregido a «2 deseos de 1 persona que te quiere» (y en inglés «who loves you») |
| F08-CA5 | PASA | página «Las 12 uvas» con UVA 1-3 en orden de llegada, texto completo, «— Amiga n» y cierre «¡Feliz 2027!» (pdf-uvas.png) |
| F08-CA6 | PASA | 15 sobres: CESTA · 1, 2 y 3 y el cierre después de la cesta |
| F08-CA7 | PASA | deseo de 500 caracteres completo en una sola página: true (2 páginas) |
| F08-CA8 | PASA | attachment; filename="my-wishes-2027.pdf";  1 JANUARY 2027 Emma's wishes for 2027 1 wish from someone who loves you by Patricia Álvarez The 12 grapes Emma's wishes |
| F08-CA9 | PASA | 403 {"error":"cerrada"} |
| F08-CA10 | PASA | código erróneo 404; intento 31: 429 |
| F08-CA11 | PASA | mensaje y el botón sigue disponible |
| F08-CA12 | PASA | evento pdf: ∅/es/∅/ordenador |
| F08-CA13 | PASA | ✨🎉❤️ se ven como dibujos en la página 2 (pdf-uvas.png) |

**Fallo encontrado y arreglado:** con varios deseos de una sola persona, la portada decía «2 deseos de 1 persona que te quieren» («who love you» en inglés). Ahora dice «que te quiere» / «who loves you».

**Prueba en producción (26/12, 16:06, commit 2d30181):** chimenea de prueba creada por SQL (13 sobres con emojis, uno de 500 caracteres), abierta con unlock_override. POST /api/pdf en chimeneadedeseos.app → 200 en 3,5 s (ES) y 1,8 s (EN), 4 páginas, ~119 KB; emojis como imágenes, cesta y cierre correctos (evidencia: verificacion/pdf-produccion.png). Después se borró la chimenea y los 2 eventos pdf: base a 0.

## 26/12/2026 · PDF fiel (D29)

Generados en local 7 PDF (6 paredes, ES y EN, 12-14 sobres con todas las combinaciones de forma, tamaño, color, acabado y lacre). Portada y sobres revisados a ojo contra la escena de la web (capturas en /mnt/project-files/chimenea/diseno/pdf-fiel-*.png). g5: 29/29 PASA tras el cambio. F08-CA14 PASA.

## 26/12/2026 · PDF fiel en producción

Chimenea temporal (pared fiesta, 14 sobres variados, prueba-pdf@example.com) creada por SQL y borrada después; base verificada a 0. POST /api/pdf: 200 en 2,6 s (ES) y 1,3 s (EN), 4 páginas, Fraunces incrustada (letras de la guirnalda). Arreglado el ancho de la etiqueta de la cesta, que se quedaba corto en inglés. Captura: /mnt/project-files/chimenea/verificacion/pdf-fiel-produccion.png.
