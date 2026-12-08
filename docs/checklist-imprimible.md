# Checklist imprimible

Marca cada casilla. Un ítem falla si la respuesta es "no" o "a veces". El puntaje es orientativo: los gates de accesibilidad y performance pueden bloquear aunque el resto esté bien.

## A. Contenido de la tarjeta

- [ ] Incluye solo imagen, nombre, precio y CTA como base.
- [ ] La categoría (si existe) está pegada al nombre.
- [ ] Las cuotas (si existen) están pegadas al precio.
- [ ] No hay descripciones largas ni especificaciones dentro de la tarjeta.
- [ ] No hay términos y condiciones dentro de la tarjeta.
- [ ] Hay como máximo dos badges: estado del producto y descuento.
- [ ] El nombre se trunca a dos líneas como máximo.

## B. Alineación

- [ ] Todo el texto multilínea está alineado a la izquierda.
- [ ] Ningún nombre o descripción que pueda partirse está centrado.
- [ ] El texto y el botón comparten el mismo margen izquierdo, o el botón ocupa todo el ancho.
- [ ] El precio y el botón comparten el mismo eje.
- [ ] Los datos cortos agrupados forman una columna izquierda, no una "colmena" centrada.
- [ ] El centrado se usa solo en fragmentos de una línea.
- [ ] El contenedor puede estar centrado; el texto interior no.

## C. Espaciado y agrupación

- [ ] Existe una unidad base de espaciado documentada (4, 6 u 8 px).
- [ ] Todos los márgenes y paddings son múltiplos de esa unidad.
- [ ] Nombre + categoría están más cerca entre sí que de otros grupos.
- [ ] Precio + cuotas están más cerca entre sí que de otros grupos.
- [ ] La distancia entre grupos es mayor que el gap interno.
- [ ] La distancia al CTA es la mayor del bloque.
- [ ] No hay aire innecesario dentro de un grupo.
- [ ] Los espacios usan `rem` o tokens, no valores mágicos en px.

## D. Jerarquía

- [ ] El precio es el elemento más prominente de la tarjeta.
- [ ] El precio tiene al menos dos ventajas: tamaño + peso, o tamaño + contraste.
- [ ] El nombre no compite con el precio.
- [ ] Las cuotas son menores y no usan color de acento.
- [ ] La letra chica está fuera de la tarjeta.
- [ ] Al entrecerrar los ojos, el precio sigue siendo lo primero que se lee.
- [ ] En escala de grises, la jerarquía se mantiene.

## E. Color

- [ ] La base y las superficies ocupan cerca del 90 % del área.
- [ ] El acento ocupa cerca del 10 % y señala interacción o énfasis.
- [ ] Los fondos de tarjeta/superficie usan luminosidad, no saturación.
- [ ] Ningún fondo grande usa un color saturado.
- [ ] El acento no se usa en texto decorativo ni en cuotas.
- [ ] El texto cumple contraste AA (4.5:1 normal, 3:1 grande).
- [ ] Los estados hover, focus, active y disabled son distinguibles.

## F. Tipografía

- [ ] Hay como máximo dos familias.
- [ ] La segunda familia se usa solo en display o logo.
- [ ] La jerarquía se logra con pesos y tamaños de una misma familia.
- [ ] Los subtítulos, labels y badges usan sentence case.
- [ ] No hay Title Case en español.
- [ ] Las mayúsculas sostenidas solo aparecen en siglas.
- [ ] Los precios usan números tabulares.
- [ ] La tipografía usa `rem` y responde al zoom.

## G. Componente y responsive

- [ ] La imagen tiene proporción estable y `alt` útil.
- [ ] Las tarjetas del grid tienen la misma altura o un CTA anclado abajo.
- [ ] El nombre truncado no empuja el precio ni el botón.
- [ ] El botón tiene foco visible y área táctil suficiente.
- [ ] En móvil, el texto sigue alineado a la izquierda.
- [ ] No hay scroll horizontal por anchos fijos.
- [ ] La card funciona a 320 CSS px.
- [ ] La card funciona con zoom 400 %.

## H. Posicionamiento visual

