# Popover API & `<dialog>` Element

## Dos APIs nativas para overlays

| API | Qué hace | Caso de uso |
|-----|----------|-------------|
| **Popover API** | Overlays ligeros, light-dismiss, top-layer | Tooltips, menús, dropdowns, popovers, teaching UI |
| **`<dialog>`** | Modales con foco atrapado, backdrop, form submit | Confirmaciones, formularios complejos, wizards, onboarding |

---

## Popover API

### Atributos básicos

```html
<!-- Trigger: botón que abre -->
<button popovertarget="my-popover" popovertargetaction="toggle">
  Abrir popover
</button>

<!-- Popover: contenido -->
<div id="my-popover" popover="auto">
  <h3>Título</h3>
  <p>Contenido del popover</p>
  <button popovertarget="my-popover" popovertargetaction="close">Cerrar</button>
</div>
```

| Atributo | Valores | Qué hace |
|----------|---------|----------|
| `popover` | `"auto"` / `"manual"` | `auto`: light-dismiss (click fuera, Esc). `manual`: solo JS |
| `popovertarget` | ID del popover | En trigger: qué popover controlar |
| `popovertargetaction` | `"toggle"` / `"show"` / `"hide"` | Acción del trigger |
| `anchor` | ID de ancla (experimental) | Posicionamiento vía Anchor Positioning |

### Tipos de popover

```html
<!-- Auto: light-dismiss, top-layer, cierra otros auto-popovers -->
<div popover="auto" id="tooltip">...</div>

<!-- Manual: control total via JS, no light-dismiss -->
<div popover="manual" id="custom-modal">...</div>
```

### JS API

```js
const popover = document.getElementById('my-popover');

// Mostrar
popover.showPopover();           // auto: light-dismiss
popover.showPopover({ source: triggerElement });  // para anchor positioning

// Ocultar
popover.hidePopover();

// Toggle
popover.togglePopover(forceBoolean);  // true=show, false=hide

// Eventos
popover.addEventListener('beforetoggle', (e) => {
  // e.newState: 'open' | 'closed'
  // e.preventDefault() cancela
});

popover.addEventListener('toggle', (e) => {
  // e.newState: 'open' | 'closed'
});
```

### CSS: estilos del popover

```css
/* Top-layer: siempre encima de todo, no necesita z-index */
[popover] {
  /* Estilos base */
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 0.5rem;
  padding: 1rem;
  box-shadow: var(--shadow-popover);
  max-width: 320px;
}

/* Pseudo-elemento backdrop (solo auto popovers) */
[popover]::backdrop {
  background: rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(2px);
}

/* Animación de entrada/salida */
[popover] {
  transform: scale(0.95);
  opacity: 0;
  transition: transform 150ms ease-out, opacity 150ms ease-out,
              display 150ms ease-out, overlay 150ms ease-out;
  display: none;
  overlay: hidden;
}

[popover]:popover-open {
  transform: scale(1);
  opacity: 1;
  display: block;
  overlay: visible;
}

/* O usando @starting-style (CSS) */
@starting-style {
  [popover]:popover-open {
    transform: scale(0.95);
    opacity: 0;
  }
}
```

### Posicionamiento con Anchor Positioning

```html
<button popovertarget="help-popover" anchor-name="--help-anchor">
  Ayuda
</button>

<div id="help-popover" popover="auto" 
     position-anchor="--help-anchor"
     position-area="top span-left"
     position-try="flip-block">
  <p>Texto de ayuda contextual</p>
</div>
```

> **Nota**: `anchor` attribute en popover (experimental) o CSS `position-anchor` + `position-area`.

### Casos de uso

| Caso | popover | Trigger |
|------|---------|---------|
| Tooltip | `auto` | `popovertargetaction="show"` en hover/focus |
| Dropdown menú | `auto` | `popovertargetaction="toggle"` |
| Teaching UI / tour | `manual` | JS controla pasos |
| Form help text | `auto` | Icono `?` al lado del label |
| Notificación toast | `auto` | JS `showPopover()` con timeout |
| Color picker / date picker | `auto` | Input focus |

### Tooltip con Popover (hover + focus)

```html
<button popovertarget="tooltip-1" 
        popovertargetaction="show"
        aria-describedby="tooltip-1">
  Información
</button>

<div id="tooltip-1" popover="auto" role="tooltip">
  Ayuda contextual
</div>
```

```css
/* Mostrar en hover/focus del trigger */
.tooltip-trigger:hover + [popover],
.tooltip-trigger:focus + [popover] {
  /* No necesario: popovertargetaction="show" lo maneja */
}

/* Estilos tooltip */
[popover][role="tooltip"] {
  background: var(--color-tooltip-bg);
  color: var(--color-tooltip-text);
  padding: 0.5rem 0.75rem;
  border-radius: 0.375rem;
  font-size: 0.875rem;
  white-space: nowrap;
  max-width: none;
}
```

---

