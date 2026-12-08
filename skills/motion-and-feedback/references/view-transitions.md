# View Transitions API

## Qué es

API nativa para **transiciones visuales suaves entre estados del DOM** sin librerías. Dos modos:

| Modo | Qué conecta | Caso de uso típico |
|------|-------------|-------------------|
| **Same-document (SPA)** | Estado A → Estado B en el mismo documento | Navegación SPA, filtro de lista, detalle expandido, carrito side-panel |
| **Cross-document (MPA)** | Página A → Página B en navegación completa | Navegación tradicional, formulario → confirmación, checkout steps |

---

## Same-Document View Transitions (SPA)

### Flujo básico

```js
// 1. Capturar estado actual (antes del cambio DOM)
const transition = document.startViewTransition(async () => {
  // 2. Actualizar DOM (React/Vue/Svelte render, innerHTML, etc.)
  await updateUI(newState);
});

// 3. (Opcional) Esperar a que termine la animación
await transition.finished;
```

### CSS: nombrar elementos que participan

```css
/* Elemento que "morphing" entre estados */
.product-thumb {
  view-transition-name: product-image;
}

.product-title {
  view-transition-name: product-title;
}

.price {
  view-transition-name: price;
}
```

### CSS: personalizar la animación

```css
::view-transition-old(product-image),
::view-transition-new(product-image) {
  /* Animación por defecto: cross-fade + transform */
  animation-duration: 300ms;
  animation-timing-function: ease-out;
}

/* Personalizar: solo transform, sin fade */
::view-transition-old(product-title),
::view-transition-new(product-title) {
  animation-name: slide-title;
}

@keyframes slide-title {
  from { transform: translateY(-1rem); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

/* Root: fondo de la transición completa */
::view-transition {
  /* Fondo durante la transición */
  background: var(--color-surface);
}

/* Grupos: old = estado anterior, new = estado nuevo */
::view-transition-group(product-image) {
  animation-duration: 400ms;
}
```

---

## Casos de uso UI comunes

### 1. Tarjeta → Ficha de producto (morphing)

```html
<!-- Lista: tarjeta -->
<article class="card" style="--vt-name: card-123;">
  <img class="card__img" src="thumb.jpg" alt="">
  <h3 class="card__title">Jabón de lavanda</h3>
  <span class="card__price">$12.990</span>
</article>

<!-- Detalle: ficha (mismo DOM, vista distinta) -->
<section class="pdp" style="--vt-name: card-123;">
  <img class="pdp__hero" src="hero.jpg" alt="">
  <h1 class="pdp__title">Jabón de lavanda</h1>
  <span class="pdp__price">$12.990</span>
</section>
```

```css
/* Mismo view-transition-name en ambos estados */
.card__img, .pdp__hero { view-transition-name: var(--vt-name); }
.card__title, .pdp__title { view-transition-name: calc(var(--vt-name) + "-title"); }
.card__price, .pdp__price { view-transition-name: calc(var(--vt-name) + "-price"); }
```

```js
// Navegación SPA
function navigateToProduct(id) {
  document.startViewTransition(async () => {
    await router.push(`/product/${id}`);  // React Router, Vue Router, etc.
  });
}
```

### 2. Lista → Grid / Filtro

```js
function applyFilter(category) {
  document.startViewTransition(() => {
    products.forEach(p => p.dataset.category = category);
    // O: render nuevo array filtrado
    renderProducts(filteredProducts);
  });
}
```

```css
.product-card {
  view-transition-name: product-card;  /* ¡Cuidado: nombres duplicados! */
}

/* Solución: nombre único por item */
.product-card {
  view-transition-name: product-card-attr(data-id);
}
```

### 3. Carrito side-panel / drawer

```js
function openCart() {
  document.startViewTransition(() => {
    document.body.classList.add('cart-open');
    cartDrawer.showModal();
  });
}

function closeCart() {
  document.startViewTransition(() => {
    cartDrawer.close();
    document.body.classList.remove('cart-open');
  });
}
```

```css
.cart-drawer {
  view-transition-name: cart-drawer;
}

::view-transition-old(cart-drawer),
::view-transition-new(cart-drawer) {
  animation-duration: 300ms;
  animation-timing-function: cubic-bezier(0.2, 0, 0, 1);
}
```