- [ ] La interfaz transmite una sola idea de marca, no varias.
- [ ] Hay un solo momento visual fuerte; el resto es disciplinado.
- [ ] La consistencia de espaciado y tipografía se mantiene entre tarjetas.
- [ ] El acento es escaso y consistente.
- [ ] La limpieza visual no se confunde con ausencia de jerarquía.
- [ ] Home, listado, ficha y checkout comparten el mismo lenguaje.

## I. Accesibilidad (WCAG 2.2 AA)

- [ ] HTML semántico: `header`, `nav`, `main`, `footer`, `button`, `a`.
- [ ] Un `h1` por página y jerarquía de encabezados sin saltos.
- [ ] Enlace "Saltar al contenido" como primer elemento enfocable.
- [ ] `lang="es"` en el documento.
- [ ] Contraste de texto verificado (4.5:1 normal, 3:1 grande).
- [ ] Contraste de componentes y gráficos (3:1).
- [ ] Foco visible en todos los interactivos.
- [ ] El foco no queda oculto por headers o barras pegajosas.
- [ ] Todo el flujo funciona con teclado.
- [ ] El orden de foco coincide con el orden visual.
- [ ] Los diálogos atrapan el foco y vuelven al disparador.
- [ ] Los iconos solos tienen nombre accesible.
- [ ] Los formularios tienen label visible y asociado.
- [ ] Los errores se identifican, asocian y explican.
- [ ] El color no es el único portador de información.
- [ ] `prefers-reduced-motion` está implementado.
- [ ] No hay parpadeos > 3 por segundo.
- [ ] La interfaz funciona a 320 px y zoom 400 %.
- [ ] Los objetivos táctiles miden al menos 24×24 px.
- [ ] Los mensajes de estado usan `role="status"` o `aria-live`.

## J. Responsive y layout

- [ ] El layout es mobile first.
- [ ] Los breakpoints se definieron por contenido, no por dispositivos.
- [ ] No hay anchos fijos en contenedores principales.
- [ ] No hay alturas fijas en bloques con texto.
- [ ] Los hijos de flex/grid con texto tienen `min-width: 0`.
- [ ] Las tablas se adaptan o tienen scroll contenido.
- [ ] La navegación funciona en móvil y desktop.
- [ ] Las imágenes usan `srcset`/`sizes` cuando corresponde.
- [ ] El layout usa `100dvh`/`100svh` cuando aplica.
- [ ] Probado en 320, 375, 768, 1024, 1440 y 1920 px.

## K. Tokens y temas

- [ ] Hay tokens primitivos, semánticos y de componente.
- [ ] Los componentes usan tokens semánticos, no primitivas.
- [ ] Los nombres describen intención, no apariencia.
- [ ] No hay hex o px crudos en componentes, salvo excepciones documentadas.
- [ ] El tema oscuro redefine solo tokens semánticos.
- [ ] `color-scheme` está declarado.
- [ ] El tema persiste al recargar.
- [ ] No hay flash de tema al cargar.
- [ ] Las imágenes y logos tienen variante para tema oscuro.
- [ ] El foco contrasta en ambos temas.

## L. Imágenes y performance

- [ ] Las imágenes tienen `width`/`height` o `aspect-ratio`.
- [ ] La imagen LCP no tiene `loading="lazy"`.
- [ ] La imagen LCP tiene `fetchpriority="high"` si corresponde.
- [ ] Las imágenes bajo el pliegue usan lazy loading.
- [ ] Los formatos son AVIF/WebP con fallback.
- [ ] Los `alt` describen contenido o función.
- [ ] Las imágenes decorativas usan `alt=""`.
- [ ] Los videos tienen controles, poster y subtítulos.
- [ ] LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 (p75).
- [ ] No hay saltos por fuentes, ads o embeds.

## M. Formularios

- [ ] Cada campo tiene label visible y asociado.
- [ ] El placeholder no reemplaza al label.
- [ ] Los campos usan `type`, `autocomplete` e `inputmode` correctos.
- [ ] Los campos obligatorios se indican con texto.
- [ ] La validación ocurre al salir o al enviar, no en cada tecla.
- [ ] Los errores explican cómo corregir.
- [ ] Los errores se asocian con `aria-describedby` y `aria-invalid`.
- [ ] Hay resumen de errores con foco al primero.
- [ ] No se borran los datos al fallar.
- [ ] Se permite pegar y autofill.
- [ ] Los grupos de radios/checkboxes usan `fieldset`/`legend`.
- [ ] El formulario se completa con teclado y lector de pantalla.

