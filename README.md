# UI Design Craft

Colección de skills para agentes de IA que diseñan, construyen y auditan interfaces de producto. Traduce las guías de `f.txt` (alineación, espaciado, jerarquía, color, tipografía y tarjetas) en habilidades accionables, con referencias, checklists y ejemplos antes/después. La v2 amplía el alcance a accesibilidad WCAG 2.2 AA, Core Web Vitals, design tokens, temas, formularios, navegación, ficha de producto, checkout, movimiento, contenido y métricas.

## Qué incluye (21 skills)

### Núcleo
| Skill | Para qué sirve |
|---|---|
| `design-craft` | Punto de entrada. Enruta al skill especializado y aplica las reglas duras. |
| `design-critique` | Auditoría integral con severidades, rúbrica, gates y fixes concretos. |
| `design-positioning` | Convertir disciplina visual en percepción de calidad y posicionamiento. |

### Craft visual
| Skill | Para qué sirve |
|---|---|
| `product-card-design` | Diseñar o corregir tarjetas de producto: contenido, orden, CTA, badges. |
| `alignment-and-centering` | Erradicar texto multilínea centrado y alinear contenedores/ejes. |
| `spacing-and-grouping` | Agrupar por proximidad y construir espaciado con una unidad base. |
| `visual-hierarchy` | Hacer que el precio domine y que nada compita sin razón. |
| `color-and-saturation` | Paletas por capas, 60-30-10 y contraste de superficies. |
| `typography-spanish` | Máximo dos familias, roles claros y sentence case en español. |

### Producción y flujos
| Skill | Para qué sirve |
|---|---|
| `accessibility-wcag` | WCAG 2.2 AA: contraste, teclado, foco, formularios, reflow, objetivos táctiles. |
| `responsive-layout` | Breakpoints, grids, container queries, reflow 320 px y zoom 400 %. |
| `design-tokens` | Nomenclatura, tres capas, DTCG Format 2025.10, CSS custom properties, gobernanza. |
| `dark-mode-and-theming` | Tema oscuro, elevación por luminosidad, toggle accesible, sin flash. |
| `imagery-and-media` | Imágenes, video, alt, srcset, CLS, LCP, formatos modernos. |
| `forms-and-validation` | Labels, autocomplete, validación, errores, resumen, autenticación accesible. |
| `navigation-and-search` | Menús, breadcrumbs, búsqueda, filtros, tabs, paginación, wayfinding. |
| `product-detail-page` | Ficha de producto: galería, variantes, reviews, confianza, envío, performance. |
| `cart-and-checkout` | Carrito editable, guest checkout, pasos, costo total temprano, errores recuperables. |
| `motion-and-feedback` | Animaciones con propósito, loading, toasts, reduced motion, performance. |
| `content-and-microcopy` | Textos UI, sentence case, botones verbo+objeto, errores, estados vacíos, tono. |
| `design-research-and-metrics` | Métodos, métricas leading/lagging, HEART, A/B con poder, ética, plan de medición. |

## Instalación

### Opción rápida (estilo plugin/caveman)

```bash
git clone <URL_DEL_REPO> ui-design-craft
cd ui-design-craft
sh install.sh
```

Eso copia las 22 skills a `~/.config/opencode/skill-libraries/ui-design-craft/`, crea el puntero `ui-design-craft-suite` y registra el vault en `~/.config/opencode/opencode.jsonc`. Puedes borrar el repo después.

```bash
sh install.sh --dry-run
sh install.sh --uninstall
```

Uso: `@ui-design-craft-suite` (conjunto completo) o `@product-card-design`, `@accessibility-wcag`, etc. (específicas).

### Desde el ecosistema de skills (npx)

```bash
npx skills add <tu-usuario>/ui-design-craft -g -y
npx skills add ./ui-design-craft --skill design-critique -g -y
```

## Uso rápido

- `Usá design-critique para auditar esta tarjeta de producto.`
- `Rediseñá esta card con product-card-design; precio protagonista y CTA aislado.`
- `Revisá el espaciado de este listado con spacing-and-grouping.`
- `Pasá color-and-saturation a esta paleta: base desaturada y un solo acento.`
- `Corregí el centrado multilínea y las colmenas de texto con alignment-and-centering.`
- `Auditoría accesible con accessibility-wcag: teclado, contraste y foco.`
- `Responsive con responsive-layout: breakpoints por contenido y reflow.`
- `Tokens con design-tokens: primitivas, semánticas y componente.`
- `Formularios con forms-and-validation: labels, errores y autofill.`
- `Ficha y checkout con product-detail-page y cart-and-checkout.`
- `Definí el posicionamiento visual de esta marca con design-positioning.`
- `Medí y experimentá con design-research-and-metrics.`

