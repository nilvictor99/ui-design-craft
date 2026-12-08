# text-wrap: balance / pretty / stable (CSS Text 4)

## Resumen rápido

| Valor | Qué hace | Caso de uso ideal |
|-------|----------|-------------------|
| `balance` | Iguala el ancho de las líneas en bloques de varias líneas | Headlines, precios, CTAs, nombres de producto (1-4 líneas) |
| `pretty` | Evita viudas/huérfanas; última línea ≥ 2 palabras | Párrafos, descripciones, body text largo |
| `stable` | No reflow al cambiar width (animaciones, transiciones) | Texto animado, contenedores que cambian tamaño |
| `nowrap` | Una sola línea (ya existía) | Badges, labels, truncado explícito |

## Soporte navegador (2026)

| Navegador | `balance` | `pretty` | `stable` |
|-----------|-----------|----------|----------|
| Chrome | 114+ | 117+ | 128+ |
| Firefox | 121+ | 121+ | 128+ |
| Safari | 17.4+ | 17.4+ | 17.4+ |
| Edge | 114+ | 117+ | 128+ |

**Baseline Widely Available**: `balance` (2024), `pretty` (2024), `stable` (2025). Fallback natural: el navegador ignora lo que no entiende y usa wrap normal.

---

## text-wrap: balance

### Qué resuelve
El problema clásico: un headline de 3 líneas donde la última tiene 2 palabras y las anteriores están llenas. `balance` reparte el texto para que **todas las líneas tengan ancho similar**.

```css
/* Headline equilibrado */
h1, h2, h3, .card__name, .price, .btn {
  text-wrap: balance;
}
```

### Casos de uso en UI

| Elemento | Antes (wrap normal) | Después (balance) |
|----------|---------------------|-------------------|
| H1 "Novedades de la temporada" | `Novedades de la temporada` (línea 1 larga, línea 2 corta) | `Novedades de la\ntemporada` (≈ igual) |
| Precio "$12.990" | Una línea | Igual (no afecta 1 línea) |
| Nombre tarjeta "Jabón artesanal de lavanda" | `Jabón artesanal de\nlavanda` | `Jabón artesanal\nde lavanda` |
| Botón "Añadir al carrito" | Una línea | Igual |

### Limitaciones
- **Máx. 6 líneas** (spec): en bloques largos, el navegador puede ignorar balance
- **Performance**: cálculo extra en layout; úsalo solo en elementos cortos (headlines, prices, buttons)
- **No combina con** `text-overflow: ellipsis` ni `-webkit-line-clamp`

---

## text-wrap: pretty

### Qué resuelve
- **Viudas**: última línea de párrafo con 1 sola palabra
- **Huérfanas**: primera línea de párrafo en nueva página/columna con 1 palabra
- Busca que la **última línea tenga ≥ 2 palabras** (o 1 palabra si es muy larga)

```css
/* Párrafos bonitos */
p, .description, .card__description, .product__details {
  text-wrap: pretty;
}
```

### Comparación visual

```text
NORMAL (wrap):
Este es un párrafo de ejemplo
que se rompe mal y deja
una palabra sola

PRETTY:
Este es un párrafo de
ejemplo que se rompe bien
sin dejar palabras solas
```

### Cuándo NO usarlo
- Headlines cortos (usa `balance`)
- Elementos con altura fija / truncado
- Texto que debe caber en N líneas exactas

---

## text-wrap: stable

### Qué resuelve
Cuando un contenedor cambia de ancho (animación, resize, container query), el texto normal reflow constantemente. `stable` **congela los puntos de quiebre** calculados en el primer layout.

```css
/* Texto animado sin saltos */
.animated-card:hover .title {
  text-wrap: stable;
}

.tooltip-content {
  text-wrap: stable;  /* ancho variable, sin reflow molesto */
}
```

### Casos de uso
- Transiciones de ancho de contenedor
- Tooltips / popovers que crecen
- Animaciones CSS de `width` / `max-width`
- Container queries donde el texto no debe saltar

---

## Combinación con otras propiedades

### Con truncado (line-clamp)
```css
/* NO compatible: balance + line-clamp se ignoran mutuamente */
.card__name {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  /* text-wrap: balance;  ← NO funciona aquí */
}

/* SÍ compatible: pretty + altura reservada */
.card__description {
  text-wrap: pretty;
  min-height: calc(3 * 1.5em);  /* reserva espacio para 3 líneas */
}
```

