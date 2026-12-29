# F05 · Mi chimenea (antes del 1 de enero)

| Campo | Valor |
| --- | --- |
| Versión | 1.1 |
| Fecha | 29/12/2026 |
| Estado | APROBADO |
| Se basa en | mvp.md v1.0 · backlog.md v1.1 · decision-log D1-D19 · F01 · F07 v1.0 · código en main |
| Restricciones que le afectan | R1 sin cuentas (se entra con el código) · RN3 nombres ocultos hasta el 1/1 · D9 código guardado en el navegador hasta «Salir» |

> **Ficha a posteriori.** Describe lo que hace hoy el código publicado. Lo que pasa desde el 1/1 está en F07.

## 1. Historia y problema

Como dueña, quiero volver a mi chimenea cuando quiera para ver cuántos sobres llevo y animarme a compartirla más, sin saber todavía qué dicen ni quién los ha dejado.

Sostiene **P2** (que la gente se anime): ver «7 de 12 uvas» empuja a pedir más sobres. Mantiene la sorpresa de **P1**.

## 2. Alcance

| Entra | No entra (dónde va) |
| --- | --- |
| Entrar con el código, desde el correo (enlace con el código) o recordado en el navegador | Recuperar el código (F06) |
| «{n} de 12 uvas», uvas encendidas, aviso de cesta y de chimenea llena | Abrir los sobres (F07) |
| Cuenta atrás hasta el 1/1 | Compartir (F02), que aparece aquí |
| Cambiar la pared | |
| «Salir de esta chimenea», que olvida el código en ese navegador | |

## 3. Reglas de negocio

| RN | Cómo se aplica aquí |
| --- | --- |
| RN1 | Muestra cuántos hay, con 12 en la repisa y el resto en la cesta, hasta 30 |
| RN3 | Antes del 1/1 la dueña no ve nombres ni textos, ni en pantalla ni en lo que llega del servidor |
| D9 | El código se guarda en el navegador hasta pulsar «Salir». En el enlace del correo va tras «#», así no llega al servidor ni queda en registros |

## 4. Criterios de aceptación

| ID | Dado… cuando… entonces… | Se comprueba |
| --- | --- | --- |
| F05-CA1 | Dado su código, cuando lo escribe en /mi y pulsa «Entrar», entonces ve su chimenea, «Tu chimenea» y «{n} de 12 uvas» (o «Todavía no hay sobres») | Pantalla |
| F05-CA2 | Dado el enlace del correo, cuando lo abre, entonces entra sin escribir el código y el código desaparece de la barra de direcciones | Pantalla |
| F05-CA3 | Dado que ya entró en ese navegador, cuando vuelve a /mi, entonces entra sola | Pantalla |
| F05-CA4 | Con 3 sobres, entonces se encienden 3 de las 12 uvas y la escena muestra 3 sobres cerrados sin nombre | Pantalla |
| F05-CA5 | Con 15 sobres, entonces ve «¡12 uvas! 15 sobres» y «Los que no caben en la repisa esperan en la cesta.» Con 30: «Tu chimenea está llena: 30 sobres. ¡Enhorabuena!» | Pantalla |
| F05-CA6 | Cuando pide los datos al servidor con su código antes del 1/1, entonces no recibe nombres ni textos | Sistema |
| F05-CA7 | Cuando elige otra pared, entonces cambia al momento y se mantiene al volver. Si falla el guardado, vuelve la anterior | Pantalla + sistema |
| F05-CA8 | Cuando pulsa «Salir de esta chimenea», entonces vuelve a la pantalla del código y al recargar no entra sola | Pantalla |
| F05-CA9 | Con un código erróneo, entonces ve «Ese código no corresponde a ninguna chimenea. Revísalo o pide uno nuevo abajo.» | Pantalla |
| F05-CA10 | Con más de 30 intentos en 10 minutos desde la misma conexión, entonces ve «Demasiados intentos seguidos…» | Sistema |
| F05-CA11 | La cuenta atrás muestra los días, horas y minutos que faltan para las 00:00 del 1/1 en su zona | Pantalla |

## 5. Estados y textos

| ID | Estado | Texto literal (ES) |
| --- | --- | --- |
| F05-EP1 | Cargando | «Buscando tu chimenea…» |
| F05-EP2 | Pedir código | «Vuelve a tu chimenea» · «Tu código privado» · «Entrar» · «¿Has perdido el código?» (F06) |
| F05-EP3 | Código erróneo | «Ese código no corresponde a ninguna chimenea. Revísalo o pide uno nuevo abajo.» |
| F05-EP4 | Límite | «Demasiados intentos seguidos. Espera un rato y vuelve a probar.» |
| F05-EP5 | Sin sobres | «Tu chimenea» · «Todavía no hay sobres» |
| F05-EP6 | Con sobres | «{n} de 12 uvas» · «¡12 uvas! {n} sobres» · «Los que no caben en la repisa esperan en la cesta.» · «Tu chimenea está llena: 30 sobres. ¡Enhorabuena!» |
| F05-EP7 | Cuenta atrás | «Se abren en {tiempo}, el 1 de enero a las 00:00.» |
| F05-EP8 | Resto | «Consigue más sobres» (F02) · «Papel de pared» · «Salir de esta chimenea» |

## 6. Datos

- **Lee:** nombre, pared, hora de apertura y aspecto de cada sobre.
- **Escribe:** la pared, si la cambia.
- **No se guarda:** el código en claro, ni cuándo o cuántas veces entra.

## 7. Medición

| EV | Cuándo | Propiedades |
| --- | --- | --- |
| EV08 mi_entra | Al entrar, una vez por estado en ese navegador | cerrada |
| EV15 desde_correo | Llega desde un botón de correo | bienvenida / recordatorio / aviso |
| EV18 pared_cambio | Cambia la pared | pared nueva |

## 8. Para probarla

Necesita F01 y F03. Mismos datos de ejemplo que F07 («Lucía» con 3 sobres, «Marta» con 15) y una con 25.

## 9. Abierto

- Nada bloqueante. El riesgo del código guardado en el navegador está aceptado (D9).

## Historial

| Versión | Fecha | Cambio |
| --- | --- | --- |
| 0.1 | 26/12/2026 | Propuesta a posteriori desde el código publicado |
| 1.0 | 26/12/2026 | Aprobada por Patricia (D21), tras la verificación |
| 1.1 | 29/12/2026 | Tope de sobres de 25 a 30 (D37) |
