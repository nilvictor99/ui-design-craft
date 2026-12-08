# Native `<details>` / `<summary>` — Accordions & Disclosures sin JS

## Qué es

Elementos HTML nativos para **contenido colapsable/expandible** accesible, sin JavaScript. El navegador maneja: estado, foco, teclado (Enter/Space), ARIA, animaciones (con CSS).

```html
<details>
  <summary>¿Cuál es la política de devoluciones?</summary>
  <p>Tienes 30 días para devolver productos sin usar...</p>
</details>
```

---

## Por qué usar nativo vs JS

| Aspecto | `<details>`/`<summary>` | JS Accordion |
|---------|-------------------------|--------------|
| **Accesibilidad** | Nativa (ARIA, foco, teclado) | Requiere implementación manual |
| **JS** | 0 bytes | ~2-5 KB |
| **SSR/SEO** | Contenido en HTML | Puede estar oculto |
| **Print** | Se expande al imprimir | Requiere estilos print |
| **Buscar en página** | Funciona (Ctrl+F) | Contenido oculto no se encuentra |
| **Animaciones** | CSS nativo (`@starting-style`, `interpolate-size`) | JS + CSS |

---

## HTML básico

```html
<!-- Simple -->
<details>
  <summary>Título visible</summary>
  <div>Contenido colapsable</div>
</details>

<!-- Abierto por defecto -->
<details open>
  <summary>Ya visible</summary>
  <div>Contenido</div>
</details>

<!-- Grupo: solo uno abierto a la vez (accordion) -->
<details name="faq-group">
  <summary>Pregunta 1</summary>
  <div>Respuesta 1</div>
</details>
<details name="faq-group">
  <summary>Pregunta 2</summary>
  <div>Respuesta 2</div>
</details>
```

### Atributos clave

| Atributo | En | Qué hace |
|----------|-----|----------|
| `open` | `<details>` | Estado inicial abierto |
| `name` | `<details>` | Grupo exclusivo (solo uno abierto) |
| `popover` | `<details>` | (Experimental) Comportamiento popover |

---

## CSS: Estilos base + animaciones

### 1. Reset y estilos base

```css
details {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  overflow: hidden;  /* para animaciones */
}

summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 1.25rem;
  cursor: pointer;
  font-weight: 500;
  list-style: none;  /* quita marcador default */
  user-select: none;
}

summary::-webkit-details-marker { display: none; }  /* Safari/Chrome */

summary::after {
  content: "";
  width: 0; height: 0;
  border-left: 5px solid transparent;
  border-right: 5px solid transparent;
  border-top: 6px solid var(--color-text-muted);
  margin-left: 0.75rem;
  flex-shrink: 0;
  transition: transform 200ms ease-out;
}

details[open] summary::after {
  transform: rotate(180deg);
}

details > *:not(summary) {
  padding: 0 1.25rem 1.25rem;
}
```

### 2. Animación de entrada/salida (moderna)

```css
details > div {
  /* Habilita animar height: auto */
  interpolate-size: allow-keywords;
  overflow: hidden;
  
  /* Transición */
  transition: height 250ms ease-out, opacity 200ms ease-out,
              display 250ms ease-out;
  transition-behavior: allow-discrete;
  display: none;  /* oculto cuando cerrado */
}

@starting-style {
  details > div {
    height: 0;
    opacity: 0;
  }
}

details[open] > div {
  height: auto;  /* ¡animable gracias a interpolate-size! */
  opacity: 1;
  display: block;
}
```

> **Requisitos**: `interpolate-size: allow-keywords` + `transition-behavior: allow-discrete` + `@starting-style`

### 3. Animación alternativa (max-height, sin interpolate-size)

```css
details > div {
  max-height: 0;
  opacity: 0;
  overflow: hidden;
  transition: max-height 300ms ease-out, opacity 200ms ease-out;
}

details[open] > div {
  max-height: 1000px;  /* valor mayor al contenido máximo */
  opacity: 1;
}
```

### 4. Con `@starting-style` + `display` (sin height auto)

```css
details > div {
  opacity: 0;
  transform: translateY(-0.5rem);
  transition: opacity 200ms ease-out, transform 200ms ease-out,
              display 200ms ease-out;
  transition-behavior: allow-discrete;
  display: none;
}

@starting-style {
  details > div {
    opacity: 0;
    transform: translateY(-0.5rem);
  }
}

details[open] > div {
  opacity: 1;
  transform: translateY(0);
  display: block;
}
```

---

## Accesibilidad (ya incluido, pero verificar)

