# Gamut amplio (Display-P3, Rec2020) en UI

## Por qué importa

| Gamut | Colores representables | Uso típico |
|-------|------------------------|------------|
| sRGB | ~35% colores visibles | Web legacy, fallback |
| Display-P3 | ~53% (25% más que sRGB) | iOS, macOS, monitores modernos, móviles 2020+ |
| Rec2020 | ~75% | HDR, TV, futuro |

**Los acentos saturados en P3 se ven más vívidos sin "gritar" más** — misma luminosidad, más croma perceptual.

## Detección y uso condicional

```css
:root {
  /* Fallback sRGB */
  --accent: oklch(0.55 0.18 260);  /* azul sRGB */
  --accent-vivid: oklch(0.55 0.28 260);  /* más croma = fuera de sRGB */
}

/* Solo en pantallas P3: usa el acento más vívido */
@media (color-gamut: p3) {
  :root {
    --accent: var(--accent-vivid);
  }
}

/* Rec2020 (HDR) - raro en web todavía */
@media (color-gamut: rec2020) {
  :root {
    --accent: oklch(0.55 0.32 260);
  }
}
```

## Definición en OKLCH (recomendado)

```css
:root {
  /* sRGB-safe: C ≤ ~0.18 para azules, ~0.22 para rojos/verdes */
  --brand-srgb: oklch(0.55 0.16 160);
  
  /* P3: C puede subir a ~0.28-0.30 sin clipping */
  --brand-p3: oklch(0.55 0.26 160);
}

@media (color-gamut: p3) {
  :root { --brand: var(--brand-p3); }
}

@media not (color-gamut: p3) {
  :root { --brand: var(--brand-srgb); }
}
```

## color() function para gamut explícito (CSS Color 4)

```css
/* Sintaxis explícita */
color(display-p3 0.2 0.6 0.9);      /* RGB 0-1 en espacio P3 */
color(display-p3 51 153 230);       /* RGB 0-255 */
color(display-p3 0.2 0.6 0.9 / 0.8); /* con alpha */

/* Conversión desde OKLCH */
@media (color-gamut: p3) {
  :root {
    --accent: color(display-p3 0.15 0.55 0.95);  /* azul vibrante P3 */
  }
}
```

## Paleta dual: sRGB + P3

```css
:root {
  /* Tokens base sRGB (fallback universal) */
  --color-accent: oklch(0.55 0.18 260);
  --color-success: oklch(0.55 0.15 145);
  --color-warning: oklch(0.70 0.18 85);
  --color-danger: oklch(0.55 0.22 25);
  
  /* Tokens P3 (más vívidos, misma L y H) */
  --color-accent-p3: oklch(0.55 0.26 260);
  --color-success-p3: oklch(0.55 0.22 145);
  --color-warning-p3: oklch(0.70 0.24 85);
  --color-danger-p3: oklch(0.55 0.30 25);
}

@media (color-gamut: p3) {
  :root {
    --color-accent: var(--color-accent-p3);
    --color-success: var(--color-success-p3);
    --color-warning: var(--color-warning-p3);
    --color-danger: var(--color-danger-p3);
  }
}
```

## Imágenes y assets

```html
<!-- AVIF/P3 para fotos hero -->
<picture>
  <source type="image/avif" srcset="hero-p3.avif" media="(color-gamut: p3)">
  <source type="image/avif" srcset="hero-srgb.avif">
  <source type="image/webp" srcset="hero-p3.webp" media="(color-gamut: p3)">
  <source type="image/webp" srcset="hero-srgb.webp">
  <img src="hero-srgb.jpg" alt="..." width="1200" height="600">
</picture>
```

```css
/* CSS: background-image con image-set() */
.hero {
  background-image: image-set(
    "hero-p3.avif" type("image/avif") media("(color-gamut: p3)"),
    "hero-srgb.avif" type("image/avif"),
    "hero-p3.webp" type("image/webp") media("(color-gamut: p3)"),
    "hero-srgb.webp" type("image/webp")
  );
}
```

## Consideraciones de accesibilidad

| Riesgo | Mitigación |
|--------|------------|
| Colores P3 fuera de sRGB pueden no renderizar en algunos monitores | Siempre definir fallback sRGB; testear en ambos |
| Contraste puede cambiar al mapear P3→sRGB (clipping) | Verificar contraste en **ambos** gamuts; usar OKLCH que mapea predeciblemente |
| Usuarios con daltonismo: gamut amplio no ayuda | No depender solo de color; añadir iconos, patrones, texto |

## Integración con design tokens (DTCG)

```json
{
  "color.accent": {
    "$value": "oklch(0.55 0.18 260)",
    "$type": "color",
    "$description": "Primary accent (sRGB fallback)"
  },
  "color.accent.p3": {
    "$value": "oklch(0.55 0.26 260)",
    "$type": "color",
    "$description": "Primary accent for P3 displays"
  },
  "color.accent.resolved": {
    "$value": "@media (color-gamut: p3) { color.accent.p3 } @media not (color-gamut: p3) { color.accent }",
    "$type": "color",
    "$description": "Resolved accent via media query"
  }
}
```

> **Build**: Resolver media queries en build (Style Dictionary, Token Studio) genera CSS con `@media` nativo. En runtime, usa variables CSS + `@media` como arriba.

## Soporte navegador (2026)

| Feature | Chrome | Firefox | Safari | Edge |
|---------|--------|---------|--------|------|
| `@media (color-gamut: p3)` | 58+ | 88+ | 15.4+ | 79+ |
| `color(display-p3 ...)` | 111+ | 113+ | 15.4+ | 111+ |
| `image-set()` con media | 113+ | 119+ | 17.4+ | 113+ |
| OKLCH con gamut amplio | 111+ | 113+ | 15.4+ | 111+ |

## Checklist de adopción

- [ ] Auditar acentos actuales: ¿se benefician de más croma en P3?
- [ ] Definir pares sRGB/P3 para cada acento semántico (brand, success, warning, danger)
- [ ] Añadir `@media (color-gamut: p3)` en `:root` o hoja de tokens
- [ ] Verificar contraste en **ambos** gamuts (herramientas: Polypane, Chrome DevTools emulation)
- [ ] Actualizar assets hero/brand a AVIF P3 + fallback sRGB
- [ ] Documentar en `fuentes.md`: decisión de gamut, pares de valores, herramienta de verificación
- [ ] Testar en dispositivo P3 real (iPhone 12+, MacBook Pro 2021+, monitor P3)

## Referencias

- [CSS Color 4: color() function](https://www.w3.org/TR/css-color-4/#color-function)
- [MDN: color-gamut media feature](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/color-gamut)
- [WebKit: Wide Gamut Color in CSS](https://webkit.org/blog/10076/wide-gamut-color-in-css-with-display-p3/)
- [Chrome: High Dynamic Range CSS](https://developer.chrome.com/blog/hdr-css/)