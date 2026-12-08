# Container Queries: Size + Style Queries

## Dos tipos, un concepto

| Tipo | Qué consulta | Sintaxis | Caso de uso |
|------|--------------|----------|-------------|
| **Size Query** | Ancho/alto del contenedor | `@container (min-width: 400px)` | Layout adaptativo: card horizontal/vertical, sidebar, grid |
| **Style Query** | Valores de custom properties | `@container style(--state: error)` | Estados de componente: vacío, loading, error, disabled |

---

## Size Queries (ya conocidas, resumen)

```css
/* Definir contenedor */
.card-wrapper {
  container-type: inline-size;  /* o size, normal */
  container-name: card;         /* opcional, para referenciar */
}

/* Consultar ancho */
@container card (min-width: 320px) {
  .card {
    display: grid;
    grid-template-columns: 100px 1fr;
    align-items: center;
  }
}

@container card (min-width: 560px) {
  .card {
    grid-template-columns: 160px 1fr;
  }
}
```

**Unidades de contenedor**: `cqw`, `cqh`, `cqi`, `cqb`, `cqmin`, `cqmax`
```css
.card__title {
  font-size: clamp(1rem, 2.5cqi, 1.5rem);  /* escala con ancho del contenedor */
}
```

---

## Style Queries (nuevo: CSS Containment Level 3)

### Sintaxis básica

```css
/* Consultar una custom property */
@container style(--variant: primary) {
  .btn { background: var(--color-primary); }
}

@container style(--variant: secondary) {
  .btn { background: var(--color-secondary); }
}

/* Consultar boolean (definido = true, no definido = false) */
@container style(--loading) {
  .card { opacity: 0.6; }
}

@container style(--error: true) {
  .input { border-color: var(--color-danger); }
}

/* Consultar rango numérico */
@container style(--count > 10) {
  .badge { background: var(--color-warning); }
}
```

### Valores válidos en style queries

| Valor en `--prop` | `@container style(--prop)` | `@container style(--prop: valor)` |
|-------------------|----------------------------|-----------------------------------|
| No definida | **false** | false |
| `""` (vacía) | **false** | false |
| `"true"` / `true` | **true** | true si coincide |
| `"false"` / `false` | **true** | true si coincide |
| `"primary"` | **true** | true si coincide |
| `123` / `"123"` | **true** | true si coincide |
| `0` / `"0"` | **true** | true si coincide |

> **Clave**: Cualquier valor definido (incluyendo `0`, `false`, `""`) hace que la query booleana sea **true**. Solo "no definida" es false.

---

## Patrones UI con Style Queries

### 1. Estados de componente sin clases extra

```html
<!-- HTML limpio: solo custom properties en el contenedor -->
<article class="card" style="--state: loading;">
  <div class="card__skeleton"></div>
</article>

<article class="card" style="--state: error; --error-msg: 'No disponible';">
  <div class="card__error"></div>
</article>

<article class="card" style="--state: empty;">
  <div class="card__empty">No hay productos</div>
</article>

<article class="card" style="--state: ready;">
  <img class="card__img" src="...">
  <h3 class="card__title">Producto</h3>
  <button class="card__cta">Añadir</button>
</article>
```

```css
.card {
  container-type: inline-size;
  container-name: card;
}

/* Estado: loading */
@container card style(--state: loading) {
  .card__skeleton { display: block; }
  .card__img,
  .card__title,
  .card__cta { display: none; }
}

/* Estado: error */
@container card style(--state: error) {
  .card__error { display: block; }
  .card__error::after { content: var(--error-msg); }
  .card__img,
  .card__title,
  .card__cta { display: none; }
}

/* Estado: vacío */
@container card style(--state: empty) {
  .card__empty { display: block; text-align: center; padding: 2rem; }
  .card__img,
  .card__title,
  .card__cta { display: none; }
}

/* Estado: listo (default) */
@container card style(--state: ready) {
  .card__img,
  .card__title,
  .card__cta { display: block; }
  .card__skeleton,
  .card__error,
  .card__empty { display: none; }
}
```

**Ventaja**: Un solo HTML, estados controlados por `--state` en el contenedor. Sin JS para toggle de clases.

