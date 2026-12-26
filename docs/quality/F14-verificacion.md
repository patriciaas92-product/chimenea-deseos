# Verificación F14 · Opinión del 1 de enero

- **Versión:** 1.0 · **Fecha:** 26/12/2026 · **Estado:** EN VERDE
- **Commit probado:** c7e7f8d (main) · **Ficha:** [F14-opinion.md](../features/F14-opinion.md) v0.1
- **Entorno:** copia local idéntica a la base real (migraciones 0001-0011) + web compilada; reloj del servidor movido para las fechas. Cómo repetirlo: `tests/verificacion/README.md`.
- **Resultado:** 6 de 6 criterios pasan.

| Criterio | Resultado | Evidencia |
| --- | --- | --- |
| F14-CA1 | PASA | antes de abrir: false; después: true |
| F14-CA2 | PASA | fila: ∅/f/∅ |
| F14-CA3 | PASA | fila: Lucía G./t/101 |
| F14-CA4 | PASA | botón desactivado sin texto |
| F14-CA5 | PASA | servidor simulado con error |
| F14-CA6 | PASA | 200,200,200,200,200,429 |
