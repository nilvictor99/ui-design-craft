# Plantilla HTML/CSS

Tarjeta de referencia que cumple las reglas. Adaptá colores y tipografía a la marca; conservá la estructura, los grupos y los ejes.

```html
<article class="card">
  <a class="card__media" href="/producto/lavanda" aria-label="Ver jabón artesanal de lavanda">
    <img src="/img/lavanda.jpg" alt="Jabón artesanal de lavanda sobre una tabla de madera" loading="lazy" />
    <span class="badge">Nuevo</span>
  </a>

  <div class="card__body">
    <div class="card__group">
      <h3 class="card__name">
        <a href="/producto/lavanda">Jabón artesanal de lavanda</a>
      </h3>
      <p class="card__category">Cuidado corporal</p>
    </div>

    <div class="card__group">
      <p class="card__price">$8.900</p>
      <p class="card__installments">3 cuotas sin interés de $2.967</p>
    </div>

    <a class="card__cta" href="/carrito/agregar/lavanda">Añadir al carrito</a>
  </div>
</article>
```

```css
:root {
  --unit: 8px;
  --color-page: #f3f4f6;
  --color-surface: #ffffff;
  --color-text: #111827;
  --color-muted: #6b7280;
  --color-border: #e5e7eb;
  --color-accent: #0f766e;
  --color-accent-contrast: #ffffff;
  --radius: 12px;
  --font-ui: system-ui, -apple-system, "Segoe UI", sans-serif;
}

.catalog {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: calc(var(--unit) * 3);
  padding: calc(var(--unit) * 3);
  background: var(--color-page);
  font-family: var(--font-ui);
}

.card {
  display: flex;
  flex-direction: column;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  overflow: hidden;
}

.card__media {
  position: relative;
  display: block;
  aspect-ratio: 4 / 5;
  background: var(--color-page);
  overflow: hidden;
}

.card__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.badge {
  position: absolute;
  top: calc(var(--unit) * 1.5);
  left: calc(var(--unit) * 1.5);
  padding: calc(var(--unit) * 0.5) calc(var(--unit) * 1);
  background: var(--color-surface);
  color: var(--color-text);
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  line-height: 1;
}

.card__body {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: calc(var(--unit) * 2);
}

.card__group {
  display: flex;
  flex-direction: column;
  gap: calc(var(--unit) * 0.5);
}

.card__group + .card__group {
  margin-top: calc(var(--unit) * 2);
}

.card__name {
  margin: 0;
  font-size: 16px;
  font-weight: 500;
  line-height: 1.35;
  color: var(--color-text);
}

.card__name a {
  color: inherit;
  text-decoration: none;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  min-height: calc(2 * 1.35em);
}

.card__category {
  margin: 0;
  font-size: 13px;
  line-height: 1.4;
  color: var(--color-muted);
}

.card__price {
  margin: 0;
  font-size: 24px;
  font-weight: 700;
  line-height: 1.15;
  color: var(--color-text);
  font-variant-numeric: tabular-nums;
}

.card__installments {
  margin: 0;
  font-size: 12px;
  line-height: 1.4;
  color: var(--color-muted);
  font-variant-numeric: tabular-nums;
}

.card__cta {
  margin-top: calc(var(--unit) * 3);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding: calc(var(--unit) * 1.5) calc(var(--unit) * 2);
  border-radius: calc(var(--radius) * 0.66);
  background: var(--color-accent);
  color: var(--color-accent-contrast);
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
}

.card__name a:focus-visible,
.card__cta:focus-visible,
.card__media:focus-visible {
  outline: 3px solid var(--color-accent);
  outline-offset: 2px;
}

@media (prefers-reduced-motion: no-preference) {
  .card__media img {
    transition: transform 240ms ease;
  }
  .card:hover .card__media img {
    transform: scale(1.03);
  }
}
```

## Por qué funciona

- `--unit: 8px`: todos los espacios son múltiplos; no hay valores mágicos.
- Dos `.card__group`: nombre + categoría y precio + cuotas. El gap interno es `4px`; entre grupos, `16px`; al CTA, `24px`.
- Precio `24px / 700` contra nombre `16px / 500`: tamaño + peso.
- El CTA es el único elemento con acento saturado.
- `line-clamp: 2` + `min-height`: las tarjetas no saltan.
- Un solo badge visible; el segundo, si existe, debe ser de descuento y no competir en posición.
