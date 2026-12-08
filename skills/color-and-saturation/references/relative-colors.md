# Relative Color Syntax (CSS Color 5)

## Sintaxis

```css
oklch(from <color> <L> <C> <H> [/ <alpha>])
oklab(from <color> <L> <a> <b> [/ <alpha>])
lch(from <color> <L> <C> <H> [/ <alpha>])
lab(from <color> <L> <a> <b> [/ <alpha>])
hsl(from <color> <H> <S> <L> [/ <alpha>])
rgb(from <color> <R> <G> <B> [/ <alpha>])
color(from <color> <color-space> <coords> [/ <alpha>])
```

- **from <color>**: cualquier color válido (variable, named, hex, función)
- **Coordenadas**: pueden ser valores directos, `calc()`, o la palabra clave original (`l`, `c`, `h`, etc.) para heredar

## Por qué es transformador

```css
/* ANTES: variables separadas para cada variante */
:root {
  --brand: oklch(0.55 0.18 160);
  --brand-hover: oklch(0.62 0.18 160);   /* +L */
  --brand-active: oklch(0.48 0.18 160);  /* -L */
  --brand-muted: oklch(0.55 0.06 160);   /* -C */
  --brand-complement: oklch(0.55 0.18 340); /* +180° H */
}

/* DESPUÉS: una sola fuente de verdad */
:root {
  --brand: oklch(0.55 0.18 160);
}

.hover   { color: oklch(from var(--brand) calc(l + 0.07) c h); }
.active  { color: oklch(from var(--brand) calc(l - 0.07) c h); }
.muted   { color: oklch(from var(--brand) l calc(c * 0.33) h); }
.comp    { color: oklch(from var(--brand) l c calc(h + 180)); }
```

**Cambias `--brand` y TODAS las variantes se actualizan coherentes.**

## Patrones UI esenciales

### 1. Escalas de estado (hover, active, focus, disabled)
```css
:root {
  --accent: oklch(0.55 0.18 260);
}

.btn {
  background: var(--accent);
}

.btn:hover {
  background: oklch(from var(--accent) calc(l + 0.08) c h);
}

.btn:active {
  background: oklch(from var(--accent) calc(l - 0.08) c h);
}

.btn:focus-visible {
  box-shadow: 0 0 0 3px oklch(from var(--accent) l c h / 0.4);
}

.btn:disabled {
  background: oklch(from var(--accent) l calc(c * 0.25) h);
  color: oklch(from var(--accent) calc(l + 0.3) c h);
}
```

### 2. Fondos semitransparentes coherentes
```css
:root {
  --surface: oklch(0.98 0.005 260);
  --text: oklch(0.15 0.01 260);
}

/* Overlay modal: 90% surface + 10% alpha */
.modal-overlay {
  background: oklch(from var(--surface) l c h / 0.9);
}

/* Tooltip: texto sobre surface invertido */
.tooltip {
  background: oklch(from var(--text) l c h / 0.95);
  color: var(--surface);
}
```

### 3. Variantes de acento para estados semánticos
```css
:root {
  --brand: oklch(0.55 0.18 160);  /* verde-azulado */
}

.status--success { color: oklch(from var(--brand) l c h); }
.status--info    { color: oklch(from var(--brand) l c calc(h + 60)); }    /* azul */
.status--warning { color: oklch(from var(--brand) l c calc(h - 60)); }    /* amarillo/naranja */
.status--danger  { color: oklch(from var(--brand) calc(l * 0.9) calc(c * 1.2) 25); } /* rojo */
```

### 4. Modo oscuro: solo invierte L, mantiene identidad
```css
:root {
  --brand-h: 160;
  --brand-c: 0.18;
  --brand-l: 0.55;
  --brand: oklch(var(--brand-l) var(--brand-c) var(--brand-h));
}

@media (prefers-color-scheme: dark) {
  :root {
    --brand-l: 0.65;  /* más claro en fondo oscuro */
    /* --brand-h y --brand-c NO cambian */
  }
}

/* Todos los derivados funcionan automático */
.btn:hover { background: oklch(from var(--brand) calc(l + 0.08) c h); }
```

### 5. Contraste garantizado: texto sobre color variable
```css
:root {
  --accent: oklch(0.55 0.18 260);
}

/* Si L < 0.6 → texto claro; si L >= 0.6 → texto oscuro */
:root {
  --on-accent: oklch(from var(--accent) 
    calc(l < 0.6 ? 0.95 : 0.10)  /* condicional via calc hack */
    0.01 
    h
  );
}

/* Mejor: dos tokens explícitos */
:root {
  --on-accent-light:  oklch(0.95 0.01 260);  /* sobre acentos oscuros */
  --on-accent-dark:   oklch(0.10 0.01 260);  /* sobre acentos claros */
}
```

> **Nota**: CSS no tiene `if()` en `calc()` aún (Color 5 lo propone). Usa tokens explícitos o `@container style()` queries.

## Combinación con color-mix()

```css
/* Relative color para ajustar, color-mix para mezclar con fondo */
:root {
  --accent: oklch(0.55 0.18 160);
  --surface: oklch(0.98 0.005 160);
}

.badge {
  /* 1. Sube luminosidad 10% */
  /* 2. Mezcla 15% con surface */
  background: color-mix(
    in oklch,
    oklch(from var(--accent) calc(l + 0.1) c h) 15%,
    var(--surface)
  );
  color: oklch(from var(--accent) l c h);
}
```

## Integración con Design Tokens (DTCG)

```json
{
  "color.brand": {
    "$value": "oklch(0.55 0.18 160)",
    "$type": "color",
    "$description": "Primary brand color"
  },
  "color.brand.hover": {
    "$value": "oklch(from {color.brand} calc(l + 0.08) c h)",
    "$type": "color"
  },
  "color.brand.active": {
    "$value": "oklch(from {color.brand} calc(l - 0.08) c h)",
    "$type": "color"
  },
  "color.brand.muted": {
    "$value": "oklch(from {color.brand} l calc(c * 0.3) h)",
    "$type": "color"
  },
  "color.brand.onColor": {
    "$value": "oklch(0.98 0.01 160)",
    "$type": "color"
  }
}
```

> **Build-time**: Tokens con `from {color.brand}` requieren post-procesamiento (Style Dictionary, Token Studio, custom script) para resolver referencias. En runtime nativo CSS, usa variables CSS directamente.

## Soporte navegador (2026)

| Navegador | Versión | Notas |
|-----------|---------|-------|
| Chrome | 119+ | Completo |
| Firefox | 119+ | Completo |
| Safari | 17.4+ | Completo |
| Edge | 119+ | Completo |

**Baseline Newly Available** (2024). Para proyectos que requieren Baseline Widely Available, usa como mejora progresiva:

```css
@supports (color: oklch(from red l c h)) {
  .btn:hover { background: oklch(from var(--accent) calc(l + 0.08) c h); }
}

/* Fallback para navegadores sin relative color */
.btn:hover { background: var(--accent-hover); }  /* definido explícitamente */
```

## Checklist de adopción

- [ ] Identificar tokens base que generan variantes (brand, accent, success, warning, danger, surface, text)
- [ ] Mover derivados (hover, active, muted, subtleBg) a relative color syntax
- [ ] Reducir variables en `:root` a solo primitivas + semánticas base
- [ ] Documentar en `fuentes.md` la regla: "una fuente de verdad por familia de color"
- [ ] Verificar dark mode: solo `--brand-l` cambia, derivados heredan
- [ ] Configurar build para resolver tokens DTCG con relative syntax si se usa