# Prompts de ejemplo

## Enrutamiento

```text
Usá design-craft para revisar esta pantalla de catálogo. Decime qué skill aplica,
cuál es la causa raíz y hacé el fix mínimo.
```

## Tarjeta de producto

```text
Usá product-card-design para rediseñar esta tarjeta. Conservá la marca, pero:
- dejá solo imagen, nombre (máx. 2 líneas), categoría, precio, cuotas y CTA;
- agrupá nombre + categoría y precio + cuotas;
- hacé que el precio domine con tamaño + peso;
- aislá el CTA con 24 px.
Devolvé el diff y la verificación.
```

## Alineación

```text
Usá alignment-and-centering. Encontrá todo el texto multilínea centrado en
src/components y corregilo a la izquierda. Revisá también el eje precio/CTA y
las colmenas de datos cortos. Mostrá archivo:línea.
```

## Espaciado

```text
Usá spacing-and-grouping con una unidad base de 8 px. Normalizá todos los
márgenes y paddings del listado, definí los grupos y verificá que
gap interno < gap entre grupos < gap al CTA.
```

## Jerarquía

```text
Usá visual-hierarchy. El precio no se ve. Decime si el problema es tamaño, peso
o contraste, aplicá la regla de dos ventajas y verificá con la prueba de grises.
```

## Color

```text
Usá color-and-saturation. Auditá esta paleta: asigná cada color a base,
superficie o acento, estimá el área y bajá la saturación de todo lo que no sea
interacción. Dejá un solo acento.
```

## Tipografía

```text
Usá typography-spanish. Reducí a una familia, definí roles por peso y tamaño,
pasá labels y botones a sentence case y revisá que los precios usen
tabular-nums.
```

## Auditoría completa

```text
Usá design-critique para auditar esta pantalla. Aplicá la rúbrica de 14 puntos,
ordená por severidad, citá archivo:línea y dame un fix concreto por hallazgo.
No reescribas la app.
```

## Posicionamiento

```text
Usá design-positioning. La marca quiere verse artesanal y confiable, pero la UI
se ve barata. Definí tres adjetivos, traducilos a tokens, elegí un solo momento
fuerte y proponé un antes/después medible.
```

## Flujo completo

```text
1. design-critique: línea base y puntaje.
2. product-card-design: contenido y anatomía.
3. alignment-and-centering: ejes.
4. spacing-and-grouping: grupos y escala.
5. visual-hierarchy: precio y CTA.
6. color-and-saturation + typography-spanish: piel.
7. design-critique: reauditoría y delta.
```