## `<dialog>` Element

### HTML básico

```html
<dialog id="confirm-dialog">
  <form method="dialog">
    <h2>Confirmar acción</h2>
    <p>¿Eliminar este producto? No se puede deshacer.</p>
    <menu>
      <button value="cancel">Cancelar</button>
      <button value="delete" class="btn-danger">Eliminar</button>
    </menu>
  </form>
</dialog>

<button onclick="confirmDialog.showModal()">Eliminar</button>
```

### Atributos y métodos

| Método/Propiedad | Qué hace |
|------------------|----------|
| `showModal()` | Abre como modal: foco atrapado, backdrop, Esc cierra |
| `show()` | Abre como no-modal (inline), sin backdrop ni foco atrapado |
| `close(returnValue)` | Cierra; `returnValue` disponible en `dialog.returnValue` |
| `returnValue` | Valor del botón que cerró (form `method="dialog"`) |
| `open` (boolean) | Si está abierto |
| `autofocus` | En elemento hijo: recibe foco al abrir |

### Eventos

```js
const dialog = document.getElementById('confirm-dialog');

dialog.addEventListener('close', () => {
  // dialog.returnValue = valor del botón
  if (dialog.returnValue === 'delete') {
    deleteProduct();
  }
});

dialog.addEventListener('cancel', (e) => {
  // Esc pressed; e.preventDefault() evita cierre
});
```

### Form method="dialog"

```html
<dialog id="login-dialog">
  <form method="dialog">
    <label>Email <input name="email" type="email" required></label>
    <label>Password <input name="password" type="password" required></label>
    <menu>
      <button value="cancel">Cancelar</button>
      <button type="submit" value="login">Entrar</button>
    </menu>
  </form>
</dialog>
```

```js
const dialog = document.getElementById('login-dialog');
const form = dialog.querySelector('form');

form.addEventListener('submit', async (e) => {
  e.preventDefault();  // No cerrar aún
  const data = new FormData(form);
  const success = await login(data.get('email'), data.get('password'));
  if (success) {
    dialog.close('success');  // Cierra con returnValue
  } else {
    showError('Credenciales inválidas');
  }
});
```

### CSS: estilos del dialog

```css
dialog {
  /* Reset default styles */
  margin: 0;
  padding: 0;
  border: none;
  border-radius: 0.75rem;
  background: var(--color-surface);
  box-shadow: var(--shadow-modal);
  max-width: 90vw;
  max-width: 480px;
  width: 100%;
  
  /* Animaciones */
  transform: scale(0.95) translateY(8px);
  opacity: 0;
  transition: transform 200ms ease-out, opacity 200ms ease-out,
              display 200ms ease-out, overlay 200ms ease-out;
  display: none;
  overlay: hidden;
}

dialog[open] {
  transform: scale(1) translateY(0);
  opacity: 1;
  display: flex;
  flex-direction: column;
  overlay: visible;
}

@starting-style {
  dialog[open] {
    transform: scale(0.95) translateY(8px);
    opacity: 0;
  }
}

/* Backdrop */
dialog::backdrop {
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
  opacity: 0;
  transition: opacity 200ms ease-out;
}

dialog[open]::backdrop {
  opacity: 1;
}
```

### Foco y accesibilidad

```html
<!-- autofocus en primer elemento interactivo -->
<dialog>
  <button autofocus>Primer foco</button>
  <button>Segundo</button>
</dialog>
```

```js
// Foco vuelve al trigger al cerrar
const trigger = document.getElementById('open-dialog');
const dialog = document.getElementById('my-dialog');

trigger.addEventListener('click', () => {
  dialog.showModal();
  // dialog maneja foco automáticamente
});

// Si necesitas foco específico tras cerrar:
dialog.addEventListener('close', () => {
  trigger.focus();
});
```

---

## Popover vs Dialog: cuándo usar cada uno

| Situación | Usar |
|-----------|------|
| Tooltip, ayuda contextual | `popover="auto"` |
| Dropdown, menú, combobox | `popover="auto"` |
| Teaching UI, tour steps | `popover="manual"` |
| Confirmación simple (sí/no) | `<dialog>` + `showModal()` |
| Formulario complejo (login, checkout step) | `<dialog>` + `showModal()` |
| Wizard multi-paso | `<dialog>` + `showModal()` |
| Onboarding modal | `<dialog>` + `showModal()` |
| Notificación toast | `popover="auto"` + timeout |
| Panel lateral (sidebar, carrito) | `<dialog>` + `show()` (no modal) o `popover="manual"` |

---

## Combinación: Popover + Dialog

