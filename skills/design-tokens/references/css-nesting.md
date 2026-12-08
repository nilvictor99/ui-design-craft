# CSS Nesting (Nativo)

## Qué es

Sintaxis nativa para **anidar selectores CSS** sin preprocesadores (Sass, Less, PostCSS). Disponible en todos los navegadores modernos desde 2023.

```css
/* ANTES: Sass/SCSS */
.card {
  padding: 1rem;
  .card__title { font-size: 1.25rem; }
  &:hover { box-shadow: var(--shadow-lg); }
  @media (min-width: 48rem) { padding: 1.5rem; }
}

/* AHORA: CSS nativo */
.card {
  padding: 1rem;
  
  & .card__title { font-size: 1.25rem; }
  &:hover { box-shadow: var(--shadow-lg); }
  
  @media (min-width: 48rem) {
    padding: 1.5rem;
  }
}
```

---

## Sintaxis básica

### 1. `&` = selector padre (obligatorio para selectores compuestos)

```css
.card {
  /* Descendiente: espacio antes del selector */
  .card__title { color: var(--color-text); }
  
  /* Hijo directo: > */
  > .card__image { border-radius: var(--radius-lg); }
  
  /* Hermano adyacente: + */
  .card__title + .card__description { margin-top: 0.5rem; }
  
  /* Pseudoclases/pseudoelementos del padre: & */
  &:hover { /* ... */ }
  &:focus-visible { /* ... */ }
  &::before { /* ... */ }
  &::after { /* ... */ }
  
  /* Clase modificadora del padre */
  &.card--featured { border: 2px solid var(--color-primary); }
  
  /* Atributo del padre */
  &[data-state="loading"] { opacity: 0.6; }
}
```

### 2. Reglas `@` anidadas

```css
.card {
  padding: 1rem;
  
  @media (min-width: 48rem) {
    padding: 1.5rem;
  }
  
  @container (min-width: 320px) {
    display: grid;
    grid-template-columns: 120px 1fr;
  }
  
  @supports (display: grid) {
    /* ... */
  }
  
  @layer components {
    /* Capas anidadas */
  }
}
```

---

## Reglas de precedencia y especificidad

```css
.card {
  /* Especificidad: (0, 1, 0) - una clase */
  color: red;
  
  &.card--featured {
    /* Especificidad: (0, 2, 0) - dos clases */
    color: blue;
  }
  
  :is(.card--featured, .card--highlight) {
    /* Especificidad: la más alta del selector interno */
    /* :is(.card--featured, .card--highlight) = (0, 1, 0) */
    border: 2px solid gold;
  }
  
  :where(.card--featured) {
    /* Especificidad: CERO (0, 0, 0) */
    /* Útil para defaults que se anulan fácil */
    background: var(--color-surface);
  }
}
```

---

## Patrones UI comunes

### 1. Componente con variantes y estados

```css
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
  transition: background 150ms ease-out, transform 100ms ease-out;
  
  /* Estado base */
  background: var(--color-surface);
  color: var(--color-text);
  
  /* Hover / Focus */
  &:hover { background: color-mix(in oklch, var(--color-surface) 80%, var(--color-text)); }
  &:focus-visible { outline: 2px solid var(--color-primary); outline-offset: 2px; }
  &:active { transform: scale(0.98); }
  &:disabled { opacity: 0.5; cursor: not-allowed; }
  
  /* Variantes */
  &.btn--primary {
    background: var(--color-primary);
    color: var(--color-on-primary);
    &:hover { background: color-mix(in oklch, var(--color-primary) 85%, white); }
  }
  
  &.btn--secondary {
    background: var(--color-secondary);
    color: var(--color-on-secondary);
  }
  
  &.btn--ghost {
    background: transparent;
    color: var(--color-primary);
    &:hover { background: color-mix(in oklch, var(--color-primary) 10%, var(--color-surface)); }
  }
  
  /* Tamaños */
  &.btn--sm { padding: 0.375rem 0.75rem; font-size: 0.875rem; }
  &.btn--lg { padding: 0.75rem 1.5rem; font-size: 1.125rem; }
  
  /* Con icono */
  &.btn--icon-only { padding-inline: 0.5rem; }
  
  /* Loading state */
  &[data-loading] {
    position: relative;
    color: transparent;
    &::after {
      content: "";
      position: absolute;
      inset: 0;
      background: currentColor;
      border-radius: inherit;
      animation: pulse 1.5s ease-in-out infinite;
    }
  }
}
```

### 2. Tarjeta con layout responsivo (container queries)

