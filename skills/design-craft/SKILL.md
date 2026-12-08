---
name: design-craft
description: >-
  Entry point for designing, building, or auditing product UI. Use when a task
  involves product cards, e-commerce flows, layout, hierarchy, spacing,
  alignment, color, typography, accessibility, responsive behavior, forms,
  navigation, checkout, motion, content, theming, or design quality. Spanish
  triggers: diseño de producto, tarjeta, listado, jerarquía, espaciado,
  alineación, tipografía, accesibilidad, responsive, formulario, checkout,
  auditoría de diseño.
metadata:
  author: ui-design-craft
  version: "2.0.0"
  language: es
---

# Design Craft

Punto de entrada para diseñar, construir o auditar interfaces de producto. La disciplina central sigue siendo la misma: **una base desaturada, un acento escaso, todo alineado a la izquierda y la decisión principal como protagonista**. La v2 agrega accesibilidad, performance, responsive, tokens, flujos completos y medición.

## Cuándo usarlo

- El usuario pide mejorar una tarjeta, un listado, una ficha o un checkout.
- Hay que auditar jerarquía, espaciado, alineación, color, tipografía o accesibilidad.
- El resultado se ve "desordenado", "genérico" o "barato" y no se sabe por qué.
- Hay que construir una pantalla completa, no solo un componente.
- Se necesita una decisión de diseño justificada y verificable, no una opinión.

## Enrutamiento

| Si el problema es... | Usar |
|---|---|
| La tarjeta completa o su contenido | `product-card-design` |
| Texto centrado, ejes o "colmenas" | `alignment-and-centering` |
| Distancias arbitrarias o grupos confusos | `spacing-and-grouping` |
| Nada destaca o el precio no domina | `visual-hierarchy` |
| Paleta saturada, acento ubicuo o superficies | `color-and-saturation` |
| Familias, roles, escala o sentence case | `typography-spanish` |
| Breakpoints, grids, zoom o 320 px | `responsive-layout` |
| Variables, temas y consistencia | `design-tokens` |
| Modo oscuro, contraste y toggle | `dark-mode-and-theming` |
| Imágenes, video, alt y performance visual | `imagery-and-media` |
| Labels, errores y validación | `forms-and-validation` |
| Menú, breadcrumbs, búsqueda y filtros | `navigation-and-search` |
| Ficha de producto completa | `product-detail-page` |
| Carrito, checkout y confirmación | `cart-and-checkout` |
| Animaciones, carga y feedback | `motion-and-feedback` |
| Textos de UI, tono y microcopy | `content-and-microcopy` |
| WCAG 2.2 AA, teclado, foco o lectores | `accessibility-wcag` |
| Auditoría integral con severidades | `design-critique` |
| Calidad percibida y posicionamiento | `design-positioning` |
| Métricas, research y A/B | `design-research-and-metrics` |

Mapa completo y combinaciones: [Mapa de skills](references/mapa-de-skills.md).

## Reglas duras

1. Texto multilínea alineado a la izquierda, nunca centrado. Centrado solo para fragmentos de una línea.
2. Nombre + categoría juntos; precio + cuotas juntos. La distancia entre grupos supera la interna.
3. El dato principal tiene al menos dos ventajas visuales: tamaño + peso o tamaño + contraste.
4. La letra chica va fuera de la tarjeta.
5. Base desaturada 60 %, superficies 30 %, acento 10 %. La superficie se separa por luminosidad, no por saturación.
6. Máximo dos tipografías; la segunda solo para display. Sentence case en español.
7. Contraste mínimo AA: 4.5:1 en texto normal, 3:1 en texto grande y componentes.
8. Todo control se usa con teclado, tiene foco visible y nombre accesible.
9. Ningún formulario depende del placeholder como label. Todo error se identifica y se explica.
10. La interfaz funciona a 320 CSS px de ancho, con zoom 400 % y sin scroll horizontal.
11. Objetivos táctiles de 24×24 CSS px como mínimo; 44×44 recomendado.
12. Imágenes con dimensiones o `aspect-ratio` para no producir CLS.
13. Movimiento con propósito, corto y desactivable con `prefers-reduced-motion`.
14. No prometer conversión sin A/B o una comparación antes/después con muestra suficiente.

Detalle: [Reglas duras](references/reglas-duras.md).

## Flujo obligatorio

1. **Contexto:** qué vende, quién decide, cuál es la acción principal y qué restricciones hay.
2. **Inventario:** elementos visibles, funciones, estados y contenido real.
3. **Diagnóstico:** causa raíz por hallazgo, con evidencia (`archivo:línea`, DOM o captura).
4. **Enrutamiento:** elegí el skill que ataca la causa, no el síntoma.
5. **Intervención mínima:** cambio acotado, tokens existentes y patrones del proyecto.
6. **Verificación:** contraste, teclado, 320 px, zoom, CLS, estados vacíos y error.
7. **Medición:** puntaje antes/después y, si hay hipótesis de negocio, plan de A/B.

## Contrato de salida

- **Diagnóstico:** 2-4 frases con la causa raíz.
- **Cambios:** numerados, con la regla y la fuente que los respaldan.
- **Código:** HTML/CSS/JS o diff del componente, sin dependencias innecesarias.
- **Verificación:** checks ejecutados, no solo recomendados.
- **Riesgos:** qué podría romperse y cómo se detecta.

## Estándares de referencia

- WCAG 2.2 nivel AA para accesibilidad web.
- Core Web Vitals: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 (percentil 75).
- Design Tokens Community Group Format Module 2025.10.
- HTML semántico, CSS moderno y mejoras progresivas.
- Evidencia de usabilidad de NN/g, Baymard, GOV.UK, USWDS y WebAIM.

Biblioteca completa: [Fuentes](references/fuentes.md).

## Referencias

- [Mapa de skills](references/mapa-de-skills.md)
- [Reglas duras](references/reglas-duras.md)
- [Fuentes y estándares](references/fuentes.md)
