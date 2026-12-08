# Fuente original: 7 guías de diseño de UI

> Texto base a partir del cual se construyeron los skills de **UI Design Craft**.
> Cada guía sigue el formato: **Diagnóstico → Regla → Excepción/Aplicación → Ejemplo práctico**.

---

## Guía 1: Alineación y el problema del centrado multilínea

### Diagnóstico
El texto centrado en bloques de más de una línea obliga al ojo a buscar el inicio de cada renglón en un lugar distinto. Esto rompe el flujo de lectura y aumenta la carga cognitiva.

### Regla técnica
Para cualquier bloque de texto que supere una línea (párrafos, descripciones, nombres de producto largos), **usa alineación a la izquierda** en idiomas de lectura izquierda-a-derecha. El borde izquierdo constante es el punto de anclaje visual que el ojo sigue sin esfuerzo.

### Excepción válida
El centrado solo se justifica en **fragmentos de una sola línea**:
- Título corto de sección
- Precio aislado
- Botón
- Etiqueta de estado

> Si el texto puede partirse en dos líneas por el ancho del contenedor, **no lo centres**.

### Aplicación en tarjetas
- Nombre, categoría y descripción breve → **izquierda**
- Precio → **izquierda** (aunque tenga protagonismo)
- Botón de acción → **centrado** solo si la tarjeta es de una columna y el botón ocupa todo el ancho

---

## Guía 2: Espaciado, agrupación y compactación (evitar la dispersión)

### Diagnóstico
Cuando los elementos relacionados están separados por distancias inconsistentes, el ojo no sabe qué pertenece a qué. Un nombre flotando lejos de su categoría, o un precio separado de las cuotas, obliga a reconstruir mentalmente la relación.

### Regla de agrupación
Los elementos que se leen juntos deben estar **más cerca entre sí** que respecto a otros grupos. La distancia física comunica pertenencia semántica.

### Regla de consistencia
Usa una **unidad de espaciado base** (4px, 6px u 8px según tu sistema) y construye todos los márgenes y paddings como **múltiplos de esa unidad**. La inconsistencia en el espaciado es uno de los errores más comunes que hacen que una interfaz se vea "sucia" sin que puedas señalar exactamente por qué.

### Compactación intencional
En tarjetas de producto el espacio vertical es limitado:
- ❌ No metas aire entre nombre y categoría si van juntos
- ❌ No separes el precio de las cuotas
- ✅ Sí dejá un respiro claro entre el bloque de información y el botón de acción

### Regla práctica para tarjetas
```
[imagen]
nombre
categoría        ← grupo 1 (gap interno chico)
                  ← gap entre grupos (medio)
precio
cuotas           ← grupo 2 (gap interno chico)
                  ← gap al CTA (grande)
[botón]
```

- Agrupa **nombre + categoría** como un bloque
- Agrupa **precio + cuotas** como otro bloque
- La distancia entre bloques > distancia interna de cada uno, pero < distancia al botón

---

## Guía 3: Jerarquía visual y protagonismo del precio

### Diagnóstico
Si todo tiene el mismo peso visual, nada destaca. El precio es el dato que más influye en la decisión de compra, pero compite con letra chica, badges y descripciones si no se gestiona la jerarquía.

### Regla de jerarquía
La jerarquía se construye con **tres herramientas**: tamaño, peso tipográfico y contraste de color. El elemento más importante debe tener **al menos dos de estas tres ventajas** sobre el resto.

### Aplicación concreta

| Elemento | Tamaño | Peso | Color |
|---|---|---|---|
| **Precio** | Claramente mayor que el nombre | Bold / Semibold | Máximo contraste (negro/gris muy oscuro sobre claro; blanco sobre oscuro) |
| **Nombre** | Medio | Regular / Medium | No compite con el precio |
| **Cuotas** | Menor | Regular | Mismo color o gris secundario; **nunca** color de acento |
| **Letra chica** | Fuera de la tarjeta | — | — |

