# CSS Anchor Positioning API

## Qué es

API nativa para **posicionar un elemento relativo a otro ("ancla")** sin JavaScript. Reemplaza librerías como Popper.js, Floating UI, Tether.

```css
/* Elemento ancla (referencia) */
.tooltip-trigger {
  anchor-name: --tooltip-anchor;
}

/* Elemento posicionado (flotante) */
.tooltip {
  position: absolute;
  position-anchor: --tooltip-anchor;
  position-try: flip-block, flip-inline;  /* fallback positions */
  position-area: top;                     /* área relativa al ancla */
}
```

---

## Conceptos clave

| Concepto | Propiedad | Qué hace |
|----------|-----------|----------|
| **Ancla** | `anchor-name` | Define un nombre (`--nombre`) en el elemento referencia |
| **Posicionado** | `position-anchor` | Vincula el elemento flotante a la ancla |
| **Área** | `position-area` | Posición relativa: `top`, `bottom`, `left`, `right`, `center`, combinaciones |
| **Fallbacks** | `position-try` / `@position-try` | Posiciones alternativas si no cabe |
| **Visibilidad** | `position-visibility` | Oculta si ancla está fuera de viewport / scrolleado |

---

## position-area: zonas de posicionamiento

```
┌─────────────────────────────────────┐
│        top-start   │   top          │  top-end
│        ┌───────────┴─────────────┐   │
│        │      top-start         │   │
│  left  │       top-center       │ right
│        │       top-end          │   │
├────────┼───────────┬────────────┼───┤
│        │           │            │   │
│ left   │  center   │  center    │   │ right
│        │           │            │   │
├────────┼───────────┼────────────┼───┤
│        │           │            │   │
│        │ bottom    │ bottom     │   │
│        │  start    │  center    │ bottom-end
└────────┴───────────┴────────────┴───┘
```

```css
/* Posiciones básicas */
position-area: top;        /* encima, centrado horizontal */
position-area: bottom;     /* debajo, centrado horizontal */
position-area: left;       /* a la izquierda, centrado vertical */
position-area: right;      /* a la derecha, centrado vertical */

/* Con alineación */
position-area: top start;     /* encima, alineado a la izquierda del ancla */
position-area: top end;       /* encima, alineado a la derecha */
position-area: bottom span-left;  /* debajo, ancho = ancla, alineado izquierda */

/* Span: el ancho/alto del posicionado = ancla */
position-area: top span-all;    /* mismo ancho que ancla, encima */
```

---

## position-try: fallbacks automáticos

```css
.tooltip {
  position-anchor: --tooltip-anchor;
  position-area: top;
  /* Si no cabe arriba, prueba abajo; si no, izquierda; si no, derecha */
  position-try: flip-block, flip-inline, flip-start, flip-end;
}

/* O con @position-try para control total */
@position-try --tooltip-flip {
  position-area: bottom;
}
@position-try --tooltip-flip-inline {
  position-area: left;
}

.tooltip {
  position-try: --tooltip-flip, --tooltip-flip-inline;
}
```

**Orden de prioridad**: el navegador prueba cada opción en orden hasta que el elemento cabe en el viewport (o contenedor con `overflow: hidden`).

---

## position-visibility: ocultar cuando no corresponde

```css
.tooltip {
  position-anchor: --tooltip-anchor;
  position-area: top;
  /* Oculta si la ancla está fuera del viewport o scrolleada */
  position-visibility: anchors-visible;
  /* O: siempre visible (default) */
  position-visibility: always;
}
```

| Valor | Comportamiento |
|-------|----------------|
| `always` | Siempre visible (default) |
| `anchors-visible` | Oculta si ancla no está visible (fuera de viewport, `display: none`, etc.) |
| `no-overflow` | Oculta si el posicionado se saldría del contenedor |

---

## Casos de uso UI

### 1. Tooltip simple

```html
<button class="tooltip-trigger" aria-describedby="tooltip-1">
  Información
</button>
<div id="tooltip-1" class="tooltip" role="tooltip">
  Esto es una ayuda contextual
</div>
```

```css
.tooltip-trigger {
  anchor-name: --tooltip-1;
}

.tooltip {
  position: absolute;
  position-anchor: --tooltip-1;
  position-area: top span-left;
  position-try: flip-block;
  position-visibility: anchors-visible;
  
  /* Estilos visuales */
  background: var(--color-tooltip-bg);
  color: var(--color-tooltip-text);
  padding: 0.5rem 0.75rem;
  border-radius: 0.375rem;
  font-size: 0.875rem;
  white-space: nowrap;
  z-index: 100;
}
```

### 2. Menú dropdown (combobox, select personalizado)