### 4. Expansión de acordeón / disclosure

```css
.accordion__panel {
  view-transition-name: accordion-panel;
}

::view-transition-old(accordion-panel),
::view-transition-new(accordion-panel) {
  animation-duration: 250ms;
}
```

---

## Cross-Document View Transitions (MPA)

### Requisitos

1. **Mismo origen** (same-origin) o `Cross-Origin-Opener-Policy: same-origin`
2. **HTTPS** (o localhost)
3. Navegación real (`<a href>`, `form submit`, `window.location`)

### HTML: opt-in en ambas páginas

```html
<!-- Página origen -->
<meta name="view-transition" content="same-origin">

<!-- Página destino -->
<meta name="view-transition" content="same-origin">
```

O via HTTP header:
```
View-Transition: same-origin
```

### CSS: elementos compartidos

```css
/* En AMBAS páginas: mismo nombre para elementos que morph */
.hero-image { view-transition-name: hero; }
.page-title { view-transition-name: title; }
.cta-button { view-transition-name: cta; }
```

### Personalizar animación cross-document

```css
/* Página origen: salida */
@view-transition {
  navigation: auto;  /* o 'none' para desactivar */
}

/* Animación de salida (página actual) */
::view-transition-old(root) {
  animation: fade-out 200ms ease-in forwards;
}

/* Animación de entrada (página nueva) */
::view-transition-new(root) {
  animation: fade-in 200ms ease-out;
}

@keyframes fade-out {
  to { opacity: 0; transform: scale(0.98); }
}
@keyframes fade-in {
  from { opacity: 0; transform: scale(1.02); }
  to { opacity: 1; transform: scale(1); }
}
```

### Elementos que NO morph (solo fade)

```css
/* Elementos sin view-transition-name: cross-fade automático */
::view-transition-old(root),
::view-transition-new(root) {
  animation-duration: 300ms;
}
```

---

## Pseudos y estructura del árbol de transición

```
::view-transition (raíz)
├── ::view-transition-group(<name>)  ← contenedor que anima posición/tamaño
│   ├── ::view-transition-image-pair(<name>)
│   │   ├── ::view-transition-old(<name>)  ← snapshot estado anterior
│   │   └── ::view-transition-new(<name>)  ← snapshot estado nuevo
```

### Selectores útiles

```css
/* Todos los grupos */
::view-transition-group(*) { animation-duration: 300ms; }

/* Solo imágenes (no texto) */
::view-transition-image-pair(*) { /* ... */ }

/* Solo snapshots old */
::view-transition-old(*) { /* ... */ }

/* Solo snapshots new */
::view-transition-new(*) { /* ... */ }

/* Root (todo el documento) */
::view-transition-old(root) { /* ... */ }
::view-transition-new(root) { /* ... */ }
```

---

## Integración con frameworks

### React (useViewTransition hook)

```jsx
import { useViewTransition } from 'react-view-transition';  // o custom hook

function ProductCard({ product, onClick }) {
  const { capture } = useViewTransition(`product-${product.id}`);
  
  return (
    <article 
      style={{ viewTransitionName: `product-${product.id}` }}
      onClick={() => capture(() => onClick(product.id))}
    >
      <img style={{ viewTransitionName: `product-${product.id}-img` }} />
      <h3 style={{ viewTransitionName: `product-${product.id}-title` }} />
    </article>
  );
}
```

### Custom hook minimalista

```js
// useViewTransition.js
import { startViewTransition } from './view-transition-polyfill';  // o nativo

export function useViewTransition(name) {
  const capture = useCallback((callback) => {
    if (!document.startViewTransition) {
      return callback();  // fallback sin animación
    }
    const transition = document.startViewTransition(callback);
    return transition.finished;
  }, []);
  
  return { capture };
}
```

### Vue / Svelte

```vue
<!-- Vue: <TransitionGroup> con view-transition-name -->
<Teleport to="body">
  <TransitionGroup name="vt" tag="div">
    <ProductCard 
      v-for="p in products" 
      :key="p.id"
      :style="{ viewTransitionName: `product-${p.id}` }"
    />
  </TransitionGroup>
</Teleport>
```