```css
.card {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1rem;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-card);
  
  /* Imagen */
  .card__image {
    width: 100%;
    aspect-ratio: 16/9;
    object-fit: cover;
    border-radius: var(--radius-inner);
  }
  
  /* Contenido */
  .card__content {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    flex: 1;
  }
  
  .card__title {
    font-size: 1.125rem;
    font-weight: 600;
    line-height: 1.3;
    text-wrap: balance;
  }
  
  .card__price {
    font-size: 1.5rem;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    text-wrap: balance;
  }
  
  /* CTA */
  .card__cta {
    margin-top: auto;
    align-self: flex-start;
  }
  
  /* Layout horizontal en contenedor ancho */
  @container (min-width: 400px) {
    flex-direction: row;
    align-items: center;
    
    .card__image {
      width: 140px;
      height: 140px;
      aspect-ratio: 1;
      flex-shrink: 0;
    }
    
    .card__content {
      flex-direction: column;
      align-items: flex-start;
    }
    
    .card__cta {
      align-self: flex-start;
      margin-top: 0.5rem;
    }
  }
  
  /* Estado loading */
  &[data-state="loading"] {
    .card__image, .card__title, .card__price {
      background: linear-gradient(90deg, var(--color-skeleton-1), var(--color-skeleton-2), var(--color-skeleton-1));
      background-size: 200% 100%;
      animation: shimmer 1.2s linear infinite;
      border-radius: var(--radius-inner);
    }
  }
}
```

### 3. Formulario con validación

```css
.field {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
  
  label {
    font-size: 0.875rem;
    font-weight: 500;
    color: var(--color-text);
  }
  
  input, select, textarea {
    padding: 0.5rem 0.75rem;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-control);
    background: var(--color-surface);
    color: var(--color-text);
    transition: border-color 150ms, box-shadow 150ms;
    
    &:hover { border-color: var(--color-border-hover); }
    &:focus { outline: none; border-color: var(--color-primary); box-shadow: 0 0 0 3px color-mix(in oklch, var(--color-primary) 30%, transparent); }
    
    &::placeholder { color: var(--color-text-muted); }
    
    /* Estados de validación */
    &:user-invalid {
      border-color: var(--color-danger);
      &:focus { box-shadow: 0 0 0 3px color-mix(in oklch, var(--color-danger) 30%, transparent); }
    }
    
    &:user-valid {
      border-color: var(--color-success);
    }
  }
  
  /* Mensaje de ayuda/error */
  .field__message {
    font-size: 0.8125rem;
    min-height: 1.25rem; /* reserva espacio para evitar CLS */
    
    &[data-type="error"] { color: var(--color-danger); }
    &[data-type="help"] { color: var(--color-text-muted); }
  }
  
  /* Campo requerido */
  &:has(input[required]) label::after {
    content: " *";
    color: var(--color-danger);
  }
}
```

### 4. Navegación con submenús

```css
.nav {
  display: flex;
  gap: 0.25rem;
  padding: 0.5rem;
  
  .nav__item { position: relative; }
  
  .nav__link {
    display: flex;
    align-items: center;
    gap: 0.375rem;
    padding: 0.5rem 0.75rem;
    border-radius: var(--radius-control);
    color: var(--color-text);
    text-decoration: none;
    font-weight: 500;
    transition: background 150ms;
    
    &:hover { background: var(--color-surface-hover); }
    &:focus-visible { outline: 2px solid var(--color-primary); outline-offset: 2px; }
    &[aria-current="page"] { background: var(--color-primary); color: var(--color-on-primary); }
  }
  
  /* Submenú (dropdown) */
  .nav__submenu {
    position: absolute;
    top: 100%;
    left: 0;
    margin-top: 0.25rem;
    min-width: 200px;
    padding: 0.5rem;
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    box-shadow: var(--shadow-dropdown);
    opacity: 0;
    visibility: hidden;
    transform: translateY(-4px);
    transition: opacity 150ms, transform 150ms, visibility 150ms;
    z-index: 100;
    
    .nav__sublink {
      display: block;
      padding: 0.5rem 0.75rem;
      border-radius: var(--radius-sm);
      color: var(--color-text);
      text-decoration: none;
      &:hover { background: var(--color-surface-hover); }
    }
  }
  
  /* Mostrar submenú */
  .nav__item:hover .nav__submenu,
  .nav__item:focus-within .nav__submenu,
  .nav__item[data-open="true"] .nav__submenu {
    opacity: 1;
    visibility: visible;
    transform: translateY(0);
  }
  
  /* Flecha indicadora */
  .nav__link[aria-haspopup="true"]::after {
    content: "";
    width: 0; height: 0;
    border-left: 4px solid transparent;
    border-right: 4px solid transparent;
    border-top: 5px solid currentColor;
    margin-inline-start: 0.25rem;
    transition: transform 150ms;
  }
  
  .nav__item[data-open="true"] .nav__link[aria-haspopup="true"]::after {
    transform: rotate(180deg);
  }
}
```

---

## Integración con Cascade Layers

```css
@layer components {
  .card {
    /* ... estilos base ... */
    
    /* Variantes en la misma capa */
    &.card--featured { /* ... */ }
    &.card--compact { /* ... */ }
    
    /* Container queries anidados */
    @container (min-width: 400px) { /* ... */ }
  }
  
  .btn { /* ... */ }
}
```