| Feature | Nativo | Qué verificar |
|---------|--------|---------------|
| Teclado | Enter/Space en `<summary>` | `summary` enfocable, visible focus |
| ARIA | `aria-expanded` en summary | Se actualiza solo |
| Foco | Permanece en summary al toggle | No salta inesperadamente |
| Lectores | Anuncia estado | Testar con NVDA/VoiceOver |
| `name` group | `aria-controls` implícito | Solo uno abierto |

### Focus visible obligatorio

```css
summary:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
  border-radius: var(--radius-sm);
}
```

---

## Patrones UI comunes

### 1. FAQ / Help section

```html
<section class="faq" aria-labelledby="faq-title">
  <h2 id="faq-title">Preguntas frecuentes</h2>
  
  <details name="faq">
    <summary>¿Cuánto tarda el envío?</summary>
    <div class="faq__answer">
      <p>Envíos a Peninsula: 24-48h laborables...</p>
    </div>
  </details>
  
  <details name="faq">
    <summary>¿Cómo devuelvo un producto?</summary>
    <div class="faq__answer">
      <p>Accede a tu cuenta, selecciona el pedido...</p>
    </div>
  </details>
</section>
```

### 2. Filtros colapsables (sidebar)

```html
<aside class="filters">
  <details open>
    <summary>Categorías</summary>
    <fieldset class="filter-group">
      <legend class="sr-only">Categorías</legend>
      <label><input type="checkbox" name="cat" value="jabon"> Jabones</label>
      <label><input type="checkbox" name="cat" value="crema"> Cremas</label>
    </fieldset>
  </details>
  
  <details>
    <summary>Precio</summary>
    <div class="price-range">...</div>
  </details>
</aside>
```

```css
.filters details { border: none; background: transparent; }
.filters summary { padding: 0.5rem 0; font-size: 0.875rem; }
.filters summary::after { border-top-color: var(--color-primary); }
```

### 3. Formulario con secciones colapsables

```html
<form>
  <details open>
    <summary>Datos personales</summary>
    <div class="form-grid">
      <label>Nombre <input name="nombre" required></label>
      <label>Email <input name="email" type="email" required></label>
    </div>
  </details>
  
  <details>
    <summary>Dirección de envío</summary>
    <div class="form-grid">
      <label>Calle <input name="calle"></label>
      <label>Ciudad <input name="ciudad"></label>
      <label>CP <input name="cp" pattern="[0-9]{5}"></label>
    </div>
  </details>
  
  <details>
    <summary>Facturación (opcional)</summary>
    <div class="form-grid">...</div>
  </details>
</form>
```

### 4. Table of contents / Navigation

```html
<nav class="toc" aria-label="Tabla de contenidos">
  <details open>
    <summary>Capítulos</summary>
    <ol>
      <li><a href="#intro">Introducción</a></li>
      <li><a href="#metodos">Métodos</a></li>
      <li><a href="#resultados">Resultados</a></li>
    </ol>
  </details>
</nav>
```

### 5. Disclosure de contraseña / campo sensible

```html
<div class="field">
  <label for="pwd">Contraseña</label>
  <div class="field__input-wrapper">
    <input id="pwd" name="password" type="password" autocomplete="current-password">
    <details>
      <summary aria-label="Mostrar contraseña">
        <svg class="icon-eye" aria-hidden="true">...</svg>
      </summary>
      <div class="pwd-reveal">
        <input type="text" readonly aria-hidden="true" value="">
      </div>
    </details>
  </div>
</div>
```

> **Nota**: Para mostrar/ocultar contraseña, mejor usar `type="password"` ↔ `type="text"` con JS. `<details>` aquí es solo para UI de "mostrar".

---

## Estilos avanzados

### Animación de contenido rico (imágenes, grids)

```css
details > .details-content {
  interpolate-size: allow-keywords;
  overflow: hidden;
  transition: height 300ms ease-out, opacity 200ms ease-out,
              display 300ms ease-out;
  transition-behavior: allow-discrete;
  display: none;
}

@starting-style {
  details > .details-content {
    height: 0;
    opacity: 0;
  }
}

details[open] > .details-content {
  height: auto;
  opacity: 1;
  display: grid;  /* o flex, block */
}
```

### Múltiples columnas en contenido

```css
details[open] > .details-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1rem;
}
```

---

## Integración con forms-and-validation

```html
<!-- Campo con ayuda colapsable -->
<div class="field">
  <label for="vat">NIF / CIF</label>
  <input id="vat" name="vat" type="text" pattern="[0-9A-Z]{9}" aria-describedby="vat-help">
  
  <details class="field-help">
    <summary>Formato válido</summary>
    <div id="vat-help">
      <p>Ejemplo: <code>B12345678</code> (empresa) o <code>12345678Z</code> (persona)</p>
    </div>
  </details>
  
  <div class="field__message" id="vat-error" role="alert"></div>
</div>
```

