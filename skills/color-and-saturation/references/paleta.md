# Paleta y recetas

## Plantilla de paleta

| Token | Rol | Saturación | Ejemplo |
|---|---|---|---|
| `--color-page` | Base | Nula | `#f4f5f7` |
| `--color-surface` | Superficie | Nula | `#ffffff` |
| `--color-surface-alt` | Superficie secundaria | Muy baja | `#eef0f3` |
| `--color-border` | Límite | Baja | `#e2e5ea` |
| `--color-text` | Texto principal | Nula | `#111827` |
| `--color-text-muted` | Texto secundario | Nula | `#6b7280` |
| `--color-accent` | Acento | Media/alta | `#0f766e` |
| `--color-accent-soft` | Fondo de acento | Baja | `#e6f4f1` |
| `--color-danger` | Estado | Media | `#b91c1c` |

## Receta 1: neutra fría + verde profundo

```css
:root {
  --color-page: #f4f5f7;
  --color-surface: #ffffff;
  --color-surface-alt: #eef0f3;
  --color-border: #e2e5ea;
  --color-text: #111827;
  --color-text-muted: #6b7280;
  --color-accent: #0f766e;
  --color-accent-contrast: #ffffff;
}
```

Uso: catálogos amplios, marcas que quieren calma y precisión.

## Receta 2: neutra cálida + óxido

```css
:root {
  --color-page: #f6f4f1;
  --color-surface: #fffdfa;
  --color-surface-alt: #efece7;
  --color-border: #e3ded6;
  --color-text: #1c1917;
  --color-text-muted: #78716c;
  --color-accent: #9a3412;
  --color-accent-contrast: #ffffff;
}
```

Uso: productos artesanales, alimentos, textiles. Cuidado: no conviertas la calidez en saturación de fondo.

## Receta 3: oscura + un acento

```css
:root {
  --color-page: #0f1115;
  --color-surface: #171a21;
  --color-surface-alt: #1f242d;
  --color-border: #2b313c;
  --color-text: #f3f4f6;
  --color-text-muted: #9ca3af;
  --color-accent: #5eead4;
  --color-accent-contrast: #052e2b;
}
```

Uso: tecnología, herramientas. El acento claro funciona porque la base es oscura y desaturada.

## Cálculo de área

No hace falta precisión: estimá por bloques.

```text
Página:        fondo base                   60 %
Tarjetas:      superficie + bordes          30 %
Botones/links: acento                       10 %
```

Si una captura tiene más del 20 % de píxeles saturados, el acento está invadiendo la base.

## Contraste rápido

Usá un verificador de contraste con los pares reales:

| Par | Objetivo |
|---|---|
| Texto principal sobre superficie | ≥ 7:1 ideal, ≥ 4.5:1 mínimo |
| Texto secundario sobre superficie | ≥ 4.5:1 |
| Texto del botón sobre acento | ≥ 4.5:1 |
| Borde de foco sobre fondo | ≥ 3:1 |

## Antes / después

**Antes**

```css
.card { background: #7c3aed; color: white; }
.card .price { color: #fbbf24; }
.card .badge { background: #ef4444; }
.card .cta { background: #22c55e; }
```

Cuatro colores saturados compitiendo. El ojo no sabe dónde mirar.

**Después**

```css
.card { background: var(--color-surface); color: var(--color-text); }
.card .price { color: var(--color-text); }
.card .badge { background: var(--color-surface-alt); color: var(--color-text); }
.card .cta { background: var(--color-accent); color: var(--color-accent-contrast); }
```

El único acento es el CTA. La jerarquía la sostienen tamaño y peso.

## Prueba de saturación

Pasá la pantalla a grises. Si la estructura sigue siendo clara, el color está cumpliendo un rol. Si todo se vuelve una masa, el color estaba compensando una jerarquía débil.
