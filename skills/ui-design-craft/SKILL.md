---
name: ui-design-craft
description: Entry point for the full ui-design-craft collection (21 skills). Use when you want the complete UI/product-design toolkit or need routing to the right specific skill for cards, layout, spacing, hierarchy, color, typography, accessibility, responsive, tokens, dark mode, forms, navigation, product detail, checkout, motion, content, critique, positioning, or design metrics. Spanish: colección completa de diseño UI de producto; usa esta o una skill específica.
metadata:
  author: ui-design-craft
  version: "2.0.0"
  language: es
---

# ui-design-craft (colección completa)

Punto de entrada único a la colección. **Puedes usar esta skill como guía global** (mapa completo) **o invocar una skill específica** por nombre. Ambas formas son válidas.

## Cómo usar

- **Global / conjunto completo:** carga `ui-design-craft` (esta skill) para enrutar el trabajo.
- **Router de diseño:** `design-craft` (entry point de decisiones visuales).
- **Específica:** carga solo la skill que aplique (ej. `product-card-design`, `accessibility-wcag`).

## Mapa de skills (21)

### Núcleo
- `design-craft` — punto de entrada y reglas duras.
- `design-critique` — auditoría integral con severidades/gates/fixes.
- `design-positioning` — disciplina visual → percepción de calidad.

### Craft visual
- `product-card-design` — tarjetas de producto (contenido, orden, CTA, badges).
- `alignment-and-centering` — alineación, eje, texto multilínea.
- `spacing-and-grouping` — proximidad y espaciado por unidad base.
- `visual-hierarchy` — precio protagonista, sin competencia visual.
- `color-and-saturation` — paletas por capas, 60-30-10, contraste.
- `typography-spanish` — máx. 2 familias, roles claros, sentence case.

### Producción y flujos
- `accessibility-wcag` — WCAG 2.2 AA (contraste, teclado, foco, reflow).
- `responsive-layout` — breakpoints por contenido, grids, container queries.
- `design-tokens` — primitivas/semánticas/componente, DTCG, CSS vars.
- `dark-mode-and-theming` — tema oscuro, elevación por luminosidad, toggle.
- `imagery-and-media` — imágenes/video, alt, srcset, CLS/LCP.
- `forms-and-validation` — labels, autocomplete, validación, errores.
- `navigation-and-search` — menús, breadcrumbs, búsqueda, filtros, tabs.
- `product-detail-page` — galería, variantes, reviews, confianza, envío.
- `cart-and-checkout` — carrito editable, guest checkout, pasos, costo total.
- `motion-and-feedback` — animación con propósito, loading, reduced motion.
- `content-and-microcopy` — textos UI, verbo+objeto, errores, vacíos.
- `design-research-and-metrics` — HEART, A/B con poder, plan de medición.

## Enrutado rápido

| Tarea | Skill |
| --- | --- |
| Card de producto | `product-card-design` + `visual-hierarchy` |
| Alineación/centrado raro | `alignment-and-centering` |
| Espaciado/agrupación | `spacing-and-grouping` |
| Color/paleta | `color-and-saturation` |
| Tipografía (ES) | `typography-spanish` |
| Accesibilidad | `accessibility-wcag` |
| Responsive | `responsive-layout` |
| Tokens/temas | `design-tokens` / `dark-mode-and-theming` |
| Formularios | `forms-and-validation` |
| Navegación/búsqueda | `navigation-and-search` |
| Ficha/checkout | `product-detail-page` / `cart-and-checkout` |
| Motion/feedback | `motion-and-feedback` |
| Copy UI | `content-and-microcopy` |
| Auditoría completa | `design-critique` |
| Métricas/experimentos | `design-research-and-metrics` |

## Regla dura
Una base desaturada, un acento escaso, todo alineado a la izquierda y la decisión principal como protagonista. Carga solo la skill relevante; las convenciones del proyecto mandan.

## Referencias
Ver [fuentes](references/fuentes.md) y el mapa completo en `docs/guia-completa.md`.
