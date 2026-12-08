# @starting-style & transition-behavior: allow-discrete

## Qué son

Dos features CSS que permiten **animar propiedades discretas** (`display`, `overlay`, `content-visibility`) y definir **estilos iniciales** para animaciones de entrada ("entry animations") sin JavaScript.

| Feature | Qué resuelve |
|---------|--------------|
| `@starting-style` | Define estilos **antes** de que el elemento se renderice (para entry animations) |
| `transition-behavior: allow-discrete` | Permite transiciones en propiedades discretas: `display`, `overlay` |

---

## @starting-style

### El problema

```css
/* ANTES: imposible animar entrada de display:none sin JS */
.dialog {
  opacity: 0;
  transform: translateY(1rem);
  transition: opacity 200ms, transform 200ms;
}

.dialog[open] {
  opacity: 1;
  transform: translateY(0);
}
/* display:none → block no se puede transicionar */
```

### La solución: `@starting-style`

```css
.dialog {
  opacity: 0;
  transform: translateY(1rem);
  transition: opacity 200ms ease-out, transform 200ms ease-out,
              display 200ms ease-out, overlay 200ms ease-out;
  display: none;  /* oculto por defecto */
}

@starting-style {
  .dialog {
    opacity: 0;
    transform: translateY(1rem);
  }
}

.dialog[open] {
  opacity: 1;
  transform: translateY(0);
  display: block;  /* se muestra */
}
```

**Flujo:**
1. Navegador aplica `@starting-style` **antes** del primer paint
2. Elemento aparece con estilos de `@starting-style`
3. Transición a estilos finales (`.dialog[open]`)
4. `display` y `overlay` se transicionan gracias a `transition-behavior`

---

## transition-behavior: allow-discrete

### Propiedades discretas soportadas

| Propiedad | Valores | Qué permite |
|-----------|---------|-------------|
| `display` | `none` ↔ `block`/`flex`/`grid`/etc. | Fade in/out real |
| `overlay` | `hidden` ↔ `visible` | Top-layer (popover, dialog) |
| `content-visibility` | `hidden` ↔ `visible` | Skip rendering |
| `mix-blend-mode` | valores discretos | Transición de blend modes |

### Sintaxis

```css
.element {
  transition: opacity 200ms, display 200ms, overlay 200ms;
  transition-behavior: allow-discrete;  /* <-- habilita discrete */
}
```

### Valores

| Valor | Comportamiento |
|-------|----------------|
| `normal` (default) | Propiedades discretas cambian instantáneamente al final |
| `allow-discrete` | Propiedades discretas se transicionan (50% = flip) |

> **Nota**: La transición de propiedades discretas ocurre en el **punto medio (50%)** de la duración.

---

## Casos de uso UI

### 1. Modal / Dialog nativo con fade

```css
dialog {
  opacity: 0;
  transform: scale(0.95) translateY(0.5rem);
  transition: opacity 200ms ease-out, transform 200ms ease-out,
              display 200ms ease-out, overlay 200ms ease-out;
  transition-behavior: allow-discrete;
  display: none;
}

@starting-style {
  dialog {
    opacity: 0;
    transform: scale(0.95) translateY(0.5rem);
  }
}

dialog[open] {
  opacity: 1;
  transform: scale(1) translateY(0);
  display: flex;
}
```

### 2. Popover con animación

```css
[popover] {
  opacity: 0;
  transform: translateY(-0.5rem);
  transition: opacity 150ms ease-out, transform 150ms ease-out,
              display 150ms ease-out, overlay 150ms ease-out;
  transition-behavior: allow-discrete;
  display: none;
}

@starting-style {
  [popover] {
    opacity: 0;
    transform: translateY(-0.5rem);
  }
}

[popover]:popover-open {
  opacity: 1;
  transform: translateY(0);
  display: block;
}
```

### 3. Toast / Notificación

```css
.toast {
  opacity: 0;
  transform: translateX(100%);
  transition: opacity 200ms ease-out, transform 200ms ease-out,
              display 200ms ease-out;
  transition-behavior: allow-discrete;
  display: none;
}

@starting-style {
  .toast {
    opacity: 0;
    transform: translateX(100%);
  }
}

.toast.show {
  opacity: 1;
  transform: translateX(0);
  display: flex;
}

/* Salida */
.toast.hiding {
  opacity: 0;
  transform: translateX(100%);
  display: none;
}
```

### 4. Dropdown / Menú

```css
.dropdown-menu {
  opacity: 0;
  transform: translateY(-0.5rem);
  transition: opacity 150ms ease-out, transform 150ms ease-out,
              display 150ms ease-out;
  transition-behavior: allow-discrete;
  display: none;
  position: absolute;
  z-index: 100;
}

@starting-style {
  .dropdown-menu {
    opacity: 0;
    transform: translateY(-0.5rem);
  }
}

.dropdown-menu[open] {
  opacity: 1;
  transform: translateY(0);
  display: block;
}
```

### 5. Accordion con `<details>`

```css
details > summary {
  cursor: pointer;
  list-style: none;
}

details > summary::-webkit-details-marker { display: none; }

details[open] > .details-content {
  display: block;
}

.details-content {
  overflow: hidden;
  max-height: 0;
  opacity: 0;
  transition: max-height 250ms ease-out, opacity 200ms ease-out,
              display 250ms ease-out;
  transition-behavior: allow-discrete;
  display: none;
}

@starting-style {
  .details-content {
    max-height: 0;
    opacity: 0;
  }
}

details[open] .details-content {
  max-height: 500px;  /* o calc-size(auto) - ver abajo */
  opacity: 1;
  display: block;
}
```

### 5b. Accordion con `calc-size()` / `interpolate-size` (nuevo)

