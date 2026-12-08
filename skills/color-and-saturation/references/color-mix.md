# color-mix(): mezclas declarativas en CSS

## Sintaxis

```css
color-mix(in <color-space>, <color> <percentage>, <color> <percentage>)
```

- **color-space**: `srgb`, `srgb-linear`, `display-p3`, `oklch`, `oklab`, `lch`, `lab`, `hsl`, `hwb`
- **percentage**: por defecto 50% si se omite; si solo uno tiene %, el otro es 100% - %

## Por qué usar color-mix en lugar de variables opacas

| Enfoque | Problema |
|---------|----------|
| `--color-hover: #0d6b64` (hex fijo) | No responde a cambios de tema; hay que redefinir en dark mode |
| `opacity: 0.8` sobre fondo | Cambia percepción según fondo; no es mezcla de color real |
| `color-mix(in oklch, var(--accent) 80%, white)` | **Se adapta**: si --accent cambia, el hover cambia coherente |

## Casos de uso UI

### 1. Estados de botón (hover, active, focus)
```css
:root {
  --accent: oklch(0.55 0.18 160);
  --accent-contrast: oklch(0.98 0.01 160);
}

.btn {
  background: var(--accent);
  color: var(--accent-contrast);
}

/* Hover: 15% hacia blanco en OKLCH = más claro, misma saturación percibida */
.btn:hover {
  background: color-mix(in oklch, var(--accent) 85%, white);
}

/* Active: 15% hacia negro */
.btn:active {
  background: color-mix(in oklch, var(--accent) 85%, black);
}

/* Focus ring: 40% acento + 60% transparente (solo el anillo) */
.btn:focus-visible {
  outline: 2px solid color-mix(in oklch, var(--accent) 60%, transparent);
}
```

### 2. Fondos de acento suaves (badges, tags, alertas)
```css
:root {
  --success: oklch(0.55 0.15 145);
  --warning: oklch(0.70 0.18 85);
  --danger: oklch(0.55 0.22 25);
}

/* 12% del color + 88% superficie = fondo suave legible */
.badge--success { background: color-mix(in oklch, var(--success) 12%, var(--surface)); color: var(--success); }
.badge--warning { background: color-mix(in oklch, var(--warning) 12%, var(--surface)); color: color-mix(in oklch, var(--warning) 60%, black); }
.badge--danger  { background: color-mix(in oklch, var(--danger) 12%, var(--surface)); color: var(--danger); }
```

### 3. Bordes coherentes
```css
.card {
  border: 1px solid color-mix(in oklch, var(--text) 15%, transparent);
  /* En dark mode: --text es claro → borde sutil visible */
  /* En light mode: --text es oscuro → borde sutil visible */
}
```

### 4. Focus ring que funciona en ambos temas
```css
:root {
  --focus-ring: color-mix(in oklch, var(--accent) 50%, var(--surface));
}

*:focus-visible {
  outline: 2px solid var(--focus-ring);
  outline-offset: 2px;
}
```

### 5. Desactivado (disabled) sin magic numbers
```css
.btn:disabled {
  background: color-mix(in oklch, var(--accent) 30%, var(--surface));
  color: color-mix(in oklch, var(--accent-contrast) 40%, var(--surface));
  /* 30% acento + 70% superficie = "lavado" pero coherente */
}
```

## Espacio de mezcla recomendado: **OKLCH**

| Espacio | Cuándo usarlo |
|---------|---------------|
| `oklch` | **Por defecto**. Mezcla perceptual uniforme. Hover/active suaves. |
| `oklab` | Similar a OKLCH, a veces mejor para gradientes. |
| `srgb` | Solo para compatibilidad legacy o mezcla con imágenes sRGB. |
| `display-p3` | Cuando mezclás colores P3 y querés preservar gamut amplio. |

**Evita**: `hsl`, `hwb` — mezcla no perceptual (cambio de matiz inesperado en azul→rojo).

## Patrones de porcentaje útiles

| Efecto | Porcentaje | Uso típico |
|--------|------------|------------|
| Muy suave (fondo badge) | 8-15% | `color-mix(in oklch, var(--color) 12%, var(--surface))` |
| Suave (hover superficie) | 15-25% | `color-mix(in oklch, var(--accent) 20%, var(--surface))` |
| Medio (hover botón) | 70-85% | `color-mix(in oklch, var(--accent) 80%, white)` |
| Fuerte (focus ring) | 40-60% | `color-mix(in oklch, var(--accent) 50%, transparent)` |
| Desactivado | 25-40% | `color-mix(in oklch, var(--accent) 30%, var(--surface))` |

## Integración con design tokens (DTCG)

```json
{
  "color.accent.hover": {
    "$value": "color-mix(in oklch, {color.accent} 85%, white)",
    "$type": "color",
    "$description": "Hover state for primary accent button"
  },
  "color.accent.active": {
    "$value": "color-mix(in oklch, {color.accent} 85%, black)",
    "$type": "color"
  },
  "color.accent.focusRing": {
    "$value": "color-mix(in oklch, {color.accent} 50%, transparent)",
    "$type": "color"
  },
  "color.success.subtleBg": {
    "$value": "color-mix(in oklch, {color.success} 12%, {color.surface})",
    "$type": "color"
  }
}
```

> **Nota**: DTCG 2025.10 no especifica `color-mix` como tipo nativo. Guardalo como string `$type: "color"` y resolvelo en build (PostCSS, Style Dictionary, Token Studio).

## Soporte navegador (2026)

| Navegador | Versión |
|-----------|---------|
| Chrome | 111+ |
| Firefox | 113+ |
| Safari | 16.2+ |
| Edge | 111+ |

**Baseline Widely Available**. Sin polyfill necesario.

## Checklist de adopción

- [ ] Reemplazar hex fijos de hover/active/focus con `color-mix(in oklch, ...)`
- [ ] Definir porcentajes estándar en `paleta.md` (hover: 85%, focus: 50%, subtle: 12%)
- [ ] Verificar que dark mode hereda automáticamente (no redefinir estados)
- [ ] Documentar en `fuentes.md` la decisión de espacio de mezcla (OKLCH)