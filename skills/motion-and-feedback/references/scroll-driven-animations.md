# Scroll-Driven Animations

## Qué es

Animaciones **controladas por la posición del scroll** (o del viewport) en lugar del tiempo. Nativo, sin JS, performante (runs on compositor).

Dos tipos:

| Tipo | Qué anima | Caso de uso |
|------|-----------|-------------|
| **Scroll Progress Timeline** | Progreso del scroll del contenedor | Parallax, indicador de scroll, reveal al entrar/salir |
| **View Progress Timeline** | Visibilidad de un elemento en el viewport | Entrada/salida de elementos, sticky headers, lazy animations |

---

## Sintaxis básica

### 1. Scroll Progress Timeline (`animation-timeline: scroll()`)

```css
/* Animación ligada al scroll del contenedor más cercano con overflow */
@keyframes progress {
  from { transform: scaleX(0); }
  to { transform: scaleX(1); }
}

.scroll-indicator {
  position: fixed;
  top: 0; left: 0; right: 0;
  height: 4px;
  background: var(--color-primary);
  transform-origin: left;
  animation: progress auto linear;
  animation-timeline: scroll();  /* <-- clave */
}
```

### 2. View Progress Timeline (`animation-timeline: view()`)

```css
@keyframes fade-in-up {
  from { opacity: 0; transform: translateY(2rem); }
  to { opacity: 1; transform: translateY(0); }
}

.reveal {
  animation: fade-in-up auto linear;
  animation-timeline: view();  /* <-- viewport del elemento */
  animation-range: entry 0% cover 50%;  /* cuándo empieza/termina */
}
```

---

## Propiedades clave

| Propiedad | Valores | Qué controla |
|-----------|---------|--------------|
| `animation-timeline` | `scroll()` / `view()` / `--name` | Fuente del progreso (0-1) |
| `animation-range` | `start` / `end` / `entry` / `exit` / `cover` / `contain` + % | Qué parte del scroll/viewport mapea a 0-1 |
| `animation-range-start` / `animation-range-end` | `<percentage>` / `<length>` / `auto` | Inicio/fin granular |

### `animation-range` valores

```css
/* Scroll timeline */
animation-range: 0% 100%;           /* todo el scroll */
animation-range: 0 500px;           /* primeros 500px */
animation-range: entry 0% exit 100%; /* entry/exit solo en view() */

/* View timeline - fases: */
entry          /* elemento entra en viewport */
exit           /* elemento sale del viewport */
cover          /* elemento cubre viewport completamente */
contain        /* elemento está contenido en viewport */
```

```css
/* Ejemplos view() */
animation-range: entry 0% entry 100%;      /* solo mientras entra */
animation-range: entry 0% cover 50%;       /* entra hasta mitad cubierta */
animation-range: cover 0% exit 100%;       /* cubierta completa hasta sale */
animation-range: contain 0% contain 100%;  /* solo mientras totalmente visible */
```

---

## Casos de uso UI

### 1. Indicador de progreso de scroll (top bar)

```css
.scroll-progress {
  position: fixed;
  top: 0; left: 0; right: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--color-primary), var(--color-accent));
  transform: scaleX(0);
  transform-origin: left;
  z-index: 1000;
  animation: progress auto linear;
  animation-timeline: scroll(root);  /* root = viewport principal */
}

@keyframes progress {
  to { transform: scaleX(1); }
}
```

### 2. Parallax hero

```css
.hero {
  position: relative;
  height: 60vh;
  overflow: hidden;
}

.hero__image {
  position: absolute;
  inset: 0;
  object-fit: cover;
  animation: parallax auto linear;
  animation-timeline: scroll(self);  /* scroll del contenedor .hero */
}

@keyframes parallax {
  from { transform: translateY(0); }
  to { transform: translateY(-30%); }  /* se mueve más lento que scroll */
}
```

### 3. Reveal al scroll (entrada/salida)

```css
.reveal {
  opacity: 0;
  transform: translateY(1.5rem);
  animation: reveal auto both;
  animation-timeline: view();
  animation-range: entry 0% cover 30%;
}

.reveal--fast {
  animation-range: entry 0% cover 15%;
}

.reveal--slow {
  animation-range: entry 0% cover 50%;
}

@keyframes reveal {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

### 4. Sticky header con sombra al hacer scroll

```css
.header {
  position: sticky;
  top: 0;
  background: var(--color-surface);
  z-index: 100;
  box-shadow: none;
  animation: header-shadow auto both;
  animation-timeline: scroll(root);
  animation-range: 0 100px;  /* activar tras 100px de scroll */
}

@keyframes header-shadow {
  to { box-shadow: var(--shadow-header); }
}
```

### 5. Elemento que se "pega" y cambia estilo (sticky + view)

```css
.sidebar {
  position: sticky;
  top: 1rem;
  align-self: flex-start;
  
  /* Cambiar estilo cuando llega al tope */
  animation: sidebar-pin auto both;
  animation-timeline: view(self);
  animation-range: entry-crossing 0% entry-crossing 100%;
}

@keyframes sidebar-pin {
  from { box-shadow: none; }
  to { box-shadow: var(--shadow-sticky); }
}
```

### 6. Carrusel con scroll-snap + animación de indicador

```css
.carousel {
  display: flex;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-padding: 1rem;
}

.carousel__slide {
  flex: 0 0 80%;
  scroll-snap-align: start;
  scroll-snap-stop: always;
}

/* Indicador de slide activo */
.carousel__indicator {
  animation: indicator auto linear;
  animation-timeline: scroll(self);
}

