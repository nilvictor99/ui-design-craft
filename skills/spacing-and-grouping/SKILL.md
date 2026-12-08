---
name: spacing-and-grouping
description: >-
  Fix spacing consistency and visual grouping in UI. Use when a layout looks
  cluttered or scattered, related elements are not close together, margins are
  arbitrary, or product card groups need internal and external distance rules.
  Spanish triggers: espaciado, separación, agrupación, proximidad, padding,
  margen, ritmo vertical, se ve desordenado.
metadata:
  author: ui-design-craft
  version: "2.0.0"
  language: es
---

# Spacing and Grouping

La distancia comunica pertenencia. Si dos cosas se leen juntas, deben estar más cerca entre sí que de cualquier otra cosa.

## Cuándo usarlo

- La interfaz se ve "sucia" y no se sabe por qué.
- Hay márgenes y paddings arbitrarios.
- Los grupos de información no se distinguen.
- El botón compite con el precio.
- Hay que definir una escala para un componente o un listado.

## Regla base

Elegí una unidad: **4, 6 u 8 px**. Todos los márgenes, paddings y gaps deben ser múltiplos. Una escala típica con base 8:

| Token | Valor | Uso |
|---|---|---|
| `space-0.5` | 4 px | Gap interno mínimo |
| `space-1` | 8 px | Gap interno estándar |
| `space-1.5` | 12 px | Separación entre datos |
| `space-2` | 16 px | Padding de tarjeta / gap entre grupos |
| `space-3` | 24 px | Separación al CTA |
| `space-4` | 32 px | Separación entre secciones |
| `space-6` | 48 px | Bloques mayores |

## Jerarquía de distancias

```text
dentro del grupo        <  entre grupos        <  antes del CTA
       4-8 px                12-16 px               24-32 px
```

Esta desigualdad es la que hace que el ojo entienda la estructura sin leer.

## Grupos en una tarjeta

| Grupo | Elementos | Gap interno |
|---|---|---|
| Identidad | Nombre + categoría | 4 px |
| Precio | Precio + cuotas | 4 px |
| Acción | Botón | 24 px desde el grupo de precio |

## Antipatrones

- **Aire dentro del grupo:** nombre y categoría separados como si fueran bloques distintos.
- **Precio lejos de las cuotas:** obliga a reconstruir la relación.
- **Botón pegado al precio:** compite y se confunde con la información.
- **Valores mágicos:** `13px`, `17px`, `21px` que no pertenecen a ninguna escala.
- **Padding asimétrico sin razón:** 20 px arriba y 14 px abajo.
- **Gap uniforme para todo:** si todo está a la misma distancia, no hay grupos.

## Flujo

1. **Elegí la unidad** (8 px por defecto) y documentala.
2. **Redondeá** todos los valores existentes a la escala.
3. **Definí grupos** semánticos antes de tocar píxeles.
4. **Asigná gaps internos** chicos y gaps externos mayores.
5. **Aumentá la distancia al CTA** para aislarlo.
6. **Verificá** con la prueba de proximidad: tapá los títulos y adiviná qué va con qué.

## Prueba de proximidad

Mirá la interfaz a un metro de distancia. Si no podés agrupar mentalmente los elementos sin leer, las distancias no están haciendo su trabajo.

## Espaciado fluido y responsive

- Definí la escala en `rem` para que respete el zoom y el tamaño de texto del sistema.
- Usá `gap` en flex/grid antes que márgenes individuales; evita colapsos y valores duplicados.
- Para secciones, `padding-block: clamp(2rem, 5vw, 5rem)` da ritmo sin media queries.
- No reduzcas el espacio entre grupos para “que entre” en móvil: reorganizá el contenido.
- El espacio táctil alrededor de un control también cuenta: 24 px mínimo entre objetivos.
- En dark mode, el espaciado no cambia; la separación se refuerza con bordes o superficies.

## Referencias

- [Escala y ejemplos de grupos](references/escala-y-grupos.md)
- [Fuentes y estándares](references/fuentes.md)