```svelte
<!-- Svelte: action personalizada -->
<script>
  function viewTransition(node, name) {
    node.style.viewTransitionName = name;
    return {
      update(newName) { node.style.viewTransitionName = newName; }
    };
  }
</script>

<div use:viewTransition={`product-${product.id}`}>...</div>
```

---

## Fallback y detección de soporte

```js
// Detección
const supportsVT = 'startViewTransition' in document;

// Polyfill opcional (solo same-document)
if (!supportsVT) {
  // Fallback: CSS transitions normales en class toggle
  document.startViewTransition = async (callback) => {
    document.body.classList.add('vt-fallback');
    await callback();
    document.body.classList.remove('vt-fallback');
    return { finished: Promise.resolve() };
  };
}
```

```css
/* Fallback CSS para navegadores sin VT */
.vt-fallback .card { transition: transform 200ms, opacity 200ms; }
.vt-fallback .card.exit { transform: scale(0.9); opacity: 0; }
.vt-fallback .card.enter { transform: scale(1.1); opacity: 0; }
```

---

## Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  /* Desactivar TODAS las view transitions */
  ::view-transition-group(*),
  ::view-transition-old(*),
  ::view-transition-new(*) {
    animation: none !important;
    transition: none !important;
  }
  
  /* O: solo desactivar root, mantener morphs simples */
  ::view-transition-old(root),
  ::view-transition-new(root) {
    animation: none !important;
  }
}
```

```js
// JS: respetar preferencia antes de iniciar
function safeStartViewTransition(callback) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return callback();  // sin animación
  }
  return document.startViewTransition(callback);
}
```

---

## Accesibilidad

| Aspecto | Recomendación |
|---------|---------------|
| **Foco** | El foco debe terminar en elemento lógico tras la transición |
| **Anuncios** | Cambios de página/estado: `aria-live="polite"` en contenedor |
| **Reduced motion** | Siempre respetar (ver arriba) |
| **Parpadeo** | No usar animaciones > 3Hz; VT nativo no parpadea |
| **Navegación teclado** | `Tab` order predecible tras transición |

```js
// Asegurar foco tras transición SPA
document.startViewTransition(async () => {
  await updateUI(newState);
  // Foco al primer elemento interactivo o heading
  const target = document.querySelector('[autofocus]') || document.querySelector('h1');
  target?.focus();
});
```

---

## Performance y mejores prácticas

| Práctica | Por qué |
|----------|---------|
| **Pocos `view-transition-name`** | Cada nombre crea snapshots (memoria, paint) |
| **Nombres únicos por item** | `product-123`, no `product-card` duplicado |
| **Evitar `view-transition-name` en listas grandes** | Solo en items visibles o "hero" |
| **`will-change: transform` en elementos VT** | Hint al compositor (pero no abuses) |
| **Duración ≤ 300ms** | Transiciones largas = sensación de lentitud |
| **No animar `root` en SPA complejas** | Snapshots del documento completo = costoso |

### Qué NO morphing (dejar cross-fade automático)

- Fondos de página completos
- Textos de párrafo largos
- Listas de muchos items
- Elementos que cambian drásticamente de tamaño/contenido

### Qué SÍ morphing

- Hero image → detail image
- Título de tarjeta → título de ficha
- Precio → precio (mismo valor, distinto tamaño)
- Botón CTA → botón CTA
- Avatar usuario → header avatar

---

## Debugging

```css
/* Visualizar snapshots en DevTools */
::view-transition-old(*) { outline: 2px solid red; }
::view-transition-new(*) { outline: 2px solid green; }
::view-transition-group(*) { outline: 2px solid blue; }
```

En DevTools:
- **Elements** → buscar `::view-transition` pseudo-elementos
- **Animations** panel → ver keyframes de VT
- **Performance** → grabar transición → buscar "View Transition" en timeline

---

## Soporte navegador (2026)

| Feature | Chrome | Firefox | Safari | Edge |
|---------|--------|---------|--------|------|
| Same-document VT | 111+ | 125+ | 18+ | 111+ |
| Cross-document VT | 111+ | 125+ (parcial) | 18+ | 111+ |
| `view-transition-name` | 111+ | 125+ | 18+ | 111+ |
| `::view-transition-*` pseudos | 111+ | 125+ | 18+ | 111+ |
| `@view-transition` at-rule | 111+ | 125+ | 18+ | 111+ |

**Baseline Widely Available**: Same-document (2024). Cross-document: **Baseline Newly Available** (2025).

---

## Checklist de adopción

- [ ] Identificar transiciones de alto valor: tarjeta→detalle, lista→detalle, panel lateral
- [ ] Asignar `view-transition-name` únicos y semánticos (`product-123-img`, no `img`)
- [ ] Implementar `document.startViewTransition()` en router SPA
- [ ] Añadir `<meta name="view-transition" content="same-origin">` para MPA
- [ ] Personalizar animaciones solo donde aporte valor (no todo)
- [ ] Respetar `prefers-reduced-motion` (desactivar o simplificar)
- [ ] Verificar foco tras transición
- [ ] Testar en móvil (performance, memoria)
- [ ] Fallback graceful para navegadores sin soporte
- [ ] Medir CLS: VT no debe causar layout shift inesperado

---

## Ejemplo completo: E-commerce card → PDP

```html
<!-- Card en lista -->
<article class="card" data-product-id="123">
  <img class="card__img" src="thumb.jpg" alt="Jabón de lavanda"
       style="view-transition-name: product-123-img;">
  <h3 class="card__title" style="view-transition-name: product-123-title;">
    Jabón de lavanda
  </h3>
  <span class="card__price" style="view-transition-name: product-123-price;">
    $12.990
  </span>
  <button class="card__cta" onclick="navigateToProduct(123)">
    Ver detalle
  </button>