```html
<div class="dropdown">
  <button class="dropdown-trigger" aria-haspopup="listbox" aria-expanded="false">
    Ordenar <span class="caret">▼</span>
  </button>
  <ul class="dropdown-menu" role="listbox" hidden>
    <li role="option" aria-selected="true">Relevancia</li>
    <li role="option">Precio: menor a mayor</li>
    <li role="option">Precio: mayor a menor</li>
    <li role="option">Novedades</li>
  </ul>
</div>
```

```css
.dropdown-trigger {
  anchor-name: --dropdown-anchor;
}

.dropdown-menu {
  position: absolute;
  position-anchor: --dropdown-anchor;
  position-area: bottom span-all;
  position-try: flip-block;
  position-visibility: anchors-visible;
  
  /* Estilos */
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 0.5rem;
  box-shadow: var(--shadow-dropdown);
  padding: 0.5rem;
  min-width: 200px;
  max-height: 300px;
  overflow-y: auto;
  z-index: 100;
}

.dropdown-menu[hidden] { display: none; }
```

```js
// JS mínimo: solo toggle hidden + aria-expanded
const trigger = document.querySelector('.dropdown-trigger');
const menu = document.querySelector('.dropdown-menu');

trigger.addEventListener('click', () => {
  const open = menu.hidden;
  menu.hidden = !open;
  trigger.setAttribute('aria-expanded', String(open));
});

// Cerrar al click fuera
document.addEventListener('click', (e) => {
  if (!e.target.closest('.dropdown')) {
    menu.hidden = true;
    trigger.setAttribute('aria-expanded', 'false');
  }
});
```

### 3. Submenú navegación (mega menu)

```html
<nav class="nav">
  <button class="nav-item" aria-haspopup="true" aria-expanded="false">
    Categorías
  </button>
  <div class="mega-menu" role="menu" hidden>
    <div class="mega-menu__col">...</div>
    <div class="mega-menu__col">...</div>
  </div>
</nav>
```

```css
.nav-item { anchor-name: --mega-anchor; }

.mega-menu {
  position: fixed;  /* fixed para romper contenedores */
  position-anchor: --mega-anchor;
  position-area: bottom span-all;
  position-try: flip-block;
  position-visibility: anchors-visible;
  left: 0; right: 0;  /* ancho completo viewport */
  max-width: none;
}
```

### 4. Tooltip en tabla / grid (ancla en celda)

```css
.cell-with-tooltip {
  anchor-name: --cell-tooltip;
  position: relative;  /* necesario para anchor-name en algunos casos */
}

.cell-tooltip {
  position: absolute;
  position-anchor: --cell-tooltip;
  position-area: right span-top;
  position-try: flip-inline, flip-block;
}
```

### 5. Popover de formulario (help text, validación)

```html
<label for="password">Contraseña</label>
<div class="field-wrapper">
  <input id="password" type="password" aria-describedby="pwd-help">
  <button type="button" class="help-trigger" aria-describedby="pwd-help">?</button>
  <div id="pwd-help" class="popover" role="tooltip" hidden>
    Mínimo 8 caracteres, una mayúscula, un número
  </div>
</div>
```

```css
.help-trigger { anchor-name: --pwd-help; }

.popover {
  position: absolute;
  position-anchor: --pwd-help;
  position-area: right start;
  position-try: flip-inline, flip-block;
  position-visibility: anchors-visible;
  
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 0.5rem;
  padding: 0.75rem;
  width: 280px;
  box-shadow: var(--shadow-popover);
}
```

---

## Anclas implícitas (implícito `anchor-name`)

```html
<!-- Si el posicionado es hijo directo, hereda anchor-name del padre -->
<div class="parent" anchor-name="--parent">
  <div class="child" position-anchor: --parent>...</div>
</div>
```

```css
/* O usando anchor() function en valores */
.child {
  left: anchor(--parent left);
  top: anchor(--parent bottom);
}
```

---

## anchor() function: valores basados en ancla

```css
/* Posicionar usando coordenadas de la ancla */
.popover {
  position: absolute;
  left: anchor(--trigger right);   /* borde derecho de la ancla */
  top: anchor(--trigger center);   /* centro vertical de la ancla */
  transform: translateX(0.5rem);   /* gap */
}

/* Funciones disponibles */
anchor(--name start)      /* inline-start */
anchor(--name end)        /* inline-end */
anchor(--name center)     /* centro */
anchor(--name self-start) /* mismo lado que el posicionado */
anchor(--name self-end)   /* lado opuesto */
anchor(--name <length>%)  /* porcentaje del tamaño de la ancla */
```

---

## Múltiples anclas

```css
/* Posicionado puede referenciar múltiples anclas */
.floating-bar {
  position-anchor: --left-anchor, --right-anchor;
  left: anchor(--left-anchor right);
  right: anchor(--right-anchor left);
  /* Se estira entre dos anclas */
}
```

---

## Integración con Popover API (native)

