# Regresión completa · 26/12/2026 tarde

- **Commit probado:** a8c29de (main, publicado). Tras los cambios desde 9fcce42: icono, textos del PDF, PDF fiel (D29), imágenes de compartir fieles (D32), tandas (D25).
- **Cómo:** la copia local de siempre (tests/verificacion/), web compilada en 3100 y en 3101 con el reloj movido.

| Guion | Resultado |
| --- | --- |
| g1 (crear, fechas) | 13/13 PASA |
| g1b | 35/35 PASA |
| g2 (compartir) | 22/22 PASA |
| g3 (correos, crons) | 16/16 PASA |
| g3b | 12/12 PASA + F11-CA6 comprobado en producción (borrado cada hora) |
| g4 (panel, temporada cerrada) | 17/17 PASA |
| g4b | 2/2 PASA |
| g5 (PDF, apertura) | 29/29 PASA |
| pdf-paredes.tsx | 7 PDF revisados a ojo (F08-CA14) |

**146/146 automáticas PASA.** `npm audit --omit=dev`: 0 vulnerabilidades (incluida la nueva dependencia directa fontkit). Pendiente solo F16-CA1 (primer parte, 27/12).
