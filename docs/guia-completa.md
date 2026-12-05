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

## Extensiones opcionales

Estas no forman parte del texto fuente, pero se recomiendan al implementar:

- **Contraste accesible:** verificar texto normal ≥ 4.5:1 y texto grande ≥ 3:1 (WCAG 2.2 AA).
- **Foco visible:** el botón de la tarjeta debe conservar un anillo de foco claro.
- **Números tabulares:** usar `font-variant-numeric: tabular-nums` en precios y cuotas para evitar saltos.
- **Truncado real:** dos líneas con `-webkit-line-clamp: 2` y altura reservada para que las tarjetas del grid no salten.
