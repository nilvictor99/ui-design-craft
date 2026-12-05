---
name: color-and-saturation
description: >-
  Build or audit UI color palettes with saturation layers. Use when the palette
  feels too loud or too flat, card or section backgrounds use saturated colors,
  the accent is everywhere, or surfaces need contrast without saturation.
  Spanish triggers: color, paleta, saturación, fondo, contraste, acento,
  superficies, 60-30-10.
metadata:
  author: ui-design-craft
  version: "1.0.0"
  language: es
---

# Color and Saturation

El problema de una paleta de UI casi nunca es el tono: es la **saturación**. Una base desaturada y un acento escaso hacen más que diez colores bien elegidos.

## Cuándo usarlo

- La interfaz "grita".
- Todos los colores tienen la misma intensidad.
- Hay fondos de tarjeta o sección saturados.
- El acento aparece en botones, textos, bordes y fondos a la vez.
- La paleta se ve plana y sin puntos de atención.
- Hay que definir tokens de color para un componente.

## Dos capas

| Capa | Saturación | Área | Uso |
|---|---|---|---|
| Base | Muy baja o nula | ~60 % | Fondo de página |
| Superficie | Baja | ~30 % | Tarjetas, bordes, contenedores |
| Acento | Media o alta | ~10 % | Botones primarios, enlaces, estados, énfasis |

El contraste de superficies se logra con **luminosidad**, no con saturación. Un gris muy claro sobre blanco, o un blanco roto sobre un gris apenas más oscuro.

## Proporción 60-30-10

No es una ley exacta; es una heurística de área:

- **60 %** base.
- **30 %** superficies secundarias.
- **10 %** acento.

Si el acento ocupa más, deja de señalar importancia. Si el acento aparece en todas partes, no hay acento.

## Reglas

- **Fondo de tarjeta:** luminosidad, no saturación.
- **Acento:** solo interacción o énfasis. Nunca decoración de superficies.
- **Precio:** color de máximo contraste, no color de acento.
- **Estados:** el color de estado (oferta, error, éxito) es semántico y también escaso.
- **Un solo acento principal.** Un segundo color de acento debe tener un rol distinto y no competir.

## Antipatrones

- Fondo de tarjeta en azul, violeta o naranja saturado.
- Botón primario del mismo color que el fondo de la sección.
- Badges de tres colores distintos en la misma tarjeta.
- Texto secundario con color de acento.
- Gradientes saturados como decoración de fondo.
- Blanco puro sobre blanco puro con bordes inexistentes.

## Flujo

1. **Inventariá** los colores y asigná cada uno a una capa.
2. **Medí el área** aproximada de cada capa.
3. **Bajá la saturación** de base y superficies.
4. **Elegí un acento** y limitá su uso.
5. **Verificá contraste** de texto (extensión accesible).
6. **Probá en grises:** la estructura debe sostenerse.

## Accesibilidad (extensión)

- Texto normal: contraste ≥ 4.5:1.
- Texto grande (≥ 24 px o ≥ 19 px bold): ≥ 3:1.
- No uses color como único portador de información: sumá texto o ícono.
- El foco visible debe tener contraste suficiente con el fondo.

## Referencias

- [Paleta y recetas](references/paleta.md)
