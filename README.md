# UI Design Craft

Colección de skills para agentes de IA que diseñan, construyen y auditan interfaces de producto. Traduce las guías de `f.txt` (alineación, espaciado, jerarquía, color, tipografía y tarjetas) en habilidades accionables, con referencias, checklists y ejemplos antes/después.

## Qué incluye

| Skill | Para qué sirve |
|---|---|
| `design-craft` | Punto de entrada. Enruta al skill especializado y aplica las reglas duras. |
| `product-card-design` | Diseñar o corregir tarjetas de producto: contenido, orden, CTA, badges. |
| `alignment-and-centering` | Erradicar texto multilínea centrado y alinear contenedores/ejes. |
| `spacing-and-grouping` | Agrupar por proximidad y construir espaciado con una unidad base. |
| `visual-hierarchy` | Hacer que el precio domine y que nada compita sin razón. |
| `color-and-saturation` | Paletas por capas, 60-30-10 y contraste de superficies. |
| `typography-spanish` | Máximo dos familias, roles claros y sentence case en español. |
| `design-critique` | Auditoría integral con severidades, rúbrica y fixes concretos. |
| `design-positioning` | Convertir disciplina visual en percepción de calidad y posicionamiento. |

## Instalación

Desde el ecosistema de skills:

```bash
npx skills add <tu-usuario>/ui-design-craft -g -y
```

En local, desde este repo:

```bash
npx skills add ./ui-design-craft -g -y
```

Instalar solo un skill:

```bash
npx skills add ./ui-design-craft --skill design-critique -g -y
```

## Uso rápido

- `Usá design-critique para auditar esta tarjeta de producto.`
- `Rediseñá esta card con product-card-design; precio protagonista y CTA aislado.`
- `Revisá el espaciado de este listado con spacing-and-grouping.`
- `Pasá color-and-saturation a esta paleta: quiero una base desaturada y un solo acento.`
- `Corregí el centrado multilínea y las colmenas de texto con alignment-and-centering.`
- `Definí el posicionamiento visual de esta marca con design-positioning.`

## Estructura

```text
ui-design-craft/
├── skills/
│   ├── design-craft/
│   ├── product-card-design/
│   ├── alignment-and-centering/
│   ├── spacing-and-grouping/
│   ├── visual-hierarchy/
│   ├── color-and-saturation/
│   ├── typography-spanish/
│   ├── design-critique/
│   └── design-positioning/
├── CHANGELOG.md
├── docs/
│   ├── fuente.txt
│   ├── guia-completa.md
│   ├── checklist-imprimible.md
│   └── plan-proyecto.md
├── examples/
│   ├── tarjeta-antes-despues.html
│   ├── auditoria-ejemplo.md
│   └── prompts.md
├── scripts/validate-skills.mjs
└── .github/workflows/validate.yml
```

Cada skill sigue el formato abierto de skills: una carpeta con `SKILL.md` (frontmatter `name` + `description`) y referencias opcionales en `references/`.

## Reglas duras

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

## Validación

```bash
npm run validate
npx skills add . --list
```

## Origen

Contenido derivado de las siete guías de diseño de `f.txt`, ampliado con checklists, ejemplos y un plan de adopción.

- Guía curada: [`docs/guia-completa.md`](docs/guia-completa.md)
- Checklist: [`docs/checklist-imprimible.md`](docs/checklist-imprimible.md)
- Plan de proyecto: [`docs/plan-proyecto.md`](docs/plan-proyecto.md)
- Texto fuente: [`docs/fuente.txt`](docs/fuente.txt)

## Licencia

MIT. Ver [`LICENSE`](LICENSE).
