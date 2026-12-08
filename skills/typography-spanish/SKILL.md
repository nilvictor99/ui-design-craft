---
name: typography-spanish
description: >-
  Choose and apply typography for Spanish-language UI. Use when there are too
  many font families, unclear type roles, Title Case in Spanish, inconsistent
  weights, or product card names and prices need a type scale. Spanish
  triggers: tipografía, fuentes, familias, pesos, mayúsculas, sentence case,
  Title Case, escala tipográfica.
metadata:
  author: ui-design-craft
  version: "2.0.0"
  language: es
---

# Typography for Spanish UI

Una familia bien usada supera a dos compitiendo. La jerarquía se construye con peso y tamaño, no acumulando fuentes.

## Cuándo usarlo

- Hay tres o más familias tipográficas.
- No está claro qué fuente va en títulos, body, precios o botones.
- Hay labels en Title Case o mayúsculas sostenidas.
- El texto en español se lee pesado o lento.
- Hay que definir una escala para un componente.

## Regla de familias

- **Una familia principal** para toda la UI: nombres, precios, botones, labels, descripciones, navegación.
- **Una segunda familia opcional** solo para display: H1 de página o logo. Nunca en tarjetas, precios ni botones.
- **Máximo dos.** Cada familia adicional agrega ruido y readaptación visual.

## Jerarquía dentro de una familia

| Rol | Peso | Tamaño relativo |
|---|---|---|
| Precio | 700 | 1.5-2× body |
| Título de sección | 600-700 | 1.5-2× body |
| Nombre de producto | 500 | 1× body |
| Body | 400 | 1× body |
| Metadatos (cuotas, categoría) | 400 | 0.75× body |
| Botón | 500-600 | 0.875× body |

## Sentence case en español

En español, las mayúsculas sostenidas solo van en la primera letra de una frase o en siglas.

| Mal | Bien |
|---|---|
| `AÑADIR AL CARRITO` | `Añadir al carrito` |
| `OFERTA DEL MES` | `Oferta del mes` |
| `Jabón Artesanal De Lavanda` | `Jabón artesanal de lavanda` |
| `NUEVO PRODUCTO` | `Nuevo producto` |
| `IVA INCLUIDO` | `IVA incluido` |

**Excepciones:** siglas (`IVA`, `SKU`, `USD`), nombres propios (`Doña Tere`) y marcas. Días, meses e idiomas van en minúscula: `lunes`, `enero`, `español`.

**Por qué:** el Title Case del inglés hace que los textos en español se lean más lento y se vean más pesados. No es una preferencia estética: es una diferencia de idioma.

## Detalles que hacen la diferencia

- **Números tabulares:** `font-variant-numeric: tabular-nums` en precios y cuotas para que no salten entre tarjetas.
- **Altura de línea:** 1.3-1.5 en body; 1.1-1.2 en precios y títulos grandes.
- **Longitud de línea:** 45-75 caracteres en body; menos en móvil.
- **Truncado:** dos líneas máximo en nombres de tarjeta, con altura reservada.
- **Alineación:** izquierda por defecto; centrado solo en una línea.
- **Cursivas:** no abuses; en español se usan para títulos de obras y extranjerismos, no para énfasis genérico.

## Flujo

1. **Contá las familias.** Si hay más de dos, eliminá.
2. **Asigná roles.** Una familia para UI; display solo si es imprescindible.
3. **Definí la escala** con 4-5 tamaños.
4. **Aplicá sentence case** a labels, badges, botones y subtítulos.
5. **Ajustá pesos** para crear jerarquía sin cambiar de fuente.
6. **Verificá** en móvil, con nombres largos y precios de distintos dígitos.

## Tipografía fluida y performance

- Escala con `clamp()`: `font-size: clamp(1rem, 0.9rem + 0.5vw, 1.25rem)`. Nunca por debajo de 16 px en body.
- Usá `rem` para tamaños y espaciados; el zoom del navegador debe funcionar.
- `text-wrap: balance` para titulares cortos y `text-wrap: pretty` para párrafos, con fallback natural.
- `font-display: swap` evita texto invisible; reservá métricas para reducir CLS.
- Precargá solo la fuente crítica; no descargues 8 pesos si usás 3.
- Preferí fuentes variables cuando necesites varios pesos.
- Probá con nombres largos, mayúsculas, acentos, ñ, ¿¡ y precios de 4-6 dígitos.
- No uses `letter-spacing` negativo en textos pequeños ni `text-align: justify`.

## Referencias

- [Escala tipográfica y ejemplos](references/escala-tipografica.md)
- [text-wrap: balance / pretty / stable](references/modern-text-wrap.md)
- [Fuentes y estándares](references/fuentes.md)
