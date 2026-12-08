---
name: design-tokens
description: >-
  Create, name, and govern design tokens for consistent UI and theming. Use when
  colors, spacing, type, radii, or shadows are hardcoded; when light and dark
  themes drift; when a design system needs semantic layers; or when migrating
  values to CSS custom properties or the DTCG format. Spanish triggers: tokens,
  variables, design system, tema, CSS custom properties, nomenclatura,
  consistencia, primitivos, semánticos.
metadata:
  author: ui-design-craft
  version: "2.0.0"
  language: es
---

# Design Tokens

Un token no es una variable con nombre bonito: es una **decisión de diseño con un contrato**. Si el nombre describe la apariencia y no la intención, el sistema se rompe en el primer rediseño.

## Cuándo usarlo

- Hay hex, px y fuentes repetidos por todo el código.
- El modo oscuro se implementa duplicando estilos.
- Cada componente inventa su propio gris o radio.
- Hay que migrar a CSS custom properties.
- Se necesita documentar o versionar un design system.
- Se quiere interoperar con herramientas de diseño mediante DTCG.

## Tres capas

| Capa | Ejemplo | Función |
|---|---|---|
| **Primitiva** | `color.blue.600`, `space.400` | Valores crudos de la marca; no se usan en componentes |
| **Semántica** | `color.text.default`, `color.surface.raised`, `space.gap.md` | Intención; es la API que consumen los componentes |
| **De componente** | `card.padding`, `button.primary.background` | Excepción documentada; solo si la semántica no alcanza |

Regla: un componente consume **semántica** o **componente**, nunca primitivas. Así el tema cambia sin tocar el componente.

## Nomenclatura

Formato recomendado:

```text
<categoría>.<concepto>.<variante>.<estado>
```

Ejemplos:

```text
color.text.default
color.text.muted
color.action.primary.background
space.gap.md
radius.control
typography.body.md
shadow.raised
duration.fast
```

Reglas:

- Inglés, minúsculas, puntos en DTCG y guiones en CSS (`--color-text-default`).
- El nombre dice **para qué**, no **cómo se ve**.
- No incluyas el valor en el nombre (`blue-500` como semántico es una trampa).
- Un token por decisión reutilizable, no uno por componente.
- Documentá unidad, rango y uso.

## Formato DTCG

El Design Tokens Community Group publicó el Format Module 2025.10. Los tokens usan `$value`, `$type`, `$description` y alias con llaves.

```json
{
  "color": {
    "text": {
      "default": {
        "$type": "color",
        "$value": "{color.neutral.900}",
        "$description": "Texto principal sobre superficies claras"
      }
    },
    "surface": {
      "raised": {
        "$type": "color",
        "$value": "{color.neutral.50}",
        "$description": "Tarjetas y contenedores"
      }
    }
  },
  "space": {
    "md": { "$type": "dimension", "$value": "16px" }
  }
}
```

Tipos habituales: `color`, `dimension`, `fontFamily`, `fontWeight`, `duration`, `cubicBezier`, `number`, `strokeStyle`, `border`, `transition`, `shadow`, `gradient`, `typography`.

## Implementación CSS

```css
:root {
  --color-text-default: #0f172a;
  --color-surface-default: #ffffff;
  --space-gap-md: 1rem;
}

[data-theme="dark"] {
  --color-text-default: #e5e7eb;
  --color-surface-default: #0b1120;
}
```

Los componentes usan `var(--color-text-default)`, no el hex. El tema oscuro solo redefine semántica.

## Flujo

1. **Inventariá** valores repetidos en CSS, Figma y componentes.
2. **Definí primitivas** solo para valores reutilizados y **semántica** por intención.
3. **Mapeá componentes** y migrá de a un grupo, con búsqueda y reemplazo verificable.
4. **Documentá** nombre, valor, uso y dueño; versioná con SemVer.
5. **Auditá** hex y px crudos: las excepciones deben ser deliberadas.

## Gobernanza

- **Dueño:** una persona o equipo aprueba tokens nuevos.
- **Cambio:** agregar es minor; renombrar es major; corregir valor es patch.
- **Deprecación:** mantener alias un ciclo y documentar el reemplazo.

## Antipatrones

- `--blue: #1a56db` usado como texto, fondo y borde a la vez.
- Tokens que describen el valor (`--font-size-16`) en lugar del rol.
- Duplicar toda la paleta para dark mode en vez de redefinir semántica.
- Un token por componente (`--card-1-padding`, `--card-2-padding`).

## Contrato de salida

- **Inventario:** valores y duplicados encontrados.
- **Propuesta:** árbol de tokens con capas y nombres.
- **Migración:** reemplazos por archivo y orden.
- **Temas:** claro/oscuro y contraste.
- **Validación:** búsqueda de crudos restantes y build.

## Referencias
- [Nomenclatura y migración](references/nomenclatura.md)
- [Tokens de ejemplo](references/tokens-ejemplo.json)
- [CSS Cascade Layers](references/cascade-layers.md)
- [CSS Nesting (nativo)](references/css-nesting.md)
- [Fuentes y estándares](references/fuentes.md)