```html
<!-- Popover API + Anchor Positioning = zero-JS positioning -->
<button popovertarget="my-popover" anchor-name="--popover-anchor">
  Abrir
</button>

<div id="my-popover" popover="auto" position-anchor="--popover-anchor" 
     position-area="bottom span-all" position-try="flip-block">
  Contenido del popover
</div>
```

> **Nota**: `popover` attribute maneja apertura/cierre, foco, light-dismiss. `anchor-positioning` maneja posición. Juntos = componente completo sin JS.

---

## Soporte navegador (2026)

| Feature | Chrome | Firefox | Safari | Edge |
|---------|--------|---------|--------|------|
| `anchor-name` / `position-anchor` | 125+ | 124+ (parcial) | 18+ (parcial) | 125+ |
| `position-area` | 125+ | 124+ | 18+ | 125+ |
| `position-try` / `@position-try` | 125+ | 124+ | 18+ | 125+ |
| `position-visibility` | 125+ | 124+ | 18+ | 125+ |
| `anchor()` function | 125+ | 124+ | 18+ | 125+ |

**Baseline Newly Available** (2025). Requiere polyfill para producción amplia (Floating UI tiene polyfill CSS).

---

## Fallback progresivo

```css
/* Base: posicionamiento absoluto tradicional (JS calcula coords) */
.tooltip {
  position: absolute;
  /* JS setea top/left via Floating UI */
}

/* Mejora: Anchor Positioning nativo */
@supports (anchor-name: --test) {
  .tooltip-trigger {
    anchor-name: --tooltip-anchor;
  }
  .tooltip {
    position-anchor: --tooltip-anchor;
    position-area: top;
    position-try: flip-block;
    /* JS ya no necesita calcular posición */
  }
}
```

```js
// JS: detectar soporte y desactivar Floating UI
const supportsAnchor = CSS.supports('anchor-name', '--test');

if (supportsAnchor) {
  // Desactivar posicionamiento JS; solo manejar open/close + ARIA
  floatingUIInstance.destroy();
}
```

---

## Polyfill (para uso hoy)

```bash
npm install @floating-ui/dom
```

```js
import { autoUpdate, computePosition, flip, shift, offset } from '@floating-ui/dom';

// Mientras no hay soporte nativo
if (!CSS.supports('anchor-name', '--test')) {
  autoUpdate(trigger, tooltip, () => {
    computePosition(trigger, tooltip, {
      placement: 'top',
      middleware: [offset(8), flip(), shift({ padding: 8 })],
    }).then(({ x, y, placement, middlewareData }) => {
      Object.assign(tooltip.style, {
        left: `${x}px`,
        top: `${y}px`,
        // data-placement para estilos CSS
      });
      tooltip.dataset.placement = placement;
    });
  });
}
```

---

## Checklist de adopción

- [ ] Identificar tooltips, dropdowns, popovers, menús que usan Floating UI/Popper
- [ ] Añadir `anchor-name` a triggers (botones, inputs, celdas)
- [ ] Migrar posicionamiento a `position-area` + `position-try`
- [ ] Añadir `position-visibility: anchors-visible` para auto-ocultar
- [ ] Mantener JS solo para: toggle open/close, ARIA, foco
- [ ] Testar fallbacks: flip-block, flip-inline, flip-start, flip-end
- [ ] Verificar en contenedores con `overflow: hidden` / scroll
- [ ] Testar en móvil (viewport chico = más fallbacks)
- [ ] Polyfill para navegadores sin soporte (Floating UI)
- [ ] Medir bundle size: ~3-5KB ahorrados al quitar Popper

---

## Limitaciones y gotchas

| Gotcha | Solución |
|--------|----------|
| `anchor-name` no funciona en `display: contents` | Usa wrapper con `position: relative` |
| Ancla dentro de `overflow: hidden` / scroll | `position-visibility: anchors-visible` oculta automático |
| `position: fixed` en posicionado rompe `position-area` | Usa `position: absolute` en contenedor posicionado |
| Múltiples tooltips abiertos = nombres duplicados | `anchor-name: --tooltip-{id}` único por instancia |
| No hay evento "posición cambió" | Usa `ResizeObserver` en posicionado si necesitas reaccionar |

---

## Referencias

- [CSS Anchor Positioning - MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_anchor_positioning)
- [CSS Anchor Positioning Level 1 Spec](https://www.w3.org/TR/css-anchor-position-1/)
- [Chrome: Anchor Positioning](https://developer.chrome.com/docs/css-ui/anchor-positioning)
- [Una Kravets: Anchor Positioning](https://una.im/css-anchor-positioning/)
- [Floating UI: Anchor Positioning Polyfill](https://floating-ui.com/docs/css-anchor-positioning)
- [Bramus: CSS Anchor Positioning](https://www.bram.us/2023/11/20/css-anchor-positioning/)