# Reglas duras verificables

Cada regla incluye cómo detectarla y cómo corregirla.

## 1. Texto multilínea alineado a la izquierda

**Detectar:** `text-align: center` en párrafos, nombres, descripciones o cualquier bloque con ancho que permita dos líneas. También `text-center` en utilidades.

**Corregir:** `text-align: left` y un ancho máximo legible. Si el bloque está centrado en la página, el contenedor puede seguir centrado; el texto no.

**Falla si:** el nombre del producto puede ocupar dos líneas y está centrado.

## 2. Centrado solo para una línea

**Detectar:** badges, botones, títulos cortos, precios aislados. Si el contenido puede envolver, no es candidato.

**Corregir:** dejarlo centrado solo cuando el texto es fijo y cabe en una línea en todos los breakpoints.

## 3. Agrupación semántica

**Detectar:** nombre y categoría separados por el mismo gap que nombre y precio; precio y cuotas con distinta separación que el resto.

**Corregir:** definir grupos y aplicar gaps internos menores que los externos.

```text
grupo 1: nombre + categoría      gap 4
grupo 2: precio + cuotas         gap 4
entre grupos                     gap 12
antes del CTA                     gap 24
```

## 4. Distancias jerárquicas

**Regla:** `gap interno < gap entre grupos < gap al CTA`.

**Falla si:** el botón está más cerca del precio que las cuotas del precio.

## 5. Precio con dos ventajas

**Detectar:** comparar tamaño, peso y contraste del precio contra el nombre y las cuotas.

**Corregir:** subir tamaño y peso, o tamaño y contraste. Nunca solo color de acento.

## 6. Letra chica fuera de la tarjeta

**Detectar:** términos, condiciones, especificaciones, envíos o descripciones de más de una línea dentro del componente.

**Corregir:** mover a la página de detalle y dejar un enlace discreto si es indispensable.

## 7. Paleta por capas

**Detectar:** fondos de tarjeta o sección saturados; acento repetido en textos, bordes, fondos y botones.

**Corregir:** base y superficies con luminosidad; acento solo en interacción y énfasis. Proporción 60-30-10.

## 8. Máximo dos tipografías

**Detectar:** contar familias en el CSS o en el design system.

**Corregir:** una familia para UI con pesos; una display solo para H1 o logo.

## 9. Sentence case en español

**Detectar:** labels, badges o subtítulos con cada palabra en mayúscula.

**Corregir:** primera letra mayúscula, resto minúscula, salvo siglas.

## 10. Tarjeta mínima

**Detectar:** contar elementos. Si hay más de: imagen, nombre, categoría, precio, cuotas, dos badges y botón, hay ruido.

**Corregir:** eliminar todo lo que no cambie la decisión de compra.

## Prueba final

1. **Ojos entrecerrados:** ¿el precio es lo primero?
2. **Escala de grises:** ¿la jerarquía sobrevive sin color?
3. **Regla del borde:** ¿todo el texto comparte el mismo borde izquierdo?
4. **Regla del grupo:** ¿se entiende qué va con qué sin leer?
5. **Regla del acento:** ¿el color fuerte aparece en menos del 10 % del área?
