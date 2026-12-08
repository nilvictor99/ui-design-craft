# Patrones responsive

## 1. Contenedor principal

```css
.page {
  width: min(100% - 2rem, 75rem);
  margin-inline: auto;
}
```

Ventaja: no necesita media query para el ancho máximo y mantiene márgenes en móvil.

## 2. Grid auto-adaptable

```css
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 16rem), 1fr));
  gap: 1rem;
}
```

`auto-fill` conserva columnas vacías; `auto-fit` las colapsa. Elegí según si querés que las cards se estiren o no.

## 3. Sidebar que colapsa

```css
.with-sidebar {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.with-sidebar > :first-child {
  flex-basis: 20rem;
  flex-grow: 1;
}

.with-sidebar > :last-child {
  flex-basis: 0;
  flex-grow: 999;
  min-width: 50%;
}
```

Patrón “Every Layout”: el sidebar envuelve cuando no hay espacio, sin media query.

## 4. Tabla responsive

### Opción A: scroll contenido

```css
.table-wrap {
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}
```

Agregá `tabindex="0"` y `role="region"` con nombre accesible si la tabla es ancha y el scroll no es obvio.

### Opción B: tarjetas en móvil

```css
@media (max-width: 47.99rem) {
  table, thead, tbody, tr, th, td { display: block; }
  thead { position: absolute; clip-path: inset(50%); }
  tr { border: 1px solid #ddd; margin-block-end: 1rem; }
  td::before {
    content: attr(data-label) ": ";
    font-weight: 600;
  }
}
```

Mantené los encabezados reales para lectores de pantalla; no los borres con `display: none` sin reemplazo.

## 5. Navegación

```css
.nav {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1rem;
  align-items: center;
}

.nav-toggle { display: none; }

@media (max-width: 47.99rem) {
  .nav-toggle { display: inline-flex; }
  .nav-list { display: none; width: 100%; }
  .nav-list[data-open="true"] { display: grid; }
}
```

El botón necesita `aria-expanded`, `aria-controls` y foco gestionado. El menú cerrado no debe seguir en el orden de tabulación si está oculto con `display: none`.

## 6. Formularios

```css
.form-grid {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr));
}

.field-full { grid-column: 1 / -1; }
```

En móvil, un campo por fila. No pongas dos inputs de 120 px porque “entran”.

## 7. Modales

```css
.dialog {
  width: min(100% - 2rem, 32rem);
  max-height: min(90dvh, 40rem);
  overflow: auto;
}
```

En móvil, el modal puede ocupar toda la pantalla. El foco debe quedar atrapado y volver al disparador.

## 8. Imágenes

```html
<img
  src="producto-640.jpg"
  srcset="producto-320.jpg 320w, producto-640.jpg 640w, producto-1280.jpg 1280w"
  sizes="(min-width: 64rem) 25vw, (min-width: 48rem) 33vw, 50vw"
  width="640" height="480" alt="Jabón de lavanda sobre una repisa de madera">
```

`width`/`height` reservan el espacio. `srcset`/`sizes` evitan descargar de más.

## 9. Tipografía y zoom

- Usá `rem` para tamaños de texto.
- Evitá `font-size` en `px` para body.
- Probá con el texto del sistema al 200 %.
- `clamp()` no debe producir textos menores a 16 px en body.
- No uses `user-scalable=no` ni `maximum-scale=1`.

## 10. Checklist de viewport

- [ ] 320 px sin scroll horizontal.
- [ ] 375 px: CTA y precio visibles sin zoom.
- [ ] 768 px: grid de 2 columnas legible.
- [ ] 1024 px: sidebar o nav completo.
- [ ] 1440 px: el contenido no se estira sin límite.
- [ ] 1920 px: el texto no queda en líneas de 200 caracteres.
- [ ] Zoom 200 % y 400 %.
- [ ] Orientación horizontal.
- [ ] Sin superposición de header pegajoso.
- [ ] Sin hover como único mecanismo.
