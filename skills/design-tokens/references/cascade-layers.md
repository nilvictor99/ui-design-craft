# CSS Cascade Layers (`@layer`)

## Qué es

Mecanismo nativo para **controlar la precedencia de estilos** sin depender de especificidad, orden de carga o `!important`. Define capas explícitas con prioridad declarada.

```css
@layer reset, tokens, base, components, utilities, overrides;

/* O con bloques */
@layer reset {
  *, *::before, *::after { box-sizing: border-box; }
  html { -webkit-text-size-adjust: 100%; }
}

@layer tokens {
  :root {
    --color-primary: oklch(0.55 0.18 260);
    --space-md: 1rem;
  }
}

@layer base {
  body { font-family: var(--font-ui); line-height: 1.5; }
}

@layer components {
  .btn { /* ... */ }
}

@layer utilities {
  .sr-only { /* ... */ }
}
```

---

## Por qué usar capas

| Problema CSS tradicional | Solución con `@layer` |
|--------------------------|----------------------|
| Especificidad gana sobre orden | **Orden de capas gana sobre especificidad** |
| `!important` para anular librerías | Capa superior anula sin `!important` |
| Orden de carga importa (último gana) | **Declarás orden una vez**, carga en cualquier orden |
| Estilos de terceros rompen los tuyos | Aislá librerías en su propia capa |
| Dark mode / temas requieren duplicar selectores | Capa de tema después de base = anula limpio |

---

## Orden de precedencia (de menor a mayor prioridad)

```
1. Capas sin nombre (estilos fuera de @layer)
2. @layer reset
3. @layer tokens
4. @layer base
5. @layer components
6. @layer utilities
7. @layer overrides
8. Estilos inline (style="")
9. !important (invierte orden dentro de su origen)
```

**Regla clave**: Una declaración en una capa posterior **siempre gana** sobre una en capa anterior, sin importar la especificidad del selector.

```css
@layer base {
  .card { background: white; }  /* especificidad 0-1-1 */
}

@layer components {
  div { background: gray; }     /* especificidad 0-0-1 → GANA por ser capa posterior */
}
```

---

## Sintaxis completa

### 1. Declarar orden (recomendado al inicio)
```css
@layer reset, tokens, base, components, utilities, overrides;
```

### 2. Definir capa con bloque
```css
@layer components {
  .btn { /* ... */ }
  .card { /* ... */ }
}
```

### 3. Definir capa sin bloque (añadir estilos después)
```css
@layer components;  /* declara que existe */
@layer components {
  .btn--new { /* ... */ }  /* se añade a la capa existente */
}
```

### 4. Capas anidadas
```css
@layer framework {
  @layer reset { /* ... */ }
  @layer components { /* ... */ }
  @layer utilities { /* ... */ }
}

/* Orden real: framework.reset, framework.components, framework.utilities */
```

### 5. `@import` con capa
```css
@import url('normalize.css') layer(reset);
@import url('library.css') layer(third-party);
```

---

## Arquitectura recomendada para design systems

