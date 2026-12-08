# Checklist de ficha de producto

## A. Decisión sobre el pliegue

- [ ] Nombre comprensible sin jerga.
- [ ] Imagen principal grande y nítida.
- [ ] Precio con moneda e impuestos explícitos.
- [ ] Descuento: precio anterior, actual y porcentaje visibles.
- [ ] Disponibilidad (“En stock”, “Últimas 3 unidades”, “Agotado”).
- [ ] Fecha de entrega estimada o plazo.
- [ ] Variantes seleccionables y con estado claro.
- [ ] CTA específico (“Añadir al carrito”).
- [ ] Envío y devoluciones resumidos con enlace.
- [ ] Señal de confianza (pago seguro, garantía, reviews).
- [ ] En móvil, precio y CTA accesibles sin perder contexto.

## B. Galería

- [ ] Imagen principal con proporción estable.
- [ ] Miniaturas visibles.
- [ ] Navegación con teclado y foco visible.
- [ ] Botones anterior/siguiente con nombre accesible.
- [ ] Zoom disponible con botón o foco, no solo hover.
- [ ] `alt` descriptivo en cada imagen.
- [ ] Video opcional con controles y subtítulos.
- [ ] No hay texto crítico dentro de imágenes.
- [ ] La imagen LCP no tiene `loading="lazy"`.

## C. Información

- [ ] Descripción responde qué es y para qué sirve.
- [ ] Especificaciones: medidas, materiales, peso, compatibilidad.
- [ ] Qué incluye la caja.
- [ ] Cuidado, uso o instalación.
- [ ] Guía de talles o medidas si aplica.
- [ ] Preguntas frecuentes.
- [ ] Política de devolución y garantía.
- [ ] No hay párrafos de marketing sin datos.

## D. Variantes y stock

- [ ] Cada variante tiene nombre y estado.
- [ ] La selección no depende solo del color.
- [ ] El precio se actualiza si cambia por variante.
- [ ] La imagen se actualiza si cambia por variante.
- [ ] La variante agotada se explica y ofrece alternativa.
- [ ] El CTA se deshabilita o cambia a “Avisame” si no hay stock.
- [ ] La cantidad tiene límites y no acepta negativos.

## E. Reviews y confianza

- [ ] Promedio, cantidad y distribución de estrellas.
- [ ] Reseñas con fecha y verificación cuando sea posible.
- [ ] Filtros y orden de reviews.
- [ ] Métodos de pago reconocibles.
- [ ] Costos y plazos de envío claros.
- [ ] Garantía y soporte visibles.
- [ ] No hay sellos decorativos sin explicación.

## F. Performance y accesibilidad

- [ ] La imagen principal es LCP y está optimizada.
- [ ] Miniaturas con lazy loading.
- [ ] Sin CLS por imágenes o reviews.
- [ ] Galería operable con teclado.
- [ ] Variantes con `fieldset`/`legend` o patrón ARIA correcto.
- [ ] CTA con foco visible y área táctil.
- [ ] Contraste AA en precio, badges y texto secundario.
- [ ] La ficha funciona a 320 px y zoom 400 %.

## Preguntas que la ficha debe responder

1. ¿Qué es exactamente?
2. ¿Me sirve para lo que necesito?
3. ¿Cuánto cuesta, con impuestos y envío?
4. ¿Está disponible?
5. ¿Cuándo llega?
6. ¿Puedo devolverlo o cambiarlo?
7. ¿Qué dicen otros compradores?
8. ¿Qué diferencia tiene de las alternativas?

## Señales de alerta

- Precio solo al final del scroll.
- “Consultar precio” sin razón.
- Galería que no se puede controlar con teclado.
- Variantes sin stock que no se distinguen.
- Reviews sin cantidad ni fecha.
- Envío calculado solo después de crear cuenta.
- CTA “Comprar” que en realidad agrega al carrito.
- Contenido crítico en imágenes o PDFs.
- Carrusel automático que mueve el layout.