@keyframes indicator {
  from { transform: translateX(0); }
  to { transform: translateX(calc(100% - 100% / var(--slides))); }
}
```

### 7. Reading progress en artículo

```css
.article {
  /* timeline con nombre para reusar */
  animation-timeline: --article-scroll;
}

.article::before {
  content: "";
  position: fixed;
  top: 0; left: 0; right: 0;
  height: 4px;
  background: var(--color-primary);
  transform: scaleX(0);
  transform-origin: left;
  animation: progress auto linear;
  animation-timeline: --article-scroll;
}

/* JS para registrar timeline nombrado */
```

```js
// Scroll-driven animations named timeline (experimental)
if ('ScrollTimeline' in window) {
  const article = document.querySelector('.article');
  const timeline = new ScrollTimeline({
    source: document.documentElement,  // o contenedor específico
    orientation: 'block',
    scrollOffsets: [
      { target: article, edge: 'start', threshold: 1 },
      { target: article, edge: 'end', threshold: 0 },
    ],
  });
  // Usar en CSS: animation-timeline: --article-scroll;
}
```

---

## Combinación con `@starting-style` y `transition-behavior`

```css
/* Entrada animada con view() + starting-style para display */
.reveal-card {
  opacity: 0;
  transform: translateY(1rem);
  transition: opacity 0.4s ease-out, transform 0.4s ease-out,
              display 0.4s ease-out, overlay 0.4s ease-out;
  display: none;
}

@starting-style {
  .reveal-card {
    opacity: 0;
    transform: translateY(1rem);
  }
}

.reveal-card.is-visible {
  display: block;
  opacity: 1;
  transform: translateY(0);
}

/* O puramente con view() + allow-discrete */
.reveal-auto {
  animation: reveal-auto both;
  animation-timeline: view();
  animation-range: entry 0% cover 30%;
  transition-behavior: allow-discrete;  /* permite animar display */
}

@keyframes reveal-auto {
  from { opacity: 0; transform: translateY(1rem); display: none; }
  to { opacity: 1; transform: translateY(0); display: block; }
}
```

---

## Reducir movimiento (`prefers-reduced-motion`)

```css
@media (prefers-reduced-motion: reduce) {
  [animation-timeline] {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
}
```

---

## Soporte navegador (2026)

| Feature | Chrome | Firefox | Safari | Edge |
|---------|--------|---------|--------|------|
| `animation-timeline: scroll()` | 115+ | 113+ (parcial) | 18+ | 115+ |
| `animation-timeline: view()` | 115+ | 113+ (parcial) | 18+ | 115+ |
| `animation-range` | 115+ | 113+ | 18+ | 115+ |
| Named ScrollTimeline (JS) | 115+ | No | No | 115+ |

**Baseline Newly Available** (2024). Firefox: soporte parcial (solo `scroll()`, no `view()` en algunas versiones).

---

## Polyfill / Fallback

```css
/* Fallback: IntersectionObserver + CSS classes */
.reveal {
  opacity: 0;
  transform: translateY(1.5rem);
  transition: opacity 0.6s ease-out, transform 0.6s ease-out;
}

.reveal.is-visible {
  opacity: 1;
  transform: translateY(0);
}
```

```js
// Fallback JS para navegadores sin soporte
if (!CSS.supports('animation-timeline', 'view()')) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}
```

---

## Performance y mejores prácticas

| Práctica | Por qué |
|----------|---------|
| Animar solo `transform` / `opacity` | Compositor thread, no main thread |
| Evitar `animation-range` con lengths en `view()` | `entry`/`cover`/`contain` son más robustos |
| Usar `will-change: transform` con moderación | Hint al compositor, pero consume memoria |
| No animar propiedades de layout (`width`, `height`, `top`) | Forza layout/paint en cada frame |
| Testar en móvil de gama baja | Scroll-driven animations pueden causar jank |

---

## Debugging

```css
/* Visualizar timeline en DevTools */
@keyframes debug-timeline {
  from { background: red; }
  to { background: green; }
}

.debug-timeline {
  animation: debug-timeline auto linear;
  animation-timeline: scroll();
  animation-range: 0 100vh;
}
```

En DevTools:
- **Animations panel** → ver timeline, rango, progreso
- **Performance** → grabar scroll → buscar "Animation" en main thread / compositor

---

## Checklist de adopción

- [ ] Identificar casos de uso: progress bar, parallax, reveal, sticky effects
- [ ] Usar `view()` para reveals de elementos (entry/cover)
- [ ] Usar `scroll(root)` para indicadores globales
- [ ] Definir `animation-range` apropiado (no 0-100% por defecto)
- [ ] Añadir `@media (prefers-reduced-motion: reduce)` para desactivar
- [ ] Implementar fallback IntersectionObserver para navegadores sin soporte
- [ ] Testar performance en móvil (60fps durante scroll)
- [ ] Verificar que no hay layout shift (CLS) por animaciones
- [ ] Documentar timelines nombrados si se usan

---

## Referencias

- [Scroll-Driven Animations - MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations)
- [CSS Scroll-Driven Animations Spec](https://www.w3.org/TR/scroll-animations-1/)
- [Chrome: Scroll-Driven Animations](https://developer.chrome.com/docs/css-ui/scroll-driven-animations)
- [Bramus: Scroll-Driven Animations](https://www.bram.us/2023/05/05/scroll-driven-animations/)
- [Una Kravets: Scroll-Driven Animations](https://una.im/scroll-driven-animations/)
- [WebKit: Scroll-Driven Animations](https://webkit.org/blog/15163/scroll-driven-animations/)