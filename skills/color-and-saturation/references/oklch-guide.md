# OKLCH: espacio perceptual para paletas UI

## Por qué OKLCH y no HSL/HSV/hex

| Problema con HSL | Solución OKLCH |
|------------------|----------------|
| Luminosidad no perceptual: `hsl(0 100% 50%)` y `hsl(240 100% 50%)` tienen "50% lightness" pero el azul se ve mucho más oscuro | L = luminosidad perceptual real (0-1 o 0-100%). L 50% se ve igual de claro en cualquier matiz |
| Saturación no uniforme: 100% en amarillo vs 100% en azul | C = croma perceptual. Mismo C = misma "intensidad de color" percibida |
| Hue discontinuo en límites (0/360) | H = ángulo continuo 0-360°, interpolación suave |
| No hay gamut amplio (P3, Rec2020) | Soporta gamut completo; valores fuera de sRGB se mapean con `color-gamut` |

## Sintaxis

```css
/* OKLCH moderno (CSS Color 4) */
color: oklch(0.65 0.15 160);        /* L C H */
color: oklch(65% 0.15 160);         /* L en % */
color: oklch(0.65 0.15 160 / 0.8);  /* con alpha */

/* Funciones de ajuste (CSS Color 5) */
oklch(from var(--brand) l c h)              /* identidad */
oklch(from var(--brand) l calc(c * 1.2) h)  /* +20% croma */
oklch(from var(--brand) calc(l + 0.1) c h)  /* +10% luminosidad */
oklch(from var(--brand) l c calc(h + 30))   /* rotar hue 30° */
```

## Ventajas prácticas para UI

### 1. Escalas de color consistentes
```css
:root {
  /* Un solo hue, croma fijo, solo varía L */
  --brand-50:  oklch(0.95 0.08 160);
  --brand-100: oklch(0.90 0.08 160);
  --brand-200: oklch(0.80 0.08 160);
  --brand-400: oklch(0.65 0.08 160);
  --brand-600: oklch(0.50 0.08 160);  /* texto sobre blanco */
  --brand-800: oklch(0.35 0.08 160);  /* texto sobre surface */
  --brand-950: oklch(0.20 0.08 160);
}
```
Todos tienen **idéntica saturación percibida**. En HSL tendrías que ajustar S manualmente en cada paso.

### 2. Acento accesible por construcción
```css
:root {
  --accent: oklch(0.60 0.18 260);  /* azul vibrante */
  /* Texto sobre acento: L >= 0.90 garantiza contraste */
  --on-accent: oklch(0.98 0.01 260);
  /* Fondo suave del acento: L alto, C bajo */
  --accent-bg: oklch(0.95 0.03 260);
}
```

### 3. Dark mode sin duplicar paleta
```css
:root {
  --brand-h: 160;
  --brand-c: 0.12;
  --brand-l-light: 0.55;
  --brand-l-dark: 0.65;  /* más claro en fondo oscuro */
  
  --brand: oklch(var(--brand-l-light) var(--brand-c) var(--brand-h));
}

@media (prefers-color-scheme: dark) {
  :root {
    --brand: oklch(var(--brand-l-dark) var(--brand-c) var(--brand-h));
  }
}
```
Solo cambia L; H y C se mantienen = **misma identidad de marca**.

## Conversión rápida

```bash
# DevTools: inspeccionar color → shift+click en el swatch → cambia a oklch
# O en consola:
getComputedStyle(el).color  # devuelve rgb() → click en swatch → oklch()
```

Herramientas online: [oklch.com](https://oklch.com), [evilmartians.com/chronicles/oklch-in-css](https://evilmartians.com/chronicles/oklch-in-css)

## Soporte navegador (2026)

| Navegador | Versión | Notas |
|-----------|---------|-------|
| Chrome | 111+ | Completo |
| Firefox | 113+ | Completo |
| Safari | 15.4+ | Completo |
| Edge | 111+ | Completo |

**Baseline Widely Available** desde 2023. Sin fallback necesario para proyectos modernos.

## Guía de adopción en este skill

1. **Tokens primitivos**: definí `--color-brand-h`, `--color-brand-c`, `--color-brand-l-*` en lugar de hex
2. **Tokens semánticos**: usá `oklch(from var(--color-brand) l c h)` para derivados
3. **Documentá H y C** en `fuentes.md` como decisiones de marca; L varía por rol
4. **Verificá contraste** con herramientas que entiendan OKLCH (no solo hex→ratio)