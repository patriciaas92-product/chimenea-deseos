# Verificación F04 · Escena de la chimenea

- **Versión:** 1.0 · **Fecha:** 26/12/2026 · **Estado:** EN VERDE
- **Commit probado:** c7e7f8d (main) · **Ficha:** [F04-escena.md](../features/F04-escena.md) v0.1
- **Entorno:** copia local idéntica a la base real (migraciones 0001-0011) + web compilada; reloj del servidor movido para las fechas. Cómo repetirlo: `tests/verificacion/README.md`.
- **Resultado:** 7 de 7 criterios pasan.

| Criterio | Resultado | Evidencia |
| --- | --- | --- |
| F04-CA1 | PASA | revisión visual de las 6 paredes (paredes.png): fondo y guirnalda propios, letras legibles en todas |
| F04-CA2 | PASA | sobres en la escena: 0; cesta: «La cesta · desde el sobre 13» |
| F04-CA3 | PASA | 5 sobres con colores crema,rosa,terracota,burdeos,mostaza → rellenos #EFE4CF,#E7B7B0,#C8664A,#7A2638,#D9A441 |
| F04-CA4 | PASA | 13: «+1 sobre»; 15: «+3 sobres» |
| F04-CA5 | PASA | ancho 390px; escena de 0 a 390px; filas de repisa: 2 |
| F04-CA6 | PASA | sobre: «Sobre cerrado»; cesta: «Cesta con 3 sobres más» |
| F04-CA7 | PASA | placa |
