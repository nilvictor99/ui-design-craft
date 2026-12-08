# Mapa de skills

## Árbol de decisión

```text
¿Es una tarjeta de producto o un listado?
├── Sí → product-card-design
│         ├── ¿Texto centrado? → alignment-and-centering
│         ├── ¿Se ve desordenado? → spacing-and-grouping
│         ├── ¿El precio no destaca? → visual-hierarchy
│         ├── ¿La paleta grita? → color-and-saturation
│         ├── ¿Muchas fuentes? → typography-spanish
│         └── ¿Falla en móvil? → responsive-layout
├── ¿Es una ficha de producto? → product-detail-page
├── ¿Es carrito o checkout? → cart-and-checkout
├── ¿Es un formulario? → forms-and-validation
├── ¿Es navegación o búsqueda? → navigation-and-search
├── ¿Es un problema de accesibilidad? → accessibility-wcag
├── ¿Es un problema de performance visual? → imagery-and-media
├── ¿Es un problema de animación o feedback? → motion-and-feedback
├── ¿Es un problema de textos? → content-and-microcopy
├── ¿Es un problema de tema claro/oscuro? → dark-mode-and-theming
├── ¿Hay que sistematizar decisiones? → design-tokens
├── ¿Auditoría completa? → design-critique
├── ¿Percepción de marca? → design-positioning
└── ¿Hay que medir o investigar? → design-research-and-metrics
```

## Responsabilidades

| Skill | Resuelve | No resuelve |
|---|---|---|
| `design-craft` | Enrutar y aplicar reglas duras | Implementación profunda de cada tema |
| `product-card-design` | Anatomía, contenido, orden y CTA de la tarjeta | La ficha completa ni el checkout |
| `alignment-and-centering` | Ejes, texto multilínea y contenedores | Tamaños y pesos |
| `spacing-and-grouping` | Escala, proximidad y ritmo vertical | Qué contenido entra |
| `visual-hierarchy` | Peso, tamaño, contraste y orden de lectura | Elección de tipografía |
| `color-and-saturation` | Capas, 60-30-10, superficies y acento | Accesibilidad completa |
| `typography-spanish` | Familias, roles, escala y sentence case | Layout y color |
| `responsive-layout` | Breakpoints, grids, zoom y reflow | Dirección de arte |
| `design-tokens` | Nomenclatura, capas y temas | Estrategia de marca |
| `dark-mode-and-theming` | Tema oscuro, contraste y preferencias | Paleta base completa |
| `imagery-and-media` | Imágenes, video, alt y CLS | Edición de fotografía |
| `forms-and-validation` | Labels, errores, autofill y validación | Checkout completo |
| `navigation-and-search` | Menús, breadcrumbs, búsqueda y filtros | Arquitectura de información profunda |
| `product-detail-page` | Contenido y jerarquía de la ficha | Checkout |
| `cart-and-checkout` | Carrito, pasos, pago y confirmación | Pasarela de pago |
| `motion-and-feedback` | Animación, carga, toasts y estados | Identidad de movimiento completa |
| `content-and-microcopy` | Tono, labels, errores y sentence case | Estrategia de contenidos SEO |
| `accessibility-wcag` | WCAG 2.2 AA, teclado, foco y lectores | Certificación legal |
| `design-critique` | Auditoría, severidades, rúbrica y reporte | Implementación completa |
| `design-positioning` | Calidad percibida y diferenciación | Investigación de mercado |
| `design-research-and-metrics` | Research, métricas y experimentos | Analítica de negocio completa |

## Combinaciones frecuentes

- **Rediseño de tarjeta:** `product-card-design` + `visual-hierarchy` + `spacing-and-grouping`.
- **Listado inconsistente:** `design-critique` → `spacing-and-grouping` + `alignment-and-centering` + `responsive-layout`.
- **Marca que se ve barata:** `design-positioning` + `color-and-saturation` + `typography-spanish` + `design-tokens`.
- **Ficha que no convierte:** `product-detail-page` + `visual-hierarchy` + `content-and-microcopy`.
- **Checkout con abandono:** `cart-and-checkout` + `forms-and-validation` + `accessibility-wcag`.
- **Auditoría legal/técnica:** `accessibility-wcag` + `responsive-layout` + `imagery-and-media`.
- **Sistema de diseño naciente:** `design-tokens` + `dark-mode-and-theming` + `typography-spanish`.
- **Mejora continua:** `design-research-and-metrics` + `design-critique` + `design-positioning`.

## Regla de oro

Si dos skills parecen aplicar, elegí el que ataca la causa, no el síntoma. Un precio que no destaca puede ser jerarquía, pero también puede ser un fondo saturado que compite, una tipografía sin escala o un problema de contraste. Resolvé primero la causa dominante y volvé a medir.
