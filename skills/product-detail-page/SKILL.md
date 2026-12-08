---
name: product-detail-page
description: >-
  Design product detail pages that answer buying questions and make the decision
  easy. Use when a PDP lacks key information, hides price or availability, has a
  confusing gallery or variant picker, or needs trust, shipping, returns, and
  reviews organized above and below the fold. Spanish triggers: ficha de
  producto, PDP, página de producto, galería, variantes, disponibilidad,
  reviews, envío, conversión.
metadata:
  author: ui-design-craft
  version: "2.0.0"
  language: es
---

# Product Detail Page

La ficha no es un catálogo de datos: es el lugar donde el usuario resuelve sus dudas y decide. Si tiene que buscar el precio, el envío o la variante, la ficha está fallando.

## Cuándo usarlo

- Hay que diseñar o rediseñar una ficha de producto.
- El precio, la disponibilidad o el CTA no se encuentran.
- La galería no permite ver el detalle.
- Las variantes se eligen mal o no se entiende qué está seleccionado.
- Faltan envío, devoluciones, garantía o confianza.
- La ficha no responde las preguntas típicas antes de comprar.
- Se audita conversión de PDP.

## Jerarquía de la ficha

### Sobre el pliegue

1. **Nombre** claro, sin keywords apiladas.
2. **Imagen principal** grande, con zoom y miniaturas.
3. **Precio** con impuestos y moneda explícitos.
4. **Disponibilidad** y fecha de entrega estimada.
5. **Variantes** (talle, color, tamaño) con estado seleccionado.
6. **CTA principal** (“Añadir al carrito”).
7. **Envío y devoluciones** en una línea, con enlace al detalle.
8. **Confianza:** pago seguro, garantía, reseñas, políticas.

### Debajo del pliegue

- Descripción útil, no marketing vacío.
- Especificaciones y materiales.
- Guía de talles o medidas.
- Reviews con resumen y filtros.
- Preguntas frecuentes.
- Productos relacionados y comparación.
- Política de devolución y garantía.

## Reglas

- **Precio visible sin scroll.** Si hay descuento, mostrá precio anterior, actual y porcentaje; no un “precio final” escondido.
- **Impuestos y envío.** Aclarar si el precio incluye impuestos y cuándo se calcula el envío.
- **Una imagen principal grande.** No sacrifiques el producto por un carrusel decorativo.
- **Miniaturas con foco y teclado.** La galería se navega con botones, no solo con gestos.
- **Zoom real.** El usuario necesita ver textura, costura o detalle.
- **Variantes como controles.** Botones o radios con nombre; el color no es el único indicador.
- **Estado agotado.** Deshabilitá el CTA, explicá alternativas y ofrecé aviso.
- **Cantidad con límites.** No permitas 0 o negativos.
- **CTA específico.** “Añadir al carrito”, no “Comprar” si todavía no compra.
- **Sticky CTA en móvil.** Mantené precio y acción accesibles sin tapar contenido.
- **Reviews verificadas y con resumen.** No solo estrellas; mostrá distribución y cantidad.
- **Contenido real.** Medidas, materiales, cuidado, compatibilidad, qué incluye la caja.

## Galería

- Imagen principal con `aspect-ratio` estable.
- Miniaturas visibles; no dependas solo de flechas.
- Botones anterior/siguiente con nombre accesible.
- Teclado: flechas o botones; foco visible.
- Zoom con botón o hover + foco; no solo hover.
- `alt` descriptivo por imagen.
- Video corto si ayuda a entender el producto.
- No pongas texto crítico dentro de la imagen.

## Variantes

```html
<fieldset class="variants">
  <legend>Talle</legend>
  <label><input type="radio" name="talle" value="s" checked> S</label>
  <label><input type="radio" name="talle" value="m"> M</label>
  <label><input type="radio" name="talle" value="l" disabled> L (agotado)</label>
</fieldset>
```

- El precio puede cambiar por variante; actualizalo y anunciá el cambio.
- La imagen puede cambiar; no cambies el layout.
- Si una variante está agotada, explicá y ofrecé alternativa.
- No uses solo color para indicar selección; usá borde, check o texto.

## Confianza

- Política de devolución clara y enlazada.
- Costos de envío y plazo estimado.
- Métodos de pago reconocibles.
- Reseñas con fecha y verificación.
- Garantía y soporte.
- No apiles sellos sin explicación.

## Performance

- La imagen principal es candidata a LCP: `fetchpriority="high"`, sin lazy.
- Miniaturas: lazy y tamaños pequeños.
- No cargues todas las imágenes de la galería en alta resolución.
- Reservá espacio para reviews y relacionados.
- Evitá carruseles automáticos que muevan contenido.

## Auditoría

- [ ] Nombre, precio, disponibilidad y CTA visibles sin scroll en móvil y desktop.
- [ ] La galería permite ver detalle y navegar con teclado.
- [ ] Las variantes se entienden y actualizan precio/imagen.
- [ ] El envío y las devoluciones se explican antes de comprar.
- [ ] Las reviews tienen resumen, cantidad y filtros.
- [ ] El estado agotado es claro y ofrece alternativa.
- [ ] El CTA es específico y tiene foco visible.
- [ ] La ficha responde: ¿qué es?, ¿me sirve?, ¿cuánto cuesta?, ¿cuándo llega?, ¿puedo devolverlo?
- [ ] La imagen LCP no está diferida.
- [ ] No hay contenido crítico dentro de imágenes.

## Contrato de salida

- **Diagnóstico:** preguntas sin responder y fricción principal.
- **Estructura:** bloques sobre y debajo del pliegue.
- **Componentes:** galería, variantes, reviews, CTA.
- **Contenido:** datos faltantes y microcopy.
- **Verificación:** móvil, teclado, LCP y estados.

## Referencias

- [Checklist de ficha de producto](references/pdp-checklist.md)
- [Fuentes y estándares](references/fuentes.md)