```css
/* Animar height: auto nativamente */
.details-content {
  overflow: hidden;
  opacity: 0;
  transition: opacity 200ms, height 250ms ease-out,
              display 250ms ease-out;
  transition-behavior: allow-discrete;
  display: none;
  /* Habilita interpolación de height: auto */
  interpolate-size: allow-keywords;
}

@starting-style {
  .details-content {
    height: 0;
    opacity: 0;
  }
}

details[open] .details-content {
  height: auto;  /* ¡se puede animar! */
  opacity: 1;
  display: block;
}
```

### 6. Tab panels

```css
.tab-panel {
  opacity: 0;
  transform: translateY(0.5rem);
  transition: opacity 200ms ease-out, transform 200ms ease-out,
              display 200ms ease-out;
  transition-behavior: allow-discrete;
  display: none;
}

@starting-style {
  .tab-panel {
    opacity: 0;
    transform: translateY(0.5rem);
  }
}

.tab-panel[active] {
  opacity: 1;
  transform: translateY(0);
  display: block;
}
```

### 7. Mobile nav drawer

```css
.nav-drawer {
  position: fixed;
  inset: 0;
  background: var(--color-surface);
  transform: translateX(100%);
  transition: transform 300ms ease-out, display 300ms ease-out, overlay 300ms ease-out;
  transition-behavior: allow-discrete;
  display: none;
  z-index: 1000;
}

@starting-style {
  .nav-drawer {
    transform: translateX(100%);
  }
}

.nav-drawer.open {
  transform: translateX(0);
  display: flex;
  overlay: visible;  /* top-layer */
}
```

---

## Combinación con View Transitions / Scroll-driven

```css
/* Entrada con scroll-driven + starting-style */
.reveal-on-scroll {
  animation: reveal auto both;
  animation-timeline: view();
  animation-range: entry 0% cover 30%;
  transition-behavior: allow-discrete;
}

@starting-style {
  .reveal-on-scroll {
    opacity: 0;
    transform: translateY(1rem);
    display: none;
  }
}

@keyframes reveal {
  from { opacity: 0; transform: translateY(1rem); display: none; }
  to { opacity: 1; transform: translateY(0); display: block; }
}
```

---

## Reducir movimiento

```css
@media (prefers-reduced-motion: reduce) {
  [transition-behavior] {
    transition-duration: 0.01ms !important;
  }
  @starting-style {
    /* No aplicar estilos iniciales animados */
  }
}
```

---

## Soporte navegador (2026)

| Feature | Chrome | Firefox | Safari | Edge |
|---------|--------|---------|--------|------|
| `@starting-style` | 117+ | 125+ | 17.4+ | 117+ |
| `transition-behavior: allow-discrete` | 117+ | 125+ | 17.4+ | 117+ |
| `interpolate-size` / `calc-size()` | 129+ | 129+ (parcial) | 18+ | 129+ |
| `overlay` property | 117+ | 125+ | 17.4+ | 117+ |

**Baseline Newly Available** (2024-2025). `interpolate-size`: **Newly Available** (2025).

---

## Fallback progresivo

```css
/* Base: sin animación de display */
.element {
  opacity: 0;
  transition: opacity 200ms;
}

.element.visible {
  opacity: 1;
}

/* Mejora: @starting-style + allow-discrete */
@supports (transition-behavior: allow-discrete) {
  .element {
    transition: opacity 200ms, display 200ms, overlay 200ms;
    transition-behavior: allow-discrete;
    display: none;
  }
  
  @starting-style {
    .element { opacity: 0; }
  }
  
  .element.visible {
    display: block;
  }
}
```

```js
// Detectar soporte
const supportsDiscrete = CSS.supports('transition-behavior', 'allow-discrete');
const supportsStartingStyle = CSS.supports('@starting-style', '{ opacity: 0 }');

if (!supportsDiscrete || !supportsStartingStyle) {
  // Fallback: usar clases .is-visible / .is-hidden + JS
}
```

---

## Checklist de adopción

- [ ] Identificar todos los overlays que usan `display: none` ↔ `block` (modals, toasts, dropdowns, drawers, tabs)
- [ ] Añadir `transition-behavior: allow-discrete` a transiciones existentes
- [ ] Definir `@starting-style` con estado inicial (opacity, transform)
- [ ] Asegurar que `display` y `overlay` están en la lista de `transition`
- [ ] Testar entrada Y salida (añadir clase `.hiding` para salida animada)
- [ ] Respetar `prefers-reduced-motion`
- [ ] Testar en navegadores sin soporte (fallback graceful)
- [ ] Para accordions: probar `interpolate-size: allow-keywords` + `height: auto`
- [ ] Verificar que no hay flash de contenido no estilizado (FOUC)

---

## Limitaciones y gotchas

| Gotcha | Solución |
|--------|----------|
| `@starting-style` solo funciona para **entrada** | Para salida, usa clase `.hiding` + JS `transitionend` |
| `display` transiciona en 50% de la duración | Ajusta `transition-duration` si se ve raro |
| `overlay` solo para top-layer (dialog, popover) | No funciona en elementos normales |
| `interpolate-size` requiere `overflow: hidden` | En contenedor animado |
| Nested `@starting-style` no heredado | Define en cada componente |

---

## Referencias

- [@starting-style - MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/@starting-style)
- [transition-behavior - MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/transition-behavior)
- [CSS Transitions Level 2 Spec](https://www.w3.org/TR/css-transitions-2/)
- [Chrome: @starting-style](https://developer.chrome.com/blog/starting-style/)
- [Una Kravets: @starting-style](https://una.im/starting-style/)
- [Bramus: transition-behavior](https://www.bram.us/2023/10/16/transition-behavior/)
- [interpolate-size / calc-size()](https://developer.chrome.com/blog/interpolate-size/)