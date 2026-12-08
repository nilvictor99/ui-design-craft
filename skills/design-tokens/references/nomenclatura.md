# Nomenclatura y migración de tokens

## Categorías base

| Categoría | Prefijo | Ejemplo | Unidad |
|---|---|---|---|
| Color | `color` | `color.text.muted` | hex / oklch |
| Espacio | `space` | `space.gap.md` | rem / px |
| Tipografía | `typography` / `font` | `typography.body.md` | rem, number |
| Radio | `radius` | `radius.control` | rem / px |
| Sombra | `shadow` | `shadow.raised` | compuesto |
| Borde | `border` | `border.default` | compuesto |
| Duración | `duration` | `duration.fast` | ms |
| Easing | `easing` | `easing.standard` | cubic-bezier |
| Breakpoint | `breakpoint` | `breakpoint.md` | px / rem |
| Z-index | `z` | `z.modal` | number |

## Escalas

### Espacio (base 4/8)

```text
space.0     0
space.1     4px
space.2     8px
space.3     12px
space.4     16px
space.5     24px
space.6     32px
space.7     48px
space.8     64px
```

### Tipografía

```text
typography.display.lg
typography.heading.lg
typography.heading.md
typography.body.lg
typography.body.md
typography.body.sm
typography.label.md
typography.caption
```

Cada rol define `fontFamily`, `fontSize`, `fontWeight`, `lineHeight` y `letterSpacing` cuando aplique.

### Color semántico

```text
color.text.default
color.text.muted
color.text.inverse
color.text.link
color.surface.default
color.surface.raised
color.surface.sunken
color.border.default
color.border.strong
color.action.primary.background
color.action.primary.background-hover
color.action.primary.text
color.feedback.success.text
color.feedback.warning.text
color.feedback.danger.text
color.focus.ring
```

## Migración paso a paso

1. **Congelá** la lista de valores actuales con un grep:

```bash
rg -o "#[0-9a-fA-F]{3,8}" src --glob '*.css' | sort | uniq -c | sort -rn
rg -o "[0-9]+px" src --glob '*.css' | sort | uniq -c | sort -rn
```

2. **Mapeá** cada valor a una primitiva y una semántica. Si un valor aparece una sola vez, no lo conviertas en token global.
3. **Creá** el archivo de tokens y los alias de tema.
4. **Reemplazá** por categoría, empezando por color y espacio.
5. **Verificá** que no queden hex en componentes, salvo casos documentados.
6. **Visual regression:** capturas de las pantallas clave en claro y oscuro.
7. **Documentá** el cambio y las deprecaciones.

## Mapeo de ejemplo

| Antes | Después |
|---|---|
| `color: #111827` | `color: var(--color-text-default)` |
| `background: #f9fafb` | `background: var(--color-surface-raised)` |
| `padding: 16px` | `padding: var(--space-4)` |
| `border-radius: 8px` | `border-radius: var(--radius-control)` |
| `box-shadow: 0 1px 2px rgba(0,0,0,.08)` | `box-shadow: var(--shadow-raised)` |
| `transition: 150ms ease` | `transition: var(--duration-fast) var(--easing-standard)` |

## Contrato de un token

Todo token documentado debería responder:

- **Nombre:** ¿describe la intención?
- **Valor:** ¿qué representa y en qué unidad?
- **Uso:** ¿dónde se aplica y dónde no?
- **Tema:** ¿cambia en oscuro o alto contraste?
- **Dueño:** ¿quién lo aprueba?
- **Estado:** estable, experimental o deprecado.

## Pruebas de calidad

- [ ] Un componente no usa primitivas directamente.
- [ ] El tema oscuro solo redefine semántica.
- [ ] No hay dos tokens semánticos con el mismo valor y usos distintos sin razón.
- [ ] Los nombres no incluyen valores.
- [ ] Los tokens tienen unidad consistente.
- [ ] La documentación cubre los roles principales.
- [ ] La migración no cambió la apariencia no intencionalmente.
- [ ] Los tokens deprecados tienen reemplazo y fecha.
