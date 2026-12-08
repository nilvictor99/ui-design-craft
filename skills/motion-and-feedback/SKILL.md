---
name: motion-and-feedback
description: >-
  Use motion, loading states, and feedback to make interfaces understandable and
  responsive without harming accessibility. Use when actions lack feedback,
  spinners feel slow, transitions are excessive, toasts are missed, or animation
  must respect reduced motion. Spanish triggers: animación, movimiento,
  transición, loading, spinner, skeleton, toast, feedback, prefers-reduced-motion.
metadata:
  author: ui-design-craft
  version: "2.0.0"
  language: es
---

# Motion and Feedback

El movimiento no es decoración: es una explicación. Sirve para mostrar de dónde viene algo, qué cambió y qué puede hacer el usuario ahora. Si no explica nada, sobra.

## Cuándo usarlo

- Una acción no da feedback y el usuario repite el clic.
- Hay spinners eternos o skeletons que no coinciden con el contenido.
- Las transiciones son lentas, rebotadas o decorativas.
- Los toasts desaparecen antes de leerse.
- Hay que implementar `prefers-reduced-motion`.
- Se audita la sensación de velocidad.

## Principios

1. **Propósito.** Cada animación responde: ¿qué relación espacial o causal explica?
2. **Brevedad.** 100-200 ms para feedback; 200-300 ms para transiciones; más solo si es una historia.
3. **Una cosa a la vez.** No animes todo el layout.
4. **Interrumpible.** El usuario puede cancelar, cerrar o seguir interactuando.
5. **Consistente.** Las mismas acciones usan la misma duración y easing.
6. **Accesible.** Respeta `prefers-reduced-motion`; no uses parpadeos ni movimiento vestibular.
7. **Performance.** Animá `transform` y `opacity`, no `width`, `height` o `top`.

## Duraciones y easing

| Uso | Duración | Easing |
|---|---|---|
| Hover / focus | 100-150 ms | `ease-out` |
| Aparición de tooltip | 120-180 ms | `ease-out` |
| Expansión de acordeón | 200-250 ms | `ease-in-out` |
| Entrada de modal | 200-300 ms | `cubic-bezier(.2,0,0,1)` |
| Salida de modal | 150-200 ms | `ease-in` |
| Cambio de página | 200-300 ms | suave, sin bloquear |

No uses `linear` para todo. `linear` sirve para progreso y loops, no para transiciones de UI.

## Feedback de acciones

- **Inmediato:** el botón cambia a “Procesando…” y se deshabilita.
- **En curso:** progress o skeleton con `aria-busy="true"`.
- **Éxito:** confirmación con `role="status"` y próximo paso.
- **Error:** mensaje específico, recuperable, con foco si bloquea.
- **Doble envío:** prevenilo deshabilitando y manteniendo el estado.

```html
<button type="submit" aria-live="polite">
  <span data-label>Añadir al carrito</span>
</button>
```

```js
button.addEventListener("click", async () => {
  button.disabled = true;
  button.querySelector("[data-label]").textContent = "Añadiendo…";
  try {
    await addToCart();
    button.querySelector("[data-label]").textContent = "Añadido";
  } catch {
    button.querySelector("[data-label]").textContent = "Reintentar";
  } finally {
    button.disabled = false;
  }
});
```

## Loading

| Patrón | Cuándo | Cuidado |
|---|---|---|
| Spinner | Acción corta e indeterminada | No para carga de página |
| Skeleton | Contenido con estructura conocida | Debe coincidir con el layout final |
| Progress bar | Progreso medible | No simules progreso |
| Optimistic UI | Acción reversible y rápida | Revertir con error claro |

- Mostrá loading tras ~100-200 ms para evitar parpadeos; no bloquees toda la pantalla.
- Anunciá cambios con `role="status"` o `aria-live="polite"`; cancelable si tarda.

## Toasts y mensajes

- `role="status"` para éxito; `role="alert"` para error crítico.
- No robes el foco salvo que sea crítico.
- Permanecé el tiempo suficiente (mínimo 5 s) o permití cerrar.
- No uses toast para información que debe quedar.
- Un toast no reemplaza un error de campo.

## Reduced motion

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

No elimines el feedback: reemplazá movimiento por cambios de color, texto o aparición instantánea.

## Antipatrones

- Animaciones de 1 s para hover; rebotes infinitos; parallax en móvil.
- Carrusel automático sin pausa; skeleton con forma distinta al final.
- Spinner de página completa para una tarjeta; toast de error < 2 s.
- Animación que bloquea scroll o foco; `transition: all` en todo.

## Auditoría

- [ ] Cada acción tiene feedback inmediato.
- [ ] El loading aparece solo si la espera es perceptible.
- [ ] El skeleton coincide con el contenido final.
- [ ] Los toasts se leen y se pueden cerrar.
- [ ] `prefers-reduced-motion` funciona.
- [ ] No hay parpadeos > 3 por segundo.
- [ ] Las animaciones usan `transform`/`opacity`.
- [ ] El foco no se mueve sin intención.
- [ ] La UI sigue usable durante la animación.
- [ ] La duración es consistente entre componentes.

## Contrato de salida

- **Propósito:** qué explica cada animación.
- **Timing:** duración y easing por interacción.
- **Estados:** loading, success, error, empty.
- **Accesibilidad:** anuncios y reduced motion.
- **Performance:** propiedades animadas y riesgo de jank.

## Referencias

- [Recetas de movimiento](references/motion-recetas.md)
- [View Transitions API](references/view-transitions.md)
- [Scroll-Driven Animations](references/scroll-driven-animations.md)
- [@starting-style & transition-behavior](references/starting-style-transition-behavior.md)
- [Fuentes y estándares](references/fuentes.md)
