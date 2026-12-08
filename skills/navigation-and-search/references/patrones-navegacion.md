# Patrones de navegación

## 1. Menú móvil accesible

```html
<button type="button" class="nav-toggle" aria-expanded="false" aria-controls="nav-principal">
  Menú
</button>
<nav id="nav-principal" aria-label="Principal" hidden>
  <ul>
    <li><a href="/" aria-current="page">Inicio</a></li>
    <li><a href="/productos">Productos</a></li>
    <li><a href="/ayuda">Ayuda</a></li>
  </ul>
</nav>
```

```js
const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector("#nav-principal");

toggle.addEventListener("click", () => {
  const open = toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", String(!open));
  nav.hidden = open;
  if (!open) nav.querySelector("a").focus();
});

nav.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    nav.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
    toggle.focus();
  }
});
```

El botón debe medir al menos 44×44 px. El menú cerrado no debe seguir en el orden de tabulación.

## 2. Breadcrumbs

```html
<nav aria-label="Migas de pan">
  <ol class="breadcrumbs">
    <li><a href="/">Inicio</a></li>
    <li><a href="/productos">Productos</a></li>
    <li aria-current="page">Jabón de lavanda</li>
  </ol>
</nav>
```

```css
.breadcrumbs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  list-style: none;
  padding: 0;
}

.breadcrumbs li + li::before {
  content: "/";
  margin-inline-end: 0.5rem;
  color: #64748b;
}
```

En móvil, podés ocultar los niveles intermedios con CSS, pero no el inicio ni el actual.

## 3. Búsqueda con estado

```html
<form role="search" class="search">
  <label for="buscar">Buscar productos</label>
  <div class="search__row">
    <input id="buscar" name="q" type="search" autocomplete="off"
           aria-describedby="buscar-ayuda">
    <button type="submit">Buscar</button>
  </div>
  <p id="buscar-ayuda" class="search__help">Ejemplo: jabón de lavanda</p>
</form>

<div role="status" aria-live="polite">
  12 resultados para “lavanda”.
</div>
```

Estados necesarios:

- **Inicial:** sin resultados todavía, con sugerencias.
- **Cargando:** texto o skeleton, `aria-busy="true"`.
- **Con resultados:** conteo, término, filtros.
- **Sin resultados:** explicación y alternativas.
- **Error:** mensaje recuperable y reintento.

## 4. Filtros aplicados

```html
<section aria-labelledby="filtros-titulo">
  <h2 id="filtros-titulo">Filtros</h2>
  <ul class="chips" aria-label="Filtros aplicados">
    <li>
      <span>Lavanda</span>
      <button type="button" aria-label="Quitar filtro Lavanda">×</button>
    </li>
  </ul>
  <button type="button">Limpiar todo</button>
</section>
```

El botón de quitar necesita un nombre que incluya el filtro. No uses solo “×”.

## 5. Tabs

```html
<div class="tabs">
  <div role="tablist" aria-label="Detalles del producto">
    <button role="tab" id="tab-desc" aria-selected="true" aria-controls="panel-desc" tabindex="0">
      Descripción
    </button>
    <button role="tab" id="tab-envio" aria-selected="false" aria-controls="panel-envio" tabindex="-1">
      Envío
    </button>
  </div>
  <div role="tabpanel" id="panel-desc" aria-labelledby="tab-desc" tabindex="0">
    ...
  </div>
  <div role="tabpanel" id="panel-envio" aria-labelledby="tab-envio" tabindex="0" hidden>
    ...
  </div>
</div>
```

Las flechas mueven el foco; Home/End van al primero/último. No implementes tabs con `<div>` sin rol.

## 6. Paginación

```html
<nav aria-label="Paginación">
  <a href="?page=1" rel="prev">Anterior</a>
  <a href="?page=1">1</a>
  <a href="?page=2" aria-current="page">2</a>
  <a href="?page=3">3</a>
  <a href="?page=3" rel="next">Siguiente</a>
</nav>
```

Conservá los filtros y el orden en la URL. Si usás “Cargar más”, anunciá los nuevos resultados con `role="status"` y no muevas el foco.

## 7. Skip link

```html
<a class="skip-link" href="#contenido">Saltar al contenido</a>
```

```css
.skip-link {
  position: absolute;
  inset-block-start: -100%;
  inset-inline-start: 1rem;
  background: #ffffff;
  color: #0f172a;
  padding: 0.75rem 1rem;
  z-index: 100;
}

.skip-link:focus {
  inset-block-start: 1rem;
}
```

## 8. Checklist de wayfinding

- [ ] La sección actual se marca con texto y `aria-current`.
- [ ] La nav principal se repite en las mismas posiciones.
- [ ] El logo lleva al inicio.
- [ ] El skip link funciona.
- [ ] El menú móvil se abre, se cierra y devuelve el foco.
- [ ] La búsqueda tiene label y estado vacío.
- [ ] Los filtros muestran lo aplicado y se pueden limpiar.
- [ ] La paginación conserva filtros y orden.
- [ ] Las tabs usan el patrón ARIA correcto.
- [ ] La URL refleja el estado relevante.