### Qué va en la tarjeta (y qué no)
✅ **Va:** Nombre, categoría, precio, cuotas (si aplica), badge de estado (oferta/nuevo/agotado), botón de acción
❌ **No va:** Descripciones largas, especificaciones técnicas, términos y condiciones, múltiples badges compitiendo

> Todo lo demás es **ruido** para la decisión rápida en el listado.

---

## Guía 4: Combinación de colores, saturación y fondos

### Diagnóstico
El problema más común en paletas de UI no es el tono (hue), sino la **saturación**.
- Si todos los colores son muy saturados → la interfaz **grita** y nada puede señalar importancia
- Si todos son muy apagados → la interfaz se vuelve **plana** y sin puntos de atención

### Regla de saturación por capas
Una paleta de UI necesita **al menos dos niveles de saturación**:

| Capa | Saturación | Uso | Área visual |
|---|---|---|---|
| **Base** (fondo y superficies) | Muy baja o nula | Blancos rotos, grises cálidos, tonos casi neutros | ~60% |
| **Acento** (interacción y énfasis) | Media o alta | Botones primarios, enlaces, indicadores de estado, badges de oferta | ~10% |
| **Superficies secundarias** | Baja | Tarjetas, bordes, contenedores | ~30% |

### Proporción 60-30-10 (heurística)
- 60% superficie base (fondo)
- 30% superficies secundarias (tarjetas, contenedores)
- 10% color de acento (botones, links, énfasis)

> Si el acento aparece en todas partes, **deja de funcionar como acento**.

### Aplicación en fondos de tarjetas
- El fondo de la tarjeta debe contrastar con el fondo de la página **sin usar saturación**
- Ejemplo: gris muy claro sobre blanco, o blanco roto sobre gris ligeramente más oscuro
- El contraste de superficies se logra con **luminosidad**, no con saturación

### Error frecuente
❌ Usar un color saturado como fondo de tarjeta o de sección → compite con el botón de acción y con el precio
✅ El color saturado es para **señalar** ("tocá acá", "esto es importante"), no para decorar superficies

---

## Guía 5: Combinación de tipografías (máximo dos, con roles claros)

### Regla base
Usa **una sola familia tipográfica** con variaciones de peso y tamaño. Si usás una segunda, que sea **exclusivamente para títulos o display**, nunca para body text.

### Por qué
Cada familia adicional añade ruido visual y hace que la interfaz se sienta inconsistente. El ojo tiene que readaptarse a nuevas formas, ritmos y anchos. En una tarjeta de producto, donde el espacio es mínimo, dos tipografías compitiendo es un error casi garantizado.

### Estructura recomendada

| Rol | Familia | Uso |
|---|---|---|
| **Principal** (una sola) | Una | Todos los textos de UI: nombres, precios, botones, labels, descripciones, navegación. Jerarquía vía pesos: regular (nombre), semibold (precio), medium (botón) |
| **Secundaria** (opcional) | Display | Solo H1 de página de producto o logo. **Nunca** en tarjetas, precios, botones |

### Mayúsculas en español
- **Sentence case:** Primera letra mayúscula, resto minúscula (subtítulos, labels de botones, badges)
- **Title Case:** ❌ No usar en español (calco del inglés que hace leer más lento y ver más pesado)
- **Mayúsculas sostenidas:** Solo primera letra de frase o siglas

---

## Guía 6: Tarjetas y componentes (estructura interna)

### Regla de contenido mínimo
Una tarjeta de producto necesita, **como mínimo**:
1. Imagen
2. Nombre (truncado a **2 líneas máximo**)
3. Precio
4. Botón de acción

> Todo lo demás es opcional y debe evaluarse por su **costo visual**.

### Orden vertical recomendado (arriba → abajo)
1. **Imagen** del producto (con badges superpuestos: oferta, nuevo, agotado)
2. **Nombre** (alineado a la izquierda, máx. 2 líneas)
3. **Categoría/atributo breve** (si existe, pegado al nombre)
4. **Precio** (tamaño destacado) + **cuotas** (debajo o al lado)
5. **Botón de acción** (alineado con borde inferior o justo debajo del precio)