---

## Migración desde Sass/Less/PostCSS

| Sass/Less | CSS Nativo | Notas |
|-----------|------------|-------|
| `&:hover` | `&:hover` | Igual |
| `&.modifier` | `&.modifier` | Igual |
| `& > .child` | `& > .child` | Igual |
| `@media` anidado | `@media` anidado | Igual |
| `@at-root` | No necesario | CSS no "sube" automáticamente |
| `#{$var}` interpolation | No soportado | Usa custom properties |
| `&` en nombre de clase (BEM) | `&__element` → `& .card__element` | Espacio necesario |
| `extend` / `@extend` | No soportado | Usa capas o clases utilitarias |
| `mixin` / `@include` | No soportado | Usa funciones CSS o custom properties |
| `function` / `@function` | No soportado | Usa `calc()`, `color-mix()`, relative colors |

### Patrones BEM → CSS Nesting

```css
/* Sass BEM */
.card {
  &__title { }      /* .card__title */
  &__price { }      /* .card__price */
  &--featured { }   /* .card--featured */
  
  &:hover { }       /* .card:hover */
}

/* CSS Nativo: requiere espacio para descendientes */
.card {
  & .card__title { }    /* .card .card__title */
  & .card__price { }    /* .card .card__price */
  
  &.card--featured { }  /* .card.card--featured */
  
  &:hover { }           /* .card:hover */
}
```

> **Nota**: En CSS nativo, `&` se reemplaza por el selector padre **completo**. Para descendientes, usa `& .clase` (con espacio).

---

## Soporte navegador (2026)

| Feature | Chrome | Firefox | Safari | Edge |
|---------|--------|---------|--------|------|
| Basic nesting (`&`) | 112+ | 113+ | 16.5+ | 112+ |
| Nested `@media` / `@supports` / `@layer` | 112+ | 113+ | 16.5+ | 112+ |
| `&` en selectores compuestos | 112+ | 113+ | 16.5+ | 112+ |
| `:is()` / `:where()` / `:has()` anidados | 112+ | 113+ | 16.5+ | 112+ |

**Baseline Widely Available** desde 2023. Sin polyfill necesario.

---

## Herramientas y build

### PostCSS (para compatibilidad legacy)
```bash
npm install postcss postcss-nesting
```

```js
// postcss.config.js
export default {
  plugins: {
    'postcss-nesting': true,
    // autoprefixer, etc.
  }
};
```

### Vite / Webpack / Parcel
- Vite: nativo (usa Lightning CSS)
- Webpack: `postcss-loader` + `postcss-nesting`
- Parcel: nativo (Lightning CSS)

### Lightning CSS (Rust, usado por Vite, Parcel, Turbopack)
- Compila nesting nativo a CSS plano para navegadores antiguos
- Muy rápido, sin configuración extra

---

## Limitaciones y gotchas

| Gotcha | Explicación / Solución |
|--------|------------------------|
| `&` sin espacio = selector compuesto | `&.modifier` = `.card.modifier`; `& .descendant` = `.card .descendant` |
| No hay `@extend` | Usa capas (`@layer utilities`) o clases compuestas en HTML |
| No hay mixins/funciones | Usa custom properties + `calc()` + `color-mix()` + relative colors |
| No hay interpolación `#{$var}` | Usa custom properties |
| Especificidad puede crecer | Usa `:where()` para reducir, `:is()` para agrupar |
| No se puede "salir" del anidamiento | `@at-root` no existe; estructura plana o múltiples bloques |

---

## Checklist de adopción

- [ ] Configurar build (Lightning CSS / PostCSS Nesting) para compatibilidad
- [ ] Migrar componentes uno a uno: Sass → CSS nativo
- [ ] Reemplazar `&__element` con `& .card__element` (espacio)
- [ ] Reemplazar mixins con custom properties + `color-mix()` / relative colors
- [ ] Reemplazar `@extend` con `@layer utilities` o clases en HTML
- [ ] Usar `:where()` para defaults de baja especificidad
- [ ] Usar `:is()` para agrupar selectores con misma especificidad
- [ ] Anidar `@media`, `@container`, `@supports`, `@layer` dentro de componentes
- [ ] Verificar especificidad final en DevTools
- [ ] Testar en navegadores objetivo (con/sin polyfill)
- [ ] Eliminar dependencia de Sass/Less del proyecto

---

## Referencias

- [CSS Nesting Module - Spec](https://www.w3.org/TR/css-nesting-1/)
- [MDN: CSS Nesting](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_nesting)
- [Chrome: CSS Nesting](https://developer.chrome.com/blog/css-nesting/)
- [Una Kravets: CSS Nesting](https://una.im/css-nesting/)
- [Bramus: CSS Nesting](https://www.bram.us/2023/02/21/css-nesting/)
- [Lightning CSS: Nesting](https://lightningcss.dev/nesting.html)