### 2. Variante de botón / badge por propiedad

```html
<button class="btn" style="--variant: primary;">Primario</button>
<button class="btn" style="--variant: secondary;">Secundario</button>
<button class="btn" style="--variant: ghost;">Fantasma</button>
<button class="btn" style="--variant: danger;">Peligro</button>
```

```css
.btn {
  container-type: normal;  /* o inline-size si también usa size queries */
  container-name: btn;
  /* Base styles */
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  font-weight: 600;
}

/* Variantes via style query */
@container btn style(--variant: primary) {
  .btn { background: var(--color-primary); color: var(--color-on-primary); }
}

@container btn style(--variant: secondary) {
  .btn { background: var(--color-secondary); color: var(--color-on-secondary); }
}

@container btn style(--variant: ghost) {
  .btn { background: transparent; color: var(--color-primary); border: 1px solid var(--color-primary); }
}

@container btn style(--variant: danger) {
  .btn { background: var(--color-danger); color: var(--color-on-danger); }
}
```

### 3. Grid adaptativo + estado vacío

```css
.product-grid {
  container-type: inline-size;
  container-name: grid;
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
}

/* Si no hay items (--count: 0), centra mensaje */
@container grid style(--count: 0) {
  .product-grid {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 300px;
  }
  .product-grid::after {
    content: "No hay productos";
    color: var(--color-text-muted);
  }
}

/* Si pocos items (--count <= 2), centra */
@container grid style(--count <= 2) {
  .product-grid { justify-content: center; }
}
```

```html
<!-- JS solo setea --count en el contenedor -->
<div class="product-grid" style="--count: 3;">
  <article class="card">...</article>
  <article class="card">...</article>
  <article class="card">...</article>
</div>
```

### 4. Formulario: campos condicionales

```html
<form class="form" style="--has-company: true;">
  <div class="field">Nombre</div>
  <div class="field">Email</div>
  <div class="field company-field">Empresa</div>
</form>
```

```css
.form { container-name: form; }

@container form style(--has-company: true) {
  .company-field { display: block; }
}

@container form style(--has-company: false) {
  .company-field { display: none; }
}
```

### 5. Combinación: Size + Style Queries

```css
.card {
  container-type: inline-size;
  container-name: card;
}

/* Layout horizontal si contenedor ancho Y estado ready */
@container card (min-width: 480px) and style(--state: ready) {
  .card {
    display: grid;
    grid-template-columns: 140px 1fr;
    align-items: start;
  }
  .card__img { aspect-ratio: 1; }
}

/* Layout vertical en contenedor estrecho O estado loading/error */
@container card (max-width: 479px), style(--state: loading), style(--state: error) {
  .card { display: block; }
  .card__img { aspect-ratio: 16/9; width: 100%; }
}
```

---

## Container Query Units (cq*)

| Unidad | Qué es | Uso típico |
|--------|--------|------------|
| `cqw` | 1% del ancho del contenedor | `font-size: 3cqw` |
| `cqh` | 1% de la altura del contenedor | `height: 50cqh` |
| `cqi` | 1% del tamaño inline (width en horizontal) | Tipografía fluida en contenedor |
| `cqb` | 1% del tamaño block (height en horizontal) | Espaciado vertical relativo |
| `cqmin` | min(cqi, cqb) | Tamaños que caben en ambos ejes |
| `cqmax` | max(cqi, cqb) | Tamaños que usan el eje mayor |

### Ejemplo: tipografía que escala con el contenedor

```css
.card {
  container-type: inline-size;
}

.card__title {
  font-size: clamp(1rem, 4cqi, 1.5rem);
  line-height: 1.2;
}

.card__price {
  font-size: clamp(1.25rem, 5cqi, 2rem);
  font-weight: 700;
}
```

---

## Integración con Design Tokens (DTCG)