```css
/* 1. Orden global - AL INICIO del CSS principal */
@layer
  reset,           /* normalize, box-sizing, baseline */
  tokens,          /* design tokens: primitivas + semánticas */
  themes,          /* variaciones de tema: dark, high-contrast, brand */
  base,            /* elementos HTML: body, h1-h6, a, button, input */
  layout,          /* grid, container, stack, cluster, sidebar */
  components,      /* card, button, input, modal, nav, table */
  patterns,        /* composiciones: hero, form-layout, card-grid */
  utilities,       /* .sr-only, .visually-hidden, .text-center */
  overrides;       /* fixes puntuales, hacks, legacy */

/* 2. Reset */
@layer reset {
  *, *::before, *::after { box-sizing: border-box; }
  html { -webkit-text-size-adjust: 100%; text-size-adjust: 100%; }
  body { margin: 0; line-height: 1.5; }
  img, video { max-width: 100%; height: auto; display: block; }
}

/* 3. Tokens (primitivas + semánticas) */
@layer tokens {
  :root {
    /* Primitivas */
    --color-blue-600: oklch(0.55 0.18 260);
    --space-400: 1rem;
    --radius-md: 0.5rem;
    
    /* Semánticas (consumen primitivas) */
    --color-primary: var(--color-blue-600);
    --color-text-default: var(--color-neutral-900);
    --color-surface-default: var(--color-neutral-50);
    --space-gap-md: var(--space-400);
    --radius-control: var(--radius-md);
  }
}

/* 4. Temas (después de tokens, antes de base) */
@layer themes {
  @media (prefers-color-scheme: dark) {
    :root {
      --color-text-default: var(--color-neutral-100);
      --color-surface-default: var(--color-neutral-950);
    }
  }
  
  [data-theme="high-contrast"] {
    --color-text-default: CanvasText;
    --color-surface-default: Canvas;
  }
}

/* 5. Base (elementos HTML) */
@layer base {
  body {
    font-family: var(--font-ui);
    color: var(--color-text-default);
    background: var(--color-surface-default);
    font-size: 1rem;
  }
  
  h1, h2, h3, h4 { line-height: 1.2; font-weight: 700; }
  a { color: var(--color-primary); }
  button, input, select, textarea { font: inherit; }
}

/* 6. Layout (componentes de estructura) */
@layer layout {
  .container { width: 100%; max-width: 75rem; margin-inline: auto; padding-inline: var(--space-gap-md); }
  .stack { display: flex; flex-direction: column; gap: var(--space-gap-md); }
  .grid { display: grid; gap: var(--space-gap-md); }
}

/* 7. Componentes (UI interactiva) */
@layer components {
  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    padding: 0.5rem 1rem;
    border: none;
    border-radius: var(--radius-control);
    font-weight: 600;
    cursor: pointer;
    transition: background 150ms ease-out;
  }
  
  .btn--primary {
    background: var(--color-primary);
    color: var(--color-on-primary);
  }
  
  .btn--primary:hover {
    background: color-mix(in oklch, var(--color-primary) 85%, white);
  }
}

/* 8. Patrones (composiciones de nivel página) */
@layer patterns {
  .hero { /* ... */ }
  .card-grid { /* ... */ }
  .form-layout { /* ... */ }
}

/* 9. Utilidades (clases de propósito único, alta prioridad) */
@layer utilities {
  .sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0; }
  .visually-hidden { /* alias */ }
  .text-center { text-align: center; }
  .d-none { display: none !important; }  /* !important OK en utilities */
}

/* 10. Overrides (fixes puntuales, última capa) */
@layer overrides {
  .legacy-widget { /* fix para iframe legacy */ }
  .hotfix-ie11 { /* temporal */ }
}
```

---

## Integración con Design Tokens (DTCG)

```json
{
  "meta": {
    "layers": {
      "$value": ["reset", "tokens", "themes", "base", "layout", "components", "patterns", "utilities", "overrides"],
      "$type": "layerOrder",
      "$description": "CSS Cascade Layers order for this design system"
    }
  },
  "layer": {
    "reset": { "$value": "@layer reset { ... }", "$type": "cssLayer" },
    "tokens": { "$value": "@layer tokens { ... }", "$type": "cssLayer" },
    "themes": { "$value": "@layer themes { ... }", "$type": "cssLayer" }
  }
}
```

> **Build**: Generar `@layer reset, tokens, themes, ...` + bloques `@layer name { ... }` desde tokens.

---

## Casos de uso avanzados

### 1. Aislar librerías de terceros
```css
@layer third-party {
  @import url('https://cdn.example.com/library.css');
}

/* Tus estilos en capa posterior ganan sin !important */
@layer components {
  .library-widget { /* tus overrides */ }
}
```

### 2. Capa de tema dinámica (JS)
```js
// Inyectar capa de tema en runtime
const themeSheet = new CSSStyleSheet();
themeSheet.replaceSync(`
  @layer themes {
    :root { --color-primary: ${brandColor}; }
  }
`);
document.adoptedStyleSheets = [...document.adoptedStyleSheets, themeSheet];
```

### 3. CSS Modules / Scoped CSS con capas
```css
/* Componente: MyCard.css */
@layer components {
  .my-card { /* ... */ }
}

/* No necesitas CSS Modules para aislamiento; la capa components ya aísla */
```