---

## JavaScript mínimo (solo si necesitas)

```js
// 1. Detectar cambios de estado
document.querySelectorAll('details').forEach(d => {
  d.addEventListener('toggle', (e) => {
    console.log(d.open ? 'abierto' : 'cerrado');
    // Analytics, guardar preferencia, etc.
  });
});

// 2. Cerrar otros al abrir uno (sin atributo name)
document.querySelectorAll('details').forEach(d => {
  d.addEventListener('toggle', (e) => {
    if (d.open) {
      document.querySelectorAll('details').forEach(other => {
        if (other !== d) other.open = false;
      });
    }
  });
});

// 3. Animar altura con JS (fallback sin interpolate-size)
if (!CSS.supports('interpolate-size', 'allow-keywords')) {
  document.querySelectorAll('details').forEach(d => {
    const content = d.querySelector(':scope > *:not(summary)');
    d.addEventListener('toggle', () => {
      if (d.open) {
        content.style.maxHeight = content.scrollHeight + 'px';
      } else {
        content.style.maxHeight = '0';
      }
    });
  });
}
```

---

## Soporte navegador (2026)

| Feature | Chrome | Firefox | Safari | Edge |
|---------|--------|---------|--------|------|
| `<details>` / `<summary>` | 12+ | 49+ | 15.4+ | 79+ |
| `name` attribute (exclusive) | 94+ | 110+ | 17+ | 94+ |
| `interpolate-size` / `calc-size()` | 129+ | 129+ | 18+ | 129+ |
| `@starting-style` | 117+ | 125+ | 17.4+ | 117+ |
| `transition-behavior: allow-discrete` | 117+ | 125+ | 17.4+ | 117+ |

**Baseline Widely Available**: `<details>`/`<summary>` (2022). Features de animación: **Newly Available** (2024-2025).

---

## Fallback progresivo

```css
/* Base: sin animación, funcional */
details > *:not(summary) {
  display: none;
}

details[open] > *:not(summary) {
  display: block;
}

/* Mejora: animaciones modernas */
@supports (interpolate-size: allow-keywords) and 
          (transition-behavior: allow-discrete) {
  details > *:not(summary) {
    interpolate-size: allow-keywords;
    overflow: hidden;
    transition: height 250ms ease-out, opacity 200ms ease-out,
                display 250ms ease-out;
    transition-behavior: allow-discrete;
    display: none;
  }
  
  @starting-style {
    details > *:not(summary) {
      height: 0;
      opacity: 0;
    }
  }
  
  details[open] > *:not(summary) {
    height: auto;
    opacity: 1;
    display: block;
  }
}
```

---

## Checklist de adopción

- [ ] Reemplazar accordions JS con `<details>` + `name` para grupos
- [ ] Añadir `interpolate-size: allow-keywords` para `height: auto`
- [ ] Usar `@starting-style` + `transition-behavior: allow-discrete` para entrada
- [ ] Estilizar `summary::after` indicador (rotación al abrir)
- [ ] Asegurar `:focus-visible` en `summary`
- [ ] Testar con teclado (Enter/Space), lectores de pantalla
- [ ] Verificar `name` group: solo uno abierto, foco correcto
- [ ] Fallback graceful para navegadores sin animaciones modernas
- [ ] Usar en: FAQ, filtros, secciones formulario, TOC, help text
- [ ] No usar para: navegación principal, tabs (usar `role="tablist"`)

---

## Limitaciones y gotchas

| Gotcha | Solución |
|--------|----------|
| No se puede animar `height: 0` → `auto` sin `interpolate-size` | Usar `max-height` grande o `interpolate-size` |
| `name` group no funciona en Safari < 17 | Polyfill JS o aceptar múltiples abiertos |
| `summary` no acepta contenido interactivo anidado (botones, links) | No poner botones dentro de `<summary>` |
| No hay evento `beforeToggle` nativo | Usar `toggle` event + `e.target.open` |
| Print: contenido colapsado se imprime oculto | `@media print { details { display: block; } }` |

---

## Referencias

- [HTML `<details>` - MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/details)
- [HTML `<summary>` - MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/summary)
- [HTML Spec: details/summary](https://html.spec.whatwg.org/multipage/interactive-elements.html#the-details-element)
- [Chrome: interpolate-size](https://developer.chrome.com/blog/interpolate-size/)
- [Una Kravets: details/summary](https://una.im/details-summary/)
- [Adrian Roselli: Details/Summary](https://adrianroselli.com/2023/06/details-summary.html)