---
name: visual-hierarchy
description: >-
  Build or fix visual hierarchy in product UI. Use when everything has the same
  weight, the price does not stand out, badges and fine print compete, or the
  reading order is unclear. Spanish triggers: jerarquía visual, protagonismo,
  precio, peso tipográfico, contraste, orden de lectura, nada destaca.
metadata:
  author: ui-design-craft
  version: "2.0.0"
  language: es
---

# Visual Hierarchy

Si todo pesa lo mismo, nada importa. La jerarquía se construye con tres herramientas y se verifica con dos pruebas.

## Cuándo usarlo

- El precio no es lo primero que se ve.
- El nombre, los badges y la letra chica compiten.
- La pantalla se siente plana.
- Hay que definir niveles para un componente o una sección.
- El CTA se pierde entre el contenido.

## Las tres herramientas

1. **Tamaño:** diferencia clara, no tímida.
2. **Peso:** regular, medium, semibold, bold.
3. **Contraste de color:** máximo para el elemento primario; secundario para el resto.

**Regla de dos ventajas:** el elemento más importante debe tener al menos dos de las tres sobre el resto. Tamaño + peso es lo más robusto; tamaño + contraste funciona; solo color de acento no alcanza.

## Niveles

| Nivel | Elemento | Tamaño relativo | Peso | Color |
|---|---|---|---|---|
| 1 | Precio (o CTA si la acción es lo principal) | 1.5-2× el nombre | 700 | Texto principal |
| 2 | Nombre | Base | 500 | Texto principal |
| 3 | Cuotas, categoría | 0.75× | 400 | Texto secundario |
| 4 | Letra chica | Fuera de la tarjeta | — | — |

## Aplicación en tarjeta

- **Precio:** 24-28 px, 700, máximo contraste, `tabular-nums`.
- **Nombre:** 16 px, 500, dos líneas máximo.
- **Cuotas:** 12-13 px, 400, gris secundario. Nunca acento.
- **Badges:** máximo dos; uno de estado y uno de descuento. No compiten con el precio.
- **CTA:** único elemento con acento saturado. Se aísla con espacio, no con tamaño desmedido.

## Qué no compite

- Descripciones largas.
- Especificaciones.
- Términos y condiciones.
- Múltiples badges.
- Sellos de "envío gratis", "garantía", "cuotas" todos a la vez.

## Pruebas

**1. Ojos entrecerrados.** Mirá la pantalla desenfocada. Lo primero que aparece debe ser el precio (o el CTA, si es la acción principal).

**2. Escala de grises.** Quitá el color. La jerarquía debe sobrevivir. Si solo el acento la sostiene, está frágil.

**3. Desenfoque.** A 3-4 metros o con un blur suave, contá cuántos niveles distinguís. Deberían ser tres, no seis.

**4. Inventario de pesos.** Si hay más de cuatro tamaños y cuatro pesos en un componente, hay ruido.

## Flujo

1. **Definí el dato primario:** precio, disponibilidad o CTA.
2. **Asigná tres niveles** y descartá el resto.
3. **Elegí dos ventajas** para el nivel 1.
4. **Bajá** los secundarios a gris y tamaño menor.
5. **Eliminá** cualquier elemento que no cambie la decisión.
6. **Verificá** con las cuatro pruebas.

## Jerarquía y accesibilidad

- La jerarquía no puede depender solo del color: sumá tamaño, peso, posición o texto.
- El elemento protagonista debe cumplir contraste AA; si es un precio, no lo pongas en gris claro.
- El foco visible también es jerarquía: si se pierde, el usuario de teclado no sabe dónde está.
- No uses `font-size` menor a 16 px en body ni textos secundarios por debajo de 12-13 px.
- En modo oscuro, revisá la jerarquía otra vez: el contraste cambia.
- El orden visual debe coincidir con el orden del DOM.

## Referencias

- [Niveles y ejemplos CSS](references/niveles.md)
- [Fuentes y estándares](references/fuentes.md)
