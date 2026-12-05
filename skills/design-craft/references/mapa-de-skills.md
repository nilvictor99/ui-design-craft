# Mapa de skills

## Árbol de decisión

```text
¿Es una tarjeta de producto o un listado?
├── Sí → product-card-design
│         ├── ¿Texto centrado? → alignment-and-centering
│         ├── ¿Se ve desordenado? → spacing-and-grouping
│         ├── ¿El precio no destaca? → visual-hierarchy
│         ├── ¿La paleta grita? → color-and-saturation
│         └── ¿Muchas fuentes? → typography-spanish
└── No
    ├── ¿Auditoría completa? → design-critique
    ├── ¿Percepción de marca? → design-positioning
    └── ¿Duda puntual? → el skill del tema
```

## Responsabilidades

| Skill | Resuelve | No resuelve |
|---|---|---|
| `product-card-design` | Anatomía, contenido, orden y CTA de la tarjeta | La paleta global ni el SEO |
| `alignment-and-centering` | Ejes, texto multilínea, contenedores y colmenas | Tamaños y pesos |
| `spacing-and-grouping` | Escala, proximidad y ritmo vertical | Qué contenido entra en la tarjeta |
| `visual-hierarchy` | Peso, tamaño, contraste y orden de lectura | Elección de tipografía |
| `color-and-saturation` | Capas, 60-30-10, superficies y acento | Contraste de texto detallado |
| `typography-spanish` | Familias, roles, escala y sentence case | Color y layout |
| `design-critique` | Auditoría, severidades, rúbrica y reporte | Implementación completa |
| `design-positioning` | Calidad percibida, diferenciación y conversión | Investigación de mercado |

## Combinaciones frecuentes

- **Rediseño de tarjeta:** `product-card-design` + `visual-hierarchy` + `spacing-and-grouping`.
- **Listado inconsistente:** `design-critique` → fixes con `spacing-and-grouping` y `alignment-and-centering`.
- **Marca que se ve barata:** `design-positioning` + `color-and-saturation` + `typography-spanish`.
- **Pantalla centrada de arriba a abajo:** `alignment-and-centering` primero; el resto después.

## Regla de oro

Si dos skills parecen aplicar, elegí el que ataca la causa, no el síntoma. Un precio que no destaca puede ser jerarquía, pero también puede ser un fondo saturado que compite: resolvé primero la causa dominante y volvé a medir.
