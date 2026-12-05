# Auditoría de ejemplo

Caso: tarjeta "antes" de [`tarjeta-antes-despues.html`](tarjeta-antes-despues.html).

## Veredicto

La tarjeta vende, pero compite consigo misma. La causa raíz no es la paleta violeta: es la ausencia de un eje, de grupos y de jerarquía. El color saturado solo amplifica el problema.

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

- Ubicación: `.bad-card { text-align: center }`
- Regla: texto multilínea a la izquierda.
- Fix: `text-align: left` en el cuerpo; `line-clamp: 2` y altura mínima.

### [Bloqueante] Precio sin protagonismo

- Ubicación: `.bad-price { font-size: 18px; color: #fbbf24 }`
- Regla: precio con al menos dos ventajas.
- Fix: `font-size: 26px; font-weight: 700; color: var(--text)`.

### [Mayor] Tres badges compitiendo

- Ubicación: `.bad-badges` con "Nuevo", "-20%" y "Envío gratis".
- Regla: máximo dos badges.
- Fix: dejar "Oferta" y mover "Envío gratis" a la ficha.

### [Mayor] Descripción y especificaciones dentro de la tarjeta

- Ubicación: `.bad-desc`, `.bad-specs`.
- Regla: letra chica fuera de la tarjeta.
- Fix: mover a la página de detalle.

### [Mayor] Fondo violeta saturado

- Ubicación: `.bad-card { background: #7c3aed }`
- Regla: superficies por luminosidad, no saturación.
- Fix: `background: var(--surface)` y borde `1px solid var(--border)`.

### [Menor] Gaps arbitrarios

- Ubicación: `21px`, `13px`, `14px`, `9px`, `11px`, `18px`.
- Regla: escala base.
- Fix: 4/8/16/24.

### [Menor] Mayúsculas sostenidas

- Ubicación: `.bad-cta { text-transform: uppercase }` con "COMPRAR AHORA".
- Regla: sentence case en español.
- Fix: "Añadir al carrito" sin `text-transform`.

## Cambios aplicados

1. Eje izquierdo en todo el texto.
2. Dos grupos: identidad y precio.
3. Precio 26 px/700; nombre 16 px/500.
4. Un badge de estado.
5. Descripción y specs movidas a la ficha.
6. Superficie neutra; acento solo en el CTA.
7. Gaps a escala de 8.
8. CTA en sentence case.

## Verificación

- [x] Precio dominante en grises.
- [x] Sin texto multilínea centrado.
- [x] Grupos con distancias jerárquicas.
- [x] Acento ≤ 10 %.
- [x] Nombre truncado a dos líneas.
- [x] CTA con foco visible.
- [ ] Revisar contraste del gris secundario en móvil.
