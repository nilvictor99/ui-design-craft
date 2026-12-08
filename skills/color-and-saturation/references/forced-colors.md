# Forced Colors / High Contrast Mode

## Qué es

Modos de sistema que **reemplazan la paleta del autor** con colores del SO para máxima legibilidad:

| Modo | Activación | Paleta típica |
|------|------------|---------------|
| **Windows High Contrast** | `Alt + Shift + PrintScreen` | Negro/blanco, amarillo/negro, verde/negro, etc. |
| **macOS Increase Contrast** | Ajustes > Accesibilidad > Pantalla | Colores del sistema con contraste aumentado |
| **Firefox High Contrast** | `about:preferences` > Colores > Anular | Temas del SO |
| **prefers-contrast: more** | Media query CSS | Usuario pidió más contraste |

En estos modos: **fondos, bordes, texto, links, botones = colores del sistema**. Tus `background: var(--accent)` se ignoran.

## Detección CSS

```css
/* Forced colors activo (Windows HC, Firefox HC) */
@media (forced-colors: active) {
  /* Tus colores se ignoran; usa colores del sistema */
}

/* Usuario prefiere más contraste (macOS, Firefox, futuro Chrome) */
@media (prefers-contrast: more) {
  /* Aumenta contraste pero TÚ controlas colores */
}

/* Usuario prefiere menos contraste (raro) */
@media (prefers-contrast: less) {
  /* Reduce contraste si es seguro */
}
```

## Colores del sistema (CSS System Colors)

```css
@media (forced-colors: active) {
  :root {
    /* Mapea tus tokens semánticos a colores del sistema */
    --color-page: Canvas;
    --color-surface: Canvas;
    --color-surface-alt: Canvas;
    --color-border: CanvasText;
    --color-text: CanvasText;
    --color-text-muted: GrayText;
    --color-accent: Highlight;           /* Fondo de selección/enfoque */
    --color-accent-contrast: HighlightText; /* Texto sobre acento */
    --color-focus: Highlight;            /* Anillo de foco */
    --color-error: #ff0000;              /* Rojo: NO hay system color para error */
    --color-success: #008000;            /* Verde: NO hay system color para success */
  }
}

/* Lista completa de system colors (CSS Color 4):
Canvas, CanvasText, LinkText, VisitedText, ActiveText,
ButtonFace, ButtonText, ButtonBorder,
Field, FieldText, Highlight, HighlightText,
SelectedItem, SelectedItemText,
Mark, MarkText,
GrayText, AccentColor (nuevo)
*/
```

## Qué SÍ se respeta en forced-colors

| Propiedad | Comportamiento |
|-----------|----------------|
| `color` / `background-color` | **Ignoradas** (salvo `currentColor`) |
| `border-color` | **Ignorada** |
| `outline-color` | **Ignorada** |
| `box-shadow` | **Ignorada** |
| `currentColor` | **Respetada** = color de texto del sistema |
| `forced-color-adjust: none` | **Opt-out** por elemento (ver abajo) |
| `border` / `outline` (grosor/estilo) | **Respetados** (solo color se fuerza) |
| `svg` `fill`/`stroke` con `currentColor` | **Respetados** |
| `accent-color` (form controls) | **Respetado** en algunos navegadores |

## Patrones seguros

### 1. Bordes visibles sin color hardcodeado
```css
.card {
  border: 1px solid currentColor;  /* Se adapta: negro en HC light, blanco en HC dark */
  /* O: */
  border: 1px solid CanvasText;    /* Explícito: color de texto del sistema */
}

.input {
  border: 2px solid currentColor;
  /* En HC: borde visible automático */
}
```

### 2. Foco visible garantizado
```css
*:focus-visible {
  outline: 2px solid CanvasText;   /* Siempre visible en HC */
  outline-offset: 2px;
  /* No uses box-shadow: se ignora en forced-colors */
}
```

### 3. SVG/iconos que cambian con el tema
```css
.icon {
  fill: currentColor;  /* Hereda color de texto del sistema */
  width: 1em;
  height: 1em;
}

/* Botón con icono */
.btn .icon {
  fill: currentColor;  /* En HC: mismo color que texto del botón */
}
```

### 4. Estados de formulario accesibles
```css
.input:invalid {
  /* NO uses border-color: red (se ignora en HC) */
  border: 2px solid currentColor;  /* Borde más grueso = señal visual */
  /* O usa outline adicional */
  outline: 2px solid CanvasText;
}

.input:invalid + .error-message {
  color: CanvasText;  /* Texto de error visible */
  /* No uses color: var(--danger) */
}
```

### 5. `forced-color-adjust: none` — usar con extrema precaución

```css
/* SOLO para elementos que DEBEN mantener significado por color:
   - Indicadores de estado críticos (semáforo, gráfico)
   - Mapa de calor, visualización de datos
   - Brand logo (si el color ES la marca) */

.status-light {
  forced-color-adjust: none;  /* Opt-out */
  /* Debes proveer TODOS los colores manualmente para HC */
  background: var(--status-green);
}

@media (forced-colors: active) {
  .status-light {
    /* Tú eres responsable de contraste en HC */
    background: #00ff00;  /* Verde brillante sobre Canvas */
    border: 2px solid CanvasText;
  }
}
```

> **Regla**: Si usas `forced-color-adjust: none`, **debes** testar en Windows High Contrast y proveer alternativas para cada tema HC.

## Checklist de compatibilidad

- [ ] Todos los bordes usan `currentColor` o `CanvasText` (no hex/var)
- [ ] Foco visible usa `outline` con `CanvasText`/`Highlight` (no `box-shadow`)
- [ ] Iconos SVG usan `fill: currentColor` / `stroke: currentColor`
- [ ] Errores de formulario: borde grueso + texto, no solo color rojo
- [ ] Estados (loading, success, error) tienen indicador no-color (icono, texto, patrón)
- [ ] Gráficos/visualizaciones: probar en HC o usar `forced-color-adjust: none` con CSS HC dedicado
- [ ] Testar en: Windows High Contrast (temas: High Contrast Black, White, 1, 2), macOS Increase Contrast, Firefox High Contrast

## Integración con prefers-contrast

```css
/* Base: contraste AA */
:root {
  --text-on-surface: oklch(0.15 0.01 260);
  --border-subtle: oklch(0.75 0.01 260);
}

/* Usuario quiere MÁS contraste */
@media (prefers-contrast: more) {
  :root {
    --text-on-surface: oklch(0.05 0 0);      /* Negro puro */
    --border-subtle: oklch(0.4 0.01 260);    /* Borde más oscuro */
  }
}

/* Forced colors: delega al sistema */
@media (forced-colors: active) {
  :root {
    --text-on-surface: CanvasText;
    --border-subtle: CanvasText;
  }
}
```

## Diferencia clave

| | `prefers-contrast: more` | `forced-colors: active` |
|--|--------------------------|-------------------------|
| **Control** | Tú (aumentás contraste) | Sistema (impone paleta) |
| **Tus variables** | Funcionan | Se ignoran |
| **Uso** | Mejora progresiva | Compatibilidad obligatoria |
| **Test** | Fácil (DevTools emulation) | Requiere Windows real o VM |

## Referencias

- [CSS Color 4: System Colors](https://www.w3.org/TR/css-color-4/#css-system-colors)
- [MDN: forced-colors](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/forced-colors)
- [MDN: prefers-contrast](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-contrast)
- [WCAG 2.2: 1.4.11 Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)
- [Adrian Roselli: Forced Colors](https://adrianroselli.com/2021/09/forced-colors-explained.html)