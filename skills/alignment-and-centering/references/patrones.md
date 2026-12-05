# Patrones y fixes CSS

## 1. Párrafo centrado

```css
/* Mal */
.lead {
  text-align: center;
}

/* Bien */
.lead {
  text-align: left;
  max-width: 62ch;
}
```

## 2. Contenedor centrado con texto a la izquierda

```css
/* El contenedor se centra; el texto no */
.section {
  max-width: 72rem;
  margin-inline: auto;
  padding-inline: 24px;
}

.section p,
.section h2,
.section .card {
  text-align: left;
}
```

## 3. Nombre de producto centrado

```css
/* Mal */
.card__name {
  text-align: center;
}

/* Bien */
.card__name {
  text-align: left;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  min-height: calc(2 * 1.35em);
}
```

## 4. Precio y CTA desalineados

```css
/* Mal: precio centrado, botón a la izquierda */
.card__price { text-align: center; }
.card__cta { align-self: flex-start; }

/* Bien: mismo eje */
.card__body { text-align: left; }
.card__cta { align-self: stretch; }
/* o */
.card__cta { align-self: flex-start; margin-left: 0; }
```

## 5. Colmena de texto

```html
<!-- Mal -->
<ul class="specs specs--center">
  <li>Marca</li>
  <li>Modelo</li>
  <li>Color</li>
</ul>

<!-- Bien -->
<dl class="specs">
  <div><dt>Marca</dt><dd>Acme</dd></div>
  <div><dt>Modelo</dt><dd>X2</dd></div>
  <div><dt>Color</dt><dd>Negro</dd></div>
</dl>
```

```css
.specs {
  display: grid;
  gap: 8px;
  text-align: left;
}
.specs div {
  display: grid;
  grid-template-columns: 96px 1fr;
  gap: 8px;
}
.specs dt { color: #6b7280; }
.specs dd { margin: 0; }
```

## 6. Botón de una línea

```css
/* El texto del botón puede centrarse: es una línea */
.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  white-space: nowrap;
}
```

## Checklist de alineación

- [ ] Ningún texto multilínea centrado.
- [ ] Un solo margen interno para el texto.
- [ ] Precio y CTA comparten eje.
- [ ] Datos cortos en columna izquierda.
- [ ] Contenedor centrado, texto izquierda.
- [ ] Revisado en móvil con textos largos.
