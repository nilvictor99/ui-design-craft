# Escala tipográfica y ejemplos

## Escala base (body 16 px)

| Token | Tamaño | Line-height | Uso |
|---|---|---|---|
| `display` | 40-48 px | 1.1 | H1 de página |
| `h2` | 28-32 px | 1.2 | Títulos de sección |
| `h3` | 20-22 px | 1.25 | Títulos de bloque |
| `price` | 24-28 px | 1.15 | Precio de tarjeta |
| `body` | 16 px | 1.5 | Texto general |
| `small` | 13-14 px | 1.4 | Categoría, ayudas |
| `micro` | 11-12 px | 1.3 | Cuotas, badges |

## Tokens CSS

```css
:root {
  --font-ui: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  --font-display: var(--font-ui); /* una sola familia por defecto */

  --text-display: 44px;
  --text-h2: 30px;
  --text-h3: 21px;
  --text-price: 26px;
  --text-body: 16px;
  --text-small: 13px;
  --text-micro: 11px;

  --leading-tight: 1.15;
  --leading-heading: 1.25;
  --leading-body: 1.5;
}
```

## Mal: tres familias y Title Case

```css
h1 { font-family: "Playfair Display", serif; }
h2 { font-family: "Montserrat", sans-serif; text-transform: uppercase; }
.price { font-family: "Roboto Mono", monospace; }
.name { font-family: "Lato", sans-serif; }
```

```html
<button>AÑADIR AL CARRITO</button>
<h2>Ofertas De La Semana</h2>
```

Problemas: cuatro familias, mayúsculas sostenidas, Title Case, el precio compite por familia en vez de por peso.

## Bien: una familia, roles claros

```css
body {
  font-family: var(--font-ui);
  font-size: var(--text-body);
  line-height: var(--leading-body);
  color: var(--color-text);
}

.name {
  font-size: var(--text-body);
  font-weight: 500;
}

.price {
  font-size: var(--text-price);
  font-weight: 700;
  line-height: var(--leading-tight);
  font-variant-numeric: tabular-nums;
}

.installments {
  font-size: var(--text-micro);
  color: var(--color-text-muted);
}

.button {
  font-size: 14px;
  font-weight: 600;
}
```

```html
<button>Añadir al carrito</button>
<h2>Ofertas de la semana</h2>
```

## Sentence case: tabla de decisión

| Contexto | Formato | Ejemplo |
|---|---|---|
| Botón | Sentence case | `Añadir al carrito` |
| Badge | Sentence case | `Oferta` / `Nuevo` |
| Subtítulo | Sentence case | `También te puede gustar` |
| Label de campo | Sentence case | `Correo electrónico` |
| Sigla | Mayúsculas | `IVA`, `SKU` |
| Nombre propio | Capitalización propia | `Doña Tere` |
| Día / mes / idioma | Minúscula | `lunes`, `enero`, `español` |

## Nombres largos

```css
.card__name a {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  min-height: calc(2 * 1.35em);
  line-height: 1.35;
}
```

No centres el nombre si puede ocupar dos líneas. No uses `text-overflow: ellipsis` en una sola línea si el nombre es una parte clave de la decisión.

## Precios

- Usá el formato local: `$8.900` (es-AR) o `8,90 €` (es-ES), no mezcles.
- `font-variant-numeric: tabular-nums` evita el baile de anchos.
- El precio no necesita otra familia ni otro color de acento: necesita tamaño y peso.
- Las cuotas van en el mismo grupo, más chicas y en gris secundario.