## Estructura

```text
ui-design-craft/
├── skills/                    # 21 skills autocontenidos
│   ├── design-craft/
│   ├── product-card-design/
│   ├── alignment-and-centering/
│   ├── spacing-and-grouping/
│   ├── visual-hierarchy/
│   ├── color-and-saturation/
│   ├── typography-spanish/
│   ├── accessibility-wcag/
│   ├── responsive-layout/
│   ├── design-tokens/
│   ├── dark-mode-and-theming/
│   ├── imagery-and-media/
│   ├── forms-and-validation/
│   ├── navigation-and-search/
│   ├── product-detail-page/
│   ├── cart-and-checkout/
│   ├── motion-and-feedback/
│   ├── content-and-microcopy/
│   ├── design-critique/
│   ├── design-positioning/
│   └── design-research-and-metrics/
├── CHANGELOG.md
├── docs/
│   ├── fuente.md             # Texto original (7 guías) en Markdown
│   ├── guia-completa.md      # Fuente de verdad curada (20 secciones)
│   ├── checklist-imprimible.md # 140+ checks con gates
│   ├── plan-proyecto.md      # Fases, KPIs, riesgos, roadmap
│   ├── biblioteca-fuentes.md # Fuentes normativas, investigación, educación
│   ├── estandares-actuales.md # WCAG 2.2, CWV, DTCG, HTML/CSS, ISO
│   ├── madurez-y-medicion.md # Modelo 0-4, KPIs, plan de medición
│   └── glosario.md           # 60+ términos
├── examples/
│   ├── tarjeta-antes-despues.html
│   ├── formulario-accesible.html
│   ├── tokens-ejemplo.json
│   ├── auditoria-ejemplo.md
│   └── prompts.md
├── scripts/validate-skills.mjs
└── .github/workflows/validate.yml
```

Cada skill sigue el formato abierto: una carpeta con `SKILL.md` (frontmatter `name` + `description` + `metadata`) y referencias en `references/`. **No hay enlaces fuera de la carpeta del skill**; cada skill se instala aislado.

## Reglas duras (de `design-craft`)

1. Texto multilínea: alineado a la izquierda, nunca centrado.
2. Centrado solo para fragmentos de una línea.
3. Nombre + categoría juntos; precio + cuotas juntos.
4. La distancia entre grupos supera la distancia interna.
5. El precio tiene al menos dos ventajas visuales (tamaño + peso o tamaño + contraste).
6. La letra chica va fuera de la tarjeta.
7. Base desaturada 60 %, superficies 30 %, acento saturado 10 %.
8. Máximo dos tipografías; la segunda solo para display.
9. Sentence case en español; nunca Title Case en subtítulos ni botones.
10. Tarjeta: imagen, nombre (máx. 2 líneas), precio y botón, todo alineado a la izquierda.
11. Contraste AA: 4.5:1 normal, 3:1 grande y componentes.
12. Todo operable con teclado; foco visible; nombre accesible.
13. Labels persistentes; placeholder no es label; errores asociados y explicados.
14. Reflow a 320 CSS px y zoom 400 % sin scroll horizontal.
15. Objetivos táctiles ≥ 24×24 px; recomendado 44×44 px.
16. Imágenes con dimensiones o `aspect-ratio` para evitar CLS.
17. Movimiento con `prefers-reduced-motion`.
18. No prometer conversión sin A/B o comparación con muestra suficiente.

## Validación

```bash
npm run validate
npx skills add . --list
```

El validador comprueba: frontmatter, `name` = carpeta, descripción con disparador, `SKILL.md` ≤ 150 líneas, enlaces relativos a referencias, referencias enlazadas, y archivos requeridos en la raíz.

## Fuentes y estándares

- **Accesibilidad:** WCAG 2.2 AA, WAI APG, WebAIM, A11y Project, GOV.UK, USWDS, Polaris.
- **Performance:** Core Web Vitals (LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 p75), web.dev.
- **Tokens:** W3C DTCG Format Module 2025.10.
- **HTML/CSS/ARIA:** WHATWG, W3C, MDN.
- **E-commerce:** Baymard Institute, NN/g, Shopify Polaris, Material 3, Apple HIG.
- **Español:** FundéuRAE, RAE, GOV.UK content design.
- **Research:** ISO 9241-11, ISO 9241-210, Google HEART, NN/g, Smashing Magazine, A List Apart.

Biblioteca completa verificada dic-2026: [`docs/biblioteca-fuentes.md`](docs/biblioteca-fuentes.md).

## Licencia

MIT. Ver [`LICENSE`](LICENSE).