```html
<!-- Popover para acción rápida, dialog para confirmación destructiva -->
<button popovertarget="delete-popover" popovertargetaction="toggle">
  Eliminar
</button>

<div id="delete-popover" popover="auto">
  <p>¿Seguro que quieres eliminar?</p>
  <button onclick="confirmDialog.showModal(); deletePopover.hidePopover();">
    Confirmar
  </button>
  <button popovertarget="delete-popover" popovertargetaction="close">
    Cancelar
  </button>
</div>

<dialog id="confirm-dialog">
  <form method="dialog">
    <p>Esta acción es irreversible. Escribe "ELIMINAR" para confirmar.</p>
    <input name="confirm" required pattern="ELIMINAR" placeholder="ELIMINAR">
    <menu>
      <button value="cancel">Cancelar</button>
      <button value="confirm" class="btn-danger">Eliminar definitivamente</button>
    </menu>
  </form>
</dialog>
```

---

## Integración con Anchor Positioning

```html
<!-- Popover posicionado con anchor -->
<button popovertarget="menu" anchor-name="--menu-anchor">
  Menú
</button>

<div id="menu" popover="auto" 
     position-anchor="--menu-anchor"
     position-area="bottom span-all"
     position-try="flip-block">
  <ul role="menu">
    <li role="menuitem">Opción 1</li>
    <li role="menuitem">Opción 2</li>
  </ul>
</div>
```

```html
<!-- Dialog centrado (default) - no necesita anchor -->
<dialog id="modal" style="margin: auto;">...</dialog>
```

---

## Soporte navegador (2026)

| Feature | Chrome | Firefox | Safari | Edge |
|---------|--------|---------|--------|------|
| Popover API (`popover="auto"`) | 114+ | 125+ | 17+ | 114+ |
| Popover API (`popover="manual"`) | 114+ | 125+ | 17+ | 114+ |
| `popovertarget` attribute | 114+ | 125+ | 17+ | 114+ |
| `::backdrop` pseudo | 114+ | 125+ | 17+ | 114+ |
| `:popover-open` pseudo | 114+ | 125+ | 17+ | 114+ |
| `<dialog>` element | 54+ | 98+ | 15.4+ | 79+ |
| `dialog.showModal()` | 54+ | 98+ | 15.4+ | 79+ |
| `form method="dialog"` | 54+ | 98+ | 15.4+ | 79+ |
| `@starting-style` | 117+ | 125+ | 17.4+ | 117+ |

**Baseline Widely Available**: `<dialog>` (2023). Popover API: **Baseline Newly Available** (2024).

---

## Polyfill (para uso hoy)

```bash
npm install @github/popover-polyfill
# o
npm install dialog-polyfill
```

```js
// Popover polyfill
import { Popover } from '@github/popover-polyfill';
Popover.init();

// Dialog polyfill (Google)
import dialogPolyfill from 'dialog-polyfill';
dialogPolyfill.registerDialog(document.querySelector('dialog'));
```

---

## Checklist de adopción

- [ ] Identificar todos los overlays: tooltips, dropdowns, modales, toasts, paneles
- [ ] Migrar tooltips/dropdowns a `popover="auto"` + `popovertarget`
- [ ] Migrar modales/confirmaciones a `<dialog>` + `showModal()`
- [ ] Usar `form method="dialog"` para formularios en modales
- [ ] Añadir `::backdrop` styles para ambos
- [ ] Animar con `@starting-style` + `transition-behavior: allow-discrete` (para `display`)
- [ ] Integrar Anchor Positioning para posicionamiento de popovers
- [ ] Testar light-dismiss (click fuera, Esc) en popover auto
- [ ] Verificar foco: atrapado en dialog, vuelve al trigger al cerrar
- [ ] Testar en móvil: touch, viewport, teclado virtual
- [ ] Polyfill para navegadores sin soporte
- [ ] Medir bundle size: ~10-15KB ahorrados vs librerías modales

---

## Limitaciones y gotchas

| Gotcha | Solución |
|--------|----------|
| `popover="auto"` cierra otros auto popovers | Usa `popover="manual"` si necesitas múltiples abiertos |
| `<dialog>` no se puede anidar | Un solo modal a la vez; usa popover para sub-overlays |
| `:popover-open` no funciona en Firefox 125- | Usa `[popover]:popover-open` o `[open]` para dialog |
| `::backdrop` no animable en Safari < 17.4 | Animar `dialog::backdrop` con `transition` funciona en 17.4+ |
| `position-anchor` en popover requiere Anchor Positioning | Polyfill o posicionamiento JS fallback |
| `autofocus` en dialog a veces falla en Safari | `dialog.addEventListener('open', () => el.focus())` |

---

## Referencias

- [Popover API - MDN](https://developer.mozilla.org/en-US/docs/Web/API/Popover_API)
- [HTML `<dialog>` - MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog)
- [Popover API Spec](https://github.com/openui/open-ui/tree/main/popover)
- [Chrome: Popover API](https://developer.chrome.com/docs/css-ui/popover-api)
- [Una Kravets: Popover API](https://una.im/popover-api/)
- [Bramus: Dialog Element](https://www.bram.us/2023/10/16/the-dialog-element/)
- [Open UI: Popover Research](https://open-ui.org/components/popover.research/)