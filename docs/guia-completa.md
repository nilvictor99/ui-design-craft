# Guía completa de diseño de producto

Edición curada de las siete guías de `f.txt`, con la misma lógica: **qué está mal, por qué y cómo corregirlo**. Sirve como fuente de verdad de la colección de skills.

## Índice

1. [Alineación y centrado multilínea](#1-alineación-y-centrado-multilínea)
2. [Espaciado, agrupación y compactación](#2-espaciado-agrupación-y-compactación)
3. [Jerarquía visual y protagonismo del precio](#3-jerarquía-visual-y-protagonismo-del-precio)
4. [Color, saturación y fondos](#4-color-saturación-y-fondos)
5. [Tipografías con roles claros](#5-tipografías-con-roles-claros)
6. [Tarjetas y componentes](#6-tarjetas-y-componentes)
7. [Contenedores, ejes y colmenas de texto](#7-contenedores-ejes-y-colmenas-de-texto)
8. [Resumen de reglas duras](#8-resumen-de-reglas-duras)
9. [Accesibilidad WCAG 2.2 AA](#9-accesibilidad-wcag-22-aa)
10. [Responsive y reflow](#10-responsive-y-reflow)
11. [Design tokens y temas](#11-design-tokens-y-temas)
12. [Imágenes y performance](#12-imágenes-y-performance)
13. [Formularios y validación](#13-formularios-y-validación)
14. [Navegación y búsqueda](#14-navegación-y-búsqueda)
15. [Ficha de producto](#15-ficha-de-producto)
16. [Carrito y checkout](#16-carrito-y-checkout)
17. [Movimiento y feedback](#17-movimiento-y-feedback)
18. [Contenido y microcopy](#18-contenido-y-microcopy)
19. [Investigación y métricas](#19-investigación-y-métricas)
20. [Estándares de referencia](#20-estándares-de-referencia)

---

## 1. Alineación y centrado multilínea

**Diagnóstico.** El texto centrado en bloques de más de una línea obliga al ojo a buscar el inicio de cada renglón en un lugar distinto. Rompe el flujo de lectura y aumenta la carga cognitiva.

**Regla.** Todo bloque de texto que pueda ocupar más de una línea —párrafos, descripciones, nombres de producto largos— va alineado a la izquierda en idiomas de lectura izquierda a derecha. El borde izquierdo constante es el punto de anclaje que el ojo sigue sin esfuerzo.

**Excepción válida.** El centrado solo se justifica en fragmentos de una línea: un título corto de sección, un precio aislado, un botón o una etiqueta de estado. Si el texto puede partirse en dos líneas por el ancho del contenedor, no lo centres.

**Aplicación en tarjetas.** Nombre, categoría y descripción breve van a la izquierda. El precio también, aunque tenga protagonismo. El único elemento que puede centrarse es el botón de acción cuando la tarjeta es de una columna y el botón ocupa todo el ancho.

---

## 2. Espaciado, agrupación y compactación

**Diagnóstico.** Cuando los elementos relacionados están separados por distancias inconsistentes, el ojo no sabe qué pertenece a qué. Un nombre flotando lejos de su categoría, o un precio separado de las cuotas, obliga a reconstruir mentalmente la relación.

**Regla de agrupación.** Los elementos que se leen juntos deben estar más cerca entre sí que respecto de otros grupos. La distancia física comunica pertenencia semántica.

**Regla de consistencia.** Usa una unidad base de espaciado —4, 6 u 8 px según el sistema— y construye márgenes y paddings como múltiplos de esa unidad. La inconsistencia es una de las causas más comunes de que una interfaz se vea "sucia" sin poder señalar exactamente por qué.

**Compactación intencional.** En tarjetas de producto el espacio vertical es limitado:

- No metas aire entre nombre y categoría si van juntos.
- No separes el precio de las cuotas.
- Sí dejá un respiro claro entre el bloque de información y el botón, para que el botón no compita con el texto.

**Regla práctica.** Agrupá nombre + categoría como un bloque y precio + cuotas como otro. La distancia entre bloques debe ser mayor que la distancia interna de cada uno, pero menor que la distancia al botón.

```text
[imagen]
nombre
categoría        ← grupo 1 (gap interno chico)
                 ← gap entre grupos (medio)
precio
cuotas           ← grupo 2 (gap interno chico)
                 ← gap al CTA (grande)
[botón]
```

---

## 3. Jerarquía visual y protagonismo del precio

**Diagnóstico.** Si todo tiene el mismo peso visual, nada destaca. El precio es el dato que más influye en la decisión de compra, pero compite con letra chica, badges y descripciones si no se gestiona la jerarquía.

**Regla.** La jerarquía se construye con tres herramientas: tamaño, peso tipográfico y contraste de color. El elemento más importante debe tener al menos dos de estas tres ventajas sobre el resto.

**Aplicación concreta.**

| Elemento | Tamaño | Peso | Color |
|---|---|---|---|
| Precio | Claramente mayor que el nombre | Bold o semibold | Máximo contraste (negro/gris muy oscuro sobre claro; blanco sobre oscuro) |
| Nombre | Medio | Regular o medium | No compite con el precio |
| Cuotas | Menor | Regular | Mismo color o gris secundario; nunca color de acento |
| Letra chica | Fuera de la tarjeta | — | — |

**Qué va en la tarjeta.** Nombre, categoría, precio, cuotas si aplican, badge de estado (oferta, nuevo, agotado) y botón de acción. Todo lo demás es ruido para la decisión rápida en el listado.

**Qué no va.** Descripciones largas, especificaciones técnicas, términos y condiciones, múltiples badges compitiendo.

---

## 4. Color, saturación y fondos

**Diagnóstico.** El problema más común en paletas de UI no es el tono, sino la saturación. Si todos los colores son muy saturados, la interfaz grita y nada puede señalar importancia. Si todos son muy apagados, se vuelve plana y sin puntos de atención.

**Regla de saturación por capas.**

- **Capa base (fondo y superficies):** saturación muy baja o nula. Blancos rotos, grises cálidos, tonos casi neutros. Ocupa la mayor área.
- **Capa de acento (interacción y énfasis):** saturación media o alta, en áreas pequeñas. Botones primarios, enlaces, indicadores de estado, badges de oferta.

**Proporción 60-30-10.** Aproximadamente 60 % del área visual para la superficie base, 30 % para superficies secundarias (tarjetas, bordes, contenedores) y 10 % para el acento. Si el acento aparece en todas partes, deja de funcionar como acento.

**Fondos de tarjetas.** El fondo de la tarjeta debe contrastar con el de la página, pero sin saturación. Un gris muy claro sobre blanco, o un blanco roto sobre un gris ligeramente más oscuro. El contraste de superficies se logra con luminosidad, no con saturación.

**Error frecuente.** Usar un color saturado como fondo de tarjeta o de sección. Eso compite con el botón y con el precio. El color saturado señala "tocá acá" o "esto es importante"; no decora superficies.

---

## 5. Tipografías con roles claros

**Regla base.** Usa una sola familia con variaciones de peso y tamaño. Si usás una segunda, que sea exclusivamente para títulos o display, nunca para body text.

**Por qué.** Cada familia adicional añade ruido visual y hace que la interfaz se sienta inconsistente. El ojo tiene que readaptarse a nuevas formas, ritmos y anchos. En una tarjeta de producto, donde el espacio es mínimo, dos tipografías compitiendo es un error casi garantizado.

**Estructura recomendada.**

- **Principal (una sola):** todos los textos de UI. Nombres, precios, botones, labels, descripciones y navegación. Los pesos crean la jerarquía dentro de la misma familia: regular para nombre, semibold para precio, medium para botón.
- **Secundaria (opcional):** solo si la marca tiene una fuente display muy distintiva y se usa exclusivamente en el H1 de la página de producto o en el logo. No en tarjetas, precios ni botones.

**Mayúsculas.** En español, las mayúsculas sostenidas solo van en la primera letra de una frase o en siglas. Subtítulos, labels de botones y badges van en sentence case. No es una preferencia estética: el calco del Title Case del inglés hace que los textos en español se lean más lento y se vean más pesados.

| Mal | Bien |
|---|---|
| `AÑADIR AL CARRITO` | `Añadir al carrito` |
| `OFERTA DEL MES` | `Oferta del mes` |
| `Jabón Artesanal De Lavanda` | `Jabón artesanal de lavanda` |

---

## 6. Tarjetas y componentes

**Contenido mínimo.** Imagen, nombre (truncado a dos líneas máximo), precio y botón de acción. Todo lo demás es opcional y debe evaluarse por su costo visual.

**Orden vertical recomendado.**

1. Imagen del producto, con badges superpuestos si aplican: oferta, nuevo, agotado.
2. Nombre, alineado a la izquierda, máximo dos líneas.
3. Categoría o atributo breve, si existe, pegado al nombre.
4. Precio destacado + cuotas, debajo o al lado.
5. Botón de acción, alineado con el borde inferior de la tarjeta o justo debajo del precio.

**Qué no va en la tarjeta.**

- Descripciones largas.
- Especificaciones técnicas.
- Términos y condiciones.
- Múltiples badges compitiendo (máximo dos: estado del producto y descuento si aplica).
- Texto centrado en cualquier elemento que pueda ocupar más de una línea.

**Alineación interna.** Todo el texto va a la izquierda con el mismo margen interno. El botón puede ocupar todo el ancho o alinearse a la izquierda con el mismo margen que el texto. Nunca centres el nombre si puede partirse en dos líneas.

---

## 7. Contenedores, ejes y colmenas de texto

**Cuándo centrar un contenedor.** El centrado horizontal de un bloque completo —columna de contenido, sección, formulario— es válido cuando el bloque tiene ancho máximo definido y márgenes laterales generosos. Centrar el contenedor no es lo mismo que centrar el texto dentro del contenedor.

**Cuándo no centrar el texto.** Si el texto puede ocupar más de una línea, alinealo a la izquierda dentro del contenedor, aunque el contenedor esté centrado en la página. Un párrafo centrado dentro de un contenedor centrado sigue siendo difícil de leer.

**Colmenas de texto.** Cuando tenés varios datos cortos que van juntos —marca, modelo, color en una ficha— no los separes con líneas ni los centres individualmente. Alinealos a la izquierda en una columna con espaciado uniforme. El ojo lee la columna como unidad; si cada dato está centrado, la columna pierde su borde izquierdo de referencia y se vuelve ilegible.

**Alineación de precio y botón.** Si el botón va a la izquierda, el precio comparte ese margen. Si el botón ocupa todo el ancho, el precio puede ir a la izquierda y el botón debajo, como bloque de acción. Lo que no funciona es un precio centrado con un botón a la izquierda, o viceversa: el ojo pierde el eje.

---

## 8. Resumen de reglas duras

| Área | Regla |
|---|---|
| Texto multilínea | Alineación izquierda, nunca centrado |
| Centrado | Solo para fragmentos de una línea: títulos cortos, botones, badges |
| Agrupación | Nombre + categoría juntos; precio + cuotas juntos; distancia entre grupos > distancia interna |
| Jerarquía | Precio con al menos dos ventajas visuales sobre el resto |
| Letra chica | Fuera de la tarjeta, en la página de detalle |
| Colores | Base desaturada 60 %, superficies secundarias 30 %, acento saturado 10 % |
| Tipografías | Máximo dos familias; la segunda solo para títulos display |
| Mayúsculas | Sentence case en español; nunca Title Case en subtítulos ni botones |
| Tarjeta | Imagen, nombre (máx. 2 líneas), precio y botón; todo alineado a la izquierda |

---

---

## 9. Accesibilidad WCAG 2.2 AA

**Principio.** La accesibilidad no es una capa final. Es una restricción de diseño: si el flujo principal no se completa con teclado, zoom o lector de pantalla, el diseño no está terminado.

**Línea base.** WCAG 2.2 nivel AA. No prometas conformidad legal sin auditoría completa y pruebas con personas.

**Contraste.** Texto normal ≥ 4.5:1; texto grande (≥ 24 px o ≥ 19 px bold) ≥ 3:1; componentes, bordes y gráficos ≥ 3:1.

**Teclado.** Todo control se alcanza y se opera con Tab, Shift+Tab, Enter, Espacio, flechas y Escape. El orden de foco coincide con el orden visual. No hay trampas.

**Foco.** `:focus-visible` con un anillo que contraste con el fondo y no quede oculto por headers o barras pegajosas. WCAG 2.2 agrega **2.4.11 Focus Not Obscured (Minimum)**: el foco no puede quedar completamente tapado.

**Formularios.** Label visible y asociado; el placeholder no reemplaza al label. Error identificado en texto, asociado al campo y con sugerencia de corrección. Resumen de errores con foco al primero.

**Objetivo táctil.** WCAG 2.2 exige **2.5.8 Target Size (Minimum)**: 24×24 CSS px, con excepciones. Recomendación de producto: 44×44 px.

**Reflow y zoom.** **1.4.10**: contenido a 320 CSS px de ancho (o 256 de alto) sin scroll bidimensional. **1.4.4**: zoom 200 % sin pérdida. **1.4.12**: soporta line-height 1.5×, párrafo 2×, letra 0.12× y palabra 0.16×.

**Nuevos criterios 2.2 relevantes.** 2.4.11 (foco no oculto), 2.5.7 (alternativa a arrastrar), 2.5.8 (tamaño mínimo), 3.2.6 (ayuda consistente), 3.3.7 (no pedir datos dos veces), 3.3.8 (autenticación accesible).

**Movimiento.** `prefers-reduced-motion`; sin parpadeos > 3 por segundo; carruseles pausables.

**Contenido.** `lang="es"`; headings jerárquicos; enlaces descriptivos; `alt` útil; no usar color como único canal.

---

## 10. Responsive y reflow

**Mobile first.** El layout base es el más angosto. Las mejoras se agregan con `min-width`.

**Breakpoints por contenido.** No por catálogo de dispositivos. Si el contenido se rompe a 900 px, ese es el breakpoint.

**Fluido antes que saltos.** `clamp()`, `minmax()`, `auto-fit`, `%` y `fr` resuelven la mayoría de los casos. Container queries para componentes que se reutilizan en distintos anchos.

**Sin anchos ni alturas rígidas.** `max-width` en lugar de `width`; `min-height` en lugar de `height`. `min-width: 0` en hijos de flex/grid con texto.

**Tablas.** Scroll horizontal contenido o patrón de tarjetas en móvil, conservando encabezados para lectores.

**Imágenes.** `srcset` y `sizes`; dimensiones o `aspect-ratio`; no servir 2000 px para un thumb.

**Viewport.** `100dvh`/`100svh` en lugar de `100vh`; `env(safe-area-inset-*)`; sin `user-scalable=no`.

**Pruebas.** 320, 375, 768, 1024, 1440 y 1920 px; zoom 200 % y 400 %; orientación horizontal; texto del sistema grande.

---

## 11. Design tokens y temas

**Tres capas.** Primitiva (valores crudos), semántica (intención), componente (excepción). Los componentes consumen semántica o componente, nunca primitivas.

**Nomenclatura.** `<categoría>.<concepto>.<variante>.<estado>`, en inglés y minúsculas. El nombre dice para qué, no cómo se ve. No incluyas valores en el nombre.

**DTCG.** El Format Module 2025.10 usa `$value`, `$type`, `$description` y alias con llaves (`{color.neutral.900}`). Tipos: color, dimension, fontFamily, fontWeight, duration, cubicBezier, shadow, typography, etc.

**CSS.** Variables semánticas en `:root`; el tema oscuro redefine solo las que cambian. Los componentes usan `var(--color-text-default)`, no hex.

**Gobernanza.** Dueño, SemVer, deprecación con reemplazo, documentación de uso. Buscar hex y px crudos en componentes; las excepciones deben ser deliberadas.

**Antipatrones.** Tokens que describen el valor (`--font-size-16`), duplicar toda la paleta para dark mode, un token por componente, cambiar un token semántico para arreglar un solo componente.

---

## 12. Imágenes y performance

**Core Web Vitals.** LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1, en el percentil 75 de usuarios reales. Lab data ayuda a diagnosticar; field data decide.

**Dimensiones.** `width`/`height` o `aspect-ratio` siempre. Sin dimensiones hay CLS.

**LCP.** La imagen principal no lleva `loading="lazy"`; sí `fetchpriority="high"` y `decoding="sync"` si corresponde. Debe estar en el HTML inicial.

**Responsive.** `srcset`/`sizes`; `<picture>` para arte dirigido; AVIF/WebP con fallback; compresión 70-85 para fotos.

**Alt.** Describe contenido o función. Decorativas `alt=""`. No empieces con “Imagen de…”. No repitas el caption.

**Video.** `controls`, `preload="metadata"`, poster, subtítulos y transcripción. Sin autoplay con sonido.

**Placeholders.** Mantienen la proporción final; skeletons con la misma estructura que el contenido.

---

## 13. Formularios y validación

**Estructura.** Label visible, ayuda, control, error, acción. Una columna en móvil; dos solo para datos cortos relacionados.

**Tipos y autocomplete.** `email`, `tel`, `password`, `one-time-code`; `autocomplete` para nombre, dirección, tarjeta. `inputmode` para el teclado móvil.

**Validación.** Al salir del campo o al enviar. No en cada tecla. No borres lo escrito. Enfocá el primer error.

**Errores.** Qué pasó, por qué y cómo corregir. “Ingresá un correo con formato nombre@dominio.com”, no “Campo inválido”. Asociar con `aria-describedby` y `aria-invalid`.

**Resumen.** Al inicio del formulario, con enlaces a cada campo y foco al enviar.

**Accesibilidad.** `fieldset`/`legend` para grupos; foco visible; mensajes de estado; autofill; tiempo extensible; sin CAPTCHA como primera barrera.

**Autenticación.** 3.3.8: permitir gestores de contraseñas, pegar y códigos de un solo uso; no imponer pruebas cognitivas.

---

## 14. Navegación y búsqueda

**Wayfinding.** La sección actual se marca con texto y `aria-current="page"`. La nav principal se repite en las mismas posiciones.

**Menú móvil.** Botón con label, `aria-expanded`, `aria-controls`; foco atrapado; Escape cierra; el foco vuelve al disparador. No ocultes la nav principal en desktop si hay espacio.

**Breadcrumbs.** Reflejan jerarquía, no historial. El último ítem es texto, no enlace.

**Búsqueda.** Label visible, resultados con conteo y término, estado vacío con alternativas, cambios anunciados con `role="status"`.

**Filtros.** Chips removibles, “Limpiar todo”, conteo actualizado. No apliques cambios sin avisar. En móvil, drawer con cantidad de filtros.

**Tabs.** Solo para secciones relacionadas; patrón ARIA con flechas, `aria-selected` y `tabindex`.

**Paginación.** “Anterior/Siguiente” con texto, página actual con `aria-current`, filtros y orden persistidos en la URL.

---

## 15. Ficha de producto

**Sobre el pliegue.** Nombre, imagen grande, precio con impuestos, disponibilidad, variantes, CTA, envío/devoluciones y confianza.

**Debajo.** Descripción útil, especificaciones, medidas, reviews, preguntas, relacionados, garantía.

**Galería.** Miniaturas, teclado, zoom con botón o foco, `alt` por imagen. No texto crítico en imágenes.

**Variantes.** Controles con nombre; la selección no depende solo del color. Precio e imagen se actualizan. Agotado se explica y ofrece alternativa.

**Confianza.** Reviews con cantidad y fecha; métodos de pago; costos y plazos; garantía. No apiles sellos sin explicación.

**Performance.** La imagen principal es LCP: sin lazy, optimizada. Miniaturas lazy. Sin CLS por reviews.

**Preguntas que debe responder.** Qué es, si me sirve, cuánto cuesta, si está disponible, cuándo llega, si puedo devolverlo, qué dicen otros.

---

## 16. Carrito y checkout

**Carrito.** Ítems editables, subtotal, envío estimado, impuestos, código de descuento discreto, “seguir comprando” y “checkout” con jerarquía. Estado vacío útil.

**Checkout.** Guest checkout; pasos claros; un objetivo por paso; costo total temprano; un CTA primario; errores recuperables; confianza.

**Pasos.** Contacto, envío, pago, revisión, confirmación. Se pueden combinar, pero el orden lógico y el resumen visible se mantienen.

**Pago.** Métodos reconocibles; moneda y total visibles; pegar y autofill permitidos; errores específicos; confirmación antes del cobro; reintento y alternativa.

**Accesibilidad.** Teclado, foco, resumen de errores, campos asociados, total anunciado, timeout extensible, sin gestos obligatorios.

**Medición.** Abandono por paso, errores por campo, tiempo por paso, guest checkout, método de pago. A/B con muestra suficiente.

**Ética.** Sin timers falsos, costos ocultos, registro obligatorio ni presión engañosa.

---

## 17. Movimiento y feedback

**Propósito.** Cada animación explica una relación espacial o causal. Si no explica nada, sobra.

**Timing.** 100-200 ms para feedback; 200-300 ms para transiciones; consistente. `ease-out` para entrada, `ease-in` para salida.

**Feedback.** El botón cambia de estado, se deshabilita y anuncia el resultado. Loading después de ~100-200 ms para evitar parpadeos.

**Loading.** Spinner para acciones cortas; skeleton para contenido estructurado; progress para progreso medible; optimistic UI solo si es reversible.

**Toasts.** `role="status"` para éxito; `role="alert"` para error crítico. No roban foco. No reemplazan errores de campo.

**Reduced motion.** `prefers-reduced-motion` desactiva movimiento no esencial, no el feedback.

**Performance.** Animá `transform` y `opacity`; evitá `width`, `height`, `top`, `left`. Sin `transition: all`.

---

## 18. Contenido y microcopy

**Sentence case.** Mayúscula inicial solo en la primera palabra y nombres propios. Días, meses, idiomas y cargos en minúscula.

**Botones.** Verbo + objeto: “Añadir al carrito”, “Guardar cambios”, “Crear cuenta”. No “Enviar” si se puede ser específico.

**Errores.** Qué pasó + por qué + cómo corregir. Sin culpar. Sin códigos internos.

**Estados vacíos.** Por qué está vacío, qué puede hacer el usuario, acción primaria.

**Números.** Moneda explícita; separadores consistentes; fechas completas cuando hay riesgo; `10 %` con espacio; `3-5 días hábiles`.

**Enlaces.** Texto descriptivo fuera de contexto. No “clic aquí”.

**Tono.** Cercano en onboarding, neutral en producto, directo en error, sobrio en pago, breve en éxito.

**Localización.** Dejá 30-40 % de expansión; no concatenes frases; plurales y género con el sistema de traducción.

---

## 19. Investigación y métricas

**Métodos.** Entrevistas para el por qué; tests de usabilidad para el cómo; encuestas para prevalencia; analítica para comportamiento; A/B para causalidad.

**Test de usabilidad.** 5-8 personas por ronda; tareas reales; no guiar; medir éxito, tiempo, errores y satisfacción; separar observación de interpretación.

**Leading.** Rúbrica, consistencia de tokens, tiempo hasta el precio, errores de formulario, tasa de éxito, CWV.

**Lagging.** Conversión, abandono, ticket, retención, NPS/CSAT. Requieren A/B o comparación con muestra suficiente.

**HEART.** Happiness, Engagement, Adoption, Retention, Task success.

**A/B.** Una hipótesis, una métrica primaria, guardrails, poder calculado, duración mínima, sin cambios a mitad. Reportá efecto e intervalo de confianza.

**Ética.** Consentimiento, datos mínimos, anonimización, no manipular.

---

## 20. Estándares de referencia

| Estándar | Uso | Enlace |
|---|---|---|
| WCAG 2.2 AA | Accesibilidad web | https://www.w3.org/TR/WCAG22/ |
| WAI APG | Patrones ARIA | https://www.w3.org/WAI/ARIA/apg/ |
| Core Web Vitals | Performance | https://web.dev/articles/vitals |
| DTCG Format 2025.10 | Design tokens | https://www.w3.org/community/design-tokens/ |
| HTML Living Standard | Semántica | https://html.spec.whatwg.org/ |
| CSS | Layout, color, tipografía | https://www.w3.org/Style/CSS/ |
| ISO 9241-11 | Usabilidad | https://www.iso.org/standard/63500.html |
| ISO 9241-210 | Diseño centrado en personas | https://www.iso.org/standard/77520.html |

Biblioteca completa con fuentes normativas, investigación y educación: [`docs/biblioteca-fuentes.md`](biblioteca-fuentes.md).

---

## Extensiones opcionales

Estas no forman parte del texto fuente, pero se recomiendan al implementar:

- **Contraste accesible:** verificar texto normal ≥ 4.5:1 y texto grande ≥ 3:1 (WCAG 2.2 AA).
- **Foco visible:** el botón de la tarjeta debe conservar un anillo de foco claro.
- **Números tabulares:** usar `font-variant-numeric: tabular-nums` en precios y cuotas para evitar saltos.
- **Truncado real:** dos líneas con `-webkit-line-clamp: 2` y altura reservada para que las tarjetas del grid no salten.
- **Dimensiones de imagen:** `width`/`height` o `aspect-ratio` para evitar CLS.
- **Reduced motion:** respetar `prefers-reduced-motion` en animaciones no esenciales.
