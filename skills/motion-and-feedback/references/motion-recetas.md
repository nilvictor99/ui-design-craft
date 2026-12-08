# Recetas de movimiento

## 1. Botón con estado

```css
.button {
  transition: background-color 150ms ease-out, transform 150ms ease-out;
}

.button:hover {
  background-color: var(--color-action-primary-hover);
}

.button:active {
  transform: scale(0.98);
}

.button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
```

No animes `box-shadow` en cada hover si el layout es grande; es costoso. Preferí color o `transform`.

## 2. Acordeón

```css
.accordion__panel {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 220ms ease-in-out;
}

.accordion__panel[data-open="true"] {
  grid-template-rows: 1fr;
}

.accordion__inner {
  overflow: hidden;
}
```

`grid-template-rows` anima sin medir alturas en JS. El botón necesita `aria-expanded` y `aria-controls`.

## 3. Modal

```css
.dialog {
  opacity: 0;
  transform: translateY(8px);
  transition: opacity 200ms ease-out, transform 200ms ease-out;
}

.dialog[open] {
  opacity: 1;
  transform: translateY(0);
}

@media (prefers-reduced-motion: reduce) {
  .dialog { transition: none; }
}
```

El diálogo nativo `<dialog>` ya maneja foco y Escape en navegadores modernos. Verificá el comportamiento en tu matriz de soporte.

## 4. Toast

```css
.toast {
  animation: toast-in 180ms ease-out;
}

@keyframes toast-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}
```

```html
<div class="toast" role="status" aria-live="polite">
  Producto añadido al carrito.
</div>
```

Para errores críticos, `role="alert"`. No muevas el foco salvo que el usuario no pueda continuar.

## 5. Skeleton

```css
.skeleton {
  aspect-ratio: 4 / 3;
  border-radius: 0.5rem;
  background: linear-gradient(90deg, #eef2f7, #e2e8f0, #eef2f7);
  background-size: 200% 100%;
  animation: shimmer 1.2s linear infinite;
}

@keyframes shimmer {
  to { background-position: -200% 0; }
}

@media (prefers-reduced-motion: reduce) {
  .skeleton { animation: none; }
}
```

El skeleton debe tener la misma altura y estructura que el contenido final. Si no, produce CLS al reemplazarse.

## 6. Progreso

```html
<div role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="40"
     aria-label="Subiendo archivo">
  40 %
</div>
```

No simules progreso si no podés medirlo. Para pasos, mostrá “Paso 2 de 4”.

## 7. Transición de página

- Evitá transiciones que retrasen la navegación.
- Si usás View Transitions, verificá soporte y reduced motion.
- Mantené el foco y el scroll predecibles.
- No animes el `body` completo con `opacity` si bloquea la interacción.

## 8. Hover y foco

```css
.card {
  transition: border-color 120ms ease-out, box-shadow 120ms ease-out;
}

.card:hover,
.card:focus-within {
  border-color: var(--color-border-strong);
  box-shadow: var(--shadow-raised);
}
```

Nunca uses hover como único mecanismo para revelar información crítica. En táctil no existe.

## 9. Reduced motion

```css
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }

  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

Mantené los cambios de estado, solo quitá el desplazamiento.

## 10. Performance

- Animá `transform` y `opacity`; evitá `width`, `height`, `top`, `left`, `margin`.
- No uses `will-change` en todo; solo en elementos que realmente se animan.
- Evitá animaciones en listas largas.
- Medí con DevTools Performance y buscá long tasks.
- En móvil de gama baja, reducí sombras, blur y filtros.

## Checklist

- [ ] La animación explica una relación o un cambio.
- [ ] Duración ≤ 300 ms para UI.
- [ ] Easing consistente.
- [ ] Feedback inmediato al hacer clic.
- [ ] Loading solo si la espera se percibe.
- [ ] Skeleton con la forma final.
- [ ] Toast legible y cerrable.
- [ ] `prefers-reduced-motion` probado.
- [ ] Sin parpadeos peligrosos.
- [ ] Sin jank en móvil.
