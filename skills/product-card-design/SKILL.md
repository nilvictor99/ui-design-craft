---
name: product-card-design
description: >-
  Design, build, or audit product cards for e-commerce listings. Use when
  working on a product card, catalog grid, price block, badges, or CTA
  placement. Spanish triggers: tarjeta de producto, ficha, listado, catálogo,
  precio, cuotas, badge, botón de compra.
metadata:
  author: ui-design-craft
  version: "2.0.0"
  language: es
---

# Product Card Design

Una tarjeta de producto no es una ficha: es un **anuncio para decidir**. Todo lo que no ayude a comparar y elegir es ruido.

## Cuándo usarlo

- Crear una tarjeta desde cero.
- Corregir una tarjeta existente que se ve cargada o desordenada.
- Unificar tarjetas de un listado.
- Decidir qué contenido entra y qué va a la ficha de detalle.

## Anatomía mínima

1. **Imagen** con proporción estable. Badges superpuestos si aplican.
2. **Nombre** alineado a la izquierda, máximo dos líneas.
3. **Categoría** breve, pegada al nombre. Opcional.
4. **Precio** destacado + **cuotas** si aplican, en el mismo grupo.
5. **Botón** de acción, separado del bloque de información.

## Qué entra y qué no

| Entra | No entra |
|---|---|
| Imagen | Descripción larga |
| Nombre (máx. 2 líneas) | Especificaciones técnicas |
| Categoría breve | Términos y condiciones |
| Precio + cuotas | Envío, garantías y letra chica |
| Un badge de estado + uno de descuento | Tres o más badges compitiendo |
| Botón de acción | Texto centrado que pueda envolver |

## Reglas específicas

- **Un solo eje izquierdo.** Nombre, categoría, precio, cuotas y botón comparten margen interno. El botón puede ir a todo el ancho.
- **Dos grupos.** `nombre + categoría` y `precio + cuotas`. Gap interno chico; gap entre grupos mayor; gap al CTA el mayor.
- **Precio dominante.** Tamaño claramente mayor que el nombre y al menos otra ventaja: peso o contraste.
- **Cuotas discretas.** Menores que el precio, mismo grupo, sin color de acento.
- **Máximo dos badges.** Uno de estado (nuevo, oferta, agotado) y uno de descuento. Nunca tres.
- **Altura estable.** El nombre truncado no debe empujar el precio ni el botón. Reservá dos líneas.

## Flujo

1. **Inventariá** todos los elementos visibles y su función.
2. **Eliminá** lo que no cambie la decisión de compra.
3. **Agrupá**: nombre + categoría, precio + cuotas.
4. **Alineá** todo el texto al mismo borde izquierdo.
5. **Jerarquizá**: precio > nombre > cuotas > categoría.
6. **Aislá el CTA** con el mayor espacio del bloque.
7. **Verificá**: entrecerrar los ojos, escala de grises, truncado a dos líneas, foco visible.

## Implementación

- Usá una unidad base de 8 px (o la del sistema) para padding y gaps.
- Precio con `font-variant-numeric: tabular-nums`.
- Nombre con `line-clamp: 2` y altura mínima de dos líneas.
- Imagen con `aspect-ratio` fijo y `object-fit: cover`.
- CTA con altura mínima táctil (44 px) y `:focus-visible`.
- En grid, anclá el CTA al fondo para que todas las tarjetas se lean igual.

## Accesibilidad y performance

- **Un solo destino por tarjeta.** No anides un botón dentro de un enlace que cubre toda la card. Enlazá el nombre y dejá el botón como control separado.
- **Área táctil.** El CTA mide al menos 44×44 px y tiene `:focus-visible`.
- **Imagen estable.** `width`/`height` o `aspect-ratio` para reservar espacio y evitar CLS.
- **Carga.** La primera imagen visible puede ser LCP: no la marques `loading="lazy"`. Las de abajo, sí.
- **Contraste.** El precio y el CTA cumplen AA; el badge no depende solo del color.
- **Hover no esencial.** La información crítica se ve sin hover; en táctil no existe.
- **Nombre accesible.** Si usás un ícono en el CTA, agregá texto o `aria-label`.

## Contrato de salida

- **Diagnóstico:** problemas de contenido, agrupación y jerarquía.
- **Cambios:** numerados y con la regla que los respalda.
- **Código:** HTML/CSS o diff del componente.
- **Verificación:** checklist de la tarjeta y prueba de truncado.

## Referencias

- [Plantilla HTML/CSS](references/plantilla.md)
- [Auditoría rápida de tarjeta](references/auditoria-rapida.md)
- [Fuentes y estándares](references/fuentes.md)