</article>

<!-- PDP (mismo DOM, vista distinta via CSS/JS) -->
<section class="pdp" hidden data-product-id="123">
  <img class="pdp__hero" src="hero.jpg" alt="Jabón de lavanda"
       style="view-transition-name: product-123-img;">
  <h1 class="pdp__title" style="view-transition-name: product-123-title;">
    Jabón de lavanda
  </h1>
  <span class="pdp__price" style="view-transition-name: product-123-price;">
    $12.990
  </span>
  <button class="pdp__cta">Añadir al carrito</button>
</section>
```

```js
function navigateToProduct(id) {
  const card = document.querySelector(`[data-product-id="${id}"]`);
  const pdp = document.querySelector(`.pdp[data-product-id="${id}"]`);
  
  if (!document.startViewTransition) {
    showPDP(pdp);
    return;
  }
  
  document.startViewTransition(() => {
    card.hidden = true;
    pdp.hidden = false;
    window.scrollTo(0, 0);
  }).finished.then(() => {
    pdp.querySelector('h1')?.focus();
  });
}
```

```css
/* Animaciones personalizadas solo para elementos clave */
::view-transition-group(product-123-img) {
  animation-duration: 400ms;
  animation-timing-function: cubic-bezier(0.2, 0, 0, 1);
}

::view-transition-group(product-123-title),
::view-transition-group(product-123-price) {
  animation-duration: 300ms;
}

/* Root: cross-fade suave para el resto */
::view-transition-old(root),
::view-transition-new(root) {
  animation-duration: 250ms;
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  ::view-transition-group(*),
  ::view-transition-old(*),
  ::view-transition-new(*) {
    animation: none !important;
  }
}
```

---

## Referencias

- [View Transitions API - MDN](https://developer.mozilla.org/en-US/docs/Web/API/View_Transitions_API)
- [CSS View Transitions Module Level 1](https://www.w3.org/TR/css-view-transitions-1/)
- [Chrome: View Transitions](https://developer.chrome.com/docs/css-ui/view-transitions)
- [Jake Archibald: View Transitions](https://jakearchibald.com/2023/view-transitions/)
- [Bramus: View Transitions Deep Dive](https://www.bram.us/2023/05/04/view-transitions-api-explainer/)
- [WebKit: View Transitions in Safari](https://webkit.org/blog/15016/view-transitions-in-safari/)