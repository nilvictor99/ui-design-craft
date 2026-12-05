# Reporte de ejemplo

Auditoría ficticia de una tarjeta de producto.

## Veredicto

La tarjeta comunica el producto, pero compite consigo misma: nombre centrado en dos líneas, precio del mismo tamaño que el nombre y tres badges saturados. La causa raíz es ausencia de jerarquía y de grupos, no la paleta.

## Puntaje

Antes: 4/14 · Después: 13/14

| Área | Antes | Después |
|---|---|---|
| Alineación | 0 | 2 |
| Agrupación | 1 | 2 |
| Jerarquía | 1 | 2 |
| Color | 0 | 2 |
| Tipografía | 1 | 2 |
| Contenido | 0 | 1 |
| Posicionamiento | 1 | 2 |

## Hallazgos

### [Bloqueante] Nombre centrado en dos líneas

- Ubicación: `.card-title { text-align: center }`
- Regla: texto multilínea a la izquierda.
- Fix: `text-align: left; -webkit-line-clamp: 2; min-height: calc(2 * 1.35em)`.

### [Bloqueante] Precio sin protagonismo

- Ubicación: `.price { font-size: 18px; font-weight: 500 }`
- Regla: precio con al menos dos ventajas.
- Fix: `font-size: 26px; font-weight: 700; font-variant-numeric: tabular-nums`.

### [Mayor] Tres badges compitiendo

- Ubicación: `.badges` con "Nuevo", "Oferta" y "Envío gratis".
- Regla: máximo dos badges; uno de estado y uno de descuento.
- Fix: dejar "Oferta" y mover "Envío gratis" a la ficha.

### [Mayor] Descripción de tres líneas dentro de la tarjeta

- Ubicación: `.card-description`
- Regla: letra chica fuera de la tarjeta.
- Fix: eliminar de la tarjeta y mostrar en la página de detalle.

### [Mayor] Fondo de tarjeta violeta saturado

- Ubicación: `.card { background: #7c3aed }`
- Regla: superficies por luminosidad, no saturación.
- Fix: `background: var(--color-surface)` y borde `1px solid var(--color-border)`.

### [Menor] Gaps arbitrarios

- Ubicación: `13px`, `17px`, `21px`.
- Regla: escala base.
- Fix: 4/8/16/24.

## Cambios aplicados

1. Alineación izquierda en nombre, categoría, precio y cuotas.
2. Precio a 26 px/700; nombre a 16 px/500.
3. Un solo badge de estado.
4. Descripción y envío movidos a la ficha.
5. Fondo de tarjeta a superficie neutra; acento solo en CTA.
6. Gaps normalizados a escala de 8.

## Verificación

- [x] Precio dominante en escala de grises.
- [x] Sin texto multilínea centrado.
- [x] Grupos con distancias jerárquicas.
- [x] Acento ≤ 10 % del área.
- [x] Nombre truncado a dos líneas.
- [ ] Revisar contraste del gris secundario en móvil.