### Con hyphens (silabación)
```css
/* Español: silabación automática + pretty = párrafos muy limpios */
.description {
  text-wrap: pretty;
  hyphens: auto;
  hyphenate-limit-chars: 6 3 3;  /* mín 6 chars, 3 antes, 3 después */
  hyphenate-limit-lines: 2;       /* máx 2 líneas consecutivas con guión */
  hyphenate-limit-last: always;   /* permite guión en última línea */
}
```

### Con fluid type (clamp)
```css
.headline {
  font-size: clamp(1.5rem, 1.2rem + 2vw, 3rem);
  text-wrap: balance;
  /* balance recalcula en cada breakpoint de clamp */
}
```

---

## Integración con design tokens (DTCG)

```json
{
  "typography.textWrap.headline": {
    "$value": "balance",
    "$type": "textWrap",
    "$description": "Balance lines for headlines, prices, buttons"
  },
  "typography.textWrap.body": {
    "$value": "pretty",
    "$type": "textWrap",
    "$description": "Avoid widows/orphans in paragraphs"
  },
  "typography.textWrap.stable": {
    "$value": "stable",
    "$type": "textWrap",
    "$description": "Prevent reflow during animations"
  }
}
```

> **Nota**: DTCG no tiene tipo `textWrap` oficial. Usa `$type: "textWrap"` como custom type o mapea a string en build.

---

## Fallback progresivo

```css
/* Base: wrap normal (siempre funciona) */
.headline {
  font-size: clamp(1.5rem, 1.2rem + 2vw, 3rem);
}

/* Mejora: balance donde se soporte */
@supports (text-wrap: balance) {
  .headline,
  .price,
  .btn,
  .card__name {
    text-wrap: balance;
  }
}

@supports (text-wrap: pretty) {
  p,
  .description,
  .card__description {
    text-wrap: pretty;
  }
}

@supports (text-wrap: stable) {
  .animated-text,
  .tooltip-content {
    text-wrap: stable;
  }
}
```

---

## Checklist de adopción

- [ ] Headlines (h1-h3): `text-wrap: balance`
- [ ] Precios destacados: `text-wrap: balance`
- [ ] Botones primarios: `text-wrap: balance`
- [ ] Nombres de tarjeta (2 líneas): `text-wrap: balance` + altura reservada
- [ ] Párrafos / descripciones: `text-wrap: pretty`
- [ ] Descripciones en español: `text-wrap: pretty` + `hyphens: auto`
- [ ] Texto en animaciones/transiciones de ancho: `text-wrap: stable`
- [ ] Tooltips / popovers: `text-wrap: stable`
- [ ] Verificar que NO se usa con `line-clamp` / `text-overflow: ellipsis`
- [ ] Testar en móvil (320px) y desktop (1440px)
- [ ] Verificar rendimiento: DevTools Performance → Layout Shift / Recalculate Style

---

## Ejemplo completo: tarjeta de producto

```css
.card {
  --name-lh: 1.35;
  --desc-lh: 1.5;
}

.card__name {
  font-size: 1rem;
  font-weight: 500;
  line-height: var(--name-lh);
  /* 2 líneas máx, balanceado, altura reservada */
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  min-height: calc(2 * var(--name-lh) * 1rem);
  /* NOTA: text-wrap: balance NO compatible con line-clamp */
}

.card__price {
  font-size: 1.625rem;
  font-weight: 700;
  line-height: 1.15;
  font-variant-numeric: tabular-nums;
  text-wrap: balance;  /* precio en 1-2 líneas, equilibrado */
}

.card__description {
  font-size: 0.8125rem;
  line-height: var(--desc-lh);
  color: var(--color-text-muted);
  text-wrap: pretty;
  hyphens: auto;
  hyphenate-limit-chars: 6 3 3;
}

.card__cta {
  font-size: 0.875rem;
  font-weight: 600;
  text-wrap: balance;  /* "Añadir al carrito" siempre equilibrado */
}
```

---

## Referencias

- [CSS Text Module Level 4: text-wrap](https://www.w3.org/TR/css-text-4/#text-wrap)
- [MDN: text-wrap](https://developer.mozilla.org/en-US/docs/Web/CSS/text-wrap)
- [Chrome: Better text wrapping with text-wrap: balance](https://developer.chrome.com/blog/text-wrap-balance/)
- [WebKit: text-wrap: pretty](https://webkit.org/blog/15162/css-text-wrap-pretty/)
- [Adrian Roselli: Balancing Text](https://adrianroselli.com/2023/06/balancing-text.html)