## N. Navegación y búsqueda

- [ ] La sección actual se marca con `aria-current`.
- [ ] La navegación principal es consistente.
- [ ] El logo lleva al inicio.
- [ ] El menú móvil tiene `aria-expanded` y `aria-controls`.
- [ ] El menú móvil cierra con Escape y devuelve el foco.
- [ ] La búsqueda tiene label visible.
- [ ] La búsqueda tiene estado vacío con alternativas.
- [ ] Los filtros muestran lo aplicado y se pueden limpiar.
- [ ] La paginación conserva filtros y orden.
- [ ] Las tabs usan el patrón ARIA correcto.

## O. Ficha de producto

- [ ] Nombre, precio, disponibilidad y CTA visibles sin scroll.
- [ ] El precio indica moneda e impuestos.
- [ ] La galería permite ver detalle y navegar con teclado.
- [ ] Las variantes se entienden y actualizan precio/imagen.
- [ ] El estado agotado es claro y ofrece alternativa.
- [ ] El envío y las devoluciones se explican antes de comprar.
- [ ] Las reviews tienen resumen, cantidad y fecha.
- [ ] La ficha responde qué es, para qué sirve y cuánto cuesta.
- [ ] La imagen principal es LCP y está optimizada.
- [ ] No hay contenido crítico dentro de imágenes.

## P. Carrito y checkout

- [ ] Se puede comprar como invitado.
- [ ] El costo total se muestra antes del pago.
- [ ] El carrito permite editar cantidad y quitar ítems.
- [ ] El checkout tiene pasos claros y un CTA por paso.
- [ ] Los errores son específicos y recuperables.
- [ ] El resumen del pedido coincide con el cargo.
- [ ] La confirmación tiene número de pedido y próximo paso.
- [ ] El flujo se completa con teclado.
- [ ] El resumen del pedido se anuncia al actualizarse.
- [ ] No hay timers falsos ni costos ocultos.
- [ ] El checkout funciona a 320 px.
- [ ] Hay eventos de analítica por paso.

## Q. Movimiento y feedback

- [ ] Cada animación explica una relación o un cambio.
- [ ] Las duraciones son ≤ 300 ms para UI.
- [ ] El easing es consistente.
- [ ] Las acciones tienen feedback inmediato.
- [ ] El loading aparece solo si la espera se percibe.
- [ ] Los skeletons coinciden con el contenido final.
- [ ] Los toasts se leen y se pueden cerrar.
- [ ] `prefers-reduced-motion` está probado.

## R. Contenido y microcopy

- [ ] Sentence case en labels, botones y badges.
- [ ] Los botones usan verbo + objeto.
- [ ] Los errores dicen qué pasó y cómo corregir.
- [ ] Los estados vacíos ofrecen una acción.
- [ ] No hay "clic aquí" ni enlaces vagos.
- [ ] Los números, fechas y monedas son consistentes.
- [ ] El tono es consistente entre pantallas.
- [ ] No hay jerga innecesaria.
- [ ] Los textos se entienden sin contexto visual.
- [ ] Los `alt` y labels funcionan con lector de pantalla.

## S. Research y medición

- [ ] Hay una pregunta de investigación clara.
- [ ] El método elegido responde esa pregunta.
- [ ] La muestra es adecuada para el método.
- [ ] Los hallazgos se separan de las interpretaciones.
- [ ] Hay métricas leading y lagging.
- [ ] Los A/B tienen hipótesis, poder y guardrails.
- [ ] La accesibilidad está incluida en la muestra.
- [ ] Los resultados se documentan aunque sean negativos.

## Puntaje

Contá las casillas marcadas. El total de ítems es el denominador.

| Puntaje | Lectura |
|---|---|
| ≥ 90 % | Listo para producción; revisar gates |
| 75-89 % | Ajustes menores; priorizar gates |
| 50-74 % | Rehacer áreas críticas antes de publicar |
| < 50 % | No publicar; aplicar reglas duras y auditoría |

**Gates bloqueantes:** accesibilidad del flujo principal, costos ocultos, errores sin recuperación, LCP > 4 s, INP > 500 ms o CLS > 0.25 en field data.