```json
{
  "container.card.type": {
    "$value": "inline-size",
    "$type": "containerType",
    "$description": "Container query type for product card"
  },
  "container.card.name": {
    "$value": "card",
    "$type": "containerName",
    "$description": "Container name for product card"
  },
  "container.card.breakpoints.sm": {
    "$value": "320px",
    "$type": "dimension",
    "$description": "Small card layout breakpoint"
  },
  "container.card.breakpoints.md": {
    "$value": "480px",
    "$type": "dimension",
    "$description": "Medium card layout breakpoint"
  },
  "container.card.breakpoints.lg": {
    "$value": "640px",
    "$type": "dimension",
    "$description": "Large card layout breakpoint"
  }
}
```

> **Build**: Generar `@container card (min-width: {container.card.breakpoints.md})` desde tokens.

---

## Soporte navegador (2026)

| Feature | Chrome | Firefox | Safari | Edge |
|---------|--------|---------|--------|------|
| Container Size Queries | 105+ | 110+ | 16+ | 105+ |
| Container Style Queries | 111+ | 121+ | 17.4+ | 111+ |
| Container Query Units (cq*) | 105+ | 110+ | 16+ | 105+ |
| `style(--prop: value)` syntax | 111+ | 121+ | 17.4+ | 111+ |
| `style(--prop > value)` range | 119+ | 121+ | 17.4+ | 119+ |

**Baseline Widely Available**: Size Queries + cq* units (2023). Style Queries: **Baseline Newly Available** (2024).

---

## Fallback progresivo

```css
/* Base: layout móvil/vertical */
.card {
  display: block;
}

/* Size query: layout horizontal en contenedor ancho */
@supports (container-type: inline-size) {
  @container (min-width: 480px) {
    .card {
      display: grid;
      grid-template-columns: 140px 1fr;
    }
  }
}

/* Style query: estados */
@supports (@container style(--state: ready)) {
  @container style(--state: loading) {
    .card__skeleton { display: block; }
  }
  @container style(--state: ready) {
    .card__img, .card__title { display: block; }
  }
}

/* Fallback para navegadores sin style queries:
   usar clases .card--loading, .card--error, .card--ready
   aplicadas via JS */
```

---

## Checklist de adopción

- [ ] Identificar componentes que se reutilizan en distintos anchos (card, sidebar, form, nav)
- [ ] Migrar breakpoints de viewport a `@container` donde el componente decide su layout
- [ ] Usar `container-name` explícito para evitar conflictos
- [ ] Usar Style Queries para estados (loading, error, empty, disabled, variant)
- [ ] Reducir clases de estado (.card--loading, .card--error) → custom properties
- [ ] Definir breakpoints de contenedor como tokens (`--card-bp-sm`, `--card-bp-md`)
- [ ] Usar `cqi`/`cqmin` para tipografía y espaciado que escala con el contenedor
- [ ] Testar en navegadores sin soporte (fallback con clases + JS)
- [ ] Verificar que `container-type` no rompe layout existente (containment side effects)

---

## Limitaciones y gotchas

| Gotcha | Explicación |
|--------|-------------|
| `container-type` crea contención | `layout`, `style`, `paint`, `size` containment. Puede afectar `position: absolute` hijos, `overflow`, `z-index`. |
| No se puede consultar el contenedor raíz | `html` / `body` no pueden ser `container-type` (usa viewport media queries). |
| Style queries no ven herencia CSS | `--prop` debe estar definida **en el contenedor** (inline style o regla CSS que aplique al contenedor). |
| Boolean query: valor definido = true | `--loading: false` sigue siendo "definido" → query true. Usa `--loading: ""` o quita la prop para false. |
| Performance: evita contención innecesaria | Solo `container-type: inline-size` en componentes que realmente la usan. |

---

## Referencias

- [CSS Containment Level 3: Container Queries](https://www.w3.org/TR/css-contain-3/)
- [MDN: CSS Container Queries](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries)
- [MDN: @container](https://developer.mozilla.org/en-US/docs/Web/CSS/@container)
- [Chrome: Container Queries](https://developer.chrome.com/docs/css-ui/container-queries)
- [Una Kravets: Say Hello to CSS Container Queries](https://una.im/css-container-queries/)
- [Bramus: Style Queries](https://www.bram.us/2023/03/08/css-style-queries/)
- [WebKit: Container Queries in Safari](https://webkit.org/blog/13610/container-queries-in-safari/)