### Qué NO va en la tarjeta
- ❌ Descripciones largas
- ❌ Especificaciones técnicas
- ❌ Términos y condiciones
- ❌ Múltiples badges compitiendo (máx. 2: uno de estado, uno de descuento)
- ❌ Texto centrado en cualquier elemento que pueda ocupar >1 línea

### Alineación interna
- Todo el contenido de texto → **alineado a la izquierda**, mismo margen interno
- Botón → todo el ancho **o** alineado a la izquierda con mismo margen que el texto
- ❌ Nunca centres el nombre si puede partirse en dos líneas

---

## Guía 7: Centrados, alineación de contenedores y "colmenas de texto"

### Cuándo centrar un contenedor
✅ Válido cuando:
- El bloque tiene **ancho máximo definido**
- Los **márgenes laterales son generosos**

> El centrado del **contenedor** ≠ centrado del **texto** dentro del contenedor.

### Cuándo NO centrar el texto dentro de un contenedor
❌ Si el texto puede ocupar más de una línea → **alinealo a la izquierda** dentro del contenedor, aunque el contenedor esté centrado en la página.

> Un párrafo centrado dentro de un contenedor centrado sigue siendo un párrafo difícil de leer.

### "Colmenas de texto" (bloques de información agrupada)
Cuando tenés varios datos cortos que van juntos (ej. ficha de producto: marca, modelo, color):
- ✅ Alinealos a la izquierda en una **columna**, con espaciado uniforme entre filas
- ❌ No los separes con líneas ni los centres individualmente
- El ojo lee la columna como una unidad; si cada dato está centrado, pierde su borde izquierdo de referencia y se vuelve ilegible

### Alineación de precio y botón
| Botón | Precio |
|---|---|
| Alineado a la izquierda | Mismo margen izquierdo |
| Ocupa todo el ancho | Alineado a la izquierda, botón debajo (bloque de acción) |

❌ **No funciona:** precio centrado + botón a la izquierda (o viceversa) → el ojo pierde el eje

---

## Resumen ejecutivo: 10 reglas duras

| # | Área | Regla |
|---|---|---|
| 1 | Texto multilínea | Alineación izquierda, **nunca centrado** |
| 2 | Centrado | Solo fragmentos de **una línea** (títulos cortos, botones, badges) |
| 3 | Agrupación | Nombre + categoría juntos; precio + cuotas juntos; distancia entre grupos > distancia interna |
| 4 | Jerarquía | Precio con **≥2 ventajas visuales** (tamaño + peso, o tamaño + contraste) |
| 5 | Letra chica | **Fuera** de la tarjeta, en página de detalle |
| 6 | Colores | Base desaturada 60%, superficies 30%, acento saturado 10% |
| 7 | Tipografías | **Máx. 2 familias**; segunda solo para display |
| 8 | Mayúsculas | **Sentence case** en español; nunca Title Case en subtítulos ni botones |
| 9 | Tarjeta | Imagen, nombre (máx. 2 líneas), precio, botón; todo alineado a la izquierda |
| 10 | Eje compartido | Precio y botón comparten el mismo margen izquierdo |

---

## Metadatos

| Campo | Valor |
|---|---|
| **Origen** | Conversación original sobre alineación, agrupación y jerarquía en tarjetas de producto |
| **Fecha** | Diciembre 2026 |
| **Autor** | ui-design-craft |
| **Versión** | 1.0 (base para skills v2) |
| **Idioma** | Español neutro con voseo moderado |
| **Skills derivados** | 21 (ver `docs/plan-proyecto.md`) |

> Esta fuente dio origen a la **guía completa expandida** (`docs/guia-completa.md`, 20 secciones) y a la **colección de 21 skills instalables** en `skills/`.