### 4. Override puntual sin !important
```css
@layer overrides {
  /* Fix para componente legacy que no usa tokens */
  .legacy-banner { background: var(--color-warning) !important; }
  /* !important aquí es aceptable: capa final, fix documentado, temporal */
}
```

---

## Soporte navegador (2026)

| Feature | Chrome | Firefox | Safari | Edge |
|---------|--------|---------|--------|------|
| `@layer` statement | 99+ | 97+ | 15.4+ | 99+ |
| `@layer` block | 99+ | 97+ | 15.4+ | 99+ |
| `@import layer()` | 99+ | 97+ | 15.4+ | 99+ |
| Nested `@layer` | 99+ | 97+ | 15.4+ | 99+ |
| `CSSLayerStatementRule` / `CSSLayerBlockRule` (JS) | 99+ | 97+ | 15.4+ | 99+ |

**Baseline Widely Available** desde 2022. Sin polyfill necesario.

---

## Migración gradual (sin romper existente)

```css
/* Paso 1: Declarar orden al inicio del CSS principal */
@layer reset, base, components, utilities;

/* Paso 2: Mover reset existente a @layer reset */
@layer reset {
  /* ... normalize, box-sizing ... */
}

/* Paso 3: Mover base HTML a @layer base */
@layer base {
  /* ... body, h1-h6, a, button ... */
}

/* Paso 4: Componentes existentes funcionan igual (están en components implícito) */
/* Paso 5: Utilidades al final */

/* Paso 6: Tokens y themes (nuevos) entre reset y base */
@layer tokens { /* ... */ }
@layer themes { /* ... */ }

/* ¡Listo! Orden final: reset, tokens, themes, base, components, utilities */
```

---

## Debugging

```css
/* Ver capas en DevTools */
@layer {
  /* Estilos sin capa = capa anónima (menor prioridad) */
}

/* En DevTools Elements → Styles: */
/* "layer: reset" / "layer: components" / "layer: (anonymous)" */

/* JS: inspeccionar capas */
document.styleSheets.forEach(sheet => {
  [...sheet.cssRules].forEach(rule => {
    if (rule.type === CSSRule.LAYER_STATEMENT_RULE) {
      console.log('Layer order:', rule.nameList);
    }
    if (rule.type === CSSRule.LAYER_BLOCK_RULE) {
      console.log('Layer:', rule.name, rule.cssRules.length, 'rules');
    }
  });
});
```

---

## Checklist de adopción

- [ ] Declarar `@layer` order al inicio del CSS principal
- [ ] Mover reset/normalize a `@layer reset`
- [ ] Definir tokens en `@layer tokens` (primitivas + semánticas)
- [ ] Temas (dark mode, high contrast) en `@layer themes` (después de tokens)
- [ ] Base HTML en `@layer base`
- [ ] Layout components en `@layer layout`
- [ ] UI components en `@layer components`
- [ ] Page patterns en `@layer patterns`
- [ ] Utilities en `@layer utilities` (con `!important` solo aquí)
- [ ] Overrides/hacks en `@layer overrides` (última capa)
- [ ] Aislar librerías third-party en su propia capa
- [ ] Documentar orden de capas en guía de contribución
- [ ] Verificar que no hay `!important` fuera de utilities/overrides
- [ ] Testar dark mode: themes layer anula tokens layer correctamente

---

## Referencias

- [CSS Cascading and Inheritance Level 5: @layer](https://www.w3.org/TR/css-cascade-5/#layering)
- [MDN: @layer](https://developer.mozilla.org/en-US/docs/Web/CSS/@layer)
- [Chrome: Cascade Layers](https://developer.chrome.com/docs/css-ui/cascade-layers)
- [Una Kravets: Cascade Layers](https://una.im/css-cascade-layers/)
- [Bramus: The Future of CSS: Cascade Layers](https://www.bram.us/2021/09/15/the-future-of-css-cascade-layers/)
- [Miriam Suzanne: Cascade Layers](https://miriam.suzanne/writing/posts/2022/cascade-layers/)